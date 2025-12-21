"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

interface Props {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  cityFilter: string;
  setCityFilter: (val: string) => void;
  cities: string[];
}

const UserFilters: React.FC<Props> = ({
  searchTerm,
  setSearchTerm,
  cityFilter,
  setCityFilter,
  cities,
}) => {
  const t = useTranslations("UserFilters");

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
      <div className="relative group w-full sm:w-72">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200 group-focus-within:text-[#8b5a2b]">
          <Search className="w-4 h-4 text-gray-400 group-focus-within:text-[#8b5a2b]" />
        </div>
        <Input
          placeholder={t("searchPlaceholder")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-11 bg-white border-gray-200 rounded-xl transition-all duration-200 
                     hover:border-[#8b5a2b]/50
                     focus-visible:ring-2 focus-visible:ring-[#8b5a2b]/20 focus-visible:border-[#8b5a2b]
                     placeholder:text-gray-400"
        />
      </div>

      <div className="w-full sm:w-52">
        <Select value={cityFilter} onValueChange={setCityFilter}>
          <SelectTrigger
            className="h-11 bg-white border-gray-200 rounded-xl transition-all duration-200
               hover:border-[#8b5a2b]/50 shadow-sm
               focus:ring-2 focus:ring-[#8b5a2b]/20 focus:border-[#8b5a2b]"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8b5a2b]" />
              <SelectValue placeholder={t("cityPlaceholder")} />
            </div>
          </SelectTrigger>

          <SelectContent
            position="popper"
            sideOffset={6}
            className="w-[var(--radix-select-trigger-width)] min-w-40 rounded-xl border-gray-100 shadow-xl p-1 bg-white animate-in fade-in zoom-in duration-200"
          >
            <SelectItem
              value="all"
              className="rounded-lg focus:bg-[#8b5a2b]/10 focus:text-[#8b5a2b] cursor-pointer py-2.5 transition-colors"
            >
              {t("allCities")}
            </SelectItem>

            {cities.map((city) => (
              <SelectItem
                key={city}
                value={city}
                className="rounded-lg focus:bg-[#8b5a2b]/10 focus:text-[#8b5a2b] cursor-pointer py-2.5 transition-colors"
              >
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default UserFilters;
