import { DashboardLayout } from "@/components/dashboard-layout";
import { DataGridDemo } from "@/components/tablecn/data-grid/data-grid-demo";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Grid Demo",
};

export default function DataGridDemoPage() {
  return (
    <DashboardLayout>
      <DataGridDemo />
    </DashboardLayout>
  );
}
