require("dotenv").config();
const app = require("./app");
const connectDB = require("./src/config/db.js");
const seedFirstAdmin = require("./src/seeders/adminSeeder");

const startServer = async () => {
    try {
        await connectDB();
        await seedFirstAdmin();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log("SERVER START ERROR:", error.message);
        process.exit(1);
    }
};

startServer();
