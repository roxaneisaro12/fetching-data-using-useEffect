
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUpdateProduct } from "../hooks/useUpdateProduct";

export default function PageDetail({ product }) {
  const navigate = useNavigate();
  const mutation = useUpdateProduct();

  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(product.price);
  const [description, setDescription] = useState(product.description);

  function handleSubmit(event) {
    event.preventDefault();

    mutation.mutate({
      id: product.id,
      updates: {
        title,
        price: Number(price),
        description,
      },
    });
  }

  return (
    <section className="max-w-4xl mx-auto min-h-screen">
      <div className="p-4 flex flex-col gap-4">
        <h1 className="text-center text-2xl font-bold">
          Product Details
        </h1>

        {product.images?.length > 0 && (
          <div className="flex justify-center">
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full max-h-96 object-cover rounded-md"
            />
          </div>
        )}

        <div className="space-y-2">
          <h2 className="font-semibold text-lg">
            {product.title}
          </h2>

          <p className="text-gray-500">
            {product.description}
          </p>
        </div>

        <div className="flex justify-between items-center mt-2">
          <p className="font-semibold border-2 border-gray-100 p-2 rounded-md">
            {product.category}
          </p>

          <p className="text-lg font-semibold">
            Price: ${product.price}
            <span className="text-green-500 font-bold ml-2">
              {product.discountPercentage}% off
            </span>
          </p>
        </div>

        <div className="flex justify-between items-center mt-2">
          <p className="text-gray-500">
            Rating: {product.rating}
          </p>

          <p className="text-gray-500">
            {product.stock} in stock
          </p>
        </div>

        {product.tags?.length > 0 && (
          <div className="mt-2 flex gap-4">
            <h3 className="font-semibold">Tags:</h3>

            <ul className="flex flex-wrap gap-3">
              {product.tags.map((tag) => (
                <li
                  key={tag}
                  className="bg-gray-200 px-2 py-1 rounded"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-gray-200 pt-5 mt-4">
          <h2 className="text-xl font-bold mb-4">
            Edit Product
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium mb-1">
                Product Name
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">
                Price
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows="3"
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {mutation.isPending ? "Saving..." : "Save Changes"}
            </button>
          </form>

          {mutation.isSuccess && (
            <p className="text-green-600 mt-3" role="status">
              Product updated successfully!
            </p>
          )}

          {mutation.isError && (
            <p className="text-red-600 mt-3" role="alert">
              Error: {mutation.error.message}
            </p>
          )}
        </div>

        <button
          onClick={() => navigate("/")}
          className="bg-green-500 font-bold text-white px-4 py-2 rounded mt-4 hover:bg-green-600"
        >
          Return to Products
        </button>
      </div>
    </section>
  );
}
