const http = require("http");

let students = [{ id: 1, name: "Aarav", age: 20 }];

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const valid =
          data && typeof data.name === "string" && data.name.trim() &&
          Number.isInteger(data.age) && data.age > 0;
        valid ? resolve(data) : reject(new Error("name and a valid age are required"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const match = url.match(/^\/students\/(\d+)$/);
  const id = match ? Number(match[1]) : null;

  try {
    if (method === "GET" && url === "/students") {
      return send(res, 200, students);
    }

    if (method === "POST" && url === "/students") {
      const { name, age } = await readBody(req);
      const student = { id: Date.now(), name, age };
      students.push(student);
      return send(res, 201, student);
    }

    if (method === "PUT" && match) {
      const { name, age } = await readBody(req);
      const student = students.find((s) => s.id === id);
      if (!student) return send(res, 404, { message: "Student not found" });
      Object.assign(student, { name, age });
      return send(res, 200, student);
    }

    if (method === "DELETE" && match) {
      const index = students.findIndex((s) => s.id === id);
      if (index === -1) return send(res, 404, { message: "Student not found" });
      students.splice(index, 1);
      return send(res, 200, { message: "Student deleted" });
    }

    send(res, 404, { message: "Route not found" });
  } catch (error) {
    send(res, 400, { message: error.message });
  }
});

server.listen(3000, () => console.log("Server running at http://localhost:3000"));