import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardLayout } from "@/components/dashboard-layout";
import { getCustomerAnalysis } from "./_lib/queries";
import { CustomerAnalysisDashboard } from "./_components/customer-analysis-dashboard";
import { RefreshButton } from "../prediction/_components/refresh-button";

export default async function CustomerAnalysisPage() {
  const analysis = await getCustomerAnalysis();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Customer Analysis</h1>
            <p className="text-muted-foreground mt-1">
              Comprehensive insights into customer behavior, revenue patterns, and business performance
            </p>
          </div>
          <RefreshButton />
        </div>

        <Suspense
          fallback={
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-32" />
                ))}
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-80" />
                ))}
              </div>
            </div>
          }
        >
          <CustomerAnalysisDashboard analysis={analysis} />
        </Suspense>
      </div>
    </DashboardLayout>
  );
}
