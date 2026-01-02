import React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Share2,
  Heart,
  CheckCircle,
  Shield,
  Truck,
} from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import Navbar from "@/components/Navbar"; // Pastikan path sesuai

// Fungsi untuk mengambil data (Server Side)
async function getProductDetail(id, categoryId) {
  // Default categoryId = 1 jika tidak ada
  const cat = categoryId || "1";

  try {
    const res = await fetch(
      `https://www.goodponsel.com/pricelist/phone/${cat}/?branch=0&finance=9`,
      {
        next: { revalidate: 60 }, // Cache 60 detik
      }
    );

    if (!res.ok) return null;

    const json = await res.json();
    // Cari produk yang ID-nya cocok
    const product = json.data.find((p) => p.id.toString() === id);
    return product || null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function ProductDetailPage({ params, searchParams }) {
  const { id } = await params;
  const { cat } = await searchParams; // Mengambil ?cat=1 dari URL

  const product = await getProductDetail(id, cat);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-800">
          Produk Tidak Ditemukan
        </h1>
        <Link href="/" className="text-emerald-600 hover:underline">
          Kembali ke Home
        </Link>
      </div>
    );
  }

  // Generate warna background placeholder
  const bgColors = [
    "bg-blue-100",
    "bg-green-100",
    "bg-purple-100",
    "bg-orange-100",
    "bg-gray-100",
  ];
  const bgColor = bgColors[product.id % bgColors.length];

  // Hitung diskon jika ada
  const comparisonPrice =
    product.ibox_price && product.ibox_price.length > 0
      ? product.ibox_price[0].price
      : null;
  const hasDiscount = comparisonPrice && comparisonPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((comparisonPrice - product.price) / comparisonPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-4 py-6">
        {/* Breadcrumb / Back */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors"
          >
            <ChevronLeft size={18} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Kolom Kiri: Gambar */}
          <div className="space-y-4">
            <div
              className={`aspect-square w-full ${bgColor} rounded-2xl flex items-center justify-center relative overflow-hidden shadow-md border border-gray-200`}
            >
              <div className="text-center">
                <span className="text-9xl mb-4 block">📱</span>
                <p className="text-gray-600 font-semibold text-lg">
                  {product.brand_type?.split(" ")[0]}
                </p>
              </div>
              {!product.ready_status && (
                <div className="absolute top-4 right-4">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Stok Habis
                  </span>
                </div>
              )}
            </div>
            {/* Info tambahan di bawah gambar */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-800 font-medium">
                💡 <strong>Tips:</strong> Pastikan cek IMEI dan garansi resmi
                sebelum membeli
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Info */}
          <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:p-8">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight mb-3">
                  {product.brand_type} {product.capacity}
                </h1>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">
                    Resmi Indonesia
                  </span>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      product.ready_status
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.ready_status ? "Ready Stock" : "Stok Habis"}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Warna: <span className="font-semibold">{product.color}</span>
                </p>
              </div>
              <div className="flex gap-2 text-gray-400">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Share2 size={20} />
                </button>
                <button className="p-2 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors">
                  <Heart size={20} />
                </button>
              </div>
            </div>

            {/* Harga */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-baseline gap-3 mb-2">
                <h2 className="text-4xl font-bold text-emerald-600">
                  {formatRupiah(product.price)}
                </h2>
                {hasDiscount && (
                  <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                    -{discountPercentage}%
                  </span>
                )}
              </div>
              {hasDiscount && (
                <div className="text-sm text-gray-500">
                  Harga Normal:{" "}
                  <span className="line-through font-medium">
                    {formatRupiah(comparisonPrice)}
                  </span>
                  <span className="text-green-600 font-semibold ml-2">
                    Hemat {formatRupiah(comparisonPrice - product.price)}!
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 mt-3 text-sm">
                <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
                <span className="font-semibold text-gray-700">4.9</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">150+ terjual</span>
              </div>
            </div>

            {/* Detail Info Section */}
            <div className="mb-6 space-y-4">
              <h3 className="font-bold text-gray-800 text-lg mb-3">
                Keunggulan Produk
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg">
                  <CheckCircle
                    className="text-emerald-600 mt-0.5 flex-shrink-0"
                    size={20}
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      Garansi Resmi
                    </p>
                    <p className="text-xs text-gray-600">
                      IMEI terdaftar di Kemenperin RI
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <Shield
                    className="text-blue-600 mt-0.5 flex-shrink-0"
                    size={20}
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      Jaminan Asli 100%
                    </p>
                    <p className="text-xs text-gray-600">
                      Produk original dengan segel box utuh
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <Truck
                    className="text-purple-600 mt-0.5 flex-shrink-0"
                    size={20}
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      Pengiriman Aman
                    </p>
                    <p className="text-xs text-gray-600">
                      Wajib asuransi & packing bubble wrap
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-auto pt-4 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 border-2 border-emerald-600 text-emerald-600 font-bold py-3 px-6 rounded-xl hover:bg-emerald-50 transition-all duration-200 flex items-center justify-center gap-2">
                <span>💬</span>
                Chat Penjual
              </button>
              <button className="flex-1 bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-emerald-700 transition-all duration-200 shadow-lg shadow-emerald-200 hover:shadow-emerald-300 flex items-center justify-center gap-2">
                <span>🛒</span>
                Tambah Keranjang
              </button>
            </div>
          </div>
        </div>

        {/* Spesifikasi / Deskripsi Tambahan */}
        <div className="mt-8 bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">📋</span>
            <h3 className="text-xl font-bold text-gray-900">
              Spesifikasi Produk
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💾</span>
                <div>
                  <span className="text-xs text-gray-500 block">Kapasitas</span>
                  <span className="font-bold text-gray-800 text-lg">
                    {product.capacity}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎨</span>
                <div>
                  <span className="text-xs text-gray-500 block">Warna</span>
                  <span className="font-bold text-gray-800 text-lg">
                    {product.color}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {product.ready_status ? "✅" : "❌"}
                </span>
                <div>
                  <span className="text-xs text-gray-500 block">
                    Status Stok
                  </span>
                  <span className="font-bold text-gray-800 text-lg">
                    {product.status === "drop" ? "Stok Menipis" : "Ready Stock"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏷️</span>
                <div>
                  <span className="text-xs text-gray-500 block">Tipe ID</span>
                  <span className="font-bold text-gray-800 text-lg">
                    {product.type_id}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Info Tambahan */}
          <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl border border-emerald-200">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span>ℹ️</span> Informasi Penting
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>
                  Garansi resmi dari distributor dengan IMEI terdaftar
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Kelengkapan: Box, Charger, Kabel, Buku Manual</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Cek fisik & fungsi sebelum diterima (COD tersedia)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>Tersedia cicilan 0% untuk pembelian tertentu</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
