
import { Route, Routes } from "react-router-dom";
import ProductPage from "./components/ProductPage";
import PageDetails from "./pages/PageDetails";
import PageCategories from "./pages/PageCategories";
import AddProduct from "./pages/AddProduct";
import InfiniteProducts from "./pages/InfiniteProducts";
import LoadMoreProducts from "./pages/LoadMoreProducts";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductPage />} />
      <Route path="/categories" element={<PageCategories />} />
      <Route path="/products/add" element={<AddProduct />} />
      <Route path="/products/:id" element={<PageDetails />} />
      <Route path="/infinite" element={<InfiniteProducts />} />
      <Route path="/load-more" element={<LoadMoreProducts />} />
    </Routes>
  );
}
