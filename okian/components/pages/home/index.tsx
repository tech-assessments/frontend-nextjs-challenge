import { fetchUsers } from "@/utils/fetchUsers";
import { User } from "@/types/user";
import { ChartContainer, WelcomeCard } from "./components";

export default async function HomePageContainer() {
  const users: User[] = await fetchUsers();

  return (
    <div className="p-6 flex flex-col gap-6">
      <ChartContainer users={users} />
      <WelcomeCard username="Admin" />
    </div>
  );
}
