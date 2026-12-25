const mongoose = require("mongoose");
const User = require("../models/user.model");
const { getUser, updateInfo } = require("./user.controller");
const { getPublicUser } = require("./profile.controller");

const dbName = "profile_test_" + new mongoose.Types.ObjectId();
const port = process.env.MONGO_TEST_PORT || 27017;

beforeAll(async () => {
  await mongoose.connect(`mongodb://127.0.0.1:${port}/${dbName}`, {
    serverSelectionTimeoutMS: 3000,
  });
});

afterAll(async () => {
  if (mongoose.connection.name === dbName && mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
  }
  await mongoose.disconnect();
});

const response = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
});

test("profile contacts respect visibility, updates and phone removal", async () => {
  const user = await User.create({
    name: "Profile test",
    email: "profile@example.com",
    password: "test",
  });
  const params = { id: user.id };
  const viewer = { params, userId: new mongoose.Types.ObjectId() };
  const own = response();
  await getUser({ params, user: { user } }, own);
  expect(own.json.mock.calls[0][0].email).toBe(user.email);
  const denied = response();
  await getUser({ params, user: { user: { _id: viewer.userId } } }, denied);
  expect(denied.status).toHaveBeenCalledWith(403);

  async function readProfile() {
    const res = response();
    await getPublicUser(viewer, res);
    expect(res.status).toHaveBeenCalledWith(200);
    return res.json.mock.calls[0][0];
  }
  async function save(body, status = 200) {
    const res = response();
    await updateInfo({ userId: user.id, body }, res);
    expect(res.status).toHaveBeenCalledWith(status);
  }

  expect((await readProfile()).email).toBeUndefined();
  await save({ phone: " +1 202 555 0123 ", showEmail: true });
  expect(await readProfile()).toMatchObject({
    email: user.email,
    phone: "+1 202 555 0123",
  });
  await save({ phone: "bad number" }, 400);
  await save({ phone: "", showEmail: false });
  const hidden = await readProfile();
  expect(hidden.phone).toBeFalsy();
  expect(hidden.email).toBeUndefined();
});
