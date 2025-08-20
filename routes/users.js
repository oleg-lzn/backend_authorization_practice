const express = require("express");
const {
  authenticate,
  authorize,
  authorizeSelfOrAdmin,
} = require("../middleware/auth");
const { validate, updateUserSchema } = require("../middleware/validation");
const {
  getUserById,
  getAllUsers,
  updateUser,
  toggleUserStatus,
} = require("../controllers/userController");

const router = express.Router();

// Get all users (admin only) - This must come BEFORE /:id route
router.get("/", authenticate, authorize("admin"), getAllUsers);

// Get user by ID (admin or user themselves)
router.get("/:id", authenticate, authorizeSelfOrAdmin, getUserById);

// Update user (admin or user themselves)
router.put(
  "/:id",
  authenticate,
  authorizeSelfOrAdmin,
  validate(updateUserSchema),
  updateUser
);

// Toggle user status (admin or user themselves)
router.patch(
  "/:id/toggle-status",
  authenticate,
  authorizeSelfOrAdmin,
  toggleUserStatus
);

module.exports = router;
