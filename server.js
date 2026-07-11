require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const surveyRoutes = require("./routes/survey");
const contactRoutes = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors({ origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes first (before static files)
app.use("/api/survey", surveyRoutes);
app.use("/api/contact", contactRoutes);

// Serve frontend HTML / images from project root
app.use(express.static(path.join(__dirname)));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

async function startServer() {
  if (!MONGODB_URI || MONGODB_URI.includes("username:password")) {
    console.warn(
      "\n⚠️  Update MONGODB_URI in your .env file with your real MongoDB connection string.\n"
    );
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    console.error("Fix MONGODB_URI in .env, then restart the server.");
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`   Home:    http://localhost:${PORT}/index.html`);
    console.log(`   Survey:  http://localhost:${PORT}/form.html`);
    console.log(`   Contact: http://localhost:${PORT}/contact.html`);
  });
}

startServer();
