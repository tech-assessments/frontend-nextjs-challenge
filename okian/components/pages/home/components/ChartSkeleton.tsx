export default function ChartSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full p-2">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="flex-1 bg-white shadow-md rounded-xl p-4 border border-gray-100 animate-pulse"
        >
          <div className="h-6 w-32 bg-gray-200 rounded mb-4" />
          <div className="border-b mb-4" />
          <div className="h-75 md:h-87.5 w-full bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="w-48 h-48 bg-gray-100 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
