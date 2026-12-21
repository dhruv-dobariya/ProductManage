import ProductDetails from "@/app/componets/ProductDetails";

export const instant = false;

export default async function ProductPage({ params }) {
  const { id } = await params;

  return <ProductDetails id={id} />;
}
