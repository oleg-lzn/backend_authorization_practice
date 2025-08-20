const bcrypt = require("bcryptjs");

class User {
  constructor(data) {
    this.id = data.id || this.generateId();
    this.fullName = data.fullName;
    this.dateOfBirth = data.dateOfBirth;
    this.email = data.email;
    this.password = data.password;
    this.role = data.role || "user";
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
  }

  generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 12);
    }
  }

  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
  }

  toJSON() {
    const user = { ...this };
    delete user.password;
    return user;
  }

  toPublicJSON() {
    return {
      id: this.id,
      fullName: this.fullName,
      email: this.email,
      role: this.role,
      isActive: this.isActive,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

module.exports = User;
