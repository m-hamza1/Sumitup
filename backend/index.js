const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Simple in-memory status store for video processing
const statusStore = {};

// Auth routes (mocked)
app.post("/auth/register", (req, res) => {
  return res.status(201).json({ message: "registered" });
});
app.post("/auth/login", (req, res) => {
  return res.json({ token: "mock-token" });
});
app.post("/auth/forgot-password", (req, res) => {
  return res.json({ message: "reset email sent (mock)" });
});
app.post("/auth/reset-password", (req, res) => {
  return res.json({ message: "password reset (mock)" });
});

// Upload endpoint
app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "no file" });
  return res.json({ filename: req.file.filename });
});

// Start processing (mock)
app.post("/api/process/:filename", (req, res) => {
  const { filename } = req.params;
  statusStore[filename] = { status: "processing", progress: 0 };
  // fake progress
  const interval = setInterval(() => {
    if (!statusStore[filename]) return clearInterval(interval);
    statusStore[filename].progress += 20;
    if (statusStore[filename].progress >= 100) {
      statusStore[filename].status = "done";
      statusStore[filename].progress = 100;
      clearInterval(interval);
    }
  }, 1000);
  return res.json({ message: "processing started" });
});

app.get("/api/video_status", (req, res) => {
  const filename = req.query.filename;
  const s = statusStore[filename] || { status: "unknown", progress: 0 };
  return res.json(s);
});

app.post("/api/cancel/:filename", (req, res) => {
  const { filename } = req.params;
  if (statusStore[filename]) {
    statusStore[filename].status = "cancelled";
  }
  return res.json({ message: "cancelled" });
});

app.get("/api/transcript", (req, res) => {
  const filename = req.query.filename;
  // return a mocked transcript
  return res.json({ filename, transcript: "This is a mock transcript for " + filename });
});

// Serve uploaded files
app.use("/uploads", express.static(uploadsDir));

// Silence favicon requests (prevents 404 in browser console)
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Root route to avoid "Cannot GET /" in browser
app.get("/", (req, res) => {
  res.send("Mock backend running — use /api/* or /auth/* endpoints");
});

app.listen(PORT, () => console.log(`Mock backend listening on http://localhost:${PORT}`));
