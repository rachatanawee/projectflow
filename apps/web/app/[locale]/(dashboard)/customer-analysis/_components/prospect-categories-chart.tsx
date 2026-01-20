"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProspectCategoriesChartProps {
  data: Array<{
    category: string;
    count: number;
    totalRevenue: number;
    avgPredictedOutcome: number;
  }>;
}

export function ProspectCategoriesChart({ data }: ProspectCategoriesChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const chartData = data.slice(0, 6).map(item => ({
    name: item.category.length > 15 ? item.category.substring(0, 15) + '...' : item.category,
    opportunities: item.count,
    revenue: item.totalRevenue,
    avgOutcome: item.avgPredictedOutcome,
    fullName: item.category
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Prospect Categories</CardTitle>
        <CardDescription>
          Opportunity distribution by prospect category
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
              formatter={(value: number, name: string) => {
                if (name === 'opportunities') {
                  return [value, 'Opportunities'];
                } else if (name === 'revenue') {
                  return [formatCurrency(value), 'Revenue'];
                } else if (name === 'avgOutcome') {
                  return [`${value.toFixed(1)}%`, 'Avg Prediction'];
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
            <Bar dataKey="opportunities" fill="#ffc658" name="opportunities" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
