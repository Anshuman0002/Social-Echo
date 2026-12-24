const mongoose = require("mongoose");
const PendingPost = require("../models/pendingPost.model");
const Post = require("../models/post.model");
const { confirmPost, rejectPost } = require("./post.controller");
const { addUserValidator } = require("../middlewares/users/usersValidator");
const { validationResult } = require("express-validator");

const dbName = "socialecho_test_" + new mongoose.Types.ObjectId();
const port = process.env.MONGO_TEST_PORT || 27017;

beforeAll(async () => {
  await mongoose.connect(`mongodb://127.0.0.1:${port}/${dbName}`, {
    serverSelectionTimeoutMS: 3000,
  });
  await Promise.all([PendingPost.init(), Post.init()]);
});

afterAll(async () => {
  if (
    mongoose.connection.name === dbName &&
    mongoose.connection.readyState === 1
  ) {
    await mongoose.connection.dropDatabase();
  }
  await mongoose.disconnect();
});

async function createDraft() {
  return PendingPost.create({
    confirmationToken: new mongoose.Types.ObjectId().toString(),
    user: new mongoose.Types.ObjectId(),
    community: new mongoose.Types.ObjectId(),
    content: "Draft",
  });
}

async function decide(handler, draft) {
  const req = {
    userId: draft.user,
    params: { confirmationToken: draft.confirmationToken },
  };
  const res = {
    code: 200,
    status(code) {
      this.code = code;
      return this;
    },
    json: jest.fn(),
  };
  await handler(req, res);
  return res.code;
}

test("concurrent confirmations publish exactly once", async () => {
  const draft = await createDraft();
  const results = await Promise.all([
    decide(confirmPost, draft),
    decide(confirmPost, draft),
  ]);
  expect(results.sort()).toEqual([200, 404]);
  expect(await Post.countDocuments({ user: draft.user })).toBe(1);
  expect(await PendingPost.findById(draft._id)).toBeNull();
});

test("a failed write leaves the draft retryable", async () => {
  const draft = await createDraft();
  const write = jest
    .spyOn(Post, "updateOne")
    .mockRejectedValueOnce(new Error("write failed"));
  try {
    expect(await decide(confirmPost, draft)).toBe(500);
  } finally {
    write.mockRestore();
  }
  expect(await decide(confirmPost, draft)).toBe(200);
});

test("discard and publish cannot both succeed", async () => {
  const draft = await createDraft();
  const results = await Promise.all([
    decide(confirmPost, draft),
    decide(rejectPost, draft),
  ]);
  expect([
    [200, 404],
    [404, 201],
  ]).toContainEqual(results);
  expect(await Post.countDocuments({ user: draft.user })).toBe(
    results[0] === 200 ? 1 : 0
  );
});

test.each([
  ["true", true],
  ["false", true],
  [undefined, false],
  ["bad", false],
])("validates sign-up consent %s", async (isConsentGiven, valid) => {
  const req = {
    body: {
      name: "Jane",
      email: "jane@example.com",
      password: "sample123",
      isConsentGiven,
    },
  };
  for (const validator of addUserValidator) await validator.run(req);
  expect(validationResult(req).isEmpty()).toBe(valid);
});
