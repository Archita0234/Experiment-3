const express = require("express");
const jwt     = require("jsonwebtoken");
const cors    = require("cors");

const app    = express();
const SECRET = "mysecretkey123";

app.use(cors());
app.use(express.json());

// Morgan-style request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(
      `${req.method} ${req.path} HTTP/1.1\n` +
      `  "${JSON.stringify(res.locals.body || {})}"\n` +
      `  ${res.statusCode}`
    );
  });
  next();
});

// Hardcoded users for demo
const USERS = [
  { id: 1, username: "admin", password: "admin123", role: "admin" },
  { id: 2, username: "user",  password: "user123",  role: "user"  },
];

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const header = req.headers["authorization"];
  if (!header) {
    res.locals.body = { error: "Missing token" };
    return res.status(401).json({ error: "Missing token" });
  }
  const token = header.split(" ")[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.locals.body = { error: "Invalid token" };
    return res.status(403).json({ error: "Invalid token" });
  }
};

// POST /api/login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    res.locals.body = { error: "Invalid credentials" };
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );
  const body = { token, user: { id: user.id, username: user.username, role: user.role } };
  res.locals.body = body;
  res.json(body);
});

// GET /api/protected
app.get("/api/protected", verifyToken, (req, res) => {
  const body = {
    message: `Welcome ${req.user.username}`,
    user: { id: req.user.id, username: req.user.username },
  };
  res.locals.body = body;
  res.json(body);
});

// GET /api/admin
app.get("/api/admin", verifyToken, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access only" });
  }
  res.json({ message: "Admin panel data", users: USERS.map(u => ({ id: u.id, username: u.username, role: u.role })) });
});

app.listen(3001, () => console.log("Server on http://localhost:3001"));