import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";

function Favorites() {
    const [savedJobs, setSavedJobs] = useState([]);

    useEffect(() => {
        const stored = localStorage.getItem('favorites');
        setSavedJobs(stored ? JSON.parse(stored) : []);
    }, []);

    const removeFromFavorites = (jobId) => {
        const updatedFavorites = savedJobs.filter(job => job.job_id !== jobId);
        setSavedJobs(updatedFavorites);
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    };

    return (
        <div className="favorites-container">
            <h2>Saved Jobs ({savedJobs.length})</h2>
            {savedJobs.length === 0 ? (
                <div className="empty-favorites">
                    <p>No saved jobs yet.</p>
                    <p>Click the "Save" button on any job to add it here.</p>
                </div>
            ) : (
                <div className="favorites-list">
                    {savedJobs.map(job => (
                        <div key={job.job_id} className="favorite-item">
                            <JobCard job={job} />
                            <button 
                                onClick={() => removeFromFavorites(job.job_id)}
                                className="remove-btn"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;