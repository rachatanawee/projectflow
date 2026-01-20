"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface TopCustomersTableProps {
  data: Array<{
    customerName: string;
    totalRevenue: number;
    opportunityCount: number;
    avgPredictedOutcome: number;
  }>;
}

export function TopCustomersTable({ data }: TopCustomersTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Customers by Revenue</CardTitle>
        <CardDescription>
          Highest revenue generating customers and their metrics
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer Name</TableHead>
              <TableHead className="text-right">Total Revenue</TableHead>
              <TableHead className="text-right">Opportunities</TableHead>
              <TableHead className="text-right">Avg Prediction</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.slice(0, 10).map((customer, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">
                  {customer.customerName.length > 30
                    ? customer.customerName.substring(0, 30) + '...'
                    : customer.customerName
                  }
                </TableCell>
                <TableCell className="text-right font-mono">
                  {formatCurrency(customer.totalRevenue)}
                </TableCell>
                <TableCell className="text-right">
                  {customer.opportunityCount}
                </TableCell>
                <TableCell className="text-right">
                  {formatPercentage(customer.avgPredictedOutcome)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {data.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No customer data available
          </div>
        )}
      </CardContent>
    </Card>
  );
}
