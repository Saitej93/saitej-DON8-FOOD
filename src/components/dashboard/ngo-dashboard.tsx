import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";

const acceptedRequests = [
    { id: "LST001", pickupBy: "2023-11-05", item: "15 Veggie Pizzas", donor: "Pizza Palace", status: "Pending Pickup" },
    { id: "LST003", pickupBy: "2023-11-04", item: "Surplus Bread", donor: "Daily Bread Bakery", status: "Pending Pickup" },
];

const deliveryLogs = [
    { id: "DLV501", date: "2023-11-02", item: "Crate of Apples", status: "Completed" },
    { id: "DLV502", date: "2023-10-30", item: "Canned Goods", status: "Completed" },
    { id: "DLV503", date: "2023-10-28", item: "Hot Meals", status: "Completed" },
]

export default function NgoDashboard() {
  return (
    <div className="space-y-8 mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Accepted Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Your Accepted Requests</CardTitle>
            <CardDescription>Manage your upcoming food pickups.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Pickup By</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {acceptedRequests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell>
                        <div className="font-medium">{req.item}</div>
                        <div className="text-sm text-muted-foreground">from {req.donor}</div>
                    </TableCell>
                    <TableCell>{req.pickupBy}</TableCell>
                    <TableCell><Badge variant="secondary">{req.status}</Badge></TableCell>
                    <TableCell><Button variant="outline" size="sm">View Details</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Delivery Logs */}
        <Card>
          <CardHeader>
            <CardTitle>Delivery Logs</CardTitle>
            <CardDescription>A history of your completed food deliveries.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Date Delivered</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {deliveryLogs.map((log) => (
                        <TableRow key={log.id}>
                            <TableCell className="font-medium">{log.item}</TableCell>
                            <TableCell>{log.date}</TableCell>
                            <TableCell><Badge className="bg-primary/80">{log.status}</Badge></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
