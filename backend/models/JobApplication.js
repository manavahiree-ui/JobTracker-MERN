const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true 
        },
        jobTitle: {
            type: String,
            required: [true, "Job title is required"],
            trim: true
        },
        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"], 
            default: "Applied"
        },
        appliedDate: {
            type: Date,
            default: Date.now 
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
        timestamps: true
    }
);

//Exporting the Model 
module.exports = mongoose.model("JobApplication", jobApplicationSchema);
