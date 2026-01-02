import React from "react";

export default function Banner() {
  return (
    <div className="w-full aspect-[21/9] md:aspect-[4/1] bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-xl mb-6 flex items-center px-8 md:px-16 text-white overflow-hidden relative shadow-md">
      <div className="relative z-10">
        <h2 className="text-2xl md:text-4xl font-bold mb-2">
          Pesta Gadget Murah
        </h2>
        <p className="text-sm md:text-lg opacity-90 mb-4">
          Diskon spesial hingga 20% untuk iPhone series.
        </p>
        <button className="bg-white text-emerald-600 px-4 py-2 rounded-md font-bold text-sm shadow-sm hover:bg-gray-100 transition">
          Cek Sekarang
        </button>
      </div>
      {/* Decoration Circles */}
      <div className="absolute -right-10 -top-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
      <div className="absolute right-40 -bottom-20 w-48 h-48 bg-emerald-400/20 rounded-full blur-xl"></div>
    </div>
  );
}
