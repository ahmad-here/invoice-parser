import {
  AlertTriangle,
  BadgeCheck,
  Banknote,
  BarChart3,
  Clock3,
  FileText,
  RefreshCw,
  ScanLine,
  ShieldAlert,
} from "lucide-react";
import StatCard from "@/components/Stat4card";
import ActivityCard from "@/components/Stat3card";
import NotificationItem from "@/components/Notification";
import PageHeader from "@/components/PageHeader";

const topStats = [
  {
    heading: "Total Invoices",
    stat: "12,878",
    progress: "+8.2% vs last month",
    icon: <FileText size={18} />,
  },
  {
    heading: "Pending Reviews",
    stat: "24",
    progress: "+12 Today",
    icon: <Clock3 size={18} />,
  },
  {
    heading: "Processing",
    stat: "46",
    progress: "+8.2% vs last month",
    icon: <RefreshCw size={18} />,
  },
  {
    heading: "Approved",
    stat: "11,478",
    progress: "+8.2% vs last month",
    icon: <BadgeCheck size={18} />,
  },
  {
    heading: "Failed",
    stat: "63",
    progress: "+8.2% vs last month",
    icon: <ShieldAlert size={18} />,
  },
];

const activityStats = [
  {
    title: "Invoices Upload Today",
    stat: "12,878",
    description: "Today",
    icon: <ScanLine size={18} />,
  },
  {
    title: "Invoices Processed Today",
    stat: "12,878",
    description: "Today",
    icon: <BarChart3 size={18} />,
  },
  {
    title: "Average Processing Time",
    stat: "12,878",
    description: "Today",
    icon: <Banknote size={18} />,
  },
];

const recentInvoices = [
  {
    id: "Ino-A6380",
    status: "Pending",
    statusColor: "bg-amber-400",
    time: "12:30 Today",
  },
  {
    id: "Ino-D6457",
    status: "Approved",
    statusColor: "bg-emerald-500",
    time: "18:10 June 12",
  },
  {
    id: "Ino-N9351",
    status: "Failed",
    statusColor: "bg-rose-500",
    time: "14:30 June 15",
  },
  {
    id: "Ino-S8345",
    status: "Approved",
    statusColor: "bg-emerald-500",
    time: "10:20 May30",
  },
];

const notifications = [
  "2 Invoices Need Review.",
  "2 Invoices Need Review.",
  "2 Invoices Need Review.",
];

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-10">
        <PageHeader title="Dashboard" description="Welcome back, Ahmad! Here's a summary of your recent activity." />
      <section className="grid gap-4 xl:grid-cols-5">
        {topStats.map((item) => (
          <StatCard
            key={item.heading}
            heading={item.heading}
            stat={item.stat}
            progress={item.progress}
            icon={item.icon}
          />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#111111]">
              Today&apos;s Activity
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {activityStats.map((item) => (
              <ActivityCard
                key={item.title}
                title={item.title}
                stat={item.stat}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </div>

        <aside className="rounded-[24px] border border-black/10 bg-white/90 p-6 shadow-[0_12px_30px_rgba(0,0,0,0.08)] backdrop-blur-sm">
          <div className="mb-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#111111]">
              Notifications
            </h2>
            <p className="mt-1 text-sm text-[#7b7b7b]">
              Items requiring your attention.
            </p>
          </div>

          <div className="space-y-4">
            {notifications.map((title, index) => (
              <NotificationItem
                key={title + index}
                icon={<AlertTriangle size={18} />}
                title={title}
                time="Just Now"
              />
            ))}
          </div>

          <button className="mt-5 w-full rounded-2xl bg-[#f4f4f4] py-3 text-sm font-medium text-[#2b2b2b] transition hover:bg-[#ededed]">
            Mark all as read
          </button>
        </aside>
      </section>

      <section>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-[#111111]">
            Recent Invoices
          </h2>

          <div className="overflow-hidden rounded-[24px] border border-black/5 bg-white/95 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0 text-left">
                <thead>
                  <tr className="text-sm text-[#7b7b7b]">
                    <th className="px-8 py-5 font-medium">Invoice#</th>
                    <th className="px-8 py-5 font-medium">Status</th>
                    <th className="px-8 py-5 font-medium">Upload Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-t border-black/5 text-sm text-[#2b2b2b]">
                      <td className="px-8 py-4 font-semibold">{invoice.id}</td>
                      <td className="px-8 py-4">
                        <span className="inline-flex items-center gap-2 font-medium">
                          {invoice.status}
                          <span className={`h-2.5 w-2.5 rounded-full ${invoice.statusColor}`} />
                        </span>
                      </td>
                      <td className="px-8 py-4 text-[#4a4a4a]">{invoice.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}