"use client";

import { useForm } from "react-hook-form";
import { GlassCard } from "@developer-hub/liquid-glass";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

interface IFormInput {
  name: string;
  email: string;
  company: string;
  city: string;
}

const NewUserPageContainer = () => {
  const t = useTranslations("NewUser");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormInput>();

  const onSubmit = (data: IFormInput) => {
    alert(t("successMessage"));
    reset();
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/pages/newuser/fall.jpg')" }}
    >
      <div className="w-full max-w-xl">
        <GlassCard className="p-8 rounded-4xl shadow-2xl border border-white/30">
          <div className="text-center my-8">
            <div className="bg-[#8b5a2b] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <UserPlus className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-[#f5eadf]">{t("title")}</h1>
            <p className="text-[#e3d3c2] mt-2">{t("description")}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-8">
            <div className="relative group">
              <label className="block text-sm font-semibold text-[#f5eadf] mb-1 ml-1">
                {t("nameLabel")}
              </label>
              <div className="relative">
                <input
                  {...register("name", { required: t("errors.nameRequired") })}
                  placeholder={errors.name ? "" : t("namePlaceholder")}
                  className={`w-full h-12 pl-4 pr-4 rounded-xl bg-white/50 border outline-none transition-all
                    ${
                      errors.name
                        ? "border-red-500 bg-red-50/30 placeholder-red-400"
                        : "border-white/40 focus:border-[#8b5a2b] focus:bg-white/80"
                    }`}
                />
                {errors.name && (
                  <span className="absolute inset-y-0 right-4 flex items-center text-red-600 text-xs font-bold animate-pulse">
                    {errors.name.message}
                  </span>
                )}
              </div>
            </div>

            <div className="relative mt-2">
              <label className="block text-sm font-semibold text-[#f5eadf] mb-1 ml-1">
                {t("emailLabel")}
              </label>
              <div className="relative">
                <input
                  {...register("email", {
                    required: t("errors.emailRequired"),
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: t("errors.emailInvalid"),
                    },
                  })}
                  placeholder={errors.email ? "" : t("emailPlaceholder")}
                  className={`w-full h-12 pl-4 pr-4 rounded-xl bg-white/50 border outline-none transition-all
                    ${
                      errors.email
                        ? "border-red-500 bg-red-50/30"
                        : "border-white/40 focus:border-[#8b5a2b] focus:bg-white/80"
                    }`}
                />
                {errors.email && (
                  <span className="absolute inset-y-0 right-4 flex items-center text-red-600 text-xs font-bold animate-pulse">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="relative">
                <label className="block text-sm font-semibold text-[#f5eadf] mb-1 ml-1">
                  {t("companyLabel")}
                </label>
                <div className="relative">
                  <input
                    {...register("company", {
                      required: t("errors.companyRequired"),
                    })}
                    className={`w-full h-12 pl-4 pr-4 rounded-xl bg-white/50 border outline-none transition-all
                      ${
                        errors.company
                          ? "border-red-500 bg-red-50/30"
                          : "border-white/40 focus:border-[#8b5a2b]"
                      }`}
                  />
                  {errors.company && (
                    <span className="absolute inset-y-0 right-4 flex items-center text-red-600 text-[10px] font-bold">
                      {errors.company.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-semibold text-[#f5eadf] mb-1 ml-1">
                  {t("cityLabel")}
                </label>
                <div className="relative">
                  <input
                    {...register("city", {
                      required: t("errors.cityRequired"),
                    })}
                    className={`w-full h-12 pl-4 pr-4 rounded-xl bg-white/50 border outline-none transition-all
                      ${
                        errors.city
                          ? "border-red-500 bg-red-50/30"
                          : "border-white/40 focus:border-[#8b5a2b]"
                      }`}
                  />
                  {errors.city && (
                    <span className="absolute inset-y-0 right-4 flex items-center text-red-600 text-[10px] font-bold">
                      {errors.city.message}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-[#8b5a2b] hover:bg-[#724a23] text-white rounded-xl text-lg font-bold shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] mt-4 flex items-center justify-center gap-2 cursor-pointer"
            >
              {t("submitButton")}
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};

export default NewUserPageContainer;
