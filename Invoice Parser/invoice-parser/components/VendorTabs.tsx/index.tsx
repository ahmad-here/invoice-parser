"use client";

interface VendorTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = [
  { id: "all", label: "All", count: 256 },
  { id: "active", label: "Active", count: 256 },
  { id: "pending", label: "Pending", count: 256 },
  { id: "hold", label: "On Hold", count: 256 },
  { id: "archive", label: "Archive", count: 256 },
];

export default function VendorTabs({
  activeTab,
  setActiveTab,
}: VendorTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 transition"
          >
            <span
              className={`text-2xl ${
                active
                  ? "font-semibold text-black"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              {tab.label}
            </span>

            <span
              className={`min-w-10 rounded-full px-3 py-1 text-sm font-semibold transition
                ${
                  active
                    ? "bg-[#2F2F2F] text-white"
                    : "bg-gray-100 text-gray-600"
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