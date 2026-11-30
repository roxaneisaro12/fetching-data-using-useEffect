
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";

export function useProducts({ limit, skip }) {
  const query = useQuery({
    queryKey: ["products", { limit, skip }],
    queryFn: ({ signal }) =>
      fetchProducts({ limit, skip, signal }),
  });

  return {
    ...query,
    status: query.isPending ? "loading" : query.status,
  };
}
