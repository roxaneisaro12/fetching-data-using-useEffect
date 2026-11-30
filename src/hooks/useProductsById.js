
import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "../api/product";

export const useProductsById = (ids = []) => {
  return useQuery({
    queryKey: ["products", "byIds", ids],
    queryFn: ({ signal }) =>
      Promise.all(
        ids.map((id) => fetchProduct(id, { signal }))
      ),
    enabled: ids.length > 0,
  });
};
