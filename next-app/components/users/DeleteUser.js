"use client";

import { useRouter } from "next/navigation";
import { deleteFetch } from "../utils/fetch";
import { confirmAlert, successAlert, errorAlert } from "../utils/alert";

export default function DeleteUser({ userId }) {
  const router = useRouter();

  const handleDelete = async () => {
    const result = await confirmAlert(
      "Delete user?",
      "This action cannot be undone!"
    );

    if (!result.isConfirmed) return;

    try {
      await deleteFetch(`/users/${userId}`);
      await successAlert("Deleted", "User deleted successfully");
      router.push("/users");
    } catch (error) {
      errorAlert("Error", error.message);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="btn btn-sm btn-danger ms-4"
      aria-label="Delete user"
    >
      Delete
    </button>
  );
}
