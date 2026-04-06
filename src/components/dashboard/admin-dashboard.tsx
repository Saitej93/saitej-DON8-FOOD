"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ChartConfig, ChartContainer } from "@/components/ui/chart"

const topStats = [
    { label: "Total Users", value: "1,523" },
    { label: "Meals Served (All Time)", value: "25,480" },
    { label: "Food Saved (This Month)", value: "1.2 tons" },
    { label: "Active Listings", value: "42" },
];

const chartData = [
  { month: "January", meals: 1860 },
  { month: "February", meals: 3050 },
  { month: "March", meals: 2370 },
  { month: "April", meals: 4340 },
  { month: "May", meals: 5900 },
  { month: "June", meals: 4290 },
];

const chartConfig = {
  meals: {
    label: "Meals",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function AdminDashboard() {
  return (
    <div className="space-y-8 mt-8">
      {/* Top Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {topStats.map(stat => (
            <Card key={stat.label}>
            <CardHeader>
                <CardDescription>{stat.label}</CardDescription>
                <CardTitle className="font-headline text-4xl">{stat.value}</CardTitle>
            </CardHeader>
            </Card>
        ))}
      </div>

      {/* Charts */}
      <Card>
        <CardHeader>
            <CardTitle>Meals Served Over Time</CardTitle>
            <CardDescription>Monthly overview of meals delivered to communities.</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis />
                    <Tooltip 
                        cursor={{fill: 'hsl(var(--muted))'}}
                        contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: 'var(--radius)'}}
                    />
                    <Bar dataKey="meals" fill="var(--color-meals)" radius={4} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
