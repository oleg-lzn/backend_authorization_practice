const { spawn } = require("child_process");
const { testAPI } = require("./test-api");

console.log("🚀 Starting User Management Service Demo...\n");

// Start the server
const server = spawn("node", ["server.js"], {
  stdio: "pipe",
  detached: false,
});

server.stdout.on("data", (data) => {
  const output = data.toString();
  console.log(output);

  // Check if server is ready
  if (output.includes("Server is running on port 3000")) {
    console.log("\n⏳ Waiting 2 seconds for server to fully initialize...\n");

    setTimeout(async () => {
      try {
        await testAPI();
        console.log("\n✅ Demo completed successfully!");
        process.exit(0);
      } catch (error) {
        console.error("❌ Demo failed:", error.message);
        process.exit(1);
      }
    }, 2000);
  }
});

server.stderr.on("data", (data) => {
  console.error("Server Error:", data.toString());
});

server.on("close", (code) => {
  console.log(`Server process exited with code ${code}`);
});

// Handle process termination
process.on("SIGINT", () => {
  console.log("\n🛑 Shutting down demo...");
  server.kill("SIGINT");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("\n🛑 Shutting down demo...");
  server.kill("SIGTERM");
  process.exit(0);
});
