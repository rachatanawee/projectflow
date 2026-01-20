"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface OwnerPerformanceChartProps {
  data: Array<{
    owner: string;
    totalRevenue: number;
    opportunityCount: number;
    avgPredictedOutcome: number;
    customerCount: number;
  }>;
}

export function OwnerPerformanceChart({ data }: OwnerPerformanceChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const chartData = data.slice(0, 8).map(item => ({
    name: item.owner.length > 12 ? item.owner.substring(0, 12) + '...' : item.owner,
    revenue: item.totalRevenue,
    opportunities: item.opportunityCount,
    customers: item.customerCount,
    avgOutcome: item.avgPredictedOutcome,
    fullName: item.owner
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Owner Performance</CardTitle>
        <CardDescription>
          Revenue and opportunity metrics by owner
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
            />
            <YAxis
              yAxisId="revenue"
              orientation="left"
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
              fontSize={12}
            />
            <YAxis
              yAxisId="opportunities"
              orientation="right"
              fontSize={12}
            />
            <Tooltip
              formatter={(value: number, name: string, props) => {
                if (name === 'revenue') {
                  return [formatCurrency(value), 'Revenue'];
                } else if (name === 'opportunities') {
                  return [value, 'Opportunities'];
                } else if (name === 'customers') {
                  return [value, 'Customers'];
                }
                return [value, name];
              }}
              labelFormatter={(label, payload) => {
                if (payload && payload[0]) {
                  return payload[0].payload.fullName;
                }
                return label;
              }}
            />
            <Bar yAxisId="revenue" dataKey="revenue" fill="#8884d8" name="revenue" />
            <Bar yAxisId="opportunities" dataKey="opportunities" fill="#82ca9d" name="opportunities" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
