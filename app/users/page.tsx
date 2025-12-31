import Link from "next/link";
import { getUsers, User } from "@/lib/api";
import UsersList from "./UsersList";

export default async function UsersPage() {
  let users: User[] = [];
  let error: string | null = null;

  try {
    users = await getUsers();
  } catch (err) {
    error = err instanceof Error ? err.message : "An error occurred";
    users = [];
  }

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
            {users.length} users
          </p>
        </div>

        {/* Create Button */}
        <Link
          href="/users/new"
          className="inline-block mb-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-slide-in-up"
        >
          ➕ Create New User
        </Link>

        {/* Error State */}
        {error && (
          <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-600 dark:border-red-400 p-6 rounded-lg animate-slide-in-up mb-8">
            <h2 className="text-lg font-bold text-red-800 dark:text-red-200 mb-2">
              ❌ Error
            </h2>
            <p className="text-red-700 dark:text-red-300 mb-4">{error}</p>
            <Link
              href="/users"
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 inline-block"
            >
              Retry
            </Link>
          </div>
        )}

        {/* Users List with Search/Filter */}
        {!error && <UsersList initialUsers={users} />}
      </div>
    </div>
  );
}
