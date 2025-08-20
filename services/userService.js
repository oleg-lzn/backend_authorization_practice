const User = require("../models/User");

// In-memory storage (in production, this would be a database)
let users = [];
let nextId = 1;

function generateNumericId(id) {
  return parseInt(id, 10);
}

class UserService {
  // Create a new user
  async createUser(userData) {
    // Check if email already exists
    const existingUser = users.find((user) => user.email === userData.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    const user = new User({
      ...userData,
      id: nextId,
    });
    nextId++;

    await user.hashPassword();
    users.push(user);

    return user;
  }

  // Find user by email
  async findByEmail(email) {
    return users.find((user) => user.email === email);
  }

  // Find user by ID
  async findById(id) {
    const numericId = generateNumericId(id);
    return users.find((user) => user.id === numericId);
  }

  // Get all users (for admin)
  async getAllUsers() {
    return users.map((user) => user.toPublicJSON());
  }

  // Update user
  async updateUser(id, updateData) {
    const numericId = generateNumericId(id);
    const userIndex = users.findIndex((user) => user.id === numericId);
    if (userIndex === -1) {
      throw new Error("User not found");
    }

    const user = users[userIndex];

    // Update fields
    Object.keys(updateData).forEach((key) => {
      if (key !== "id" && key !== "createdAt") {
        user[key] = updateData[key];
      }
    });

    // Hash password if it's being updated
    if (updateData.password) {
      await user.hashPassword();
    }

    user.updatedAt = new Date().toISOString();
    users[userIndex] = user;

    return user;
  }

  // Toggle user status (block/unblock)
  async toggleUserStatus(id) {
    const numericId = generateNumericId(id);
    const userIndex = users.findIndex((user) => user.id === numericId);
    if (userIndex === -1) {
      throw new Error("User not found");
    }

    users[userIndex].isActive = !users[userIndex].isActive;
    users[userIndex].updatedAt = new Date().toISOString();

    return users[userIndex];
  }

  // Initialize with a default admin user
  async initializeDefaultAdmin() {
    const adminExists = users.find((user) => user.role === "admin");
    if (!adminExists) {
      const adminUser = await this.createUser({
        fullName: "Admin User",
        dateOfBirth: "1990-01-01",
        email: "admin@example.com",
        password: "admin123",
        role: "admin",
        isActive: true,
      });
      console.log("Default admin user created:", adminUser.email);
    }
  }
}

module.exports = new UserService();
