const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validate.middleware");
const { register, login } = require("../controllers/auth.controller");

const router = express.Router();

// Registration validation
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters")
  ],
  validate,
  register
);

// Login validation
router.post(
  "/login",
  [
    body("email").isEmail(),
    body("password").notEmpty()
  ],
  validate,
  login
);

module.exports = router;
