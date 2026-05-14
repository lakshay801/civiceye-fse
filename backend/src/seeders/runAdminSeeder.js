require("dotenv").config();

const mongoose = require("mongoose");

const connectDB = require("../config/db");
const seedFirstAdmin = require("./adminSeeder");

const run = async () => {
    try {
        await connectDB();
        await seedFirstAdmin();
    } catch (error) {
        console.log("ADMIN SEED ERROR:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

run();
