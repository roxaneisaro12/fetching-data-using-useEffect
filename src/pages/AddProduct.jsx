
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createProduct } from "../api/product";
import CatalogNav from "../components/CatalogNav";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const mutation = useMutation({
    mutationFn: createProduct,
  });

  function handleSubmit(event) {
    event.preventDefault();

    mutation.mutate({
      title,
      price: Number(price),
      description,
      category,
    });
  }

  return (
    <div className="p-4 min-h-screen bg-gray-50 flex flex-col items-center">
      <section className="w-full max-w-6xl">
        <CatalogNav />

        <div className="max-w-xl mx-auto mt-8 bg-white p-6 rounded-lg shadow">
          <h1 className="text-2xl font-bold mb-6">
            Add New Product
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">
                Product Name
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full border rounded p-2"
                placeholder="Enter product name"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Price
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full border rounded p-2"
                placeholder="Enter price"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full border rounded p-2"
                placeholder="Enter product description"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full border rounded p-2"
                placeholder="Enter category"
              />
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600 disabled:opacity-50"
            >
              {mutation.isPending ? "Adding..." : "Add Product"}
            </button>
          </form>

          {mutation.isSuccess && (
            <p className="text-green-600 mt-4">
              Product added successfully!
            </p>
          )}

          {mutation.isError && (
            <p className="text-red-500 mt-4">
              Error: {mutation.error.message}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
