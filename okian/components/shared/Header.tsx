"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Home, Users, UserPlus, Menu, Globe } from "lucide-react";
import Link from "next/link";

interface SidebarLink {
  name: string;
  href: string;
  icon: React.ElementType;
}

const Header: React.FC = () => {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const links: SidebarLink[] = [
    { name: t("home"), href: "/", icon: Home },
    { name: t("users"), href: "/users", icon: Users },
    { name: t("addUsers"), href: "/users/new", icon: UserPlus },
  ];

  const switchLocale = (newLocale: string) => {
    if (newLocale !== locale) {
      const segments = pathname.split("/").slice(2);
      const newPath = `/${newLocale}/${segments.join("/")}`;
      router.replace(newPath);
    }
  };

  return (
    <header className="bg-white border-b flex items-center justify-between px-4 md:px-8 py-4">
      <div className="flex items-center gap-3">
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="w-6 h-6" />
            </Button>
          </DrawerTrigger>

          <DrawerContent className="fixed inset-x-0 bottom-0 h-screen z-50 bg-white shadow-lg overflow-y-auto transition-transform duration-300">
            <div className="flex flex-col h-full">
              <DrawerHeader>
                <DrawerTitle className="text-xl font-bold max-lg:text-base">
                  {t("title")}
                </DrawerTitle>
              </DrawerHeader>

              <div className="flex flex-col items-center gap-2 px-4 mt-2">
                <Avatar className="w-16 h-16">
                  <AvatarImage
                    src="/images/header/user.png"
                    alt="User avatar"
                  />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <span className="text-base font-medium text-[#8b5a2b]">
                  {t("userName")}
                </span>
              </div>

              <div className="px-4 mt-4 mb-4">
                <Select value={locale} onValueChange={switchLocale}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t("language")} />
                  </SelectTrigger>
                  <SelectContent position="popper" sideOffset={5}>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="fa">فارسی</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <nav className="flex flex-col gap-4 mt-2 flex-1 px-4">
                {links.map(({ name, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <div className="flex items-center gap-3 px-4 py-2 rounded hover:bg-gray-100 cursor-pointer">
                      <Icon className="w-6 h-6 text-[#8b5a2b]" />
                      <span className="text-base font-medium">{name}</span>
                    </div>
                  </Link>
                ))}
              </nav>
            </div>
          </DrawerContent>
        </Drawer>
        <Link
          href="/"
          className="flex items-center gap-2 md:gap-3 text-[#8b5a2b] font-bold md:ml-0"
        >
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#8b5a2b]" />
          <span className="text-lg md:text-2xl whitespace-nowrap">
            {t("title")}
          </span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-4">
        <Select value={locale} onValueChange={switchLocale}>
          <SelectTrigger
            className="w-35 h-10 bg-white border-gray-200 rounded-xl transition-all duration-200 
               hover:border-[#8b5a2b]/50 hover:bg-gray-50
               focus:ring-2 focus:ring-[#8b5a2b]/20 focus:border-[#8b5a2b] shadow-sm"
          >
            <div className="flex items-center gap-2 text-gray-700">
              <Globe className="w-4 h-4 text-[#8b5a2b]" />
              <SelectValue placeholder={t("language")} />
            </div>
          </SelectTrigger>

          <SelectContent
            position="popper"
            sideOffset={5}
            className="w-35 rounded-xl border-gray-100 shadow-xl p-1 bg-white animate-in fade-in zoom-in duration-200"
          >
            <SelectItem
              value="en"
              className="rounded-lg focus:bg-[#8b5a2b]/10 focus:text-[#8b5a2b] cursor-pointer transition-colors py-2"
            >
              English
            </SelectItem>
            <SelectItem
              value="fa"
              className="rounded-lg focus:bg-[#8b5a2b]/10 focus:text-[#8b5a2b] cursor-pointer transition-colors py-2"
            >
              فارسی
            </SelectItem>
          </SelectContent>
        </Select>

        <div className="flex flex-col items-center gap-1">
          <Avatar className="w-14 h-14">
            <AvatarImage src="/images/header/user.png" alt="User avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-[#8b5a2b]">
            {t("userName")}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
