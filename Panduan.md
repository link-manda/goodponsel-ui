Fase 5: Solusi Gambar Dinamis (Hack)Karena API tidak menyediakan gambar, kita akan membuat fungsi utilitas cerdas yang memetakan nama produk ke gambar sampel yang representatif.Langkah 1: Update src/lib/utils.jsTambahkan fungsi baru bernama getProductImage di file ini. Fungsi ini akan mengecek nama produk dan mengembalikan URL gambar yang sesuai.Edit file: src/lib/utils.jsexport function formatRupiah(number) {
return new Intl.NumberFormat('id-ID', {
style: 'currency',
currency: 'IDR',
minimumFractionDigits: 0,
maximumFractionDigits: 0,
}).format(number);
}

export function getRandomRating(id) {
const ratings = [4.5, 4.6, 4.7, 4.8, 4.9, 5.0];
return ratings[id % ratings.length];
}

export function getRandomSold(id) {
return Math.floor((id % 50) \* 10) + 5;
}

// --- FUNGSI BARU UNTUK GAMBAR ---
export function getProductImage(productName) {
const name = productName.toLowerCase();

    // Gambar-gambar sampel (Unsplash/Free Source)
    // Anda bisa mengganti URL ini dengan aset lokal Anda nanti (/public/images/...)

    if (name.includes('iphone 16')) {
        return "[https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop](https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop)";
    } else if (name.includes('iphone 15 pro')) {
        return "[https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800)";
    } else if (name.includes('iphone 15')) {
        return "[https://images.unsplash.com/photo-1696446702306-6f81e695d858?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1696446702306-6f81e695d858?auto=format&fit=crop&q=80&w=800)";
    } else if (name.includes('iphone 14 pro')) {
        return "[https://images.unsplash.com/photo-1663499482523-1c0c1bae271b?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1663499482523-1c0c1bae271b?auto=format&fit=crop&q=80&w=800)";
    } else if (name.includes('iphone 14')) {
        return "[https://images.unsplash.com/photo-1664478712159-d75a8a69e46a?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1664478712159-d75a8a69e46a?auto=format&fit=crop&q=80&w=800)";
    } else if (name.includes('iphone 13')) {
        return "[https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800)";
    } else if (name.includes('iphone 12')) {
        return "[https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=800)";
    } else if (name.includes('iphone 11')) {
        return "[https://images.unsplash.com/photo-1574765786636-c65084931086?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1574765786636-c65084931086?auto=format&fit=crop&q=80&w=800)";
    }

    // Default Fallback Image
    return "[https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800)";

}
Langkah 2: Update ProductCard.jsxSekarang kita ganti kotak warna-warni placeholder dengan tag <img> yang menggunakan fungsi di atas.Edit file: src/components/ProductCard.jsximport React from 'react';
import Link from 'next/link';
import { MapPin, Star } from 'lucide-react';
// IMPORT getProductImage DI SINI
import { formatRupiah, getRandomRating, getRandomSold, getProductImage } from '@/lib/utils';

export default function ProductCard({ product }) {
const categoryIdDetected = product.id > 4000 ? 5 : 1;

    const comparisonPrice = product.ibox_price && product.ibox_price.length > 0 ? product.ibox_price[0].price : null;
    const hasDiscount = comparisonPrice && comparisonPrice > product.price;
    const discountPercentage = hasDiscount ? Math.round(((comparisonPrice - product.price) / comparisonPrice) * 100) : 0;

    // AMBIL URL GAMBAR DARI HELPER
    const imageUrl = getProductImage(product.brand_type);

    return (
        <Link href={`/product/${product.id}?cat=${categoryIdDetected}`} className="block h-full">
            <div className="flex flex-col bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full group overflow-hidden">
                {/* --- UPDATE BAGIAN GAMBAR DI SINI --- */}
                <div className="h-48 w-full bg-gray-50 flex items-center justify-center relative overflow-hidden">
                    <img
                        src={imageUrl}
                        alt={product.brand_type}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                    />

                    {!product.ready_status && (
                        <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
                            <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full">Stok Habis</span>
                        </div>
                    )}
                </div>
                {/* ------------------------------------ */}

                <div className="p-3 flex flex-col flex-grow">
                    <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug min-h-[40px] mb-1 group-hover:text-emerald-600 transition-colors">
                        {product.brand_type} - {product.capacity} - {product.color}
                    </h3>

                    <div className="mt-1">
                        <div className="text-base font-bold text-gray-900">
                            {formatRupiah(product.price)}
                        </div>
                        {hasDiscount && (
                            <div className="flex items-center gap-1 mt-1">
                                <span className="bg-red-100 text-red-600 text-[10px] font-bold px-1 rounded">
                                    {discountPercentage}%
                                </span>
                                <span className="text-xs text-gray-400 line-through">
                                    {formatRupiah(comparisonPrice)}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="mt-auto pt-3">
                        <div className="flex items-center gap-1 mb-1">
                            <MapPin size={12} className="text-gray-400" />
                            <span className="text-xs text-gray-500">Jakarta Pusat</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Star size={12} className="text-yellow-400 fill-yellow-400" />
                            <span className="text-xs text-gray-600 font-medium">{getRandomRating(product.id)}</span>
                            <span className="text-xs text-gray-400">|</span>
                            <span className="text-xs text-gray-500">{getRandomSold(product.id)} terjual</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );

}
Langkah 3: Update Halaman Detail (src/app/product/[id]/page.jsx)Lakukan hal yang sama untuk halaman detail agar gambarnya konsisten.Edit file: src/app/product/[id]/page.jsximport React from 'react';
import Link from 'next/link';
import { ChevronLeft, Share2, Heart, CheckCircle, Shield, Truck } from 'lucide-react';
// IMPORT getProductImage
import { formatRupiah, getProductImage } from '@/lib/utils';
import Navbar from '@/components/Navbar';

async function getProductDetail(id, categoryId) {
const cat = categoryId || '1';
try {
const res = await fetch(`https://www.goodponsel.com/pricelist/phone/${cat}/?branch=0&finance=9`, {
next: { revalidate: 60 }
});
if (!res.ok) return null;
const json = await res.json();
return json.data.find((p) => p.id.toString() === id) || null;
} catch (error) {
return null;
}
}

export default async function ProductDetailPage({ params, searchParams }) {
const { id } = params;
const { cat } = searchParams;
const product = await getProductDetail(id, cat);

    if (!product) return <div>Not Found</div>;

    // AMBIL URL GAMBAR
    const imageUrl = getProductImage(product.brand_type);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <Navbar />

            <main className="container mx-auto max-w-6xl px-4 py-6">
                <div className="mb-4">
                    <Link href="/" className="inline-flex items-center text-gray-500 hover:text-emerald-600 text-sm font-medium">
                        <ChevronLeft size={16} /> Kembali
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                    {/* --- UPDATE BAGIAN GAMBAR --- */}
                    <div className="space-y-4">
                        <div className="aspect-square w-full bg-white rounded-xl flex items-center justify-center relative overflow-hidden border border-gray-100">
                             <img
                                src={imageUrl}
                                alt={product.brand_type}
                                className="w-full h-full object-contain p-4"
                            />
                        </div>
                        {/* Thumbnail kecil (opsional, visual saja) */}
                        <div className="grid grid-cols-4 gap-2">
                             {[...Array(4)].map((_, i) => (
                                <div key={i} className={`aspect-square rounded-lg border ${i===0 ? 'border-emerald-500' : 'border-gray-200'} p-2 cursor-pointer`}>
                                     <img src={imageUrl} className="w-full h-full object-contain" />
                                </div>
                             ))}
                        </div>
                    </div>
                    {/* ---------------------------- */}

                    {/* Kolom Kanan: Info (Sama seperti sebelumnya) */}
                    <div className="flex flex-col">
                        <div className="flex justify-between items-start">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                                {product.brand_type} {product.capacity} {product.color}
                            </h1>
                            {/* ... sisa kode komponen kanan sama ... */}
                            <div className="flex gap-2 text-gray-400">
                                <button className="p-2 hover:bg-gray-100 rounded-full"><Share2 size={20}/></button>
                                <button className="p-2 hover:bg-gray-100 rounded-full"><Heart size={20}/></button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 mb-6">
                            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">Resmi Indonesia</span>
                            <span className="text-sm text-gray-500">Terjual 100+ • Rating 4.9</span>
                        </div>

                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-emerald-600">
                                {formatRupiah(product.price)}
                            </h2>
                            {product.ibox_price && product.ibox_price.length > 0 && (
                                <div className="text-sm text-gray-400 mt-1">
                                    Harga Resmi: <span className="line-through">{formatRupiah(product.ibox_price[0].price)}</span>
                                </div>
                            )}
                        </div>

                        {/* Fitur E-commerce */}
                        <div className="border-t border-b border-gray-100 py-4 mb-6 space-y-3">
                            <div className="flex items-start gap-3">
                                <CheckCircle className="text-emerald-600 mt-0.5" size={18} />
                                <div>
                                    <p className="text-sm font-bold text-gray-800">Garansi Resmi</p>
                                    <p className="text-xs text-gray-500">IMEI terdaftar di Kemenperin</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Shield className="text-emerald-600 mt-0.5" size={18} />
                                <div>
                                    <p className="text-sm font-bold text-gray-800">Jaminan Asli 100%</p>
                                    <p className="text-xs text-gray-500">Produk original, segel box utuh</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Truck className="text-emerald-600 mt-0.5" size={18} />
                                <div>
                                    <p className="text-sm font-bold text-gray-800">Pengiriman Aman</p>
                                    <p className="text-xs text-gray-500">Wajib asuransi pengiriman</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto flex gap-3">
                            <button className="flex-1 border border-emerald-600 text-emerald-600 font-bold py-3 rounded-lg hover:bg-emerald-50 transition">
                                Chat Penjual
                            </button>
                            <button className="flex-1 bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition shadow-lg shadow-emerald-200">
                                + Keranjang
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold mb-4">Spesifikasi Singkat</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-500">Kapasitas</span>
                            <span className="font-medium text-gray-800">{product.capacity}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-500">Warna</span>
                            <span className="font-medium text-gray-800">{product.color}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-500">Kondisi</span>
                            <span className="font-medium text-gray-800">{product.status === 'drop' ? 'Stok Menipis' : 'Ready Stock'}</span>
                        </div>
                         <div className="flex justify-between border-b pb-2">
                            <span className="text-gray-500">Tipe ID</span>
                            <span className="font-medium text-gray-800">{product.type_id}</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );

}
Dengan perubahan ini, aplikasi Anda sekarang akan menampilkan gambar iPhone asli yang diambil dari Unsplash berdasarkan tipe HP-nya. Jauh lebih menarik daripada sekadar kotak warna!
