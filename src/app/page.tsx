"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import ProductCard from "@/components/ProductCard";
import CategoryTabs from "@/components/CategoryTabs";
import { Search } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryId, setCategoryId] = useState(1); // 1 = Baru, 5 = Second

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setProducts([]); // Kosongkan dulu saat ganti kategori

      try {
        // Panggil API Proxy kita sendiri
        const res = await fetch(`/api/products?categoryId=${categoryId}`);
        const json = await res.json();

        if (json.data) {
          setProducts(json.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [categoryId]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-4 py-6">
        <Banner />

        <CategoryTabs categoryId={categoryId} setCategoryId={setCategoryId} />

        {/* Grid Produk */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-lg h-72 animate-pulse border border-gray-100"
              >
                <div className="h-40 bg-gray-200 rounded-t-lg"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-in fade-in duration-500">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryId={categoryId}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
            <div className="flex justify-center mb-4 text-gray-300">
              <Search size={64} />
            </div>
            <h3 className="text-lg font-bold text-gray-600">
              Data Tidak Ditemukan
            </h3>
            <p className="text-gray-400 text-sm">
              Silakan coba muat ulang atau cek koneksi internet.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
