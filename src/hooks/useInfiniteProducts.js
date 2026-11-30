import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";

export function useInfiniteProducts(limit = 12) {
  return useInfiniteQuery({
    queryKey: ["products", "infinite", limit],

    initialPageParam: 0,

    queryFn: ({ pageParam, signal }) =>
      fetchProducts({
        limit,
        skip: pageParam,
        signal,
      }),

    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;

      return nextSkip < lastPage.total ? nextSkip : undefined;
    },

    // Keep fetched products in cache
    staleTime: 5 * 60 * 1000,

    // Keep cached data for 10 minutes
    gcTime: 10 * 60 * 1000,

    // Retry only once if the request fails
    retry: 1,

    // Prevent unnecessary requests when returning to the browser tab
    refetchOnWindowFocus: false,
  });
}