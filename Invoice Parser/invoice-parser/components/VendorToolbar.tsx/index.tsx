"use client";

import {
  ChevronDown,
  Download,
  Filter,
  Search,
} from "lucide-react";

interface VendorToolbarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function VendorToolbar({
  search,
  setSearch,
}: VendorToolbarProps) {
  return (
    <div className="rounded-[28px] bg-white p-5 shadow-sm border border-gray-100">
      <div className="flex flex-wrap gap-4">
        {/* Search */}

        <div className="flex flex-1 items-center gap-4 rounded-2xl border border-gray-200 bg-white px-5 h-16 min-w-[320px]">
          <Search className="text-gray-500" size={22} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Invoice#, Vendor, Customer"
            className="w-full bg-transparent outline-none text-lg placeholder:text-gray-400"
          />
        </div>

        {/* Filter */}

        <button className="flex h-16 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-7 hover:bg-gray-50 transition">
          <span className="text-lg font-medium">
            Filter
          </span>

          <Filter size={20} />
        </button>

        {/* Export */}

        <button className="flex h-16 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-7 hover:bg-gray-50 transition">
          <span className="text-lg font-medium">
            Export
          </span>

          <Download size={20} />
        </button>

        {/* Bulk */}

        <button className="flex h-16 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-7 hover:bg-gray-50 transition">
          <span className="text-lg font-medium">
            Bulk Actions
          </span>

          <ChevronDown size={20} />
        </button>
      </div>
    </div>
  );
}