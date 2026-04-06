"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

const formSchema = z.object({
  donorName: z.string().min(2, "Name is too short"),
  location: z.string().min(5, "Please provide a valid address."),
  foodType: z.string().min(1, "Please select a food type."),
  quantity: z.string().min(1, "Please specify the quantity."),
  pickupTime: z.date({
    required_error: "A pickup date and time is required.",
  }),
  details: z.string().optional(),
});

export default function DonatePage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      donorName: "",
      location: "",
      foodType: "",
      quantity: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Handle form submission to Firebase
  }

  return (
    <div className="container mx-auto max-w-3xl py-12">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">List Your Surplus Food</CardTitle>
          <CardDescription>
            Thank you for making a difference! Fill out the form below to list your donation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField control={form.control} name="donorName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name / Organization Name</FormLabel>
                  <FormControl><Input placeholder="e.g., John Doe or The Good Cafe" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="location" render={({ field }) => (
                <FormItem>
                  <FormLabel>Pickup Location</FormLabel>
                  <FormControl><Input placeholder="123 Main St, Anytown, USA" {...field} /></FormControl>
                  <FormDescription>Please provide a full address for pickup.</FormDescription>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <FormField control={form.control} name="foodType" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of Food</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a food category" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="prepared-meals">Prepared Meals</SelectItem>
                        <SelectItem value="produce">Fresh Produce (Fruits/Veggies)</SelectItem>
                        <SelectItem value="bakery">Bakery & Grains</SelectItem>
                        <SelectItem value="packaged-goods">Packaged Goods</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="quantity" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl><Input placeholder="e.g., 10 meals, 2 boxes of apples" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="pickupTime" render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Best Time for Pickup</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                          {field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date() || date < new Date("1900-01-01")} initialFocus />
                    </PopoverContent>
                  </Popover>
                  <FormDescription>Select the earliest available date for pickup.</FormDescription>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="details" render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Details (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="Any details about the food, storage, or pickup instructions." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" size="lg" className="w-full">Submit Donation</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
