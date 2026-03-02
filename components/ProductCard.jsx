"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div
      className="
        group
        bg-white
        border
        rounded-2xl
        p-4
        shadow-sm
        hover:shadow-xl
        hover:-translate-y-1
        transition-all
        duration-300
        flex
        flex-col
      "
    >
      {/* Product Image */}
      <div className="relative h-48 w-full overflow-hidden rounded-xl">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Title */}
      <h3 className="mt-4 font-semibold text-gray-800 line-clamp-1">
        {product.title}
      </h3>

      {/* Price */}
      <p className="text-xl font-bold text-red-600 mt-2">
        ${product.price}
      </p>

      {/* Buttons */}
      <div className="mt-auto flex gap-3 pt-4">
        
        {/* View Details */}
        <Link
          href={`/products/${product.id}`}
          className="
            flex-1
            border
            border-gray-300
            text-gray-800
            text-center
            py-2
            rounded-xl
            font-medium
            hover:bg-gray-100
            hover:border-gray-400
            transition-all
            duration-200
          "
        >
          View
        </Link>

        {/* Add To Cart */}
        <button
          onClick={() => addToCart(product)}
          className="
            flex-1
            bg-gradient-to-r
            from-red-500
            to-red-700
            text-white
            py-2
            rounded-xl
            font-medium
            hover:from-red-600
            hover:to-red-800
            active:scale-95
            transition-all
            duration-200
          "
        >
          Add
        </button>

      </div>
    </div>
  );
}