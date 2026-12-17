import { Sidebar, TopNav } from "@/components/DashboardLayout";

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-white h-screen overflow-hidden text-black">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <TopNav />
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto bg-neutral-50 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
