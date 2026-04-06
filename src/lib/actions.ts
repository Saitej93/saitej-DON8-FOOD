"use server";

import { suggestDonorPostingModifications } from "@/ai/flows/suggest-donor-posting-modifications";
import type { SuggestDonorPostingModificationsInput, SuggestDonorPostingModificationsOutput } from "@/ai/flows/suggest-donor-posting-modifications";

export async function getSuggestions(
  input: SuggestDonorPostingModificationsInput
): Promise<SuggestDonorPostingModificationsOutput> {
  // Add any server-side validation or logic here
  try {
    const suggestions = await suggestDonorPostingModifications(input);
    return suggestions;
  } catch (error) {
    console.error("Error getting suggestions from AI flow:", error);
    throw new Error("Failed to generate suggestions.");
  }
}
