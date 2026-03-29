const express = require('express');
const cors = require("cors");
const app = express();
const issueRoutes = require("./src/routes/issueRoutes");
const authRoutes = require("./src/routes/authRoutes");


app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/issues", issueRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
