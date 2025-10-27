import { useState } from 'react';
import "../styles/SearchBar.css";

function SearchBar({ onSearch, initialValue = "" }) {
    const [searchTerm, setSearchTerm] = useState(initialValue);

    const handleSubmit = () => {
        if (searchTerm.trim()) {
            onSearch(searchTerm.trim());
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search for jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleSubmit}>Search</button>
        </div>
    );
}

export default SearchBar;