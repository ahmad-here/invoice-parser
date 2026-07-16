interface Vendor {
  id: number;
  vendor: string;
  totalSpend: string;
  averageInvoice: string;
  invoiceCount: number;
}

const vendors: Vendor[] = [
  {
    id: 1,
    vendor: "Dell",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 2,
    vendor: "Pel",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 3,
    vendor: "Dawlance",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 4,
    vendor: "Nvidia",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 5,
    vendor: "Apple",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 6,
    vendor: "Lama",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 7,
    vendor: "Oppo",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 8,
    vendor: "Lenovo",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 9,
    vendor: "Open AI",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
  {
    id: 10,
    vendor: "HP",
    totalSpend: "39,659 USD",
    averageInvoice: "674 USD",
    invoiceCount: 98,
  },
];

export default function TopVendorsTable() {
  return (
    <div className="rounded-[32px] bg-white p-8 shadow-sm border border-gray-100">
      <h2 className="text-3xl font-bold text-[#111111]">
        Top 10 Vendors
      </h2>

      <p className="mt-1 text-lg text-gray-500">
        Ranked by Total Spending
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-500 text-lg border-b border-gray-200">
              <th className="pb-4 font-semibold">#</th>
              <th className="pb-4 font-semibold">Vendor</th>
              <th className="pb-4 font-semibold">Total Spend</th>
              <th className="pb-4 font-semibold">Average Invoice</th>
              <th className="pb-4 font-semibold">Invoice Count</th>
            </tr>
          </thead>

          <tbody>
            {vendors.map((vendor) => (
              <tr
                key={vendor.id}
                className="hover:bg-gray-50 transition"
              >
                <td className="py-3 text-lg">{vendor.id}</td>

                <td className="py-3 text-lg font-medium">
                  {vendor.vendor}
                </td>

                <td className="py-3 text-lg">
                  {vendor.totalSpend}
                </td>

                <td className="py-3 text-lg">
                  {vendor.averageInvoice}
                </td>

                <td className="py-3 text-lg">
                  {vendor.invoiceCount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}