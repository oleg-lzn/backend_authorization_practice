const axios = require("axios");

const BASE_URL = "http://localhost:3000/api";
let authToken = "";

// Test data
const testUser = {
  fullName: "Test User",
  dateOfBirth: "1995-05-15",
  email: "test@example.com",
  password: "testpassword123",
  role: "user",
};

async function testAPI() {
  console.log("🚀 Starting API Tests...\n");

  try {
    // 1. Test registration
    console.log("1. Testing user registration...");
    const registerResponse = await axios.post(
      `${BASE_URL}/auth/register`,
      testUser
    );
    console.log("✅ Registration successful:", registerResponse.data.message);
    console.log("User ID:", registerResponse.data.data.user.id);
    console.log("");

    // 2. Test login
    console.log("2. Testing user login...");
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password,
    });
    authToken = loginResponse.data.data.token;
    console.log("✅ Login successful:", loginResponse.data.message);
    console.log("");

    // 3. Test getting user by ID
    console.log("3. Testing get user by ID...");
    const userId = registerResponse.data.data.user.id;
    const getUserResponse = await axios.get(`${BASE_URL}/users/${userId}`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    console.log("✅ Get user successful:", getUserResponse.data.data.fullName);
    console.log("");

    // 4. Test admin login
    console.log("4. Testing admin login...");
    const adminLoginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: "admin@example.com",
      password: "admin123",
    });
    const adminToken = adminLoginResponse.data.data.token;
    console.log("✅ Admin login successful");
    console.log("");

    // 5. Test getting all users (admin only)
    console.log("5. Testing get all users (admin)...");
    const getAllUsersResponse = await axios.get(`${BASE_URL}/users`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    console.log(
      "✅ Get all users successful. Count:",
      getAllUsersResponse.data.count
    );
    console.log("");

    // 6. Test updating user
    console.log("6. Testing update user...");
    const updateResponse = await axios.put(
      `${BASE_URL}/users/${userId}`,
      {
        fullName: "Updated Test User",
      },
      {
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );
    console.log("✅ Update user successful:", updateResponse.data.message);
    console.log("");

    // 7. Test toggle user status
    console.log("7. Testing toggle user status...");
    const toggleResponse = await axios.patch(
      `${BASE_URL}/users/${userId}/toggle-status`,
      {},
      {
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );
    console.log("✅ Toggle status successful:", toggleResponse.data.message);
    console.log("");

    console.log("🎉 All tests completed successfully!");
  } catch (error) {
    console.error(
      "❌ Test failed:",
      error.response?.data?.error || error.message
    );
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };
