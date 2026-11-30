
export default function CatalogSkeleton() {
  return (
    <section className="w-full max-w-6xl">
      <div className="grid grid-cols-4 gap-4 mt-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-md shadow-md animate-pulse"
          >
            <div className="w-full h-48 bg-gray-200 rounded-md mb-2" />

            <div className="h-5 bg-gray-200 rounded mb-3" />

            <div className="h-4 bg-gray-200 rounded mb-2" />

            <div className="h-4 bg-gray-200 rounded w-2/3" />

            <div className="flex justify-between mt-4">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-4 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
