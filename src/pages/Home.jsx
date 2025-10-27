import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import JobCard from "../components/JobCard";
import Pagination from "../components/Pagination";
import { fetchJobs } from "../services/api";
import "../styles/Home.css";

function Home() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [jobs, setJobs] = useState([]);
    const [query, setQuery] = useState(searchParams.get('q') || "developer");
    const [filters, setFilters] = useState({
        date_posted: searchParams.get('date_posted') || 'all',
        employment_types: searchParams.get('employment_types') || '',
    });
    const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [totalPages, setTotalPages] = useState(1);

    // Update URL search params when search criteria change
    useEffect(() => {
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (page > 1) params.set('page', page.toString());
        if (filters.date_posted && filters.date_posted !== 'all') params.set('date_posted', filters.date_posted);
        if (filters.employment_types) params.set('employment_types', filters.employment_types);
        
        setSearchParams(params);
    }, [query, page, filters, setSearchParams]);

    // 🔥 THIS IS WHERE THE loadJobs FUNCTION GOES - REPLACE THE EXISTING ONE:
    const loadJobs = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const results = await fetchJobs({ 
                query: query + " united states", // Add country filter
                filters: {
                    date_posted: filters.date_posted,
                    employment_types: filters.employment_types,
                }, 
                page 
            });
            setJobs(results.data);
            setTotalPages(results.totalPages);
        } catch (err) {
            setError(err.message);
            setJobs([]);
        } finally {
            setLoading(false);
        }
    }, [query, filters, page]);

    useEffect(() => {
        loadJobs();
    }, [loadJobs]);

    const handleSearch = (searchQuery) => {
        setQuery(searchQuery);
        setPage(1);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
        setPage(1);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="home-container">
            <div className="search-section">
                <SearchBar onSearch={handleSearch} initialValue={query} />
                <Filters onFilterChange={handleFilterChange} currentFilters={filters} />
            </div>
            
            <div className="results-section">
                {loading && (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading jobs...</p>
                    </div>
                )}
                
                {error && (
                    <div className="error-state">
                        <p className="error-message">{error}</p>
                        <button onClick={loadJobs} className="retry-button">
                            Try Again
                        </button>
                    </div>
                )}
                
                {!loading && !error && (
                    <>
                        <div className="results-header">
                            <h2>Found {jobs.length} jobs</h2>
                            {query && (
                                <p className="search-query">Results for: "{query}"</p>
                            )}
                        </div>
                        
                        <div className="job-list">
                            {jobs.length > 0 ? (
                                jobs.map(job => (
                                    <JobCard key={job.job_id} job={job} />
                                ))
                            ) : (
                                <div className="empty-state">
                                    <h3>No jobs found</h3>
                                    <p>Try adjusting your search criteria or search for something else.</p>
                                </div>
                            )}
                        </div>
                        
                        {jobs.length > 0 && totalPages > 1 && (
                            <Pagination 
                                currentPage={page} 
                                totalPages={totalPages}
                                onPageChange={handlePageChange} 
                            />
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default Home;