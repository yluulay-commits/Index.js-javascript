);
console.error("ERROR: Invalid input"); 

// Background color 
console.log("\x1b[44m%s\x1b[0m", "BLUE background message"); // Terminal String Styling & Logging Practice

console.log("Welcome to the Terminal Styling Assignment");

// Styling using ANSI codes
consloe.log("\x1b[32m%s\x1b[0m","SUCCESS:Program started successfully");
consloe.log("\x1b[33m%s\x1b[0m", "WARNING: Low disk space");
console.log("\x1b[31m%s\x1b[0m", "ERROR: Failed to load file");

// Bold text
console.info("INFO: User logged in");
console.warn("WARNING: Password is weak"