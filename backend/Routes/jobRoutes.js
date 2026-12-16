const express = require("express");
const router = express.Router();
const JobApplication = require("../models/JobApplication");

// 1. GET DASHBOARD STATISTICS
// Route: GET /api/jobs/stats
// Equivalent to running COUNT queries grouped by status in SQL
router.get("/stats", async (request, response) => {
    try {
        const total = await JobApplication.countDocuments();
        const applied = await JobApplication.countDocuments({ status: "Applied" });
        const interview = await JobApplication.countDocuments({ status: "Interview" });
        const selected = await JobApplication.countDocuments({ status: "Selected" });
        const rejected = await JobApplication.countDocuments({ status: "Rejected" });

        response.status(200).json({
            total,
            applied,
            interview,
            selected,
            rejected
        });
    } catch (error) {
        response.status(500).json({ message: "Failed to fetch dashboard statistics", error: error.message });
    }
});

// 2. GET ALL JOB APPLICATIONS (with optional Search & Status Filter)
// Route: GET /api/jobs?search=google&status=Interview
// Equivalent to: SELECT * FROM job_applications WHERE status = ? AND (company LIKE ? OR title LIKE ?)
router.get("/", async (request, response) => {
    try {
        const { search, status } = request.query;
        const filterQuery = {};

        // Filter by status if provided and not "All"
        if (status && status !== "All") {
            filterQuery.status = status;
        }

        // Case-insensitive search across companyName or jobTitle
        if (search && search.trim() !== "") {
            const searchRegex = new RegExp(search.trim(), "i");
            filterQuery.$or = [
                { companyName: searchRegex },
                { jobTitle: searchRegex }
            ];
        }

        // Sort newest applications first
        const applications = await JobApplication.find(filterQuery).sort({ createdAt: -1 });
        response.status(200).json(applications);
    } catch (error) {
        response.status(500).json({ message: "Failed to fetch job applications", error: error.message });
    }
});

// 3. CREATE A NEW JOB APPLICATION
// Route: POST /api/jobs
// Equivalent to: INSERT INTO job_applications (...) VALUES (...)
router.post("/", async (request, response) => {
    try {
        const newApplication = new JobApplication(request.body);
        const savedApplication = await newApplication.save();

        response.status(201).json(savedApplication);
    } catch (error) {
        // 400 Bad Request when Mongoose validation fails (e.g., missing companyName)
        response.status(400).json({ message: "Invalid job application data", error: error.message });
    }
});

// 4. UPDATE AN EXISTING JOB APPLICATION
// Route: PUT /api/jobs/:id
// Equivalent to: UPDATE job_applications SET ... WHERE id = ?
router.put("/:id", async (request, response) => {
    try {
        const updatedApplication = await JobApplication.findByIdAndUpdate(
            request.params.id,
            request.body,
            {
                new: true, // Return the updated document instead of the old one
                runValidators: true // Enforce schema rules (like valid status enum) on updates too
            }
        );

        if (!updatedApplication) {
            return response.status(404).json({ message: "Job application not found" });
        }

        response.status(200).json(updatedApplication);
    } catch (error) {
        response.status(400).json({ message: "Failed to update job application", error: error.message });
    }
});

// 5. DELETE A JOB APPLICATION
// Route: DELETE /api/jobs/:id
// Equivalent to: DELETE FROM job_applications WHERE id = ?
router.delete("/:id", async (request, response) => {
    try {
        const deletedApplication = await JobApplication.findByIdAndDelete(request.params.id);

        if (!deletedApplication) {
            return response.status(404).json({ message: "Job application not found" });
        }

        response.status(200).json({ message: "Job application deleted successfully" });
    } catch (error) {
        response.status(400).json({ message: "Failed to delete job application", error: error.message });
    }
});

module.exports = router;
