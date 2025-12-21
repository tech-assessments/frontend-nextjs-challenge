"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

export interface User {
  id: number;
  name: string;
  email: string;
  address: { city: string };
  company: { name: string };
}

interface Props {
  users: User[];
  locale: string;
}

const UserTable: React.FC<Props> = ({ users, locale }) => {
  const t = useTranslations("UserTable");
  const isRtl = locale === "fa";
  const textAlign = isRtl ? "text-right" : "text-left";

  if (users.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
        <p className="text-gray-500">{t("noUsers")}</p>
      </div>
    );
  }

  return (
    <div
      className="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <Table>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className={`font-bold ${textAlign}`}>
              {t("columns.name")}
            </TableHead>
            <TableHead
              className={`hidden md:table-cell font-bold ${textAlign}`}
            >
              {t("columns.email")}
            </TableHead>
            <TableHead
              className={`hidden lg:table-cell font-bold ${textAlign}`}
            >
              {t("columns.company")}
            </TableHead>
            <TableHead className={`font-bold ${textAlign}`}>
              {t("columns.city")}
            </TableHead>
            <TableHead
              className={`font-bold ${isRtl ? "text-left" : "text-right"}`}
            >
              {t("columns.action")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <TableCell className={`font-medium text-gray-900 ${textAlign}`}>
                {user.name}
              </TableCell>
              <TableCell
                className={`hidden md:table-cell text-gray-600 ${textAlign}`}
              >
                {user.email}
              </TableCell>
              <TableCell
                className={`hidden lg:table-cell text-gray-600 ${textAlign}`}
              >
                {user.company.name}
              </TableCell>
              <TableCell className={`text-gray-600 ${textAlign}`}>
                {user.address.city}
              </TableCell>
              <TableCell className={isRtl ? "text-left" : "text-right"}>
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="text-[#8b5a2b] hover:text-[#724a23] hover:bg-orange-50 cursor-pointer"
                >
                  <Link
                    className="flex items-center gap-2"
                    href={`/users/${user.id}`}
                  >
                    <Eye className="w-4 h-4" />
                    <span className="hidden sm:inline">{t("details")}</span>
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default UserTable;
