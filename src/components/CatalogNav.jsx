import { Link } from "react-router-dom";

export default function CatalogNav() {
  return (
    <nav className="text-lg font-bold flex flex-wrap gap-3 items-center">
      <Link to="/" className="hover:text-green-500">
        Products
      </Link>

      <span className="text-gray-400">|</span>

      <Link to="/categories" className="hover:text-green-500">
        Categories
      </Link>

      <span className="text-gray-400">|</span>

      <Link to="/products/add" className="hover:text-green-500">
        Add Product
      </Link>

      <span className="text-gray-400">|</span>

      <Link to="/load-more" className="hover:text-green-500">
        Load More
      </Link>

      <span className="text-gray-400">|</span>

      <Link to="/infinite" className="hover:text-green-500">
        Infinite Scroll
      </Link>
    </nav>
  );
}