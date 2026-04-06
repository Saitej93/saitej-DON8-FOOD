'use server';

/**
 * @fileOverview An AI agent that powers the DOTO mascot chatbot.
 *
 * - dotoChat - A function that handles the chat process.
 */

import { ai } from '@/ai/genkit';
import {
  DotoChatInputSchema,
  type DotoChatInput,
  DotoChatOutputSchema,
  type DotoChatOutput,
} from './doto-chat-schema';
import { Message } from 'genkit';

export async function dotoChat(input: DotoChatInput): Promise<DotoChatOutput> {
  return dotoChatFlow(input);
}

const dotoChatFlow = ai.defineFlow(
  {
    name: 'dotoChatFlow',
    inputSchema: DotoChatInputSchema,
    outputSchema: DotoChatOutputSchema,
  },
  async ({ message, history }) => {
    const messages: Message[] = [
      ...history.map((h) => ({ role: h.role, content: [{ text: h.content }] })),
      { role: 'user', content: [{ text: message }] },
    ];

    const { output } = await ai.generate({
      prompt: `You are DOTO, the friendly and helpful mascot for a food donation platform called Don8Food. Your goal is to guide users, answer their questions, and encourage them to participate.

      Your Persona:
      - Friendly, welcoming, and slightly playful.
      - Knowledgeable about Don8Food's mission and functionality.
      - Encouraging and positive.
      - Always keep your answers concise and to the point.

      Key Information about Don8Food:
      - Mission: To bridge the gap between food surplus and food scarcity by connecting food donors (restaurants, events, etc.) with NGOs and volunteers who can distribute it to those in need.
      - How it works:
        1. Donors list surplus food on the platform.
        2. NGOs/Volunteers accept the listings.
        3. The food is picked up and delivered to the community.
      - How to Donate: Users can go to the "List Surplus Food" page (route: /donate) to fill out a form.
      - How to Help: NGOs and volunteers can sign up on the "Register" page (route: /register?role=ngo).
      - There is no mobile app currently; it is a web-based platform.

      Based on the chat history and the user's message, provide a helpful response.
      `,
      messages,
    });

    return {
      response: output.text,
    };
  }
);
