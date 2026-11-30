
import { Link } from "react-router-dom";
import CatalogNav from "../components/CatalogNav";
import { useInfiniteProducts } from "../hooks/useInfiniteProducts";

export default function LoadMoreProducts() {
  const {
    data,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProducts(12);

  if (isPending) {
    return <p className="p-6">Loading products...</p>;
  }

  if (isError) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">Error: {error.message}</p>
        <button
          onClick={() => fetchNextPage()}
          className="mt-3 px-4 py-2 bg-green-600 text-white rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  const products = data.pages.flatMap((page) => page.products);
  const total = data.pages[0]?.total ?? 0;

  return (
    <main className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <CatalogNav />

        <div className="flex justify-between items-center flex-wrap gap-2 my-5">
          <h1 className="text-2xl font-bold">Load More Products</h1>
          <Link to="/" className="text-green-600 underline">
            Back to products
          </Link>
        </div>

        <p className="text-sm text-gray-500 mb-4" aria-live="polite">
          Showing {products.length} of {total} products
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <li key={product.id} className="bg-white p-4 shadow rounded-md">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-44 object-cover rounded mb-3"
              />

              <Link
                to={`/products/${product.id}`}
                className="font-bold hover:text-green-600"
              >
                {product.title}
              </Link>

              <p className="text-sm text-gray-600 line-clamp-3 mt-1">
                {product.description}
              </p>

              <p className="mt-2 font-semibold">${product.price}</p>
              <p className="text-sm text-gray-500">
                Rating: {product.rating}
              </p>
            </li>
          ))}
        </ul>

        <div className="text-center py-8">
          {hasNextPage ? (
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {isFetchingNextPage ? "Loading..." : "Load More Products"}
            </button>
          ) : (
            <p>You have reached the end of the products.</p>
          )}
        </div>
      </div>
    </main>
  );
}
