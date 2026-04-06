"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Award, FileText, Share2 } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().optional(),
  apiAccess: z.boolean().default(false).optional(),
});

const benefits = [
    { icon: <Award className="h-8 w-8 text-primary" />, title: "Enhance Brand Image", description: "Demonstrate your commitment to social responsibility and community welfare." },
    { icon: <FileText className="h-8 w-8 text-primary" />, title: "Impact Reporting", description: "Receive detailed reports on food saved and meals served for your CSR documentation." },
    { icon: <Share2 className="h-8 w-8 text-primary" />, title: "API for Corporates", description: "Integrate our data into your systems for real-time impact tracking and reporting." }
];

export default function CsrPage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { 
        companyName: "", 
        contactName: "", 
        email: "",
        message: "",
        apiAccess: false 
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Handle CSR inquiry submission and brochure download
  }

  return (
    <>
    <section className="relative py-20 bg-primary/10">
        <div className="container mx-auto max-w-7xl text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Partner with Us for a Better Tomorrow</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
                Join forces with Don8Food to fight food waste on a larger scale. Your partnership powers our mission and showcases your commitment to corporate social responsibility.
            </p>
        </div>
    </section>
    <div className="container mx-auto max-w-7xl py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {benefits.map(benefit => (
            <div key={benefit.title} className="flex flex-col items-center text-center">
                {benefit.icon}
                <h3 className="font-headline mt-4 text-xl font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-muted-foreground">{benefit.description}</p>
            </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Let's Collaborate</CardTitle>
            <CardDescription>Fill out this form to get in touch with our partnerships team and download our corporate brochure.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="companyName" render={({ field }) => (
                  <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input placeholder="Your Company Inc." {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="contactName" render={({ field }) => (
                  <FormItem><FormLabel>Your Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Work Email</FormLabel><FormControl><Input placeholder="john.doe@company.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem><FormLabel>Message (Optional)</FormLabel><FormControl><Textarea placeholder="Tell us about your CSR goals..." {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="apiAccess" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>Request API Access</FormLabel>
                            <FormDescription>Check this box if you are interested in our API for corporate reporting.</FormDescription>
                        </div>
                    </FormItem>
                )} />
                <Button type="submit" size="lg" className="w-full">Submit & Download Brochure</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="hidden lg:block">
            <Image src="https://placehold.co/600x700.png" data-ai-hint="corporate meeting" width={600} height={700} alt="Corporate partnership" className="rounded-lg shadow-xl" />
        </div>
      </div>
    </div>
    </>
  );
}
