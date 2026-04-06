/**
 * @fileOverview Schemas and types for the DOTO mascot chatbot.
 *
 * - DotoChatInputSchema - The Zod schema for the chat input.
 * - DotoChatInput - The TypeScript type for the chat input.
 * - DotoChatOutputSchema - The Zod schema for the chat output.
 * - DotoChatOutput - The TypeScript type for the chat output.
 */

import { z } from 'genkit';

export const DotoChatInputSchema = z.object({
  message: z.string().describe('The user message.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.string(),
      })
    )
    .describe('The chat history.'),
});
export type DotoChatInput = z.infer<typeof DotoChatInputSchema>;

export const DotoChatOutputSchema = z.object({
  response: z.string().describe('The AI response.'),
});
export type DotoChatOutput = z.infer<typeof DotoChatOutputSchema>;
