"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./globals.css";
const NotFoundPage = () => {
  const [countdown, setCountdown] = useState(10); 
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    if (countdown === 0) {
      router.push("/");
    }

    return () => clearInterval(timer);
  }, [countdown, router]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-9xl font-extrabold text-[#8b5a2b] opacity-20">404</h1>

      <div className="relative -mt-20">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        <div className="flex items-center justify-center gap-2 mb-8 text-sm font-medium text-gray-500 bg-[#ede3d3]/50 py-2 px-4 rounded-full w-fit mx-auto border border-[#8b5a2b]/20">
          <Timer className="w-4 h-4 text-[#8b5a2b]" />
          <span>
            Redirecting to home in
            <span className="text-[#8b5a2b] font-bold">{countdown}</span>
            seconds...
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="bg-[#8b5a2b] hover:bg-[#724a23] text-white px-8 h-12 rounded-xl transition-all shadow-lg hover:shadow-[#8b5a2b]/20"
          >
            <Link href="/" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Go to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
