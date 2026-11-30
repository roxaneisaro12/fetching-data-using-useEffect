
import { useNavigate } from "react-router-dom";

export default function PageDetail({ product }) {
  const navigate = useNavigate();

  return (
    <section className="max-w-4xl mx-auto min-h-screen">
      <div className="p-4 flex flex-col gap-4">
        <h1 className="text-center text-2xl font-bold">
          {product.title}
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

        <p className="text-center text-gray-500">
          {product.description}
        </p>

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

        <button
          onClick={() => navigate("/")}
          className="bg-green-500 font-bold text-white px-4 py-2 rounded mt-4 hover:bg-green-600 cursor-pointer"
        >
          Return to Products
        </button>
      </div>
    </section>
  );
}
