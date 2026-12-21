"use client";

import { useParams } from "next/navigation";
import ProductDetails from "@/app/componets/ProductDetails";

export default function ProductPage() {

  const params = useParams();

  return (
    <ProductDetails id={params.id} />
  );

}
