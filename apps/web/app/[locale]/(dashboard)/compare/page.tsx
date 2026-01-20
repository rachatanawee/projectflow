import { getComparePredictions } from "./_lib/queries";
import { CompareGridClient, type CompareData } from "./_components/compare-grid-client";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Predictions",
};

export default async function ComparePage() {
  const { data, error } = await getComparePredictions();

  if (error) {
    console.error("Error loading data:", error);
    return <div>Error loading data</div>;
  }

  const mappedData: CompareData[] = (data || []).map((item) => ({
    id: item.id || `${item.topic}-${item['Income Code']}`,
    prospect_category: item["Prospect Category"],
    topic: item.topic,
    income_code: item["Income Code"],
    win_probability_percent: item.win_probability_percent,
    source_progress: item.source_progress,
    target_progress: item.target_progress,
    so_plan_amount: item.so_plan_amount,
    created_timestamp: item.created_timestamp,
  }));

  return (
    <DashboardLayout>
      <CompareGridClient initialData={mappedData} />
    </DashboardLayout>
  );
}
