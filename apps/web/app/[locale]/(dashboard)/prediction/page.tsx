import { getCRMPredictions } from "./_lib/queries";
import { DataGridClient, type PredictionData } from "./_components/data-grid-client";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prediction",
};

export default async function DataGridPage() {
  const { data, error } = await getCRMPredictions();

  if (error) {
    console.error("Error loading data:", error);
    return <div>Error loading data</div>;
  }

  const mappedData: PredictionData[] = (data || []).map((item) => ({
    id: item.id || item["Opportunity Number"],
    win_probability_percent: item.win_probability_percent,
    topic: item.topic,
    customer_name: item["Customer Name"],
    income_code: item["Income Code"],
    solution_name: item["Solution Name"],
    prospect_category: item["Prospect Category"],
    created_date: item["Created Date"],
    biz_sec_name: item["Biz Sec Name"],
    banti_score: item["BANTI Score (Total)"],
    owner: item.Owner,
    progress: item.progress,
    opportunity_number: item["Opportunity Number"],
    activities_total: item.activities_total,
    so_plan_amount: item.so_plan_amount,
    so_plan_date: item["So Plan Date"],
  }));

  return (
    <DashboardLayout>
      <DataGridClient initialData={mappedData} />
    </DashboardLayout>
  );
}
