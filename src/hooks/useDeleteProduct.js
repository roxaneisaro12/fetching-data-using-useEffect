
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../api/product";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,

    // Runs before the DELETE request.
    onMutate: async (productId) => {
      // Cancel ongoing product requests.
      await queryClient.cancelQueries({
        queryKey: ["products"],
      });

      // Save all existing product caches for rollback.
      const previousProducts = queryClient.getQueriesData({
        queryKey: ["products"],
      });

      // Immediately remove the product from cached lists.
      queryClient.setQueriesData(
        { queryKey: ["products"] },
        (oldData) => {
          if (!oldData) return oldData;

          // Normal paginated product data.
          if (oldData.products) {
            return {
              ...oldData,
              products: oldData.products.filter(
                (product) => product.id !== productId
              ),
              total: Math.max(0, oldData.total - 1),
            };
          }

          // Infinite query data.
          if (oldData.pages) {
            return {
              ...oldData,
              pages: oldData.pages.map((page) => ({
                ...page,
                products: page.products.filter(
                  (product) => product.id !== productId
                ),
                total: Math.max(0, page.total - 1),
              })),
            };
          }

          return oldData;
        }
      );

      return { previousProducts };
    },

    // Restore the cache if deletion fails.
    onError: (error, productId, context) => {
      if (context?.previousProducts) {
        context.previousProducts.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }

      console.error("Product deletion failed:", error);
    },

    // Invalidate cached product details after the operation.
    onSettled: (_data, _error, productId) => {
      queryClient.invalidateQueries({
        queryKey: ["products", productId],
        exact: true,
      });
    },
  });
}
