import UserDetailPageContainer from "@/components/pages/userDetail";
import { Metadata } from "next";

type Props = {
  params: Promise<{ userId: string; locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  
  const { userId, locale } = await params;
      
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );
    const user = await response.json();

    const isFa = locale === "fa";

    if (!user || !user.name) {
      return { title: isFa ? "کاربر یافت نشد" : "User Not Found" };
    }

    return {
      title: isFa ? `جزئیات کاربر: ${user.name}` : `User Details: ${user.name}`,
      description: isFa
        ? `مشاهده پروفایل و اطلاعات کامل ${user.name}`
        : `View profile and detailed information of ${user.name}`,
    };
  } catch (error) {
    return {
      title: "User Details",
    };
  }
}

const UserDetailPage = () => {
  return <UserDetailPageContainer />;
};

export default UserDetailPage;
