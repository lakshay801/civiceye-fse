const Issue = require("../models/issueModel");


// CREATE ISSUE
exports.createIssue = async (req, res) => {
    try {
        const { title, description, category } = req.body;

        // 🔴 VALIDATION
        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        const issue = await Issue.create({
            title,
            description,
            category,
            image: req.file?.path,
            user: req.user?.id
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


// GET ALL ISSUES
exports.getIssues = async (req, res) => {
    try {
        const issues = await Issue.find().populate("user", "name email");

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


// DELETE ISSUE
exports.deleteIssue = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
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


// UPDATE ISSUE
exports.updateIssue = async (req, res) => {
    try {
        const { title, description, status, category } = req.body;

        // 🔴 VALIDATION
        if (!title && !description && !status && !category) {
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

        const updated = await Issue.findByIdAndUpdate(
            req.params.id,
            { title, description, status, category },
            { new: true }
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