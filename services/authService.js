const jwt = require("jsonwebtoken");
const userService = require("./userService");

class AuthService {
  generateToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error("Invalid token");
    }
  }

  async authenticateUser(email, password) {
    const user = await userService.findByEmail(email);

    if (!user) {
      throw new Error("Invalid email or password");
    }

    if (!user.isActive) {
      throw new Error("User account is blocked");
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    return user;
  }

  async registerUser(userData) {
    //  required fields
    const requiredFields = ["fullName", "dateOfBirth", "email", "password"];
    for (const field of requiredFields) {
      if (!userData[field]) {
        throw new Error(`${field} is required`);
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      throw new Error("Invalid email format");
    }

    // Validate password strength
    if (userData.password.length < 6) {
      throw new Error("Password must be at least 6 characters long");
    }

    // Validate date of birth
    const birthDate = new Date(userData.dateOfBirth);
    if (isNaN(birthDate.getTime())) {
      throw new Error("Invalid date of birth");
    }

    const user = await userService.createUser(userData);
    const token = this.generateToken(user);

    return {
      user: user.toJSON(),
      token,
    };
  }

  async loginUser(email, password) {
    const user = await this.authenticateUser(email, password);
    const token = this.generateToken(user);

    return {
      user: user.toJSON(),
      token,
    };
  }
}

module.exports = new AuthService();
