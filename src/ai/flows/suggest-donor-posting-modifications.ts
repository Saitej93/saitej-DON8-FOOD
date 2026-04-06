// 'use server'
'use server';

/**
 * @fileOverview An AI agent that suggests modifications to donor postings based on past successful postings.
 *
 * - suggestDonorPostingModifications - A function that handles the suggestion process.
 * - SuggestDonorPostingModificationsInput - The input type for the suggestDonorPostingModifications function.
 * - SuggestDonorPostingModificationsOutput - The return type for the suggestDonorPostingModifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDonorPostingModificationsInputSchema = z.object({
  pastSuccessfulPostings: z
    .string()
    .describe('A list of past successful food donation postings by the donor.'),
  currentPosting: z
    .string()
    .describe('The details of the current food donation posting.'),
});
export type SuggestDonorPostingModificationsInput = z.infer<
  typeof SuggestDonorPostingModificationsInputSchema
>;

const SuggestDonorPostingModificationsOutputSchema = z.object({
  suggestedModifications: z
    .string()
    .describe(
      'A list of suggested modifications to the current posting to improve its effectiveness.'
    ),
});
export type SuggestDonorPostingModificationsOutput = z.infer<
  typeof SuggestDonorPostingModificationsOutputSchema
>;

export async function suggestDonorPostingModifications(
  input: SuggestDonorPostingModificationsInput
): Promise<SuggestDonorPostingModificationsOutput> {
  return suggestDonorPostingModificationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDonorPostingModificationsPrompt',
  input: {schema: SuggestDonorPostingModificationsInputSchema},
  output: {schema: SuggestDonorPostingModificationsOutputSchema},
  prompt: `You are an AI assistant helping food donors improve their donation postings.

  Analyze the donor's past successful postings and provide suggestions to improve the current posting.

  Past Successful Postings:
  {{pastSuccessfulPostings}}

  Current Posting:
  {{currentPosting}}

  Suggested Modifications:
  `,
});

const suggestDonorPostingModificationsFlow = ai.defineFlow(
  {
    name: 'suggestDonorPostingModificationsFlow',
    inputSchema: SuggestDonorPostingModificationsInputSchema,
    outputSchema: SuggestDonorPostingModificationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
