"use client";

import type { ColumnDef } from "@tanstack/react-table";
import * as React from "react";
import { DataGrid } from "@/components/tablecn/data-grid/data-grid";
import { DataGridKeyboardShortcuts } from "@/components/tablecn/data-grid/data-grid-keyboard-shortcuts";
import { DataGridRowHeightMenu } from "@/components/tablecn/data-grid/data-grid-row-height-menu";
import { DataGridSortMenu } from "@/components/tablecn/data-grid/data-grid-sort-menu";
import { DataGridViewMenu } from "@/components/tablecn/data-grid/data-grid-view-menu";
import { useDataGrid } from "@/components/tablecn/hooks/use-data-grid";
import { useWindowSize } from "@/components/tablecn/hooks/use-window-size";
import { DataTableFacetedFilter } from "@/components/tablecn/data-table/data-table-faceted-filter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";

export interface PredictionData {
  id: string;
  win_probability_percent: number;
  topic: string;
  customer_name: string;
  income_code: string;
  solution_name: string;
  prospect_category: string;
  created_date: string;
  biz_sec_name: string;
  banti_score: number;
  owner: string;
  progress: string;
  opportunity_number: string;
  activities_total: number;
  so_plan_amount: number;
  so_plan_date: string;
}

interface DataGridClientProps {
  initialData: PredictionData[];
}

const STORAGE_KEY = "prediction-data-grid-settings";

export function DataGridClient({ initialData }: DataGridClientProps) {
  const [data, setData] = React.useState<PredictionData[]>(initialData);
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const quarter = Math.floor(currentMonth / 3);
  const firstDay = new Date(currentYear, quarter * 3, 1).toISOString().split('T')[0];
  const lastDay = new Date(currentYear, quarter * 3 + 3, 0).toISOString().split('T')[0];
  const [dateRange, setDateRange] = React.useState<{ from: string; to: string }>({ from: firstDay, to: lastDay });
  const [enableDateFilter, setEnableDateFilter] = React.useState(false);
  const windowSize = useWindowSize({ defaultHeight: 760 });

  const [savedState] = React.useState(() => {
    if (typeof window === "undefined") return null;
    try {
      // Clean up old unused keys
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('data-table-prediction-users-')) {
          localStorage.removeItem(key);
        }
      });
      
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return null;
      const parsed = JSON.parse(stored);
      // Validate columnPinning structure
      if (parsed.columnPinning && typeof parsed.columnPinning === 'object') {
        if (!parsed.columnPinning.left) parsed.columnPinning.left = [];
        if (!parsed.columnPinning.right) parsed.columnPinning.right = [];
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const columns = React.useMemo<ColumnDef<PredictionData>[]>(
    () => [

      {
        id: "win_probability_percent",
        accessorKey: "win_probability_percent",
        header: "Win Probability %",
        size: 120,
        minSize: 120,
        cell: ({ row }) => {
          const value = row.original.win_probability_percent;
          return (
            <div className="text-center font-medium">
              {value}%
            </div>
          );
        },
        meta: {
          label: "Win Probability %",
          cell: {
            variant: "number",
          },
        },
      },
      {
        id: "topic",
        accessorKey: "topic",
        header: "Topic",
        minSize: 200,
        enableColumnFilter: true,
        filterFn: (row, id, value) => {
          if (!value) return true;
          const cellValue = row.getValue<string>(id);
          if (!cellValue) return false;
          return cellValue.toLowerCase().includes(value.toLowerCase());
        },
        meta: {
          label: "Topic",
          cell: {
            variant: "long-text",
          },
        },
      },
      {
        id: "customer_name",
        accessorKey: "customer_name",
        header: "Customer Name",
        minSize: 200,
        enableColumnFilter: true,
        filterFn: (row, id, value) => {
          return value.includes(row.getValue(id));
        },
        meta: {
          label: "Customer Name",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "solution_name",
        accessorKey: "solution_name",
        header: "Solution Name",
        minSize: 180,
        enableColumnFilter: true,
        filterFn: (row, id, value) => {
          return value.includes(row.getValue(id));
        },
        meta: {
          label: "Solution Name",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "prospect_category",
        accessorKey: "prospect_category",
        header: "Prospect Category",
        minSize: 150,
        meta: {
          label: "Prospect Category",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "created_date",
        accessorKey: "created_date",
        header: "Created Date",
        minSize: 120,
        cell: ({ row }) => {
          const value = row.original.created_date;
          if (!value) return null;
          const date = new Date(value);
          return date.toISOString().split('T')[0];
        },
        meta: {
          label: "Created Date",
          cell: {
            variant: "date",
          },
        },
      },
      {
        id: "biz_sec_name",
        accessorKey: "biz_sec_name",
        header: "Biz Sec Name",
        minSize: 150,
        meta: {
          label: "Biz Sec Name",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "banti_score",
        accessorKey: "banti_score",
        header: "BANTI Score",
        minSize: 120,
        meta: {
          label: "BANTI Score",
          cell: {
            variant: "number",
          },
        },
      },
      {
        id: "income_code",
        accessorKey: "income_code",
        header: "Income Code",
        minSize: 120,
        meta: {
          label: "Income Code",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "owner",
        accessorKey: "owner",
        header: "Owner",
        minSize: 150,
        enableColumnFilter: true,
        filterFn: (row, id, value) => {
          return value.includes(row.getValue(id));
        },
        meta: {
          label: "Owner",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "progress",
        accessorKey: "progress",
        header: "Progress",
        minSize: 120,
        enableColumnFilter: true,
        filterFn: (row, id, value) => {
          return value.includes(row.getValue(id));
        },
        meta: {
          label: "Progress",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "opportunity_number",
        accessorKey: "opportunity_number",
        header: "Opportunity Number",
        minSize: 150,
        meta: {
          label: "Opportunity Number",
          cell: {
            variant: "short-text",
          },
        },
      },
      {
        id: "activities_total",
        accessorKey: "activities_total",
        header: "Activities Total",
        minSize: 120,
        meta: {
          label: "Activities Total",
          cell: {
            variant: "number",
          },
        },
      },
      {
        id: "so_plan_amount",
        accessorKey: "so_plan_amount",
        header: "SO Plan Amount",
        minSize: 150,
        cell: ({ row }) => {
          const value = row.original.so_plan_amount;
          return (
            <div className="text-right">
              {value?.toLocaleString()}
            </div>
          );
        },
        meta: {
          label: "SO Plan Amount",
          cell: {
            variant: "number",
          },
        },
      },
      {
        id: "so_plan_date",
        accessorKey: "so_plan_date",
        header: "SO Plan Date",
        minSize: 120,
        enableColumnFilter: true,
        filterFn: (row, columnId, filterValue) => {
          const { from, to } = filterValue as { from: string; to: string };
          if (!from && !to) return true;
          const cellValue = row.getValue(columnId) as string;
          if (!cellValue) return false;
          if (from && cellValue < from) return false;
          if (to && cellValue > to) return false;
          return true;
        },
        cell: ({ row }) => {
          const value = row.original.so_plan_date;
          if (!value) return null;
          const date = new Date(value);
          return date.toISOString().split('T')[0];
        },
        meta: {
          label: "SO Plan Date",
          cell: {
            variant: "date",
          },
        },
      },
    ],
    [],
  );

  const { table, ...dataGridProps } = useDataGrid({
    columns,
    data,
    onDataChange: setData,
    getRowId: (row) => row.id,
    enableSearch: true,
    initialState: savedState ? {
      columnVisibility: savedState.columnVisibility,
      columnOrder: savedState.columnOrder,
      sorting: savedState.sorting,
      columnSizing: savedState.columnSizing,
      columnPinning: savedState.columnPinning,
    } : undefined,
  });

  React.useEffect(() => {
    try {
      const state = {
        columnVisibility: table.getState().columnVisibility,
        columnOrder: table.getState().columnOrder,
        sorting: table.getState().sorting,
        columnSizing: table.getState().columnSizing,
        columnPinning: table.getState().columnPinning,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save grid state:', error);
    }
  }, [
    table.getState().columnVisibility,
    table.getState().columnOrder,
    table.getState().sorting,
    table.getState().columnSizing,
    table.getState().columnPinning,
  ]);

  // Force re-render after mount to apply pinned column styles
  React.useEffect(() => {
    if (savedState?.columnPinning) {
      const timer = setTimeout(() => {
        table.setColumnPinning(savedState.columnPinning);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  React.useEffect(() => {
    table.getColumn("so_plan_date")?.setFilterValue(enableDateFilter ? dateRange : { from: "", to: "" });
  }, [dateRange, enableDateFilter, table]);

  const height = Math.max(300, windowSize.height - 250);

  // Calculate total of so_plan_amount from filtered rows
  const totalPlanAmount = React.useMemo(() => {
    const filteredRows = table.getFilteredRowModel().rows;
    return filteredRows.reduce((sum, row) => sum + (row.original.so_plan_amount || 0), 0);
  }, [table.getFilteredRowModel().rows]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Prediction</h1>
        <p className="text-sm text-muted-foreground">
          AI-generated predictions for your opportunities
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
          <div className="flex items-center gap-0.5 border rounded px-0.5 py-0.5" title="Filter by SO Plan Date">
            <input
              type="checkbox"
              checked={enableDateFilter}
              onChange={(e) => setEnableDateFilter(e.target.checked)}
              className="h-3 w-3 rounded border-input ml-0.5"
            />
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
              disabled={!enableDateFilter}
              className="h-6 w-[90px] rounded border-0 bg-transparent px-0.5 text-xs disabled:opacity-50"
            />
            <span className="text-xs text-muted-foreground">-</span>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
              disabled={!enableDateFilter}
              className="h-6 w-[90px] rounded border-0 bg-transparent px-0.5 text-xs disabled:opacity-50"
            />
          </div>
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
              setDateRange({ from: firstDay, to: lastDay });
              setEnableDateFilter(false);
            }}
            className="h-8 px-2 lg:px-3"
          >
            Reset All
            <X className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const filteredRows = table.getFilteredRowModel().rows;
            const csvData = filteredRows.map(row => ({
              "Win Probability %": row.original.win_probability_percent,
              "Topic": row.original.topic,
              "Customer Name": row.original.customer_name,
              "Income Code": row.original.income_code,
              "Solution Name": row.original.solution_name,
              "Prospect Category": row.original.prospect_category,
              "Created Date": row.original.created_date,
              "Biz Sec Name": row.original.biz_sec_name,
              "BANTI Score": row.original.banti_score,
              "Owner": row.original.owner,
              "Progress": row.original.progress,
              "Opportunity Number": row.original.opportunity_number,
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
            link.setAttribute("download", `predictions_${new Date().toISOString().split("T")[0]}.csv`);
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
      <div
        role="toolbar"
        aria-orientation="horizontal"
        className="flex items-center gap-2 self-end"
      >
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
