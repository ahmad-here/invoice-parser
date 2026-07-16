"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import VendorToolbar from "@/components/VendorToolbar.tsx";
import InvoiceTabs from "@/components/InvoiceTabs";
import InvoiceTable, { Invoice } from "@/components/InvoicesTable";

const invoices: Invoice[] = [
  {
    id: 1,
    invoiceNo: "INV-1001",
    vendor: "Dell",
    category: "Technology",
    invoiceDate: "12 Jun 2026",
    dueDate: "25 Jun 2026",
    total: 460,
    currency: "USD",
    status: "Approved",
    ocrScore: 98,
    fraudScore: 12,
    flags: ["Duplicate"],
  },
  {
    id: 2,
    invoiceNo: "INV-1002",
    vendor: "Apple",
    category: "Electronics",
    invoiceDate: "13 Jun 2026",
    dueDate: "26 Jun 2026",
    total: 780,
    currency: "USD",
    status: "Pending",
    ocrScore: 96,
    fraudScore: 41,
    flags: ["Missing Vendor"],
  },
  {
    id: 3,
    invoiceNo: "INV-1003",
    vendor: "Nvidia",
    category: "Hardware",
    invoiceDate: "15 Jun 2026",
    dueDate: "28 Jun 2026",
    total: 1200,
    currency: "USD",
    status: "Processing",
    ocrScore: 91,
    fraudScore: 65,
    flags: ["High Amount"],
  },
  {
    id: 4,
    invoiceNo: "INV-1004",
    vendor: "HP",
    category: "Accessories",
    invoiceDate: "18 Jun 2026",
    dueDate: "30 Jun 2026",
    total: 340,
    currency: "USD",
    status: "Delayed",
    ocrScore: 87,
    fraudScore: 89,
    flags: ["Duplicate", "Late Payment"],
  },
];

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoiceNo
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      invoice.vendor
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesTab =
      activeTab === "all" ||
      invoice.status.toLowerCase() === activeTab.toLowerCase();

    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Invoices"
        description="All your invoices in one place"
      />

      <VendorToolbar
        search={search}
        setSearch={setSearch}
      />

      <InvoiceTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <InvoiceTable invoices={filteredInvoices} />
    </div>
  );
}