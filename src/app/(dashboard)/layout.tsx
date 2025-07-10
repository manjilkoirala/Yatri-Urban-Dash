import { AppSidebar } from "@/components/sidebar";
import Navbar from "@/components/sidebar/navbar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col w-full">
        <Navbar />
        <main>{children}</main>
      </div>
    </SidebarProvider>
  );
}
