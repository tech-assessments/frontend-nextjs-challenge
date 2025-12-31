import BackButton from "@/components/common/BackButton";
import DeleteUser from "@/components/users/DeleteUser";
import { getFetch } from "@/components/utils/fetch";
import Link from "next/link";

export default async function UserPage({ params }) {
  const { id } = await params;
  const user = await getFetch(`/users/${id}`);

  return (
    <>
      <div className="row">
        <BackButton />
      </div>
      <div className="row g-3">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">{user.name}</div>
            <ul className="list-group list-group-flush p-0">
              <li className="list-group-item">username : {user.username}</li>
              <li className="list-group-item">email : {user.email}</li>
              <li className="list-group-item">phone : {user.phone}</li>
              <li className="list-group-item">website : {user.website}</li>
              <li className="list-group-item">company : {user.company.name}</li>
              <li className="list-group-item">city : {user.address.city}</li>
            </ul>
            <div className="card-footer">
              <DeleteUser userId={user.id} />
              <Link
                className="btn btn-sm btn-dark"
                href={`/users/edit/${user.id}`}
              >
                Edit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
