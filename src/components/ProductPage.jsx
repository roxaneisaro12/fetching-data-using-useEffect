
import { useState } from "react";
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";
import { useProducts } from "../hooks/useProducts";
import CatalogNav from "./CatalogNav";
import CatalogSkeleton from "./CatalogSkeleton";

export default function ProductPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const queryClient = useQueryClient();

  const limit = 12;
  const skip = (currentPage - 1) * limit;

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useProducts({ limit, skip });

  if (isPending) {
    return (
      <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
        <div className="w-full max-w-6xl">
          <CatalogNav />
          <CatalogSkeleton />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-center">
        <p className="text-red-500 mb-4">
          Error: {error.message}
        </p>

        <button
          onClick={() => refetch()}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  const totalPages = Math.ceil(data.total / limit);

  // Prefetch the next page while the current page is displayed.
  if (currentPage < totalPages) {
    const nextSkip = currentPage * limit;

    queryClient.prefetchQuery({
      queryKey: ["products", { limit, skip: nextSkip }],
      queryFn: ({ signal }) =>
        fetchProducts({ limit, skip: nextSkip, signal }),
    });
  }

  return (
    <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
      <section className="w-full max-w-6xl">
        <CatalogNav />

        {isFetching && (
          <p className="text-sm text-gray-500 mt-2">
            Loading products...
          </p>
        )}

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {data.products.map((product) => (
            <li
              className="bg-gray-100 p-4 rounded-md shadow-md"
              key={product.id}
            >
              <img
                src={product.thumbnail || product.images?.[0]}
                alt={product.title}
                className="w-full h-48 object-cover rounded-md mb-2"
              />

              <Link
                to={`/products/${product.id}`}
                className="text-lg font-bold hover:text-green-500"
              >
                {product.title}
              </Link>

              <h3 className="text-sm line-clamp-3">
                {product.description}
              </h3>

              <p>{product.category}</p>

              <div className="flex items-center justify-between mt-2">
                <p>
                  <span className="text-gray-500 line-through">
                    ${product.price}
                  </span>

                  <span className="text-green-500 font-bold ml-2">
                    {product.discountPercentage}% off
                  </span>
                </p>

                <span className="text-gray-500">
                  Rating: {product.rating}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap justify-center items-center gap-2 mt-8 mb-6">
          <button
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-300"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded ${
                  currentPage === page
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-300"
          >
            Next
          </button>
        </div>

        <p className="text-center text-gray-500 text-sm mb-4">
          Page {currentPage} of {totalPages}
          {" | "}
          Total products: {data.total}
        </p>
      </section>
    </div>
  );
}
