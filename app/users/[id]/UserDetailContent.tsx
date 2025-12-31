"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { updateUser } from "@/lib/api";
import { useRouter } from "next/navigation";

interface UserData {
  id?: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  username?: string;
  company?: { name: string };
  address?: {
    city: string;
    street: string;
    suite: string;
    zipcode: string;
    geo?: { lat: string; lng: string };
  };
}

interface UserDetailContentProps {
  user: UserData;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  username: string;
  company: string;
  city: string;
}

export default function UserDetailContent({
  user: initialUser,
}: UserDetailContentProps) {
  const router = useRouter();
  const [isEditMode, setIsEditMode] = useState(false);
  const [user, setUser] = useState(initialUser);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      name: initialUser.name,
      email: initialUser.email,
      phone: initialUser.phone,
      username: initialUser.username || "",
      company: initialUser.company?.name || "",
      city: initialUser.address?.city || "",
    },
  });

  const handleEdit = () => {
    setIsEditMode(true);
    reset({
      name: user.name,
      email: user.email,
      phone: user.phone,
      username: user.username || "",
      company: user.company?.name || "",
      city: user.address?.city || "",
    });
  };

  const onSubmit = async (data: FormData) => {
    if (!initialUser.id) return;

    setLoading(true);
    setError(null);
    try {
      const updatedUser = await updateUser(initialUser.id, {
        name: data.name,
        email: data.email,
        phone: data.phone,
        username: data.username,
        company: { name: data.company },
        address: {
          city: data.city,
          street: user.address?.street || "",
          suite: user.address?.suite || "",
          zipcode: user.address?.zipcode || "",
          geo: user.address?.geo,
        },
      });

      setUser({
        ...updatedUser,
        company: { name: data.company },
        address: {
          city: data.city,
          street: user.address?.street || "",
          suite: user.address?.suite || "",
          zipcode: user.address?.zipcode || "",
          geo: user.address?.geo,
        },
      });
      setIsEditMode(false);
      router.refresh();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update user";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    reset();
    setIsEditMode(false);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl dark:shadow-2xl max-w-2xl animate-slide-in-up overflow-hidden m-auto">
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

      {/* Header with Avatar */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700 p-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-3xl shadow-lg hover:scale-110 transition-transform duration-300">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-4xl font-bold">{user.name}</h1>
              <p className="text-blue-100">@{user.username || "user"}</p>
            </div>
          </div>
          {!isEditMode && (
            <button
              onClick={handleEdit}
              className="bg-white dark:bg-gray-800 cursor-pointer text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 font-bold py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg whitespace-nowrap ml-4"
            >
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {isEditMode ? (
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
          {/* Personal Info */}
          <div
            className="animate-slide-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Name
                </label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Username
                </label>
                <input
                  type="text"
                  {...register("username", {
                    required: "Username is required",
                  })}
                  className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
                />
                {errors.username && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  City
                </label>
                <input
                  type="text"
                  {...register("city")}
                  className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 dark:text-white mb-2">
                  Company
                </label>
                <input
                  type="text"
                  {...register("company")}
                  className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="p-8 space-y-8">
          {/* Personal Info */}
          <div
            className="animate-slide-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 hover:translate-x-2 transition-transform duration-300">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                  EMAIL
                </p>
                <p className="text-lg text-gray-900 dark:text-white">
                  {user.email}
                </p>
              </div>
              <div className="border-l-4 border-green-500 dark:border-green-400 pl-4 hover:translate-x-2 transition-transform duration-300">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                  PHONE
                </p>
                <p className="text-lg text-gray-900 dark:text-white">
                  {user.phone}
                </p>
              </div>
              <div className="border-l-4 border-purple-500 dark:border-purple-400 pl-4 hover:translate-x-2 transition-transform duration-300">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                  CITY
                </p>
                <p className="text-lg text-gray-900 dark:text-white">
                  {user.address?.city}
                </p>
              </div>
              <div className="border-l-4 border-orange-500 dark:border-orange-400 pl-4 hover:translate-x-2 transition-transform duration-300">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                  COMPANY
                </p>
                <p className="text-lg text-gray-900 dark:text-white">
                  {user.company?.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div
        className="flex gap-4 pt-4 animate-slide-in-up"
        style={{ animationDelay: "0.3s" }}
      >
        {isEditMode ? (
          <>
            <button
              onClick={handleSubmit(onSubmit)}
              disabled={loading}
              className={`flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "⏳ Saving..." : "✓ Save"}
            </button>
            <button
              onClick={handleCancel}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ❌ Cancel
            </button>
          </>
        ) : (
          <>
            <Link
              href="/users"
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              Back
            </Link>
            <Link
              href="/users/new"
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              New User
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
