"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomerAnalysis } from "../_lib/queries";
import { OverviewCards } from "./overview-cards";
import { RevenueChart } from "./revenue-chart";
import { PredictionDistributionChart } from "./prediction-distribution-chart";
import { CustomerLifecycleChart } from "./customer-lifecycle-chart";
import { OwnerPerformanceChart } from "./owner-performance-chart";
import { TopCustomersTable } from "./top-customers-table";
import { ProspectCategoriesChart } from "./prospect-categories-chart";

interface CustomerAnalysisDashboardProps {
  analysis: CustomerAnalysis;
}

export function CustomerAnalysisDashboard({ analysis }: CustomerAnalysisDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <OverviewCards analysis={analysis} />

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart data={analysis.revenueByBizSec} />
        <PredictionDistributionChart data={analysis.predictionDistribution} />
        <CustomerLifecycleChart data={analysis.customerLifecycle} />
        <ProspectCategoriesChart data={analysis.prospectCategories} />
      </div>

      {/* Performance and Top Customers */}
      <div className="grid gap-6 md:grid-cols-2">
        <OwnerPerformanceChart data={analysis.ownerPerformance} />
        <TopCustomersTable data={analysis.topCustomers} />
      </div>
    </div>
  );
}
