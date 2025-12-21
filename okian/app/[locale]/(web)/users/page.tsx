import UserPageContainer from "@/components/pages/users";
import { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "fa" ? "لیست کاربران" : "Users List",
    description:
      locale === "fa"
        ? "مشاهده و مدیریت تمامی کاربران ثبت شده در سیستم"
        : "View and manage all registered users in the system.",
  };
}

const UserPage = async ({
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  
  return <UserPageContainer locale={locale} />;
};

export default UserPage;
