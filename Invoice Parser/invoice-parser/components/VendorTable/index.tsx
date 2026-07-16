"use client";

import { MoreHorizontal } from "lucide-react";

export interface Vendor {
  id: number;
  initials: string;
  name: string;
  category: string;
  status: "Approved" | "Pending" | "Rejected";
  spending: number;
  lastInvoice: string;
}

interface VendorTableProps {
  vendors: Vendor[];
}

export default function VendorTable({
  vendors,
}: VendorTableProps) {
  return (
    <div className="overflow-hidden rounded-[30px] border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}

          <thead className="bg-[#F5F5F5]">
            <tr className="h-16 text-left text-lg font-semibold text-gray-700">
              <th className="w-16 px-8"></th>

              <th className="px-6">Vendor</th>

              <th className="px-6">Category</th>

              <th className="px-6">Status</th>

              <th className="px-6">Spendings</th>

              <th className="px-6">Last Invoice</th>

              <th className="w-20 text-center">
                <MoreHorizontal />
              </th>
            </tr>
          </thead>

          {/* Body */}

          <tbody>
            {vendors.map((vendor) => (
              <tr
                key={vendor.id}
                className="border-b last:border-0 hover:bg-gray-50 transition"
              >
                {/* Avatar */}

                <td className="px-8 py-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border bg-white shadow text-sm font-semibold">
                    {vendor.initials}
                  </div>
                </td>

                {/* Vendor */}

                <td className="px-6">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {vendor.name}
                    </h3>

                    <p className="text-gray-500">
                      Technologies
                    </p>
                  </div>
                </td>

                {/* Category */}

                <td className="px-6 font-medium">
                  {vendor.category}
                </td>

                {/* Status */}

                <td className="px-6">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">
                      {vendor.status}
                    </span>

                    <span
                      className={`h-3 w-3 rounded-full ${
                        vendor.status === "Approved"
                          ? "bg-green-500"
                          : vendor.status === "Pending"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    />
                  </div>
                </td>

                {/* Spending */}

                <td className="px-6 font-medium">
                  ${vendor.spending.toFixed(2)}
                </td>

                {/* Last Invoice */}

                <td className="px-6 font-medium">
                  {vendor.lastInvoice}
                </td>

                {/* Menu */}

                <td className="text-center">
                  <button className="rounded-lg p-2 hover:bg-gray-100">
                    <MoreHorizontal size={22} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t bg-[#F8F8F8] px-8 py-5">
        <p className="text-gray-600">
          Showing <strong>1–10</strong> of{" "}
          <strong>3,482</strong> vendors
        </p>

        <div className="flex items-center gap-2">
          <button className="h-9 w-9 rounded-lg border bg-white hover:bg-gray-100">
            {"<"}
          </button>

          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`h-9 w-9 rounded-lg border transition ${
                page === 1
                  ? "bg-black text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

          <span className="px-2 text-gray-500">
            • • •
          </span>

          <button className="h-9 w-9 rounded-lg border bg-white hover:bg-gray-100">
            14
          </button>

          <button className="h-9 w-9 rounded-lg border bg-white hover:bg-gray-100">
            {">"}
          </button>
        </div>
      </div>
    </div>
  );
}