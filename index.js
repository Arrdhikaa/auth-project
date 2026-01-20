const { login } = require("./service/authService");
const {
  getAllLoginHistory,
  getHistoryByUsername,
  getHistoryByStatus
} = require("./service/historyService");

console.log("=== TEST LOGIN ===");
console.log(login("dika", "123"));
console.log(login("dika", "salah"));
console.log(login("dika", "salah"));
console.log(login("dika", "salah"));
console.log(login("dika", "123"));

console.log("\n=== LOGIN HISTORY ===");
console.log(getAllLoginHistory());

console.log("\n=== HISTORY BY USERNAME ===");
console.log(getHistoryByUsername("dika"));

console.log("\n=== HISTORY SUCCESS ===");
console.log(getHistoryByStatus(true));

console.log("\n=== HISTORY FAILED ===");
console.log(getHistoryByStatus(false));