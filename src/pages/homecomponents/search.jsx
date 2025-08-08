import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim().length >= 1) {
      onSearch(value.trim());
    }
  };

  return (
    <div className="w-full max-w-md mb-8">
      <input
        type="text"
        placeholder="Search by model, price, year,country,or company..."
        value={searchQuery}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
      />
    </div>
  );
}

export default SearchBar;
