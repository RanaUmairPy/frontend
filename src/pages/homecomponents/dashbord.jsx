import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";

function Dashboard() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("access");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch("http://127.0.0.1:8000/api/user/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setUserData(data);
        } else {
          setError("Failed to fetch user data");
          if (res.status === 401) {
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            navigate("/login");
          }
        }
      } catch (err) {
        setError("An error occurred. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header onLogout={handleLogout} />
      <main className="flex-grow p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            {isLoading ? "Loading..." : `Welcome, ${userData?.username || "User"}!`}
          </h2>
          {error && (
            <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
          )}
          {isLoading ? (
            <p className="text-gray-600 text-center">Loading dashboard...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Overview
                </h3>
                <p className="text-gray-600">
                  <span className="font-medium">Assignments Submitted:</span>{" "}
                  {userData?.assignments_submitted || 0}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Quizzes Completed:</span>{" "}
                  {userData?.quizzes_completed || 0}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Average Score:</span>{" "}
                  {userData?.average_score || "N/A"}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Recent Activity
                </h3>
                <ul className="space-y-2">
                  <li className="text-gray-600">
                    Submitted Assignment: Math Quiz 1 -{" "}
                    <span className="text-blue-600">90%</span>
                  </li>
                  <li className="text-gray-600">
                    Completed Quiz: Programming Basics -{" "}
                    <span className="text-blue-600">85%</span>
                  </li>
                  <li className="text-gray-600">
                    Pending: History Essay - Due{" "}
                    <span className="text-blue-600">Tomorrow</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Performance Overview
                </h3>
                <p className="text-gray-600">
                  Add charts or additional content here to visualize user progress
                  or other metrics.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;