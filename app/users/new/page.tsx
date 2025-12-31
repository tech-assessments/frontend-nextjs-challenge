"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { createUser } from "@/lib/api";

interface FormData {
  name: string;
  email: string;
  phone: string;
  website: string;
  username: string;
}

export default function CreateUserPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      website: "",
      username: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);

    try {
      await createUser(data);
      setSuccess(true);
      setTimeout(() => {
        router.push("/users");
      }, 1500);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to create user";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-gray-900 animate-fade-in">
      <div className="container mx-auto px-4 py-12">
        {/* Navigation */}
        <div className="mb-8 animate-slide-in-left">
          <Link
            href="/users"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-4 inline-block font-semibold"
          >
            ← Back
          </Link>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl dark:shadow-2xl max-w-2xl animate-slide-in-up overflow-hidden m-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 dark:from-green-600 dark:to-emerald-700 p-8 text-white">
            <h1 className="text-4xl font-bold">➕ Create New User</h1>
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-green-100 dark:bg-green-900 border-l-4 border-green-600 dark:border-green-400 p-4 m-8 animate-slide-in-up rounded">
              <p className="text-green-800 dark:text-green-200 font-semibold">
                ✅ User created successfully!
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-600 dark:border-red-400 p-4 m-8 animate-slide-in-up rounded">
              <div className="flex items-center justify-between">
                <p className="text-red-800 dark:text-red-200 font-semibold">
                  ❌ {error}
                </p>
                <button
                  onClick={() => setError(null)}
                  className="text-red-800 dark:text-red-200 hover:text-red-900 dark:hover:text-red-100 font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Form */}
          {!success && (
            <form onSubmit={handleSubmit(onSubmit)} className="p-8">
              <div className="space-y-6">
                {/* Name */}
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: "0.1s" }}
                >
                  <label
                    htmlFor="name"
                    className="block text-sm font-bold text-gray-900 dark:text-white mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                    placeholder="Enter user name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Username */}
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: "0.15s" }}
                >
                  <label
                    htmlFor="username"
                    className="block text-sm font-bold text-gray-900 dark:text-white mb-2"
                  >
                    Username *
                  </label>
                  <input
                    type="text"
                    id="username"
                    {...register("username", {
                      required: "Username is required",
                    })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                    placeholder="Enter username"
                  />
                  {errors.username && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.username.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  <label
                    htmlFor="email"
                    className="block text-sm font-bold text-gray-900 dark:text-white mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: "0.25s" }}
                >
                  <label
                    htmlFor="phone"
                    className="block text-sm font-bold text-gray-900 dark:text-white mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    {...register("phone")}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                    placeholder="Phone number"
                  />
                </div>

                {/* Website */}
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: "0.3s" }}
                >
                  <label
                    htmlFor="website"
                    className="block text-sm font-bold text-gray-900 dark:text-white mb-2"
                  >
                    Website
                  </label>
                  <input
                    type="url"
                    id="website"
                    {...register("website")}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div
                className="flex gap-4 mt-8 animate-slide-in-up"
                style={{ animationDelay: "0.35s" }}
              >
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 font-bold py-3 px-4 cursor-pointer rounded-lg text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                    loading
                      ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  }`}
                >
                  {loading ? "⏳ Saving..." : "✅ Create User"}
                </button>
                <Link
                  href="/users"
                  className="flex-1 bg-gray-400 dark:bg-gray-700 hover:bg-gray-500 dark:hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  ❌ Cancel
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
