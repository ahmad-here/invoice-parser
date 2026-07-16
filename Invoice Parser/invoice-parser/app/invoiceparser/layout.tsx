import Sidebar from "@/components/Navbar";
import TopBar from "@/components/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_rgba(247,247,245,1)_45%,_rgba(242,242,238,1)_100%)]">
      <Sidebar />

      <main className="ml-24 flex-1 min-h-screen">
        <TopBar />

        <div className="px-8 pb-10 pt-8">{children}</div>
      </main>
    </div>
  );
}