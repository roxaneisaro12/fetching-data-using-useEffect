
import { useParams } from "react-router-dom";
import { useProductsById } from "../hooks/useProductsById";
import LoadingPage from "./LoadingPage";
import PageDetail from "../components/PageDetail";

export default function PageDetails() {
  const { id } = useParams();

  const {
    data,
    isPending,
    isError,
    error,
  } = useProductsById([id]);

  if (isPending) {
    return (
      <LoadingPage>
        Please wait while we fetch the data.
      </LoadingPage>
    );
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  const product = data?.[0];

  if (!product) {
    return <p>Product not found.</p>;
  }

  return <PageDetail product={product} />;
}
