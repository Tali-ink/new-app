import { getDashboardData } from "@/lib/data";
import DashboardClient from "@/components/dashboard-client";

export default async function DashboardPage() {
  const dashboardData = await getDashboardData();

  return <DashboardClient data={dashboardData} />;
}
