"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import User from "./User";

export default function UsersList({ users }) {
  const params = useSearchParams();

  const q = params.get("q")?.toLowerCase() || "";
  const city = params.get("city");
  const company = params.get("company");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      if (
        q &&
        !user.name.toLowerCase().includes(q) &&
        !user.email.toLowerCase().includes(q)
      )
        return false;

      if (city && user.address.city !== city) return false;
      if (company && user.company.name !== company) return false;

      return true;
    });
  }, [users, q, city, company]);

  return (
    <>
      {filteredUsers.map((user) => (
        <User key={user.id} user={user} />
      ))}
    </>
  );
}
