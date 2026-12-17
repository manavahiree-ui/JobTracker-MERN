const express = require("express");
const router = express.Router();
const JobApplication = require("../models/JobApplication");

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

router.get("/", async (request, response) => 
    {
    try {
        const { search, status } = request.query;
        const filterQuery = {};

        if (status && status !== "All") {
            filterQuery.status = status;
        }

        if (search && search.trim() !== "") 
        {
            const searchRegex = new RegExp(search.trim(), "i");
            filterQuery.$or =
            [
                { companyName: searchRegex },
                { jobTitle: searchRegex }
            ];
        }
        
        const applications = await JobApplication.find(filterQuery).sort({ createdAt: -1 });
        response.status(200).json(applications);
    }catch (error) 
    {
        response.status(500).json({ message: "Failed to fetch job applications", error: error.message });
    }
});

router.post("/", async (request, response) => {
    try {
        const newApplication = new JobApplication(request.body);
        const savedApplication = await newApplication.save();

        response.status(201).json(savedApplication);
    } catch (error) {
        
        response.status(400).json({ message: "Invalid job application data", error: error.message });
    }
});

router.put("/:id", async (request, response) => {
    try {
        const updatedApplication = await JobApplication.findByIdAndUpdate(
            request.params.id,
            request.body,
            {
                new: true,
                runValidators: true 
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
