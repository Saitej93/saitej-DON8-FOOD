import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DonorDashboard from "@/components/dashboard/donor-dashboard";
import NgoDashboard from "@/components/dashboard/ngo-dashboard";
import AdminDashboard from "@/components/dashboard/admin-dashboard";

export default function DashboardPage() {
  // In a real app, the user's role would be determined from their session.
  // Here, we use tabs to simulate switching between roles.

  return (
    <div className="container mx-auto py-12">
      <h1 className="font-headline text-3xl font-bold mb-2">Your Dashboard</h1>
      <p className="text-muted-foreground mb-8">
        Welcome! Here's an overview of your activity and impact.
      </p>

      <Tabs defaultValue="donor" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="donor">Donor View</TabsTrigger>
          <TabsTrigger value="ngo">NGO View</TabsTrigger>
          <TabsTrigger value="admin">Admin View</TabsTrigger>
        </TabsList>
        <TabsContent value="donor">
          <DonorDashboard />
        </TabsContent>
        <TabsContent value="ngo">
          <NgoDashboard />
        </TabsContent>
        <TabsContent value="admin">
          <AdminDashboard />
        </TabsContent>
      </Tabs>
    </div>
  );
}
