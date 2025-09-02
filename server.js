const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config();


// const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";


app.use(cors({
  origin: allowedOrigin , // 👈 allow your Vite frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }))

// server.js
// app.use("/api/auth", require("./routes/auth")); 
// remove the duplicate line


// Mongo
mongoose.connect(process.env.MONGO_URI, { })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error", err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/events", require("./routes/events"));
app.use("/api/ocr", require("./routes/ocr"));        // /api/ocr
app.use("/api/qr", require("./routes/qr"));          // /api/qr-upload
// app.use("/api/records", require("./routes/records")); // /api/records
// app.use("/api/save", require("./routes/save"));
// app.use("/api/history", require("./routes/save"));


app.get("/", (_, res) => res.send("OCR Suite API Running"));

app.listen(PORT, () => console.log(`🚀 Server at http://localhost:${PORT}`));
