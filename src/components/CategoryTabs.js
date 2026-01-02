import React from "react";
import { Smartphone, Repeat } from "lucide-react";

export default function CategoryTabs({ categoryId, setCategoryId }) {
  return (
    <div className="flex gap-4 mb-6 border-b">
      <button
        onClick={() => setCategoryId(1)}
        className={`py-2 px-4 border-b-2 flex items-center gap-2 ${
          categoryId === 1
            ? "border-emerald-600 text-emerald-600"
            : "border-transparent text-gray-500"
        }`}
      >
        <Smartphone size={18} /> Unit Baru
      </button>
      <button
        onClick={() => setCategoryId(5)}
        className={`py-2 px-4 border-b-2 flex items-center gap-2 ${
          categoryId === 5
            ? "border-emerald-600 text-emerald-600"
            : "border-transparent text-gray-500"
        }`}
      >
        <Repeat size={18} /> Unit Second
      </button>
    </div>
  );
}
