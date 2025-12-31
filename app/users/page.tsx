"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { getUsers } from "@/src/lib/api";
import type { User } from "@/src/lib/api";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Fetch users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getUsers();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = users;

    // Search by name or email
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by company
    if (selectedCompany) {
      filtered = filtered.filter(
        (user) => user.company?.name === selectedCompany
      );
    }

    // Filter by city
    if (selectedCity) {
      filtered = filtered.filter((user) => user.address?.city === selectedCity);
    }

    setFilteredUsers(filtered);
  }, [searchTerm, selectedCompany, selectedCity, users]);

  // Get unique companies and cities for filters
  const companies = Array.from(
    new Set(users.map((u) => u.company?.name).filter(Boolean))
  );
  const cities = Array.from(
    new Set(users.map((u) => u.address?.city).filter(Boolean))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-gray-900 animate-fade-in">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8 animate-slide-in-left">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-4 inline-block font-semibold"
          >
            ← Back
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            📋 User List
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {loading ? "Loading..." : `${filteredUsers.length} users`}
          </p>
        </div>

        {/* Create Button */}
        <Link
          href="/users/new"
          className="inline-block mb-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-slide-in-up"
        >
          ➕ Create New User
        </Link>

        {/* Search and Filter Section */}
        <div
          className="bg-white dark:bg-gray-900 rounded-xl shadow-lg dark:shadow-2xl p-6 mb-8 animate-slide-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                🔍 Search
              </label>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-[44px] px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300"
              />
            </div>

            {/* Company Filter */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                🏷️ Company
              </label>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full h-[44px] px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300"
              >
                <option value="">All Companies</option>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div>
              <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                🌆 City
              </label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full h-[44px] px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Clear Filters Button */}
          {(searchTerm || selectedCompany || selectedCity) && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCompany("");
                setSelectedCity("");
              }}
              className="mt-4 px-4 py-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-all duration-300"
            >
              ✕ Clear Filters
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
            <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-700 border-t-blue-500 rounded-full animate-spin mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-semibold">
              Loading Users...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-600 dark:border-red-400 p-6 rounded-lg animate-slide-in-up">
            <h2 className="text-lg font-bold text-red-800 dark:text-red-200 mb-2">
              ❌ Error
            </h2>
            <p className="text-red-700 dark:text-red-300 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
            >
              Retry
            </button>
          </div>
        )}

        {/* No Results State */}
        {!loading && !error && filteredUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 animate-fade-in">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-600 dark:text-gray-400">
              No users found with the selected filters
            </p>
          </div>
        )}

        {/* Users Grid */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user, index) => (
              <Link key={user.id} href={`/users/${user.id}`}>
                <div
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-lg dark:shadow-2xl p-6 hover:shadow-2xl dark:hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer h-full hover:-translate-y-2 hover:scale-105 animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {user.name}
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        @{user.username}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        Email:
                      </span>{" "}
                      {user.email}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        Phone:
                      </span>{" "}
                      {user.phone}
                    </p>
                    {user.company && (
                      <p className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          Company:
                        </span>{" "}
                        {user.company.name}
                      </p>
                    )}
                    {user.address?.city && (
                      <p className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          City:
                        </span>{" "}
                        {user.address.city}
                      </p>
                    )}
                  </div>
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold">
                    View Details →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
