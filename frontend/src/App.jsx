import { useState, useEffect } from "react";
import {
    getAllJobs,
    getJobStats,
    createJob,
    updateJob,
    deleteJob
} from "./api/jobApi";
import "./App.css";

function App() {
    // 1. State variables (React automatically re-renders the UI whenever state updates)
    const [jobs, setJobs] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        applied: 0,
        interview: 0,
        selected: 0,
        rejected: 0
    });

    // Search and filter controls
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    // Form fields (used for both Adding a new job and Editing an existing job)
    const [companyName, setCompanyName] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [status, setStatus] = useState("Applied");
    const [jobLocation, setJobLocation] = useState("");
    const [notes, setNotes] = useState("");

    // Tracks which job is currently being edited (null = Add mode)
    const [editingJobId, setEditingJobId] = useState(null);

    // Loading and feedback messages
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // 2. Fetch both job list and dashboard statistics from the backend
    async function loadDashboardData() {
        try {
            setLoading(true);
            setErrorMessage("");
            const [jobsData, statsData] = await Promise.all([
                getAllJobs(searchText, statusFilter),
                getJobStats()
            ]);
            setJobs(jobsData);
            setStats(statsData);
        } catch (error) {
            setErrorMessage("Could not load data from server. Make sure the backend is running on port 5000.");
        } finally {
            setLoading(false);
        }
    }

    // Runs automatically on initial page load AND whenever searchText or statusFilter changes
    useEffect(() => {
        loadDashboardData();
    }, [searchText, statusFilter]);

    // 3. Reset form inputs back to default empty state
    function resetForm() {
        setCompanyName("");
        setJobTitle("");
        setStatus("Applied");
        setJobLocation("");
        setNotes("");
        setEditingJobId(null);
    }

    // 4. Handle form submission (Creates new job OR Updates existing job)
    async function handleFormSubmit(event) {
        event.preventDefault(); // Prevents the browser from reloading the page

        if (!companyName.trim() || !jobTitle.trim()) {
            setErrorMessage("Company Name and Job Title are required.");
            return;
        }

        const jobPayload = {
            companyName: companyName.trim(),
            jobTitle: jobTitle.trim(),
            status,
            jobLocation: jobLocation.trim() || "Remote",
            notes: notes.trim()
        };

        try {
            setErrorMessage("");
            if (editingJobId) {
                await updateJob(editingJobId, jobPayload);
            } else {
                await createJob(jobPayload);
            }
            resetForm();
            await loadDashboardData(); // Refresh table & stats immediately
        } catch (error) {
            setErrorMessage(error.response?.data?.message || "Failed to save job application.");
        }
    }

    // 5. Populate the form with a job's existing details when clicking "Edit"
    function handleEditClick(job) {
        setEditingJobId(job._id);
        setCompanyName(job.companyName);
        setJobTitle(job.jobTitle);
        setStatus(job.status);
        setJobLocation(job.jobLocation || "");
        setNotes(job.notes || "");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // 6. Delete a job application after user confirmation
    async function handleDeleteClick(jobId, company) {
        const confirmed = window.confirm(`Are you sure you want to delete the application for ${company}?`);
        if (!confirmed) return;

        try {
            setErrorMessage("");
            await deleteJob(jobId);
            if (editingJobId === jobId) {
                resetForm();
            }
            await loadDashboardData();
        } catch (error) {
            setErrorMessage("Failed to delete job application.");
        }
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>JobTrack</h1>
                <p>Job Application Management System</p>
            </header>

            {/* Error Banner */}
            {errorMessage && <div className="error-banner">{errorMessage}</div>}

            {/* Dashboard Statistics Cards */}
            <section className="stats-grid">
                <div className="stat-card total">
                    <span className="stat-number">{stats.total}</span>
                    <span className="stat-label">Total Applications</span>
                </div>
                <div className="stat-card applied">
                    <span className="stat-number">{stats.applied}</span>
                    <span className="stat-label">Applied</span>
                </div>
                <div className="stat-card interview">
                    <span className="stat-number">{stats.interview}</span>
                    <span className="stat-label">Interviews</span>
                </div>
                <div className="stat-card selected">
                    <span className="stat-number">{stats.selected}</span>
                    <span className="stat-label">Selected</span>
                </div>
                <div className="stat-card rejected">
                    <span className="stat-number">{stats.rejected}</span>
                    <span className="stat-label">Rejected</span>
                </div>
            </section>

            {/* Add / Edit Application Form */}
            <section className="card form-section">
                <h2>{editingJobId ? "Edit Job Application" : "Add New Job Application"}</h2>
                <form onSubmit={handleFormSubmit} className="job-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Company Name *</label>
                            <input
                                type="text"
                                placeholder="e.g., Frigga Cloud"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Job Title *</label>
                            <input
                                type="text"
                                placeholder="e.g., Software Developer Intern"
                                value={jobTitle}
                                onChange={(e) => setJobTitle(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Application Status</label>
                            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="Applied">Applied</option>
                                <option value="Interview">Interview</option>
                                <option value="Selected">Selected</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Location</label>
                            <input
                                type="text"
                                placeholder="e.g., Remote, Pune, Bengaluru"
                                value={jobLocation}
                                onChange={(e) => setJobLocation(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Notes (Optional)</label>
                        <input
                            type="text"
                            placeholder="e.g., Referral from LinkedIn, Technical round on Friday"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            {editingJobId ? "Update Application" : "Add Application"}
                        </button>
                        {editingJobId && (
                            <button type="button" onClick={resetForm} className="btn btn-secondary">
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </section>

            {/* Search & Status Filter Controls */}
            <section className="card list-section">
                <div className="list-header">
                    <h2>Your Applications ({jobs.length})</h2>
                    <div className="filter-controls">
                        <input
                            type="text"
                            placeholder="Search company or job title..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="search-input"
                        />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="filter-select"
                        >
                            <option value="All">All Statuses</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                {/* Applications Table */}
                {loading ? (
                    <p className="info-text">Loading applications...</p>
                ) : jobs.length === 0 ? (
                    <p className="info-text">No job applications found. Add one above!</p>
                ) : (
                    <div className="table-wrapper">
                        <table className="jobs-table">
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Job Title</th>
                                    <th>Location</th>
                                    <th>Status</th>
                                    <th>Applied Date</th>
                                    <th>Notes</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {jobs.map((job) => (
                                    <tr key={job._id}>
                                        <td className="bold-cell">{job.companyName}</td>
                                        <td>{job.jobTitle}</td>
                                        <td>{job.jobLocation || "Remote"}</td>
                                        <td>
                                            <span className={`badge badge-${job.status.toLowerCase()}`}>
                                                {job.status}
                                            </span>
                                        </td>
                                        <td>{new Date(job.appliedDate).toLocaleDateString()}</td>
                                        <td className="notes-cell">{job.notes || "-"}</td>
                                        <td className="actions-cell">
                                            <button
                                                onClick={() => handleEditClick(job)}
                                                className="btn-small btn-edit"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(job._id, job.companyName)}
                                                className="btn-small btn-delete"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default App;
