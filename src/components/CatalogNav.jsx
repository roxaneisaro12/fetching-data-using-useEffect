
import { Link } from "react-router-dom";

export default function CatalogNav() {
  return (
    <nav className="text-2xl font-bold">
      <Link to="/" className="hover:text-green-500">
        Products
      </Link>

      <span className="mx-2">|</span>

      <Link to="/categories" className="hover:text-green-500">
        Categories
      </Link>

      <span className="mx-2">|</span>

      <Link to="/products/add" className="hover:text-green-500">
        Add Product
      </Link>
    </nav>
  );
}
