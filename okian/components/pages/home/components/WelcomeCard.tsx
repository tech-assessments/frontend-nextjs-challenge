"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface WelcomeCardProps {
  username?: string;
}

const WelcomeCard: React.FC<WelcomeCardProps> = ({ username = "Admin" }) => {
  const t = useTranslations("WelcomeCard");

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          {t("greeting", { username })}
        </h2>
        <p className="text-gray-600 mt-1">{t("overview")}</p>
      </div>

      <div>
        <Link href="/users">
          <button className="bg-[#8b5a2b] hover:bg-[#7a4f26] text-white px-5 py-2 rounded-md transition-colors cursor-pointer">
            {t("button")}
          </button>
        </Link>
      </div>
    </div>
  );
};

export default WelcomeCard;
