import "../styles/Filters.css";

function Filters({ onFilterChange, currentFilters = {} }) {
    const handleChange = (e) => {
        onFilterChange({ [e.target.name]: e.target.value });
    };

    return (
        <div className="filters">
            <select 
                name="date_posted" 
                onChange={handleChange}
                value={currentFilters.date_posted || 'all'}
            >
                <option value="all">Any time</option>
                <option value="today">Today</option>
                <option value="3days">Last 3 days</option>
                <option value="week">Last week</option>
                <option value="month">Last month</option>
            </select>

            <select 
                name="employment_types" 
                onChange={handleChange}
                value={currentFilters.employment_types || ''}
            >
                <option value="">All employment types</option>
                <option value="FULLTIME">Full-time</option>
                <option value="PARTTIME">Part-time</option>
                <option value="CONTRACTOR">Contract</option>
                <option value="INTERN">Internship</option>
            </select>

            <select 
                name="remote_jobs_only" 
                onChange={handleChange}
                value={currentFilters.remote_jobs_only || 'false'}
            >
                <option value="false">All locations</option>
                <option value="chicago">Chicago</option>
                <option value="new york">New yorks</option>
                <option value="san francisco">San Francisco</option>
                <option value="Aguebor Progress">Aguebor Progesss</option>
                <option value="true">Remote only</option>
            </select>
        </div>
    );
}

export default Filters;