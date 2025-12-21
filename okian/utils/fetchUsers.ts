import { Users_Base_Url } from "@/config/config";
import { User } from "@/types/user";

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${Users_Base_Url}/users`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json() as Promise<User[]>;
}
