const { writeFile, readFile, appendFile, unlink } = require("fs/promises");

const fileName = "notes.txt";

async function fileCrud() {
  try {
    // Create
    await writeFile(fileName, "FSD Workshop-I\n");
    console.log("File created.");

    // Read
    console.log("Original content:");
    console.log(await readFile(fileName, "utf8"));

    // Update
    await appendFile(fileName, "Learning Node.js file system module.\n");
    console.log("Updated content:");
    console.log(await readFile(fileName, "utf8"));

    // Delete
    await unlink(fileName);
    console.log("File deleted.");
  } catch (error) {
    console.error("File operation failed:", error.message);
  }
}

fileCrud();