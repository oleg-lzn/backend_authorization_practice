const Joi = require("joi");

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");
      return res.status(400).json({ error: errorMessage });
    }

    next();
  };
};

// Validation schemas
const registerSchema = Joi.object({
  fullName: Joi.string().min(2).max(100).required(),
  dateOfBirth: Joi.date().iso().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("user", "admin").default("user"),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateUserSchema = Joi.object({
  fullName: Joi.string().min(2).max(100),
  dateOfBirth: Joi.date().iso(),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  role: Joi.string().valid("user", "admin"),
  isActive: Joi.boolean(),
});

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  updateUserSchema,
};
