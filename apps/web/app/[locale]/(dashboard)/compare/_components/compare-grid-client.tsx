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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";
import { DataTableFacetedFilter } from "@/components/tablecn/data-table/data-table-faceted-filter";

export interface CompareData {
  id: string;
  prospect_category: string;
  topic: string;
  income_code: string;
  win_probability_percent: number;
  source_progress: string;
  target_progress: string;
  so_plan_amount: number;
  created_timestamp: string;
}

interface CompareGridClientProps {
  initialData: CompareData[];
}

const STORAGE_KEY = "compare-data-grid-settings";

export function CompareGridClient({ initialData }: CompareGridClientProps) {
  const [data, setData] = React.useState<CompareData[]>(initialData);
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

  const columns = React.useMemo<ColumnDef<CompareData>[]>(
    () => [
      { id: "win_probability_percent", accessorKey: "win_probability_percent", header: "Win Probability %", size: 120, minSize: 120, cell: ({ row }) => <div className="text-center font-medium">{row.original.win_probability_percent}%</div>, meta: { label: "Win Probability %", cell: { variant: "number" } } },
      { id: "topic", accessorKey: "topic", header: "Topic", minSize: 200, enableColumnFilter: true, filterFn: (row, id, value) => { if (!value) return true; const cellValue = row.getValue<string>(id); if (!cellValue) return false; return cellValue.toLowerCase().includes(value.toLowerCase()); }, meta: { label: "Topic", cell: { variant: "long-text" } } },
      { id: "prospect_category", accessorKey: "prospect_category", header: "Prospect Category", minSize: 150, meta: { label: "Prospect Category", cell: { variant: "short-text" } } },
      { id: "income_code", accessorKey: "income_code", header: "Income Code", minSize: 120, meta: { label: "Income Code", cell: { variant: "short-text" } } },
      { id: "source_progress", accessorKey: "source_progress", header: "Source Progress", minSize: 120, enableColumnFilter: true, filterFn: (row, id, value) => { return value.includes(row.getValue(id)); }, meta: { label: "Source Progress", cell: { variant: "short-text" } } },
      { id: "target_progress", accessorKey: "target_progress", header: "Target Progress", minSize: 120, enableColumnFilter: true, filterFn: (row, id, value) => { return value.includes(row.getValue(id)); }, meta: { label: "Target Progress", cell: { variant: "short-text" } } },
      { id: "so_plan_amount", accessorKey: "so_plan_amount", header: "SO Plan Amount", minSize: 150, cell: ({ row }) => <div className="text-right">{row.original.so_plan_amount?.toLocaleString()}</div>, meta: { label: "SO Plan Amount", cell: { variant: "number" } } },
      { id: "created_timestamp", accessorKey: "created_timestamp", header: "Created Timestamp", minSize: 150, cell: ({ row }) => { const value = row.original.created_timestamp; if (!value) return null; return new Date(value).toLocaleString(); }, meta: { label: "Created Timestamp", cell: { variant: "short-text" } } },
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

  const height = Math.max(300, windowSize.height - 250);

  const totalPlanAmount = React.useMemo(() => {
    const filteredRows = table.getFilteredRowModel().rows;
    return filteredRows.reduce((sum, row) => sum + (row.original.so_plan_amount || 0), 0);
  }, [table.getFilteredRowModel().rows]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">Compare Predictions</h1>
        <p className="text-sm text-muted-foreground">
          Compare source and target progress predictions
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
          {table.getColumn("source_progress") && (
            <DataTableFacetedFilter
              column={table.getColumn("source_progress")}
              title="Source Progress"
              options={Array.from(new Set(data.map(d => d.source_progress))).sort().map(progress => ({
                label: progress,
                value: progress,
              }))}
              multiple
            />
          )}
          {table.getColumn("target_progress") && (
            <DataTableFacetedFilter
              column={table.getColumn("target_progress")}
              title="Target Progress"
              options={Array.from(new Set(data.map(d => d.target_progress))).sort().map(progress => ({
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
              table.getColumn("source_progress")?.setFilterValue(undefined);
              table.getColumn("target_progress")?.setFilterValue(undefined);
            }}
            className="h-8 px-2 lg:px-3"
          >
            Reset All
            <X className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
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
                "Win Probability %": row.original.win_probability_percent,
                "Topic": row.original.topic,
                "Prospect Category": row.original.prospect_category,
                "Income Code": row.original.income_code,
                "Source Progress": row.original.source_progress,
                "Target Progress": row.original.target_progress,
                "SO Plan Amount": row.original.so_plan_amount,
                "Created Timestamp": row.original.created_timestamp,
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
              link.setAttribute("download", `compare_predictions_${new Date().toISOString().split("T")[0]}.csv`);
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
