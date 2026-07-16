"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  ScanLine,
  ReceiptText,
  BarChart3,
  CircleDollarSign,
} from "lucide-react";

const navItems = [
  {
    name: "Dashboard",
    href: "/invoiceparser/Dashboard",
    icon: LayoutGrid,
  },
  {
    name: "Scan Invoice",
    href: "/invoiceparser/ScanInvoice",
    icon: ScanLine,
  },
  {
    name: "Invoices",
    href: "/invoiceparser/Invoices",
    icon: ReceiptText,
  },
  {
    name: "Analytics",
    href: "/invoiceparser/Analytics",
    icon: BarChart3,
  },
  {
    name: "Vendors",
    href: "/invoiceparser/Vendors",
    icon: CircleDollarSign,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-24 flex-col items-center justify-center py-8 ">
      {navItems.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            className="group relative mb-8"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl transition
                ${
                  pathname === item.href
                    ? "bg-neutral-600 text-white shadow-[0_12px_24px_rgba(0,0,0,0.2)]"
                    : "text-[#8a8a8a] hover:bg-neutral-600 hover:text-white"
                }`}
            >
              <Icon size={30} />
            </div>

            <span className="absolute left-20 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-700 px-3 py-2 text-sm text-white opacity-0 invisible transition group-hover:visible group-hover:opacity-100">
              {item.name}
            </span>
          </Link>
        );
      })}
    </aside>
  );
}