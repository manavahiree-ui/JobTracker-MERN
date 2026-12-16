import axios from "axios";

// Base URL of our Express backend server
const API_BASE_URL = "http://localhost:5000/api/jobs";

// 1. Fetch all job applications (supports optional search text & status filter)
export async function getAllJobs(search = "", status = "All") {
    const response = await axios.get(API_BASE_URL, {
        params: { search, status }
    });
    return response.data;
}

// 2. Fetch dashboard summary counts (total, applied, interview, selected, rejected)
export async function getJobStats() {
    const response = await axios.get(`${API_BASE_URL}/stats`);
    return response.data;
}

// 3. Add a new job application
export async function createJob(jobData) {
    const response = await axios.post(API_BASE_URL, jobData);
    return response.data;
}

// 4. Update an existing job application by its MongoDB _id
export async function updateJob(jobId, updatedData) {
    const response = await axios.put(`${API_BASE_URL}/${jobId}`, updatedData);
    return response.data;
}

// 5. Delete a job application by its MongoDB _id
export async function deleteJob(jobId) {
    const response = await axios.delete(`${API_BASE_URL}/${jobId}`);
    return response.data;
}
