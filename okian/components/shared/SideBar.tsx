"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Home, Users, UserPlus, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

interface SidebarLink {
  name: string;
  href: string;
  icon: LucideIcon;
}

const ACTIVE_COLOR = "text-[#8b5a2b]";

const Sidebar: React.FC = () => {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<boolean>(true);

  const links: SidebarLink[] = [
    { name: t("home"), href: "/", icon: Home },
    { name: t("users"), href: "/users", icon: Users },
    { name: t("addUsers"), href: "/users/new", icon: UserPlus },
  ];

  const getIsActive = (href: string) => {
    const pathWithoutLocale = pathname.replace(/^\/(en|fa)/, "") || "/";
    return pathWithoutLocale === href;
  };

  return (
    <motion.aside
      initial={{ width: collapsed ? 80 : 280 }}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-full bg-[#ede3d3] border-r flex flex-col max-sm:hidden sticky top-0"
    >
      <div
        className={`flex p-4 ${
          collapsed ? "justify-start ml-2" : "justify-end"
        }`}
      >
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="text-gray-600 hover:text-[#8b5a2b] cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft
            className={`w-8 h-8 transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <nav className="flex flex-col gap-4 px-3 mt-10">
        {links.map(({ name, href, icon: Icon }) => {
          const isActive = getIsActive(href);

          return (
            <Link key={href} href={href} className="group">
              <motion.div
                layout
                className={`flex items-center gap-4 rounded-md px-4 py-3
                  transition-all duration-300
                  ${
                    isActive
                      ? `bg-white/70 shadow-sm ${ACTIVE_COLOR}`
                      : "text-gray-700 hover:bg-white/40 hover:text-[#8b5a2b]"
                  }`}
              >
                <Icon
                  className={`w-7 h-7 shrink-0 transition-colors ${
                    isActive
                      ? "text-[#8b5a2b]"
                      : "text-gray-600 group-hover:text-[#8b5a2b]"
                  }`}
                />

                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.span
                      key={name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-lg font-medium whitespace-nowrap"
                    >
                      {name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;
