
import DashboardTopbar from "@/components/shared/DashboardTopbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <DashboardTopbar />
      <main>{children}</main>
    </div>
  );
}
