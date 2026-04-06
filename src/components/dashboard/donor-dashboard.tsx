"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import RecommendationTool from "./recommendation-tool";

const impactStats = [
    { label: "Total Meals Donated", value: "1,250" },
    { label: "Food Saved (lbs)", value: "800 lbs" },
    { label: "Lives Touched", value: "Communities in Anytown" },
];

const pastListings = [
    { id: "LST001", date: "2023-10-26", item: "Leftover Sandwiches", status: "Completed", ngo: "City Outreach" },
    { id: "LST002", date: "2023-10-15", item: "Bagels and Pastries", status: "Completed", ngo: "Hope Shelter" },
    { id: "LST003", date: "2023-09-30", item: "Crate of Apples", status: "Completed", ngo: "Green Community" },
];

export default function DonorDashboard() {
  return (
    <div className="space-y-8 mt-8">
      {/* Impact Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {impactStats.map(stat => (
            <Card key={stat.label}>
            <CardHeader>
                <CardDescription>{stat.label}</CardDescription>
                <CardTitle className="font-headline text-4xl">{stat.value}</CardTitle>
            </CardHeader>
            </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Past Listings */}
        <div className="lg:col-span-2">
            <Card>
            <CardHeader>
                <CardTitle>Your Donation History</CardTitle>
                <CardDescription>A record of all your past food listings.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Picked up by</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {pastListings.map((listing) => (
                    <TableRow key={listing.id}>
                        <TableCell>{listing.id}</TableCell>
                        <TableCell>{listing.date}</TableCell>
                        <TableCell>{listing.item}</TableCell>
                        <TableCell><Badge variant="default" className="bg-primary/80">{listing.status}</Badge></TableCell>
                        <TableCell>{listing.ngo}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            </Card>
        </div>

        {/* AI Recommendation Tool */}
        <div className="lg:col-span-1">
            <RecommendationTool />
        </div>
      </div>
    </div>
  );
}
