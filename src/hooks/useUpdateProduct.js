
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProduct } from "../api/product";

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,

    onSuccess: (updatedProduct) => {
      // Update the product details cache.
      queryClient.setQueryData(
        ["products", "byIds", [String(updatedProduct.id)]],
        (oldData) => {
          if (!oldData) return oldData;

          return oldData.map((product) =>
            product.id === updatedProduct.id
              ? { ...product, ...updatedProduct }
              : product
          );
        }
      );

      // Update all cached product listings.
      queryClient.setQueriesData(
        { queryKey: ["products"] },
        (oldData) => {
          if (!oldData) return oldData;

          // Product details stored as an array.
          if (Array.isArray(oldData)) {
            return oldData.map((product) =>
              product.id === updatedProduct.id
                ? { ...product, ...updatedProduct }
                : product
            );
          }

          // Numbered pagination.
          if (oldData.products) {
            return {
              ...oldData,
              products: oldData.products.map((product) =>
                product.id === updatedProduct.id
                  ? { ...product, ...updatedProduct }
                  : product
              ),
            };
          }

          // Infinite scrolling.
          if (oldData.pages) {
            return {
              ...oldData,
              pages: oldData.pages.map((page) => ({
                ...page,
                products: page.products.map((product) =>
                  product.id === updatedProduct.id
                    ? { ...product, ...updatedProduct }
                    : product
                ),
              })),
            };
          }

          return oldData;
        }
      );
    },
  });
}
