import UsersLoading from "@/components/users/UsersLoading";
import UsersList from "@/components/users/UsersList";
import SearchAndFilters from "@/components/users/SearchAndFilters";
import { getFetch } from "@/components/utils/fetch";
import { Suspense } from "react";
import Link from "next/link";

export default async function UsersPage({ searchParams }) {
  const params = await searchParams;
  const q = params?.q || "";
  const users = await getFetch(q ? `/users?q=${q}` : "/users");

  return (
    <>
      <h2>Users :</h2>
      <div className="row g-3">
        <div className="col-12">
          <Link className="btn btn-dark" href="/users/create">
            Create User
          </Link>
        </div>
        <SearchAndFilters users={users} />
        <Suspense key={q} fallback={<UsersLoading />}>
          <UsersList users={users} />
        </Suspense>
      </div>
    </>
  );
}
