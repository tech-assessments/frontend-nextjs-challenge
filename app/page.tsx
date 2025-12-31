"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  // Check if modal has been shown before on mount
  useEffect(() => {
    const hasSeenModal = localStorage.getItem("hasSeenWelcomeModal");
    if (!hasSeenModal) {
      setShowModal(true);
    }
  }, []);

  useEffect(() => {
    if (!showModal) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setShowModal(false);
          localStorage.setItem("hasSeenWelcomeModal", "true");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [showModal]);

  const handleCloseModal = () => {
    setShowModal(false);
    localStorage.setItem("hasSeenWelcomeModal", "true");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-gray-900 animate-fade-in">
      {/* Welcome Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 animate-fade-in cursor-pointer"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-xl w-full mx-4 p-8 animate-slide-in-up cursor-default relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full text-gray-900 dark:text-white transition-all duration-300 hover:scale-110"
            >
              ✕
            </button>

            {/* Header */}
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                👋 Welcome!
              </h1>
              <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                Welcome to Admin Dashboard
              </p>
            </div>

            {/* Content */}
            <div className="space-y-4 mb-8">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                This system is designed for user management. You can view,
                create, and manage users.
              </p>
            </div>

            {/* Features List */}
            <div className="bg-blue-50 dark:bg-gray-800 rounded-lg p-4 mb-8">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                ✨ Features:
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> View user list
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Create new users
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-500">✓</span> View user details
                </li>
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleCloseModal}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                Get Started
              </button>
              <button
                onClick={handleCloseModal}
                className="px-6 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                Close
              </button>
            </div>

            {/* Auto-close timer info */}
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                This window will close automatically in {timeLeft} seconds
              </p>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {timeLeft}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-16">
        <div
          className="text-center mb-12 animate-slide-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in">
            👥 Admin Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            User Management System
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Users List Card */}
          <Link href="/users" className="group">
            <div
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg dark:shadow-2xl p-8 hover:shadow-2xl dark:hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer h-full hover:-translate-y-2 animate-slide-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">
                📋
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                User List
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                View all system users
              </p>
            </div>
          </Link>

          {/* Create User Card */}
          <Link href="/users/new" className="group">
            <div
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg dark:shadow-2xl p-8 hover:shadow-2xl dark:hover:shadow-green-500/20 transition-all duration-300 cursor-pointer h-full hover:-translate-y-2 animate-slide-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">
                ➕
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400">
                Create User
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-500">
                Add a new user
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
