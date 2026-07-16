"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export interface Invoice {
  id: number;
  invoiceNo: string;
  vendor: string;
  category: string;
  invoiceDate: string;
  dueDate: string;
  total: number;
  currency: string;
  status:
    | "Approved"
    | "Pending"
    | "Processing"
    | "Delayed";

  ocrScore: number;
  fraudScore: number;
  flags: string[];
}

interface InvoiceTableProps {
  invoices: Invoice[];
}

export default function InvoiceTable({
  invoices,
}: InvoiceTableProps) {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const allSelected =
    invoices.length > 0 &&
    selectedRows.length === invoices.length;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedRows([]);
    } else {
      setSelectedRows(invoices.map((i) => i.id));
    }
  };

  const toggleRow = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="overflow-hidden rounded-[30px] border border-gray-200 bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-[#F5F5F5]">

            <tr className="h-16 text-left text-gray-700">

              <th className="w-14 px-6">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                  className="h-5 w-5 rounded"
                />
              </th>

              <th>Invoice #</th>

              <th>Vendor</th>

              <th>Invoice Date</th>

              <th>Due Date</th>

              <th>Total</th>

              <th>Currency</th>

              <th>Status</th>

              <th>OCR Score</th>

              <th>Fraud</th>

              <th>Flag</th>

              <th className="w-16 text-center">
                <MoreHorizontal />
              </th>

            </tr>

          </thead>

          <tbody>

            {invoices.map((invoice) => (

              <tr
                key={invoice.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="px-6 py-6">

                  <input
                    type="checkbox"
                    checked={selectedRows.includes(invoice.id)}
                    onChange={() => toggleRow(invoice.id)}
                    className="h-5 w-5 rounded"
                  />

                </td>

                <td className="font-semibold">
                  {invoice.invoiceNo}
                </td>

                <td>

                  <div>

                    <p className="font-semibold">
                      {invoice.vendor}
                    </p>

                    <p className="text-sm text-gray-500">
                      {invoice.category}
                    </p>

                  </div>

                </td>

                <td className="font-medium">
                  {invoice.invoiceDate}
                </td>

                <td className="font-medium">
                  {invoice.dueDate}
                </td>

                <td className="font-medium">
                  {invoice.total.toFixed(2)}
                </td>

                <td>{invoice.currency}</td>

                <td>

                  <StatusBadge
                    status={invoice.status}
                  />

                </td>

                <td className="font-semibold">
                  {invoice.ocrScore}%
                </td>

                <td>

                  <FraudBadge
                    value={invoice.fraudScore}
                  />

                </td>

                <td>

                  <div className="flex flex-col gap-2">

                    {invoice.flags.map((flag) => (

                      <span
                        key={flag}
                        className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700 w-fit"
                      >
                        {flag}
                      </span>

                    ))}

                  </div>

                </td>

                <td className="text-center">

                  <button className="rounded-lg p-2 hover:bg-gray-100">

                    <MoreHorizontal size={20} />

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
          <strong>3,482</strong> invoices
        </p>

        <div className="flex items-center gap-2">

          <button className="flex h-8 w-8 items-center justify-center rounded-lg border bg-white hover:bg-gray-100">
            <ChevronLeft size={16} />
          </button>

          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm transition ${
                page === 1
                  ? "bg-black text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

          <span className="px-1 text-gray-400">
            • • •
          </span>

          <button className="flex h-8 w-8 items-center justify-center rounded-lg border bg-white hover:bg-gray-100">
            14
          </button>

          <button className="flex h-8 w-8 items-center justify-center rounded-lg border bg-white hover:bg-gray-100">
            <ChevronRight size={16} />
          </button>

        </div>

      </div>

    </div>
  );
}

interface StatusBadgeProps {
  status: Invoice["status"];
}

function StatusBadge({
  status,
}: StatusBadgeProps) {
  const colors = {
    Approved: "bg-green-500",
    Pending: "bg-yellow-500",
    Processing: "bg-blue-500",
    Delayed: "bg-red-500",
  };

  return (
    <div className="flex items-center gap-2">
      <span className="font-medium">
        {status}
      </span>

      <span
        className={`h-3 w-3 rounded-full ${
          colors[status]
        }`}
      />
    </div>
  );
}

interface FraudBadgeProps {
  value: number;
}

function FraudBadge({
  value,
}: FraudBadgeProps) {
  const bg =
    value >= 80
      ? "bg-red-100 text-red-700"
      : value >= 40
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  return (
    <span
      className={`rounded-lg px-2 py-1 text-sm font-semibold ${bg}`}
    >
      {value}
    </span>
  );
}