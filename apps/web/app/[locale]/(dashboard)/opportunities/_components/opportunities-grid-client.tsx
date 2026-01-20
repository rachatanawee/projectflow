"use client";

import type { ColumnDef } from "@tanstack/react-table";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import { DataGrid } from "@/components/tablecn/data-grid/data-grid";
import { DataGridKeyboardShortcuts } from "@/components/tablecn/data-grid/data-grid-keyboard-shortcuts";
import { DataGridRowHeightMenu } from "@/components/tablecn/data-grid/data-grid-row-height-menu";
import { DataGridSortMenu } from "@/components/tablecn/data-grid/data-grid-sort-menu";
import { DataGridViewMenu } from "@/components/tablecn/data-grid/data-grid-view-menu";
import { useDataGrid } from "@/components/tablecn/hooks/use-data-grid";
import { useWindowSize } from "@/components/tablecn/hooks/use-window-size";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";

import { DataTableFacetedFilter } from "@/components/tablecn/data-table/data-table-faceted-filter";
import { DataTableFilterList } from "@/components/tablecn/data-table/data-table-filter-list";

export interface OpportunityData {
  id: string;
  topic: string;
  opportunity_number: string;
  prospect_number: string;
  opencase_id: string;
  sales_pic: string;
  sales_group: string;
  customer_name: string;
  project_code: string;
  biz_sec_name: string;
  biz_domain_name: string;
  biz_sec_biz_domain: string;
  income_type: string;
  progress: string;
  probability: number;
  prospect_category: string;
  created_date: string;
  so_plan_date: string;
  so_actual_date: string;
  income_code: string;
  so_plan_amount: number;
  so_actual_amount: number;
  iv_date: string;
  iv_amount: number;
  product_name_vams: string;
  proposed_solution: string;
  solution_name: string;
  business_model: string;
  interface: string;
  owner: string;
  sales_cycle_length_days: number;
  tasks: number;
  appointments: number;
  emails: number;
  phone_calls: number;
  activities_total: number;
  banti_version: string;
  budget_score: number;
  authority_score: number;
  need_score: number;
  timing_score: number;
  interest_score: number;
  competitiveness_score: number;
  scenario_sales_score: number;
  customer_sales_phase_score: number;
  banti_score: number;
  customer_level: string;
  industry_code_dbd: string;
  industry_details_dbd: string;
  industry_name_l1: string;
  industry_name_l2: string;
  created_timestamp: string;
  income_id: string;
}

interface OpportunitiesGridClientProps {
  initialData: OpportunityData[];
}

const STORAGE_KEY = "opportunities-data-grid-settings";

export function OpportunitiesGridClient({ initialData }: OpportunitiesGridClientProps) {
  const [data, setData] = React.useState<OpportunityData[]>(initialData);

  const windowSize = useWindowSize({ defaultHeight: 760 });

  const [savedState] = React.useState(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return null;
      const parsed = JSON.parse(stored);
      if (parsed.columnPinning && typeof parsed.columnPinning === 'object') {
        if (!parsed.columnPinning.left) parsed.columnPinning.left = [];
        if (!parsed.columnPinning.right) parsed.columnPinning.right = [];
      }
      return parsed;
    } catch {
      return null;
    }
  });



  const columns = React.useMemo<ColumnDef<OpportunityData>[]>(
    () => [
      { id: "topic", accessorKey: "topic", header: "Topic", minSize: 200, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); }, meta: { label: "Topic", variant: "text", cell: { variant: "long-text" } } },
      { id: "opportunity_number", accessorKey: "opportunity_number", header: "Opportunity Number", minSize: 150, meta: { label: "Opportunity Number", cell: { variant: "short-text" } } },
      { id: "prospect_number", accessorKey: "prospect_number", header: "Prospect Number", minSize: 150, meta: { label: "Prospect Number", cell: { variant: "short-text" } } },
      { id: "opencase_id", accessorKey: "opencase_id", header: "Opencase ID", minSize: 150, meta: { label: "Opencase ID", cell: { variant: "short-text" } } },
      { id: "sales_pic", accessorKey: "sales_pic", header: "Sales PIC", minSize: 150, meta: { label: "Sales PIC", cell: { variant: "short-text" } } },
      { id: "sales_group", accessorKey: "sales_group", header: "Sales Group", minSize: 150, meta: { label: "Sales Group", cell: { variant: "short-text" } } },
      { id: "customer_name", accessorKey: "customer_name", header: "Customer Name", minSize: 200, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, meta: { label: "Customer Name", variant: "text", cell: { variant: "long-text" } } },
      { id: "project_code", accessorKey: "project_code", header: "Project Code", minSize: 150, meta: { label: "Project Code", cell: { variant: "short-text" } } },
      { id: "biz_sec_name", accessorKey: "biz_sec_name", header: "Biz Sec Name", minSize: 150, meta: { label: "Biz Sec Name", cell: { variant: "short-text" } } },
      { id: "biz_domain_name", accessorKey: "biz_domain_name", header: "Biz Domain Name", minSize: 150, meta: { label: "Biz Domain Name", cell: { variant: "short-text" } } },
      { id: "biz_sec_biz_domain", accessorKey: "biz_sec_biz_domain", header: "Biz Sec.Biz Domain", minSize: 180, meta: { label: "Biz Sec.Biz Domain", cell: { variant: "short-text" } } },
      { id: "income_type", accessorKey: "income_type", header: "Income Type", minSize: 120, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, meta: { label: "Income Type", variant: "text", cell: { variant: "short-text" } } },
      { id: "progress", accessorKey: "progress", header: "Progress", minSize: 120, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, meta: { label: "Progress", variant: "text", cell: { variant: "short-text" } } },
      { id: "probability", accessorKey: "probability", header: "Probability", minSize: 120, meta: { label: "Probability", cell: { variant: "number" } } },
      { id: "prospect_category", accessorKey: "prospect_category", header: "Prospect Category", minSize: 150, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, meta: { label: "Prospect Category", variant: "text", cell: { variant: "short-text" } } },
      { id: "created_date", accessorKey: "created_date", header: "Created Date", minSize: 120, cell: ({ row }) => { const value = row.original.created_date; if (!value) return null; const date = new Date(value); return date.toISOString().split('T')[0]; }, meta: { label: "Created Date", cell: { variant: "date" } } },
      { id: "so_plan_date", accessorKey: "so_plan_date", header: "SO Plan Date", minSize: 120, cell: ({ row }) => { const value = row.original.so_plan_date; if (!value) return null; const date = new Date(value); return date.toISOString().split('T')[0]; }, meta: { label: "SO Plan Date", cell: { variant: "date" } } },
      { id: "so_actual_date", accessorKey: "so_actual_date", header: "SO Actual Date", minSize: 120, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, cell: ({ row }) => { const value = row.original.so_actual_date; if (!value) return null; const date = new Date(value); return date.toISOString().split('T')[0]; }, meta: { label: "SO Actual Date", variant: "text", cell: { variant: "date" } } },
      { id: "income_code", accessorKey: "income_code", header: "Income Code", minSize: 120, meta: { label: "Income Code", cell: { variant: "short-text" } } },
      { id: "so_plan_amount", accessorKey: "so_plan_amount", header: "SO Plan Amount", minSize: 150, cell: ({ row }) => { const value = row.original.so_plan_amount; return (<div className="text-right">{value?.toLocaleString()}</div>); }, meta: { label: "SO Plan Amount", cell: { variant: "number" } } },
      { id: "so_actual_amount", accessorKey: "so_actual_amount", header: "SO Actual Amount", minSize: 150, cell: ({ row }) => { const value = row.original.so_actual_amount; return (<div className="text-right">{value?.toLocaleString()}</div>); }, meta: { label: "SO Actual Amount", cell: { variant: "number" } } },
      { id: "iv_date", accessorKey: "iv_date", header: "IV Date", minSize: 120, cell: ({ row }) => { const value = row.original.iv_date; if (!value) return null; const date = new Date(value); return date.toISOString().split('T')[0]; }, meta: { label: "IV Date", cell: { variant: "date" } } },
      { id: "iv_amount", accessorKey: "iv_amount", header: "IV Amount", minSize: 150, cell: ({ row }) => { const value = row.original.iv_amount; return (<div className="text-right">{value?.toLocaleString()}</div>); }, meta: { label: "IV Amount", cell: { variant: "number" } } },
      { id: "product_name_vams", accessorKey: "product_name_vams", header: "Product Name (VAMS)", minSize: 180, meta: { label: "Product Name (VAMS)", cell: { variant: "short-text" } } },
      { id: "proposed_solution", accessorKey: "proposed_solution", header: "Proposed Solution", minSize: 180, meta: { label: "Proposed Solution", cell: { variant: "short-text" } } },
      { id: "solution_name", accessorKey: "solution_name", header: "Solution Name", minSize: 180, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, meta: { label: "Solution Name", variant: "text", cell: { variant: "long-text" } } },
      { id: "business_model", accessorKey: "business_model", header: "Business Model", minSize: 150, meta: { label: "Business Model", cell: { variant: "short-text" } } },
      { id: "interface", accessorKey: "interface", header: "Interface", minSize: 120, meta: { label: "Interface", cell: { variant: "short-text" } } },
      { id: "owner", accessorKey: "owner", header: "Owner", minSize: 150, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; if (typeof value === 'string') { const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); } const arr = Array.isArray(value) ? value : [value]; if (arr.length === 0) return true; return arr.includes(row.getValue(id)); }, meta: { label: "Owner", variant: "text", cell: { variant: "short-text" } } },
      { id: "sales_cycle_length_days", accessorKey: "sales_cycle_length_days", header: "Sales Cycle Length Days", minSize: 150, meta: { label: "Sales Cycle Length Days", cell: { variant: "number" } } },
      { id: "tasks", accessorKey: "tasks", header: "Tasks", minSize: 100, meta: { label: "Tasks", cell: { variant: "number" } } },
      { id: "appointments", accessorKey: "appointments", header: "Appointments", minSize: 120, meta: { label: "Appointments", cell: { variant: "number" } } },
      { id: "emails", accessorKey: "emails", header: "Emails", minSize: 100, meta: { label: "Emails", cell: { variant: "number" } } },
      { id: "phone_calls", accessorKey: "phone_calls", header: "Phone Calls", minSize: 120, meta: { label: "Phone Calls", cell: { variant: "number" } } },
      { id: "activities_total", accessorKey: "activities_total", header: "Activities Total", minSize: 120, meta: { label: "Activities Total", cell: { variant: "number" } } },
      { id: "banti_version", accessorKey: "banti_version", header: "BANTI Version", minSize: 120, meta: { label: "BANTI Version", cell: { variant: "short-text" } } },
      { id: "budget_score", accessorKey: "budget_score", header: "Budget Score", minSize: 120, meta: { label: "Budget Score", cell: { variant: "number" } } },
      { id: "authority_score", accessorKey: "authority_score", header: "Authority Score", minSize: 120, meta: { label: "Authority Score", cell: { variant: "number" } } },
      { id: "need_score", accessorKey: "need_score", header: "Need Score", minSize: 120, meta: { label: "Need Score", cell: { variant: "number" } } },
      { id: "timing_score", accessorKey: "timing_score", header: "Timing Score", minSize: 120, meta: { label: "Timing Score", cell: { variant: "number" } } },
      { id: "interest_score", accessorKey: "interest_score", header: "Interest Score", minSize: 120, meta: { label: "Interest Score", cell: { variant: "number" } } },
      { id: "competitiveness_score", accessorKey: "competitiveness_score", header: "Competitiveness Score", minSize: 150, meta: { label: "Competitiveness Score", cell: { variant: "number" } } },
      { id: "scenario_sales_score", accessorKey: "scenario_sales_score", header: "Scenario Sales Score", minSize: 150, meta: { label: "Scenario Sales Score", cell: { variant: "number" } } },
      { id: "customer_sales_phase_score", accessorKey: "customer_sales_phase_score", header: "Customer Sales Phase Score", minSize: 180, meta: { label: "Customer Sales Phase Score", cell: { variant: "number" } } },
      { id: "banti_score", accessorKey: "banti_score", header: "BANTI Score", minSize: 120, meta: { label: "BANTI Score", cell: { variant: "number" } } },
      { id: "customer_level", accessorKey: "customer_level", header: "Customer Level", minSize: 120, meta: { label: "Customer Level", cell: { variant: "short-text" } } },
      { id: "industry_code_dbd", accessorKey: "industry_code_dbd", header: "Industry Code (DBD)", minSize: 150, meta: { label: "Industry Code (DBD)", cell: { variant: "short-text" } } },
      { id: "industry_details_dbd", accessorKey: "industry_details_dbd", header: "Industry Details (DBD)", minSize: 180, meta: { label: "Industry Details (DBD)", cell: { variant: "short-text" } } },
      { id: "industry_name_l1", accessorKey: "industry_name_l1", header: "Industry Name L1", minSize: 150, meta: { label: "Industry Name L1", cell: { variant: "short-text" } } },
      { id: "industry_name_l2", accessorKey: "industry_name_l2", header: "Industry Name L2", minSize: 150, meta: { label: "Industry Name L2", cell: { variant: "short-text" } } },
      { id: "created_timestamp", accessorKey: "created_timestamp", header: "Created Timestamp", minSize: 150, meta: { label: "Created Timestamp", cell: { variant: "short-text" } } },
      { id: "income_id", accessorKey: "income_id", header: "Income ID", minSize: 120, meta: { label: "Income ID", cell: { variant: "short-text" } } },
    ],
    [],
  );

  const { table, ...dataGridProps } = useDataGrid({
    columns,
    data,
    onDataChange: setData,
    getRowId: (row) => row.id,
    enableSearch: true,
    enableColumnFilters: true,
    initialState: savedState ? {
      columnVisibility: savedState.columnVisibility,
      columnOrder: savedState.columnOrder,
      sorting: savedState.sorting,
      columnSizing: savedState.columnSizing,
      columnPinning: savedState.columnPinning,
    } : undefined,
    meta: {
      queryKeys: {
        page: 'page',
        perPage: 'perPage',
        sort: 'sort',
        filters: 'filters',
        joinOperator: 'joinOperator',
      },
    },
  });

  React.useEffect(() => {
    try {
      const currentState = table.getState();
      const state: any = {};
      
      if (Object.keys(currentState.columnVisibility).length > 0) {
        state.columnVisibility = { ...currentState.columnVisibility };
      }
      if (currentState.columnOrder.length > 0) {
        state.columnOrder = [...currentState.columnOrder];
      }
      if (currentState.sorting.length > 0) {
        state.sorting = [...currentState.sorting];
      }
      if (Object.keys(currentState.columnSizing).length > 0) {
        state.columnSizing = { ...currentState.columnSizing };
      }
      if (currentState.columnPinning.left?.length || currentState.columnPinning.right?.length) {
        state.columnPinning = { ...currentState.columnPinning };
      }
      
      if (Object.keys(state).length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (error: any) {
      if (error.name === 'QuotaExceededError') {
        console.warn('localStorage quota exceeded, clearing saved state');
        localStorage.removeItem(STORAGE_KEY);
      } else {
        console.error('Failed to save grid state:', error);
      }
    }
  }, [
    table.getState().columnVisibility,
    table.getState().columnOrder,
    table.getState().sorting,
    table.getState().columnSizing,
    table.getState().columnPinning,
  ]);

  React.useEffect(() => {
    if (savedState?.columnPinning) {
      const timer = setTimeout(() => {
        table.setColumnPinning(savedState.columnPinning);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const searchParams = useSearchParams();

  React.useEffect(() => {
    const filtersParam = searchParams.get('filters');
    if (filtersParam) {
      try {
        const filters = JSON.parse(filtersParam);
        const columnFilters = filters.map((f: any) => ({
          id: f.id,
          value: f.value,
        }));
        table.setColumnFilters(columnFilters);
      } catch (e) {
        // Invalid JSON, ignore
      }
    } else {
      table.setColumnFilters([]);
    }
  }, [searchParams, table]);




  const height = Math.max(300, windowSize.height - 250);

  const totalPlanAmount = React.useMemo(() => {
    const filteredRows = table.getFilteredRowModel().rows;
    return filteredRows.reduce((sum, row) => sum + (row.original.so_plan_amount || 0), 0);
  }, [table.getFilteredRowModel().rows]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Opportunities</h1>
        <p className="text-sm text-muted-foreground">
          All CRM opportunities data
        </p>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          {table.getColumn("topic") && (
            <Input
              placeholder="Filter by topic..."
              value={(table.getColumn("topic")?.getFilterValue() as string) ?? ""}
              onChange={(event) =>
                table.getColumn("topic")?.setFilterValue(event.target.value)
              }
              className="h-8 w-[200px]"
            />
          )}
          {table.getColumn("customer_name") && (
            <DataTableFacetedFilter
              column={table.getColumn("customer_name")}
              title="Customer"
              options={Array.from(new Set(data.map(d => d.customer_name))).map(name => ({
                label: name,
                value: name,
              }))}
              multiple
            />
          )}
          {table.getColumn("solution_name") && (
            <DataTableFacetedFilter
              column={table.getColumn("solution_name")}
              title="Solution"
              options={Array.from(new Set(data.map(d => d.solution_name))).map(name => ({
                label: name,
                value: name,
              }))}
              multiple
            />
          )}
          {table.getColumn("owner") && (
            <DataTableFacetedFilter
              column={table.getColumn("owner")}
              title="Owner"
              options={Array.from(new Set(data.map(d => d.owner))).map(owner => ({
                label: owner,
                value: owner,
              }))}
              multiple
            />
          )}
          {table.getColumn("progress") && (
            <DataTableFacetedFilter
              column={table.getColumn("progress")}
              title="Progress"
              options={Array.from(new Set(data.map(d => d.progress))).sort().map(progress => ({
                label: progress,
                value: progress,
              }))}
              multiple
            />
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              table.getColumn("topic")?.setFilterValue(undefined);
              table.getColumn("customer_name")?.setFilterValue(undefined);
              table.getColumn("solution_name")?.setFilterValue(undefined);
              table.getColumn("owner")?.setFilterValue(undefined);
              table.getColumn("progress")?.setFilterValue(undefined);
            }}
            className="h-8 px-2 lg:px-3"
          >
            Reset All
            <X className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <DataTableFilterList table={table} />
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.setColumnPinning({ left: [], right: [] })}
            className="h-8 px-2 lg:px-3"
          >
            Unpin All
          </Button>
          <DataGridSortMenu table={table} align="end" />
          <DataGridRowHeightMenu table={table} align="end" />
          <DataGridViewMenu table={table} align="end" />
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
            const filteredRows = table.getFilteredRowModel().rows;
            const csvData = filteredRows.map(row => ({
              "Topic": row.original.topic,
              "Opportunity Number": row.original.opportunity_number,
              "Customer Name": row.original.customer_name,
              "Income Code": row.original.income_code,
              "Solution Name": row.original.solution_name,
              "Prospect Category": row.original.prospect_category,
              "Created Date": row.original.created_date,
              "Biz Sec Name": row.original.biz_sec_name,
              "BANTI Score": row.original.banti_score,
              "Owner": row.original.owner,
              "Progress": row.original.progress,
              "Activities Total": row.original.activities_total,
              "SO Plan Amount": row.original.so_plan_amount,
              "SO Plan Date": row.original.so_plan_date,
            }));
            
            const headers = Object.keys(csvData[0] || {});
            const csvContent = [
              headers.join(","),
              ...csvData.map(row =>
                headers.map((header): string => {
                  const value = row[header as keyof typeof row];
                  return typeof value === "string" && value.includes(",")
                    ? `"${value}"`
                    : String(value);
                }).join(",")
              )
            ].join("\n");
            
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `opportunities_${new Date().toISOString().split("T")[0]}.csv`);
            link.style.visibility = "hidden";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
            className="h-8 px-2 lg:px-3"
          >
            Export
            <Download className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
      <DataGridKeyboardShortcuts enableSearch={!!dataGridProps.searchState} />
      <DataGrid {...dataGridProps} table={table} height={height} />
      <div className="flex items-center justify-between border-t bg-muted/50 px-4 py-3">
        <span className="text-sm text-muted-foreground">
          Total rows: {table.getFilteredRowModel().rows.length}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Total SO Amount:</span>
          <span className="font-mono text-lg font-bold text-blue-600">
            {totalPlanAmount.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
