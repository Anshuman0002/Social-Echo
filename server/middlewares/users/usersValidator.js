const { body, check, validationResult } = require("express-validator");
const User = require("../../models/user.model");
const path = require("path");
const fs = require("fs");

const addUserValidator = [
  check("name")
    .trim()
    .isLength({ min: 1 })
    .withMessage("Name is required")
    .isAlpha("en-US", { ignore: " -" })
    .withMessage("Name can contain only letters, spaces, and hyphens")
    .custom((value, { req }) => {
      switch (true) {
        case value.length === 1:
          throw new Error("Name must be at least 2 characters long");
        case value.length > 20:
          throw new Error("Name cannot be more than 20 characters long");
        default:
          return true;
      }
    }),
  check("email").trim().isEmail().withMessage("Invalid email address"),
  check(
    "password",
    "Please enter a password with 6 or more characters"
  ).isLength({ min: 6 }),
  body("isConsentGiven")
    .isIn(["true", "false"])
    .withMessage("Invalid consent choice"),
];

const addUserValidatorHandler = async (req, res, next) => {
  const errors = Object.values(validationResult(req).mapped()).map(
    (error) => error.msg
  );

  const reject = (status, messages) => {
    if (req.files && req.files.length > 0) {
      const { filename } = req.files[0];
      const filePath = path.join(
        __dirname,
        `../../assets/userAvatars/${filename}`
      );
      fs.unlink(filePath, (err) => {
        if (err) console.error(err);
      });
    }
    return res.status(status).json({ errors: messages });
  };

  if (errors.length > 0) {
    return reject(400, errors);
  }

  try {
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      return reject(400, [
        "There is already an account associated with this email address",
      ]);
    }
  } catch (err) {
    console.error("Sign-up email lookup failed:", err.name);
    return reject(503, [
      "Sign-up is temporarily unavailable. Please try again shortly.",
    ]);
  }

  next();
};

module.exports = {
  addUserValidator,
  addUserValidatorHandler,
};
