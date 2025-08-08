import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./homecomponents/header";
import SearchBar from "./homecomponents/search";
import ContentSection from "./homecomponents/contentSection";
import Footer from "./homecomponents/footer";

function Home() {
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  const handleSearch = async (query) => {
    setSearchError("");

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/search/?q=${encodeURIComponent(query)}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const json = await res.json();

      console.log(
        "Search response:",
        Array.isArray(json.data) ? "Array format — OK" : "Unexpected format:",
        json
      );

      if (!res.ok) {
        setSearchError(`Not Data — ${res.Message}`);
        return;
      }

      if (Array.isArray(json.data)) {
        setSearchResults(json.data);
      } else {
        setSearchResults([]);
        setSearchError("Unexpected data format received from server.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setSearchError("An error occurred during search. Check console.");
    }
    
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header onLogout={handleLogout} />

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Welcome to the Home Page
        </h2>

        <SearchBar onSearch={handleSearch} />

        {searchError && (
          <p className="text-red-500 text-sm mb-4 text-center">{searchError}</p>
        )}

        {searchResults.length > 0 && (
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Search Results</h3>
            <p className="text-gray-700 mb-4">
              <strong>Total Results:</strong> {searchResults.length}
            </p>
            <ul className="space-y-4">
              {searchResults.map((car, index) => (
                <li
                  key={car.id || index}
                  className="border p-4 rounded-md bg-gray-100 shadow-sm"
                >
                  <p><strong>Company:</strong> {car.company || "N/A"}</p>
                  <p><strong>Model:</strong> {car.car_model || "N/A"}</p>
                  <p><strong>Year:</strong> {car.car_year ?? "N/A"}</p>
                  <p><strong>Price:</strong> ${car.car_price ?? "N/A"}</p>
                  <p><strong>Mileage:</strong> {car.car_mileage ?? "N/A"}k miles</p>
                  <p><strong>Owner:</strong> {car.owner_name || "N/A"}, Age {car.owner_age ?? "N/A"}</p>
                  <p><strong>Email:</strong> {car.owner_email || "N/A"}</p>
                  <p><strong>Country:</strong> {car.owner_country || "N/A"}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ContentSection />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
