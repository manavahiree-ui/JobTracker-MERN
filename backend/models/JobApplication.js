const mongoose = require("mongoose");

// 1. Define the structure and validation rules (similar to a JPA @Entity class in Java)
const jobApplicationSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true // Automatically removes accidental leading/trailing spaces
        },
        jobTitle: {
            type: String,
            required: [true, "Job title is required"],
            trim: true
        },
        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"], // Only these 4 values are allowed
            default: "Applied"
        },
        appliedDate: {
            type: Date,
            default: Date.now // Defaults to today's date if not provided
        },
        jobLocation: {
            type: String,
            trim: true,
            default: "Remote"
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        // Automatically creates 'createdAt' and 'updatedAt' timestamps for every record
        timestamps: true
    }
);

// 2. Export the Model (MongoDB will automatically create a collection named 'jobapplications')
module.exports = mongoose.model("JobApplication", jobApplicationSchema);
