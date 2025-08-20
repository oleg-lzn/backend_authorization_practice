const userService = require("../services/userService");

// Get user by ID (admin or user themselves)
const getUserById = async (req, res, next) => {
  try {
    const user = await userService.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      success: true,
      data: user.toJSON(),
    });
  } catch (error) {
    next(error);
  }
};

// Get all users (admin only)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// Update user (admin or user themselves)
const updateUser = async (req, res, next) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// Toggle user status (admin or user themselves)
const toggleUserStatus = async (req, res, next) => {
  try {
    const updatedUser = await userService.toggleUserStatus(req.params.id);

    const status = updatedUser.isActive ? "activated" : "blocked";

    res.status(200).json({
      success: true,
      message: `User ${status} successfully`,
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserById,
  getAllUsers,
  updateUser,
  toggleUserStatus,
};
