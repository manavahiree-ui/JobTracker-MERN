// 1. Import required packages (similar to Java imports)
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Loads variables from the .env file

// NEW: Import our job application routes
const jobRoutes = require("./routes/jobRoutes");

// 2. Initialize the Express application
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Middleware (runs before every request, like Spring Filters/Interceptors)
app.use(cors()); // Allows the React frontend to talk to this backend
app.use(express.json()); // Lets Express read JSON data sent in request bodies

// 4. Health-check route (just like @GetMapping("/") in Spring Boot)
app.get("/", (request, response) => {
    response.send("JobTrack API is running!");
});

// NEW: Mount all job routes under "/api/jobs" (like @RequestMapping("/api/jobs") in Spring Boot)
app.use("/api/jobs", jobRoutes);

// 5. Connect to MongoDB and start the server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message);
        process.exit(1); // Stop the app if the database connection fails
    }
}

startServer();
