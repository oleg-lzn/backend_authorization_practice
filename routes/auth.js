const express = require("express");
const {
  validate,
  registerSchema,
  loginSchema,
} = require("../middleware/validation");
const { register, login } = require("../controllers/authController");

const router = express.Router();

// Register new user
router.post("/register", validate(registerSchema), register);

// Login user
router.post("/login", validate(loginSchema), login);

module.exports = router;
