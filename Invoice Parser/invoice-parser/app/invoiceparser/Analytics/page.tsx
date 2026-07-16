"use client";

import {
  BadgeDollarSign,
  Clock3,
  FileText,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

import PageHeader from "@/components/PageHeader";
import Stat4Card from "@/components/Stat4card";
import TopVendorsTable from "@/components/TopVendorTable";
import InvoiceStatusChart from "@/components/InvoiceStatusChart.tsx";

import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

const expenseData = {
  labels: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],

  datasets: [
    {
      data: [
        12000,
        18000,
        15000,
        22000,
        26000,
        21000,
        28000,
        24000,
        31000,
        29000,
        35000,
        40000,
      ],

      borderColor: "#3A3A3A",

      borderWidth: 3,

      tension: 0.4,

      fill: true,

      backgroundColor: "rgba(120,120,120,.18)",

      pointRadius: 4,

      pointHoverRadius: 6,

      pointBackgroundColor: "#3A3A3A",
    },
  ],
};

const expenseOptions = {
  responsive: true,

  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },
  },

  scales: {
    x: {
      grid: {
        display: false,
      },
    },

    y: {
      grid: {
        color: "#ECECEC",
      },
    },
  },
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Analytics"
        description="Manage, review, validate and process all uploaded invoices."
      />

      {/* Cards */}

      <div className="grid grid-cols-5 gap-6">
        <Stat4Card
          icon={<BadgeDollarSign />}
          heading="Total Spend"
          stat="12,878"
          progress="+8.2% vs last month"
        />

        <Stat4Card
          icon={<Clock3 />}
          heading="Average Invoice"
          stat="24"
          progress="+12 Today"
        />

        <Stat4Card
          icon={<FileText />}
          heading="Total Invoices"
          stat="46"
          progress="+8.2% vs last month"
        />

        <Stat4Card
          icon={<ShieldCheck />}
          heading="OCR Accuracy"
          stat="11,478"
          progress="+8.2% vs last month"
        />

        <Stat4Card
          icon={<TriangleAlert />}
          heading="Duplicate Rate"
          stat="63"
          progress="+8.2% vs last month"
        />
      </div>

      {/* Table + Doughnut */}

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-7">
          <TopVendorsTable />
        </div>

        <div className="col-span-5">
          <InvoiceStatusChart />
        </div>
      </div>

      {/* Expense */}

      <div className="rounded-[32px] bg-white border border-gray-100 shadow-sm p-8">
        <h2 className="text-4xl font-bold mb-8">
          Expense
        </h2>

        <div className="h-[420px]">
          <Line
            data={expenseData}
            options={expenseOptions}
          />
        </div>
      </div>
    </div>
  );
}