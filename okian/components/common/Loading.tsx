import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full gap-4 animate-in fade-in duration-500">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-16 h-16 border-4 border-[#8b5a2b]/10 rounded-full"></div>

        <Loader2 className="w-16 h-16 text-[#8b5a2b] animate-spin stroke-[1.5px]" />
      </div>

      <div className="flex flex-col items-center gap-1">
        <span className="text-xl font-semibold text-gray-800 tracking-wide">
          Please Wait
        </span>
        <span className="text-sm text-gray-500 animate-pulse">
          Fetching data...
        </span>
      </div>

      <div className="absolute inset-0 -z-10 bg-[#f5efe6]/30 backdrop-blur-[2px]"></div>
    </div>
  );
};

export default Loading;
