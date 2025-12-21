import NewUserPageContainer from "@/components/pages/newUser/NewUserPageContainer";
import { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isFa = locale === "fa";

  return {
    title: isFa ? "ایجاد کاربر جدید" : "Create New User",
    description: isFa
      ? "فرم ثبت نام و افزودن کاربر جدید به سیستم مدیریت"
      : "Form to register and add a new user to the management system.",
  };
}

const NewUserPage = () => {
  return <NewUserPageContainer />;
};

export default NewUserPage;
