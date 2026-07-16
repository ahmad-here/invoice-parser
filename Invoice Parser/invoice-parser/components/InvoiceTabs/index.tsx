"use client";

interface InvoiceTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = [
  { id: "all", label: "All", count: 256 },
  { id: "pending", label: "Pending Reviews", count: 256 },
  { id: "approved", label: "Approved", count: 256 },
  { id: "processing", label: "Processing", count: 256 },
  { id: "delayed", label: "Delayed", count: 256 },
  { id: "duplicate", label: "Duplicate", count: 256 },
  { id: "resolved", label: "Resolved", count: 256 },
];

export default function InvoiceTabs({
  activeTab,
  setActiveTab,
}: InvoiceTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 transition-all"
          >
            <span
              className={`text-xl transition ${
                active
                  ? "font-semibold text-black"
                  : "font-medium text-gray-500 hover:text-black"
              }`}
            >
              {tab.label}
            </span>

            <span
              className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-semibold transition
                ${
                  active
                    ? "bg-[#2D2D2D] text-white"
                    : "bg-white border border-gray-200 text-gray-600 shadow-sm"
                }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}