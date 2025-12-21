"use client";

import dynamic from "next/dynamic";
import ChartSkeleton from "./ChartSkeleton";
import { useTranslations } from "next-intl";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: { city: string };
}

interface TotalUsersChartProps {
  users: User[];
}

const TotalUsersChart = dynamic(() => import("./TotalUsersChart"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

export default function ChartContainer({ users }: TotalUsersChartProps) {
  const t = useTranslations("ChartContainer");

  return (
    <div className="">
      <h1 className="text-2xl font-bold mb-6">{t("title")}</h1>
      <TotalUsersChart users={users} />
    </div>
  );
}
