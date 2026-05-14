const Issue = require("../models/issueModel");
const {
    buildAddress,
    buildIssueUpdates,
    canManageIssue
} = require("../utils/issueHelpers");

const ISSUE_STATUSES = ["Not Addressed", "Assigned", "In Progress", "Resolved"];

exports.createIssue = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const address = buildAddress(req.body);

        if (!title || !description || !address.fullAddress) {
            return res.status(400).json({
                success: false,
                message: "Title, description, and address/location are required"
            });
        }

        const issue = await Issue.create({
            title: title.trim(),
            description: description.trim(),
            location: address.fullAddress,
            address,
            category,
            image: req.file?.path,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Issue created successfully",
            data: issue
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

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

exports.deleteIssue = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        if (!canManageIssue(issue, req.user)) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own issues"
            });
        }

        await Issue.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Issue deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

exports.updateIssue = async (req, res) => {
    try {
        const { title, description, location, address, status, category } = req.body;
        const nextAddress = location || address ? buildAddress(req.body) : undefined;

        if (!title && !description && !location && !address && !status && !category) {
            return res.status(400).json({
                success: false,
                message: "At least one field is required to update"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        if (!canManageIssue(issue, req.user)) {
            return res.status(403).json({
                success: false,
                message: "You can only update your own issues"
            });
        }

        if (nextAddress && !nextAddress.fullAddress) {
            return res.status(400).json({
                success: false,
                message: "Address/location cannot be empty"
            });
        }

        if (status && !ISSUE_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid issue status"
            });
        }

        if (status && req.user.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Admin access only"
            });
        }

        const updated = await Issue.findByIdAndUpdate(
            req.params.id,
            buildIssueUpdates({ title, description, nextAddress, status, category }),
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Issue updated successfully",
            data: updated
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};
