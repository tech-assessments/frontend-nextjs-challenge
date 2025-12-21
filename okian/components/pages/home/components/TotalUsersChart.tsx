"use client";

import { useMobile } from "@/hooks/use-mobile";
import React from "react";
import { useTranslations } from "next-intl";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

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

const TotalUsersChart: React.FC<TotalUsersChartProps> = ({ users }) => {
  const isMobile = useMobile();
  const t = useTranslations("TotalUsersChart");

  const cityCounts = users.reduce<Record<string, number>>((acc, user) => {
    const city = user.address.city;
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(cityCounts).map((city) => ({
    name: city,
    value: cityCounts[city],
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

  const lineData = [
    { day: t("days.Mon"), users: 4 },
    { day: t("days.Tue"), users: 6 },
    { day: t("days.Wed"), users: 3 },
    { day: t("days.Thu"), users: 7 },
    { day: t("days.Fri"), users: 5 },
    { day: t("days.Sat"), users: 8 },
    { day: t("days.Sun"), users: 6 },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full">
      <div className="flex-1 bg-white shadow-md rounded-xl p-4 border border-gray-100">
        <h2 className="text-base md:text-lg font-bold mb-4 text-gray-800 border-b pb-2">
          {t("cityChartTitle")}
        </h2>
        <div className="h-75 md:87.5 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={isMobile ? 70 : 100}
                innerRadius={isMobile ? 40 : 60}
                paddingAngle={5}
                fill="#8884d8"
                label={!isMobile}
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend
                verticalAlign="bottom"
                height={isMobile ? 80 : 10}
                iconType="circle"
                wrapperStyle={{ fontSize: isMobile ? "12px" : "14px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex-1 bg-white shadow-md rounded-xl p-4 border border-gray-100">
        <h2 className="text-base md:text-lg font-bold mb-4 text-gray-800 border-b pb-2">
          {t("trendChartTitle")}
        </h2>
        <div className="h-75 md:h-87.5 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={lineData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f0f0f0"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: isMobile ? "12px" : "14px" }}
                formatter={() => t("usersLabel")}
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#8884d8"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TotalUsersChart;
