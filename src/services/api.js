import axios from 'axios';


const API_KEY = '0e4be669cdmshd67937131e3ca58p1883abjsn132937a563a3';

const apiClient = axios.create({
  baseURL: 'https://jsearch.p.rapidapi.com',
  headers: {
    'X-RapidAPI-Key': API_KEY,
    'X-RapidAPI-Host': 'jsearch.p.rapidapi.com',
  },
  timeout: 10000,
});

// Cache object
const cache = {
  data: {},
  get(key) {
    return this.data[key];
  },
  set(key, value) {
    this.data[key] = value;
  },
  clear() {
    this.data = {};
  }
};

export const fetchJobs = async ({ query = 'developer', filters = {}, page = 1, num_pages = 1 }) => {
  const cacheKey = `${query}-${page}-${JSON.stringify(filters)}`;
  
  // Return cached results if available
  if (cache.get(cacheKey)) {
    return cache.get(cacheKey);
  }

  try {
    const response = await apiClient.get('/search', {
      params: {
        query,
        page,
        num_pages,
        ...filters,
      },
    });
    
    const result = {
      data: response.data.data || [],
      status: response.data.status,
      totalPages: num_pages,
      requestId: response.data.request_id,
    };

    // Cache the result
    cache.set(cacheKey, result);
    return result;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw new Error(
      error.response?.data?.message || 
      'Failed to fetch jobs. Please try again later.'
    );
  }
};

export const fetchJobById = async (jobId) => {
  // First check cache for any search results that might contain this job
  for (const cacheKey in cache.data) {
    const cachedJob = cache.data[cacheKey].data.find(job => job.job_id === jobId);
    if (cachedJob) {
      return cachedJob;
    }
  }

  // If not in cache, try a broader search
  try {
    const response = await apiClient.get('/search', {
      params: {
        query: '', // Empty query to get recent jobs
        page: 1,
        num_pages: 5, // Search more pages
      },
    });

    const job = response.data.data.find(j => j.job_id === jobId);
    if (job) {
      return job;
    }

    throw new Error('Job not found in search results');
  } catch (error) {
    console.error('Error fetching job by ID:', error);
    throw new Error('Job not found. It may have expired or been removed.');
  }
}

// Export cache for debugging if needed
export const clearCache = () => cache.clear();