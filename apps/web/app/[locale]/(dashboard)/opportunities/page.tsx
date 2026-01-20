import { getOpportunities } from "./_lib/queries";
import { OpportunitiesGridClient, type OpportunityData } from "./_components/opportunities-grid-client";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Opportunities",
};

export default async function OpportunitiesPage() {
  const { data, error } = await getOpportunities();

  if (error) {
    console.error("Error loading data:", error);
    return <div>Error loading data</div>;
  }

  const mappedData: OpportunityData[] = (data || []).map((item) => ({
    id: item.id,
    topic: item.topic,
    opportunity_number: item["Opportunity Number"],
    prospect_number: item["Prospect Number"],
    opencase_id: item["Opencase ID"],
    sales_pic: item["Sales PIC"],
    sales_group: item["Sales Group"],
    customer_name: item["Customer Name"],
    project_code: item["Project Code"],
    biz_sec_name: item["Biz Sec Name"],
    biz_domain_name: item["Biz Domain Name"],
    biz_sec_biz_domain: item["Biz Sec.Biz Domain"],
    income_type: item["Income Type"],
    progress: item.progress,
    probability: item.probability,
    prospect_category: item["Prospect Category"],
    created_date: item["Created Date"],
    so_plan_date: item["So Plan Date"],
    so_actual_date: item["So Actual Date"],
    income_code: item["Income Code"],
    so_plan_amount: item["So Plan Amount"],
    so_actual_amount: item["So Actual Amount"],
    iv_date: item["IV Date"],
    iv_amount: item["IV amount"],
    product_name_vams: item["Product Name (VAMS)"],
    proposed_solution: item["Proposed Solution"],
    solution_name: item["Solution Name"],
    business_model: item["Business Model"],
    interface: item.interface,
    owner: item.Owner,
    sales_cycle_length_days: item["Sales Cycle Length Days"],
    tasks: item.tasks,
    appointments: item.appointments,
    emails: item.emails,
    phone_calls: item["Phone Calls"],
    activities_total: item["Activities Total"],
    banti_version: item["Banti Version"],
    budget_score: item["Budget Score"],
    authority_score: item["Authority Score"],
    need_score: item["Need Score"],
    timing_score: item["Timing Score"],
    interest_score: item["Interest Score"],
    competitiveness_score: item["Competitiveness Score"],
    scenario_sales_score: item["Scenario Sales Score"],
    customer_sales_phase_score: item["Customer Sales Phase Score"],
    banti_score: item["BANTI Score (Total)"],
    customer_level: item["Customer Level"],
    industry_code_dbd: item["Industry Code (DBD)"],
    industry_details_dbd: item["Industry Details (DBD)"],
    industry_name_l1: item["Industry Name L1"],
    industry_name_l2: item["Industry Name L2"],
    created_timestamp: item.created_timestamp,
    income_id: item["Income Id"],
  }));

  return (
    <DashboardLayout>
      <OpportunitiesGridClient initialData={mappedData} />
    </DashboardLayout>
  );
}
