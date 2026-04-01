import { DashboardClient } from "@/components/product/dashboard-client";
import { getDashboardBootstrap } from "@/lib/server/leads";

export default async function DashboardPage() {
  const initialData = await getDashboardBootstrap();

  return <DashboardClient initialData={initialData} />;
}
