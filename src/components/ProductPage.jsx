
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchProducts,
  fetchProductsByCategory,
  fetchCategories,
  searchProducts,
} from "../api/product";
import { useProducts } from "../hooks/useProducts";
import { useDeleteProduct } from "../hooks/useDeleteProduct";
import CatalogNav from "./CatalogNav";
import CatalogSkeleton from "./CatalogSkeleton";

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set([
    1,
    totalPages,
    currentPage,
    currentPage - 1,
    currentPage + 1,
    currentPage - 2,
    currentPage + 2,
  ]);

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const result = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) {
      result.push("...");
    }
    result.push(page);
  });

  return result;
}

export default function ProductPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const queryClient = useQueryClient();
  const deleteMutation = useDeleteProduct();

  const limit = 12;
  const searchQuery = searchTerm.trim();
  const hasFilters = Boolean(searchQuery || selectedCategory);

  const pageFromURL = Number(searchParams.get("page")) || 1;
  const currentPage = Math.max(1, pageFromURL);
  const skip = (currentPage - 1) * limit;

  // Normal paginated products
  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
    isPlaceholderData,
  } = useProducts({ limit, skip });

  // Fetch categories for the dropdown
  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories({ signal }),
  });

  // Search products
  const searchResult = useQuery({
    queryKey: ["products", "search", searchQuery],
    queryFn: ({ signal }) => searchProducts(searchQuery, { signal }),
    enabled: Boolean(searchQuery),
  });

  // Fetch selected category products
  const categoryResult = useQuery({
    queryKey: ["products", "category", selectedCategory],
    queryFn: ({ signal }) =>
      fetchProductsByCategory(selectedCategory, { signal }),
    enabled: Boolean(selectedCategory) && !searchQuery,
  });

  function changePage(page) {
    setSearchParams({ page: String(page) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSearchChange(value) {
    setSearchTerm(value);
    setSearchParams({ page: "1" });
  }

  function handleCategoryChange(value) {
    setSelectedCategory(value);
    setSearchParams({ page: "1" });
  }

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("");
    setSearchParams({ page: "1" });
  }

  // Prefetch the next page
  useEffect(() => {
    if (
      hasFilters ||
      !data ||
      currentPage >= Math.ceil(data.total / limit)
    ) {
      return;
    }

    const nextSkip = currentPage * limit;

    queryClient.prefetchQuery({
      queryKey: ["products", { limit, skip: nextSkip }],
      queryFn: ({ signal }) =>
        fetchProducts({ limit, skip: nextSkip, signal }),
    });
  }, [data, currentPage, limit, queryClient, hasFilters]);

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.title}"?`
    );

    if (!confirmed) return;

    setDeleteError("");

    try {
      await deleteMutation.mutateAsync(product.id);
    } catch (error) {
      setDeleteError(
        `Could not delete ${product.title}: ${error.message}`
      );
    }
  }

  if (isPending && !hasFilters) {
    return (
      <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
        <div className="w-full max-w-6xl">
          <CatalogNav />
          <CatalogSkeleton />
        </div>
      </div>
    );
  }

  if (isError && !hasFilters) {
    return (
      <div className="p-4 text-center">
        <CatalogNav />
        <p className="text-red-500 mb-4">Error: {error.message}</p>
        <button
          onClick={() => refetch()}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Determine which products to display
  let displayedData;

  if (searchQuery) {
    displayedData = searchResult.data;
  } else if (selectedCategory) {
    displayedData = categoryResult.data;
  } else {
    displayedData = data;
  }

  // When searching inside a category, filter search results by category
  let products = displayedData?.products ?? [];

  if (searchQuery && selectedCategory) {
    products = products.filter(
      (product) => product.category === selectedCategory
    );
  }

  const total = searchQuery && selectedCategory
    ? products.length
    : displayedData?.total ?? 0;

  const filterLoading =
    (searchQuery && searchResult.isPending) ||
    (selectedCategory && !searchQuery && categoryResult.isPending);

  const filterError =
    (searchQuery && searchResult.isError) ||
    (selectedCategory && !searchQuery && categoryResult.isError);

  const filterErrorMessage = searchQuery
    ? searchResult.error?.message
    : categoryResult.error?.message;

  const totalPages = Math.ceil((data?.total ?? 0) / limit);
  const startItem = !data || data.total === 0 ? 0 : skip + 1;
  const endItem = Math.min(skip + limit, data?.total ?? 0);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
      <section className="w-full max-w-6xl">
        <CatalogNav />

        {/* Search */}
        <div className="mt-5">
          <label
            htmlFor="product-search"
            className="block font-semibold mb-2"
          >
            Search Products
          </label>

          <input
            id="product-search"
            type="search"
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by product name or keyword..."
            className="w-full border border-gray-300 rounded-md p-3 bg-white"
          />
        </div>

        {/* Category filter */}
        <div className="mt-4">
          <label
            htmlFor="category-filter"
            className="block font-semibold mb-2"
          >
            Filter by Category
          </label>

          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-3 bg-white"
          >
            <option value="">All Categories</option>

            {categoriesQuery.data?.map((category) => (
              <option key={category} value={category}>
                {category
                  .split("-")
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(" ")}
              </option>
            ))}
          </select>

          {categoriesQuery.isError && (
            <p className="text-sm text-red-600 mt-2">
              Could not load categories: {categoriesQuery.error.message}
            </p>
          )}
        </div>

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="mt-3 text-sm text-blue-600 underline"
          >
            Clear search and category filters
          </button>
        )}

        {searchQuery && searchResult.isFetching && (
          <p className="text-sm text-gray-500 mt-2" aria-live="polite">
            Searching products...
          </p>
        )}

        {!hasFilters && isFetching && (
          <p className="text-sm text-gray-500 mt-2" aria-live="polite">
            Loading products...
          </p>
        )}

        {deleteError && (
          <p className="text-red-600 mt-3" role="alert">
            {deleteError}
          </p>
        )}

        {!hasFilters && (
          <p className="text-sm text-gray-500 mt-3 mb-2">
            Showing {startItem}-{endItem} of {data?.total ?? 0} products
          </p>
        )}

        {filterError && (
          <p className="text-red-600 py-5" role="alert">
            Could not load products: {filterErrorMessage}
          </p>
        )}

        {filterLoading ? (
          <p className="py-8 text-center" aria-live="polite">
            Loading filtered products...
          </p>
        ) : !filterError && products.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            {hasFilters
              ? "No products match your search or selected category."
              : "No products available."}
          </p>
        ) : !filterError ? (
          <ul
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 ${
              isPlaceholderData && !hasFilters ? "opacity-60" : ""
            }`}
          >
            {products.map((product) => (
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

                {/* Edit and Delete buttons */}
                <div className="flex items-center gap-2 mt-4">
                  <Link
                    to={`/products/${product.id}`}
                    className="flex-1 text-center border border-blue-500 text-blue-600 text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(product)}
                    disabled={deleteMutation.isPending}
                    className="flex-1 border border-red-300 text-red-600 text-sm font-medium px-4 py-2 rounded-md hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors disabled:opacity-50"
                  >
                    {deleteMutation.isPending &&
                    deleteMutation.variables === product.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Pagination only for the unfiltered products */}
        {!hasFilters && (
          <>
            <div className="flex flex-wrap justify-center items-center gap-2 mt-8 mb-6">
              <button
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-300"
              >
                Previous
              </button>

              {pageNumbers.map((page, index) =>
                page === "..." ? (
                  <span key={`ellipsis-${index}`} className="px-2">
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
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
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
                className="px-4 py-2 rounded bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-300"
              >
                Next
              </button>
            </div>

            <p className="text-center text-gray-500 text-sm mb-4">
              Page {currentPage} of {totalPages} | Total products: {data?.total ?? 0}
            </p>
          </>
        )}
      </section>
    </div>
  );
}
