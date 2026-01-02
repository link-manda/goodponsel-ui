import React from "react";
import {
  Search,
  ShoppingCart,
  Menu,
  ChevronDown,
  CheckCircle,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top Bar */}
      <div className="bg-gray-100 text-gray-500 text-[11px] py-1 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <CheckCircle size={10} /> Download App GoodPonsel
          </span>
          <span>Tentang Kami</span>
          <span>Bantuan</span>
        </div>
        <div>
          <span>Ikuti Kami</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto max-w-7xl px-4 py-3 md:py-4 flex items-center gap-4 md:gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-emerald-600 rounded-md flex items-center justify-center text-white font-bold text-lg">
            G
          </div>
          <span className="text-emerald-600 font-bold text-xl md:text-2xl hidden md:block tracking-tight">
            GoodPonsel
          </span>
        </div>

        {/* Kategori Button */}
        <div className="hidden md:flex items-center gap-1 text-gray-600 hover:bg-gray-100 px-2 py-1 rounded cursor-pointer text-sm font-medium">
          Kategori <ChevronDown size={14} />
        </div>

        {/* Search Bar */}
        <div className="flex-grow relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:text-sm transition-all"
            placeholder="Cari iPhone 13, 15 Pro..."
          />
        </div>

        {/* Icons & User */}
        <div className="hidden md:flex items-center gap-4 text-gray-500">
          <div className="relative cursor-pointer hover:text-emerald-600 transition">
            <ShoppingCart size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              2
            </span>
          </div>
          <div className="h-6 w-px bg-gray-300 mx-1"></div>
          <button className="text-emerald-600 font-bold text-sm border border-emerald-600 px-4 py-1.5 rounded-lg hover:bg-emerald-50 transition">
            Masuk
          </button>
          <button className="bg-emerald-600 text-white font-bold text-sm px-4 py-1.5 rounded-lg hover:bg-emerald-700 transition shadow-sm">
            Daftar
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="flex md:hidden items-center gap-3 text-gray-600">
          <ShoppingCart size={22} />
          <Menu size={24} />
        </div>
      </div>
    </header>
  );
}
