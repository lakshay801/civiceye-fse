const express = require("express");
const cors = require("cors");
const multer = require("multer");

const issueRoutes = require("./src/routes/issueRoutes");
const authRoutes = require("./src/routes/authRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

const app = express();
const allowedOrigin = process.env.CORS_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/issues", issueRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError || error.message === "Only image uploads are allowed") {
    return res.status(400).json({
      success: false,
      message: error.code === "LIMIT_FILE_SIZE" ? "Image must be 5MB or smaller" : error.message
    });
  }

  next(error);
});

module.exports = app;
