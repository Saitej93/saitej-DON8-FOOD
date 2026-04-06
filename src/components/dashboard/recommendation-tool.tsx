"use client";

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { getSuggestions } from "@/lib/actions";

const formSchema = z.object({
  pastSuccessfulPostings: z.string().min(10, "Please provide more detail on past postings."),
  currentPosting: z.string().min(10, "Please provide more detail on your current posting."),
});

export default function RecommendationTool() {
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pastSuccessfulPostings: "e.g., '10 pizzas, listed at 8 PM, pickup within 1 hour, gone in 15 mins', 'Box of assorted pastries, listed in the morning, very popular'",
      currentPosting: "e.g., '5 trays of pasta, available for pickup tomorrow afternoon'",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await getSuggestions(values);
      setSuggestions(result.suggestedModifications);
    } catch (error) {
      console.error(error);
      setSuggestions("Sorry, we couldn't generate suggestions at this time.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span>AI Listing Optimizer</span>
        </CardTitle>
        <CardDescription>
          Get AI-powered tips to make your donation listings more effective based on past successes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="pastSuccessfulPostings"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Past Successful Postings</FormLabel>
                  <FormControl>
                    <Textarea rows={4} placeholder="Describe what worked well before." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentPosting"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Current Posting Draft</FormLabel>
                  <FormControl>
                    <Textarea rows={3} placeholder="Describe your current donation." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Generating..." : "Get Suggestions"}
            </Button>
          </form>
        </Form>
        {suggestions && (
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Suggestions:</h4>
            <div className="p-4 bg-secondary rounded-md text-sm whitespace-pre-wrap">
              {suggestions}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
