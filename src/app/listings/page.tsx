"use client";

import { MapPin, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

// Mock data for listings
const mockListings = [
  { id: 1, title: "15 Veggie Pizzas", donor: "Pizza Palace", distance: "2.3 miles", type: "Prepared Meals", lat: 34.0522, lng: -118.2437 },
  { id: 2, title: "5 Crates of Apples", donor: "Green Grocer", distance: "4.1 miles", type: "Produce", lat: 34.055, lng: -118.25 },
  { id: 3, title: "Surplus Bread Loaves", donor: "Daily Bread Bakery", distance: "1.5 miles", type: "Bakery", lat: 34.04, lng: -118.23 },
  { id: 4, title: "Canned Soups & Beans", donor: "Community Drive", distance: "8.7 miles", type: "Packaged Goods", lat: 34.06, lng: -118.26 },
  { id: 5, title: "Leftover Catering Trays", donor: "Events Co.", distance: "5.2 miles", type: "Prepared Meals", lat: 34.045, lng: -118.22 },
];

export default function ListingsPage() {

  return (
    <div className="container mx-auto py-12">
      {/* Filters */}
      <div className="mb-8 rounded-lg border bg-card p-6 shadow-sm">
        <h2 className="font-headline text-xl font-semibold mb-4">Filter Listings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
                <Label htmlFor="search">Keyword</Label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="search" placeholder="Search by keyword..." className="pl-9" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Food Type</Label>
                <Select>
                    <SelectTrigger>
                    <SelectValue placeholder="Filter by Food Type" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="prepared-meals">Prepared Meals</SelectItem>
                    <SelectItem value="produce">Produce</SelectItem>
                    <SelectItem value="bakery">Bakery</SelectItem>
                    <SelectItem value="packaged-goods">Packaged Goods</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label>Distance</Label>
                <Select>
                    <SelectTrigger>
                    <SelectValue placeholder="Filter by Distance" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="1">Under 1 mile</SelectItem>
                    <SelectItem value="5">Under 5 miles</SelectItem>
                    <SelectItem value="10">Under 10 miles</SelectItem>
                    <SelectItem value="any">Any distance</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          <Button>Apply Filters</Button>
        </div>
      </div>
      
      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockListings.map((listing) => (
          <Card key={listing.id} className="shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">{listing.title}</CardTitle>
              <CardDescription>by {listing.donor}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Badge variant="outline">{listing.type}</Badge>
                  <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{listing.distance}</span>
                  </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Accept Listing</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
