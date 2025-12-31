import Link from "next/link";

export default function Home() {
  return (
    <div className="col-12 text-center">
      <h1>
        Welcome to our user management system!
        <br />
        Explore, create, and manage users with ease.
      </h1>
      <Link className="btn btn-dark mt-4" href="/users">
        Users
      </Link>
    </div>
  );
}
