
import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/product";

export function useFetchCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories({ signal }),
  });
}
