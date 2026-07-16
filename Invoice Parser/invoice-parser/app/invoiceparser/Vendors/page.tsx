"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import VendorToolbar from "@/components/VendorToolbar.tsx";
import VendorTabs from "@/components/VendorTabs.tsx";
import VendorTable, { Vendor } from "@/components/VendorTable";

const vendors: Vendor[] = [
  {
    id: 1,
    initials: "DT",
    name: "Dell",
    category: "Accessory",
    status: "Approved",
    spending: 460,
    lastInvoice: "12 June 2026",
  },
  {
    id: 2,
    initials: "AP",
    name: "Apple",
    category: "Electronics",
    status: "Pending",
    spending: 980,
    lastInvoice: "15 June 2026",
  },
  {
    id: 3,
    initials: "NV",
    name: "Nvidia",
    category: "Hardware",
    status: "Rejected",
    spending: 230,
    lastInvoice: "20 June 2026",
  },
];

export default function VendorsPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch =
      vendor.name.toLowerCase().includes(search.toLowerCase()) ||
      vendor.category.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "all" ||
      vendor.status.toLowerCase() === activeTab.toLowerCase();

    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Vendors"
        description="Manage, review, validate and process all uploaded invoices."
      />

      <VendorToolbar
        search={search}
        setSearch={setSearch}
      />

      <VendorTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <VendorTable vendors={filteredVendors} />
    </div>
  );
}