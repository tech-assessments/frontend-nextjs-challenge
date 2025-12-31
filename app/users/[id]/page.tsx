import Link from "next/link";
import { notFound } from "next/navigation";
import UserDetailContent from "./UserDetailContent";
import { getUser } from "@/src/lib/api";

async function fetchUser(id: string) {
  try {
    const user = await getUser(id);
    return user;
  } catch (error) {
    return null;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetailPage({ params }: PageProps) {
  const { id } = await params;
  const user = await fetchUser(id);

  if (!user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-950 dark:to-gray-900 animate-fade-in">
      <div className="container mx-auto px-4 py-12">
        {/* Navigation */}
        <div className="mb-8 animate-slide-in-left">
          <Link
            href="/users"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-4 inline-block font-semibold"
          >
            ← Back to List
          </Link>
        </div>

        {/* User Card */}
        <UserDetailContent user={user} />
      </div>
    </div>
  );
}
