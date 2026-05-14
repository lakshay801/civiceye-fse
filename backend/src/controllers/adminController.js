const User = require("../models/userModel");
const Issue = require("../models/issueModel");

const ISSUE_STATUSES = ["Not Addressed", "Assigned", "In Progress", "Resolved"];

const buildStatusCounts = (issues) =>
    ISSUE_STATUSES.reduce((counts, status) => {
        counts[status] = issues.filter((issue) => {
            const issueStatus = issue.status === "Pending" ? "Not Addressed" : issue.status;
            return issueStatus === status;
        }).length;
        return counts;
    }, {});

// GET ADMIN PORTAL DATA
exports.getPortalData = async (req, res) => {
    try {
        const [users, issues] = await Promise.all([
            User.find().select("-password").sort({ createdAt: -1 }),
            Issue.find().populate("user", "name email").sort({ createdAt: -1 })
        ]);

        res.status(200).json({
            success: true,
            message: "Admin portal data fetched successfully",
            data: {
                admin: {
                    id: req.user._id,
                    name: req.user.name,
                    email: req.user.email,
                    role: req.user.role
                },
                stats: {
                    totalUsers: users.length,
                    totalIssues: issues.length,
                    statusCounts: buildStatusCounts(issues)
                },
                users,
                issues,
                issueStatuses: ISSUE_STATUSES
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

// GET ALL ISSUES FOR ADMIN
exports.getIssues = async (req, res) => {
    try {
        const issues = await Issue.find().populate("user", "name email").sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Issues fetched successfully",
            data: issues
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

// GET ALL USERS
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

// UPDATE ISSUE STATUS
exports.updateIssueStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!ISSUE_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid issue status"
            });
        }

        const issue = await Issue.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate("user", "name email");

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Issue status updated successfully",
            data: issue
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};
