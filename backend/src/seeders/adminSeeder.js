const bcrypt = require("bcryptjs");

const User = require("../models/userModel");

const EXAMPLE_ADMIN_PASSWORD = "change-this-admin-password";

const seedFirstAdmin = async () => {
    const existingAdmin = await User.findOne({ role: "ADMIN" });

    if (existingAdmin) {
        console.log("Admin seed skipped: admin already exists");
        return;
    }

    const name = process.env.FIRST_ADMIN_NAME?.trim();
    const email = process.env.FIRST_ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.FIRST_ADMIN_PASSWORD;

    if (!name || !email || !password) {
        throw new Error(
            "No admin exists. Set FIRST_ADMIN_NAME, FIRST_ADMIN_EMAIL, and FIRST_ADMIN_PASSWORD to seed the first admin."
        );
    }

    if (password.length < 6) {
        throw new Error("FIRST_ADMIN_PASSWORD must be at least 6 characters");
    }

    if (password === EXAMPLE_ADMIN_PASSWORD) {
        throw new Error("Update FIRST_ADMIN_PASSWORD from its example value");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        existingUser.name = name;
        existingUser.password = hashedPassword;
        existingUser.role = "ADMIN";
        await existingUser.save();

        console.log(`First admin promoted from existing user: ${email}`);
        return;
    }

    await User.create({
        name,
        email,
        password: hashedPassword,
        role: "ADMIN"
    });

    console.log(`First admin seeded: ${email}`);
};

module.exports = seedFirstAdmin;
