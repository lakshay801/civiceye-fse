const express = require("express");
const router = express.Router();

const {
    createIssue,
    getIssues,
    deleteIssue,
    updateIssue
} = require("../controllers/issueController");

const upload = require("../config/multer");
const { protect } = require("../middlewares/authMiddleware"); // ✅ FIXED

// PUBLIC ROUTE
router.get("/", getIssues);

// PROTECTED ROUTES
router.post("/", protect, upload.single("image"), createIssue);
router.delete("/:id", protect, deleteIssue);
router.patch("/:id", protect, updateIssue);

module.exports = router;