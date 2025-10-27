import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchJobById } from '../services/api';

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [job, setJob] = useState(location.state?.job || null);
  const [loading, setLoading] = useState(!location.state?.job);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadJob = async () => {
      if (!id) {
        setError('No job ID provided');
        setLoading(false);
        return;
      }

      // If job was passed via state, use it (no need to fetch)
      if (location.state?.job) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');
      try {
        const jobData = await fetchJobById(id);
        setJob(jobData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    loadJob();
  }, [id, location.state]);

  const formatSalary = (job) => {
    if (!job?.job_min_salary || !job?.job_max_salary) return 'Salary not specified';
    
    const minSalary = new Intl.NumberFormat('en-US').format(job.job_min_salary);
    const maxSalary = new Intl.NumberFormat('en-US').format(job.job_max_salary);
    const period = job.job_salary_period?.toLowerCase() || 'year';
    
    return `$${minSalary} - $${maxSalary} per ${period}`;
  };

  const getTrustedApplyOptions = (job) => {
    if (!job?.apply_options) return [];
    const trustedPublishers = ['LinkedIn', 'ZipRecruiter', 'Iitjobs', 'Jooble', 'Teal', 'JobLeads'];
    return job.apply_options.filter(opt => 
      trustedPublishers.includes(opt.publisher) && opt.apply_link
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner large"></div>
        <p>Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="error-container">
        <h2>Job Not Found</h2>
        <p className="error-message">{error || "The job you're looking for doesn't exist."}</p>
        <div className="action-buttons">
          <button onClick={() => navigate(-1)} className="back-button">
            Go Back
          </button>
          <button onClick={() => navigate('/')} className="home-button">
            Browse All Jobs
          </button>
        </div>
      </div>
    );
  }

  const trustedApplyOptions = getTrustedApplyOptions(job);
  const primaryApplyLink = trustedApplyOptions[0] || job.job_apply_link;

  return (
    <div className="job-details">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back to Jobs
      </button>

      <div className="job-header">
        <div className="company-info">
          {job.employer_logo && (
            <img 
              src={job.employer_logo} 
              alt={`${job.employer_name} logo`} 
              className="company-logo"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}
          <div className="company-details">
            <h1>{job.job_title}</h1>
            <h2>{job.employer_name}</h2>
            {job.employer_website && (
              <a 
                href={job.employer_website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="company-website"
              >
                Visit Company Website
              </a>
            )}
          </div>
        </div>
        
        <div className="job-meta">
          <div className="meta-item">
            <span className="label">📍 Location:</span>
            <span>{job.job_location || 'Not specified'}</span>
          </div>
          <div className="meta-item">
            <span className="label">🕒 Employment Type:</span>
            <span>{job.job_employment_type || 'Not specified'}</span>
          </div>
          <div className="meta-item">
            <span className="label">📅 Posted:</span>
            <span>{job.job_posted_at || 'Recently'}</span>
          </div>
          {(job.job_min_salary && job.job_max_salary) && (
            <div className="meta-item">
              <span className="label">💰 Salary:</span>
              <span>{formatSalary(job)}</span>
            </div>
          )}
          <div className="meta-item">
            <span className="label">🏠 Remote:</span>
            <span>{job.job_is_remote ? 'Yes' : 'No'}</span>
          </div>
          <div className="meta-item">
            <span className="label">📊 Publisher:</span>
            <span>{job.job_publisher}</span>
          </div>
        </div>
      </div>

      {primaryApplyLink && (
        <div className="primary-apply">
          <a
            href={typeof primaryApplyLink === 'string' ? primaryApplyLink : primaryApplyLink.apply_link}
            target="_blank"
            rel="noopener noreferrer"
            className="apply-button primary"
          >
            Apply Now
            {typeof primaryApplyLink !== 'string' && primaryApplyLink.is_direct && (
              <span className="direct-badge">Direct Apply</span>
            )}
          </a>
        </div>
      )}

      <div className="job-content">
        {job.job_description && (
          <section className="description-section">
            <h3>Job Description</h3>
            <div className="description-content">
              <p>{job.job_description}</p>
            </div>
          </section>
        )}

        {job.job_highlights?.Qualifications && (
          <section className="qualifications-section">
            <h3>Qualifications & Requirements</h3>
            <ul>
              {job.job_highlights.Qualifications.map((qualification, index) => (
                <li key={index}>{qualification}</li>
              ))}
            </ul>
          </section>
        )}

        {job.job_highlights?.Responsibilities && (
          <section className="responsibilities-section">
            <h3>Key Responsibilities</h3>
            <ul>
              {job.job_highlights.Responsibilities.map((responsibility, index) => (
                <li key={index}>{responsibility}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {trustedApplyOptions.length > 1 && (
        <section className="apply-section">
          <h3>Other Apply Options</h3>
          <div className="apply-options">
            {trustedApplyOptions.map((option, index) => (
              <a
                key={index}
                href={option.apply_link}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-button secondary"
              >
                Apply via {option.publisher}
                {option.is_direct && <span className="direct-badge">Direct</span>}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default JobDetails;