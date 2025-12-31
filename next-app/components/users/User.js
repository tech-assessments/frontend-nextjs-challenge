import Link from "next/link";

export default function User({ user }) {
  return (
    <div className="col-md-4" key={user.id}>
      <div className="card">
        <div className="card-header fw-bold">
          <Link href={`/users/${user.id}`}>{user.name}</Link>
        </div>
        <ul className="list-group list-group-flush p-0">
          <li className="list-group-item">username : {user.username}</li>
          <li className="list-group-item">email : {user.email}</li>
          <li className="list-group-item">company : {user.company.name}</li>
          <li className="list-group-item">city : {user.address.city}</li>
        </ul>
      </div>
    </div>
  );
}
