import { useNavigate } from 'react-router-dom';
import "../styles/JobCard.css";

function JobCard({ job }) {
    const navigate = useNavigate();

    const saveToFavorites = () => {
        const stored = localStorage.getItem('favorites');
        const favorites = stored ? JSON.parse(stored) : [];
        const exists = favorites.find(j => j.job_id === job.job_id);
        if (!exists) {
            favorites.push(job);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            alert('Job saved to favorites!');
        } else {
            alert('Job already in favorites!');
        }
    };

    const handleViewDetails = () => {
        // Navigate with job data in state to avoid API call in JobDetails
        navigate(`/job/${job.job_id}`, { state: { job } });
    };

    return (
        <div className="job-card">
            {job.employer_logo && (
                <img 
                    src={job.employer_logo} 
                    alt={`${job.employer_name} logo`}
                    className="company-logo-small"
                />
            )}
            <h3>{job.job_title}</h3>
            <p><strong>{job.employer_name}</strong></p>
            <p>{job.job_location} - {job.job_employment_type}</p>
            {job.job_min_salary && job.job_max_salary && (
                <p className="salary">
                    ${job.job_min_salary.toLocaleString()} - ${job.job_max_salary.toLocaleString()} per {job.job_salary_period}
                </p>
            )}
            <p className="posted-date">{job.job_posted_at}</p>
            
            <div className="job-card-actions">
                <button onClick={handleViewDetails} className="view-details-btn">
                    View Details
                </button>
                <button onClick={saveToFavorites} className="save-btn">
                    Save
                </button>
            </div>
        </div>
    );
}

export default JobCard;