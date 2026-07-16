"use client";

import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ["Paid", "Pending", "Processing", "Rejected"],
  datasets: [
    {
      data: [25, 25, 25, 25],
      backgroundColor: [
        "#E5E5E5",
        "#777777",
        "#3A3A3A",
        "#000000",
      ],
      borderWidth: 0,
      hoverOffset: 5,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "48%",
  plugins: {
    legend: {
      position: "right" as const,
      labels: {
        usePointStyle: true,
        pointStyle: "rectRounded",
        boxWidth: 16,
        boxHeight: 16,
        padding: 24,
        color: "#444",
        font: {
          size: 15,
          weight: 500,
        },
      },
    },
    tooltip: {
      enabled: true,
    },
  },
};

export default function InvoiceStatusChart() {
  return (
    <div className="rounded-[32px] bg-white p-8 shadow-sm border border-gray-100">
      <h2 className="text-3xl font-bold">
        Invoice Status Distribution
      </h2>

      <p className="mt-1 text-lg text-gray-500">
        Share of Invoices
      </p>

      <div className="mt-8 h-[340px]">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}