"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CustomerLifecycleChartProps {
  data: Array<{
    progress: string;
    count: number;
    totalRevenue: number;
  }>;
}

export function CustomerLifecycleChart({ data }: CustomerLifecycleChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const chartData = data.slice(0, 6).map(item => ({
    name: item.progress.length > 12 ? item.progress.substring(0, 12) + '...' : item.progress,
    opportunities: item.count,
    revenue: item.totalRevenue,
    fullName: item.progress
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Lifecycle</CardTitle>
        <CardDescription>
          Opportunities distribution by progress stage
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
            <YAxis fontSize={12} />
            <Tooltip
              formatter={(value: number, name: string) => [
                name === 'opportunities' ? value : formatCurrency(value),
                name === 'opportunities' ? 'Opportunities' : 'Revenue'
              ]}
              labelFormatter={(label, payload) => {
                if (payload && payload[0]) {
                  return payload[0].payload.fullName;
                }
                return label;
              }}
            />
            <Bar dataKey="opportunities" fill="#82ca9d" name="opportunities" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
