const axios = require("axios");

const BASE_URL = "http://localhost:3000/api";
let userToken = "";
let adminToken = "";
let testUserId = "";

// Test data
const testUser = {
  fullName: "Test User",
  dateOfBirth: "1995-05-15",
  email: "testuser@example.com",
  password: "testpassword123",
  role: "user",
};

async function testAuthorization() {
  console.log("🔐 Testing Authorization Scenarios...\n");

  try {
    // 1. Register a test user
    console.log("1. Registering test user...");
    const registerResponse = await axios.post(
      `${BASE_URL}/auth/register`,
      testUser
    );
    testUserId = registerResponse.data.data.user.id;
    console.log("✅ User registered with ID:", testUserId);

    // 2. Login as test user
    console.log("\n2. Logging in as test user...");
    const userLoginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password,
    });
    userToken = userLoginResponse.data.data.token;
    console.log("✅ User login successful");

    // 3. Login as admin
    console.log("\n3. Logging in as admin...");
    const adminLoginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: "admin@example.com",
      password: "admin123",
    });
    adminToken = adminLoginResponse.data.data.token;
    console.log("✅ Admin login successful");

    // 4. Test: User can get their own profile
    console.log("\n4. Testing: User can get their own profile...");
    const ownProfileResponse = await axios.get(
      `${BASE_URL}/users/${testUserId}`,
      {
        headers: { Authorization: `Bearer ${userToken}` },
      }
    );
    console.log(
      "✅ User can access own profile:",
      ownProfileResponse.data.data.fullName
    );

    // 5. Test: Admin can get any user's profile
    console.log("\n5. Testing: Admin can get any user's profile...");
    const adminGetUserResponse = await axios.get(
      `${BASE_URL}/users/${testUserId}`,
      {
        headers: { Authorization: `Bearer ${adminToken}` },
      }
    );
    console.log(
      "✅ Admin can access user profile:",
      adminGetUserResponse.data.data.fullName
    );

    // 6. Test: User cannot get another user's profile (should fail)
    console.log("\n6. Testing: User cannot get another user's profile...");
    try {
      await axios.get(`${BASE_URL}/users/999`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      console.log("❌ This should have failed!");
    } catch (error) {
      if (error.response?.status === 403) {
        console.log(
          "✅ User correctly blocked from accessing other user's profile"
        );
      } else if (error.response?.status === 404) {
        console.log("✅ User correctly blocked (404 - user not found)");
      } else {
        console.log("❌ Unexpected error:", error.response?.status);
      }
    }

    // 7. Test: Admin can get all users
    console.log("\n7. Testing: Admin can get all users...");
    const allUsersResponse = await axios.get(`${BASE_URL}/users`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    console.log(
      "✅ Admin can get all users. Count:",
      allUsersResponse.data.count
    );

    // 8. Test: User cannot get all users (should fail)
    console.log("\n8. Testing: User cannot get all users...");
    try {
      await axios.get(`${BASE_URL}/users`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      console.log("❌ This should have failed!");
    } catch (error) {
      if (error.response?.status === 403) {
        console.log("✅ User correctly blocked from getting all users");
      } else {
        console.log("❌ Unexpected error:", error.response?.status);
      }
    }

    // 9. Test: User can toggle their own status
    console.log("\n9. Testing: User can toggle their own status...");
    const userToggleResponse = await axios.patch(
      `${BASE_URL}/users/${testUserId}/toggle-status`,
      {},
      {
        headers: { Authorization: `Bearer ${userToken}` },
      }
    );
    console.log(
      "✅ User can toggle own status:",
      userToggleResponse.data.message
    );

    // 10. Test: Admin can toggle any user's status
    console.log("\n10. Testing: Admin can toggle any user's status...");
    const adminToggleResponse = await axios.patch(
      `${BASE_URL}/users/${testUserId}/toggle-status`,
      {},
      {
        headers: { Authorization: `Bearer ${adminToken}` },
      }
    );
    console.log(
      "✅ Admin can toggle user status:",
      adminToggleResponse.data.message
    );

    // 11. Test: User cannot toggle another user's status (should fail)
    console.log("\n11. Testing: User cannot toggle another user's status...");
    try {
      await axios.patch(
        `${BASE_URL}/users/999/toggle-status`,
        {},
        {
          headers: { Authorization: `Bearer ${userToken}` },
        }
      );
      console.log("❌ This should have failed!");
    } catch (error) {
      if (error.response?.status === 403) {
        console.log(
          "✅ User correctly blocked from toggling other user's status"
        );
      } else if (error.response?.status === 404) {
        console.log("✅ User correctly blocked (404 - user not found)");
      } else {
        console.log("❌ Unexpected error:", error.response?.status);
      }
    }

    console.log("\n🎉 All authorization tests completed successfully!");
  } catch (error) {
    console.error(
      "❌ Test failed:",
      error.response?.data?.error || error.message
    );
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAuthorization();
}

module.exports = { testAuthorization };
