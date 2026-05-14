const express = require("express");
const router = express.Router();

const { protect } = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/adminMiddleware");

const {
    getPortalData,
    getIssues,
    getUsers,
    deleteUser,
    updateIssueStatus
} = require("../controllers/adminController");

router.get("/portal", protect, isAdmin, getPortalData);
router.get("/issues", protect, isAdmin, getIssues);
router.get("/users", protect, isAdmin, getUsers);
router.delete("/user/:id", protect, isAdmin, deleteUser);
router.patch("/issue/:id/status", protect, isAdmin, updateIssueStatus);

module.exports = router;
