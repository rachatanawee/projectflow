"use client";

import type { ColumnDef } from "@tanstack/react-table";
import * as React from "react";
import { DataTable } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { DataTableAdvancedToolbar } from "@/components/tablecn/data-table/data-table-advanced-toolbar";
import { DataTableFacetedFilter } from "@/components/tablecn/data-table/data-table-faceted-filter";
import { formatSystemNumber } from "@/lib/format-utils";
import type { CRMPrediction } from "../_lib/queries";

interface CRMDataTableProps {
  initialData: CRMPrediction[];
}

export function CRMDataTable({ initialData }: CRMDataTableProps) {
  const uniqueCustomers = React.useMemo(() => {
    const customers = new Set<string>();
    initialData.forEach((row) => {
      if (row["Customer Name"]) customers.add(row["Customer Name"]);
    });
    return Array.from(customers).sort().map((c) => ({ label: c, value: c }));
  }, [initialData]);

  const uniqueSolutions = React.useMemo(() => {
    const solutions = new Set<string>();
    initialData.forEach((row) => {
      if (row["Solution Name"]) solutions.add(row["Solution Name"]);
    });
    return Array.from(solutions).sort().map((s) => ({ label: s, value: s }));
  }, [initialData]);

  const uniqueOwners = React.useMemo(() => {
    const owners = new Set<string>();
    initialData.forEach((row) => {
      if (row.Owner) owners.add(row.Owner);
    });
    return Array.from(owners).sort().map((o) => ({ label: o, value: o }));
  }, [initialData]);

  const columns = React.useMemo<ColumnDef<CRMPrediction>[]>(
    () => [
      {
        accessorKey: "predicted_outcome",
        header: "Predicted",
        enablePinning: true,
        cell: ({ row }) => {
          const value = row.getValue("predicted_outcome") as number;
          return (
            <Badge variant={value === 1 ? "default" : "destructive"}>
              {value === 1 ? "Win" : "Lost"}
            </Badge>
          );
        },
        filterFn: (row, id, value) => {
          return value.includes(String(row.getValue(id)));
        },
      },
      {
        accessorKey: "Opportunity Number",
        header: "Opportunity #",
        enablePinning: true,
      },
      {
        accessorKey: "topic",
        header: "Topic",
        enablePinning: true,
      },
      {
        accessorKey: "Customer Name",
        header: "Customer",
        enablePinning: true,
      },
      {
        accessorKey: "Income Code",
        header: "Income Code",
        enablePinning: true,
      },
      {
        accessorKey: "Solution Name",
        header: "Solution",
        enablePinning: true,
      },
      {
        accessorKey: "Prospect Category",
        header: "Category",
        enablePinning: true,
      },
      {
        accessorKey: "Created Date",
        header: "Created",
        enablePinning: true,
      },
      {
        accessorKey: "Biz Sec Name",
        header: "Business Sector",
        enablePinning: true,
      },
      {
        accessorKey: "BANTI Score (Total)",
        header: "BANTI Score",
        enablePinning: true,
      },
      {
        accessorKey: "Owner",
        header: "Owner",
        enablePinning: true,
      },
      {
        accessorKey: "progress",
        header: "Progress",
        enablePinning: true,
      },
      {
        accessorKey: "activities_total",
        header: "Activities",
        enablePinning: true,
      },
      {
        accessorKey: "so_plan_amount",
        header: "Plan Amount",
        enablePinning: true,
        cell: ({ row }) => {
          const value = row.getValue("so_plan_amount") as number;
          return (
            <div className="text-right">
              {formatSystemNumber(value, {
                number_decimal_places: '0',
                number_thousands_separator: 'true'
              })}
            </div>
          );
        },
      },
      {
        accessorKey: "So Plan Date",
        header: "Plan Date",
        enablePinning: true,
      },
    ],
    [],
  );

  // Calculate total of so_plan_amount
  const totalPlanAmount = React.useMemo(() => {
    return initialData.reduce((sum, row) => sum + (row.so_plan_amount || 0), 0);
  }, [initialData]);

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={initialData}
        searchKey="topic"
        searchPlaceholder="Search by topic..."
        enableExport={true}
        exportFilename="crm-predictions"
        customFilters={(table) => (
          <DataTableAdvancedToolbar table={table}>
            <DataTableFacetedFilter
              column={table.getColumn("predicted_outcome")}
              title="Predicted"
              options={[
                { label: "Win", value: "1" },
                { label: "Lost", value: "0" },
              ]}
              multiple
            />
            <DataTableFacetedFilter
              column={table.getColumn("Customer Name")}
              title="Customer"
              options={uniqueCustomers}
              multiple
            />
            <DataTableFacetedFilter
              column={table.getColumn("Solution Name")}
              title="Solution"
              options={uniqueSolutions}
              multiple
            />
            <DataTableFacetedFilter
              column={table.getColumn("Owner")}
              title="Owner"
              options={uniqueOwners}
              multiple
            />
          </DataTableAdvancedToolbar>
        )}
      />
      <div className="flex justify-between items-center border-t bg-muted/50 px-4 py-3">
        <div className="flex items-center gap-4">
          <span className="font-medium text-muted-foreground">Total Rows: {initialData.length}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-medium text-muted-foreground">Total SO Amount:</span>
          <span className="font-mono text-lg font-bold text-blue-600">
            {formatSystemNumber(totalPlanAmount, {
              number_decimal_places: '0',
              number_thousands_separator: 'true'
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
