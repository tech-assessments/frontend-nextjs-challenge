"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  User as UserIcon,
  Phone,
  MapPin,
  Building2,
  Globe,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Loading from "@/components/common/Loading";
import { useTranslations } from "next-intl";

interface User {
  userId: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string; street: string };
  company: { name: string };
}

const UserDetailPageContainer = () => {
  const t = useTranslations("UserDetail");
  const { userId } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const numericId = Number(userId);
    if (numericId > 10) {
      router.push("/not-found");
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`
        );
        if (!response.ok) throw new Error("User not found");
        const data = await response.json();
        setUser(data);
      } catch (error) {
        router.push("/not-found");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId, router]);

  if (loading) return <Loading />;
  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="hover:text-[#8b5a2b] flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("back")}
        </Button>

        <Button className="bg-[#8b5a2b] hover:bg-[#724a23] gap-2 rounded-xl px-6 cursor-pointer">
          <Pencil className="w-4 h-4" />
          {t("edit")}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-none shadow-md bg-white overflow-hidden">
          <div className="h-24 bg-[#ede3d3]" />
          <CardContent className="relative pt-12 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-4 border-white bg-[#8b5a2b] flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {user.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-gray-500 text-sm">@{user.username}</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-[#8b5a2b]">
              {t("infoTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InfoItem icon={Mail} label={t("email")} value={user.email} />
            <InfoItem icon={Phone} label={t("phone")} value={user.phone} />
            <InfoItem
              icon={Building2}
              label={t("company")}
              value={user.company.name}
            />
            <InfoItem
              icon={MapPin}
              label={t("city")}
              value={user.address.city}
            />
            <InfoItem icon={Globe} label={t("website")} value={user.website} />
            <InfoItem
              icon={UserIcon}
              label={t("username")}
              value={user.username}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const InfoItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f5efe6]/50 transition-colors">
    <div className="p-2 bg-[#f5efe6] rounded-lg">
      <Icon className="w-5 h-5 text-[#8b5a2b]" />
    </div>
    <div className="flex flex-col">
      <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">
        {label}
      </span>
      <span className="text-sm font-medium text-gray-700 break-all">
        {value}
      </span>
    </div>
  </div>
);

export default UserDetailPageContainer;
