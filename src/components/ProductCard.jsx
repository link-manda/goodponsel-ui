import React from "react";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { formatRupiah, getRandomRating, getRandomSold } from "@/lib/utils";

export default function ProductCard({ product, categoryId = 1 }) {
  // Logic Diskon
  const comparisonPrice =
    product.ibox_price && product.ibox_price.length > 0
      ? product.ibox_price[0].price
      : null;
  const hasDiscount = comparisonPrice && comparisonPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((comparisonPrice - product.price) / comparisonPrice) * 100)
    : 0;

  // Placeholder Color Generator
  const bgColors = [
    "bg-blue-100",
    "bg-green-100",
    "bg-purple-100",
    "bg-orange-100",
    "bg-gray-100",
  ];
  const bgColor = bgColors[product.id % bgColors.length];

  return (
    <Link
      href={`/product/${product.id}?cat=${categoryId}`}
      className="block h-full"
    >
      <div className="flex flex-col bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 h-full group">
        <div
          className={`h-48 w-full ${bgColor} rounded-t-lg flex items-center justify-center relative overflow-hidden`}
        >
          <div className="text-center p-4">
            <span className="text-4xl mb-2 block">📱</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {product.brand_type?.split(" ")[0] || "HP"}
            </span>
          </div>
          {!product.ready_status && (
            <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
              <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full">
                Stok Habis
              </span>
            </div>
          )}
        </div>
        <div className="p-3 flex flex-col flex-grow">
          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug min-h-[40px] mb-1 group-hover:text-emerald-600 transition-colors">
            {product.brand_type} - {product.capacity} - {product.color}
          </h3>
          <div className="mt-1">
            {product.price ? (
              <div className="text-base font-bold text-gray-900">
                {formatRupiah(product.price)}
              </div>
            ) : (
              <div className="text-sm font-semibold text-emerald-600">
                Hubungi Penjual
              </div>
            )}
          </div>
          <div className="mt-auto pt-3">
            <div className="flex items-center gap-1 mb-1">
              <MapPin size={12} className="text-gray-400" />
              <span className="text-xs text-gray-500">Denpasar</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-gray-600 font-medium">
                {getRandomRating(product.id)}
              </span>
              <span className="text-xs text-gray-400">|</span>
              <span className="text-xs text-gray-500">
                {getRandomSold(product.id)} terjual
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
