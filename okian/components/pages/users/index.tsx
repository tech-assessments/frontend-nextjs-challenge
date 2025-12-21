"use client";

import { useState, useEffect } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import UserFilters from "./components/UserFilters";
import UserTable from "./components/UserTable";
import { useTranslations } from "next-intl";

export interface User {
  id: number;
  name: string;
  email: string;
  address: { city: string };
  company: { name: string };
}

const UserPageContainer = ({ locale }: { locale :string}) => {
  const t = useTranslations("UserPage");
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("all");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/users`
        );
        if (!response.ok) throw new Error(t("fetchError"));
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [t]);

  useEffect(() => {
    let result = users;

    if (searchTerm) {
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (cityFilter !== "all") {
      result = result.filter((user) => user.address.city === cityFilter);
    }

    setFilteredUsers(result);
  }, [searchTerm, cityFilter, users]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#8b5a2b]" />
        <p className="text-gray-500 font-medium">{t("loading")}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 p-4 text-red-700 bg-red-50 rounded-lg border border-red-200">
        <AlertCircle className="w-5 h-5" />
        <p>
          {t("errorPrefix")}
          {error}
        </p>
      </div>
    );
  }

  const cities = Array.from(new Set(users.map((u) => u.address.city)));

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">{t("title")}</h1>
        <UserFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          cityFilter={cityFilter}
          setCityFilter={setCityFilter}
          cities={cities}
        />
      </div>

      <UserTable users={filteredUsers} locale={locale} />
    </div>
  );
};

export default UserPageContainer;
