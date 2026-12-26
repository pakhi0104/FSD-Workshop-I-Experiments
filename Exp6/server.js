import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function sendPage(fileName, res) {
  try {
    const filePath = path.join(__dirname, "public", fileName);
    const html = await readFile(filePath, "utf8");
    res.status(200).type("html").send(html);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
}

app.get("/", (req, res) => sendPage("index.html", res));
app.get("/about", (req, res) => sendPage("about.html", res));
app.get("/contact", (req, res) => sendPage("contact.html", res));

// Unknown routes
app.use((req, res) => res.status(404).send("Page not found"));

app.listen(3000, () => console.log("Open http://localhost:3000"));