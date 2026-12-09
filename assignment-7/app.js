// Node.js File System (fs) & Path (path) Module Demo

const fs = require("fs");
const path = require("path");

// ---------------- Step 1: Build Portable File Path ----------------
const filePath = path.join(__dirname, "data", "student.txt");

// ---------------- Step 2: Read File Asynchronously ----------------
fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
        console.error("Error reading file:", err.message);
        return;
    }

    console.log("========== Student Details ==========");
    console.log(data.trim());

    console.log("\n=========== File Metadata ===========");
    console.log("File Name      :", path.basename(filePath));
    console.log("Directory      :", path.dirname(filePath));
    console.log("File Extension :", path.extname(filePath));
    console.log("Absolute Path  :", path.resolve(filePath));
});
