// src/ai/flows/suggest-action.ts
'use server';
/**
 * @fileOverview A flow for suggesting the next action to take for a specific offender.
 *
 * - suggestNextActionForOffender - A function that suggests the next action for an offender.
 * - SuggestNextActionForOffenderInput - The input type for the suggestNextActionForOffender function.
 * - SuggestNextActionForOffenderOutput - The return type for the suggestNextActionForOffender function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNextActionForOffenderInputSchema = z.object({
  offenderHistory: z.string().describe('The history of the offender.'),
  currentStatus: z.string().describe('The current status of the offender.'),
  caseDetails: z.string().describe('The details of the case.'),
});
export type SuggestNextActionForOffenderInput = z.infer<typeof SuggestNextActionForOffenderInputSchema>;

const SuggestNextActionForOffenderOutputSchema = z.object({
  suggestedAction: z.string().describe('The suggested next action for the offender.'),
  reasoning: z.string().describe('The reasoning behind the suggested action.'),
});
export type SuggestNextActionForOffenderOutput = z.infer<typeof SuggestNextActionForOffenderOutputSchema>;

export async function suggestNextActionForOffender(input: SuggestNextActionForOffenderInput): Promise<SuggestNextActionForOffenderOutput> {
  return suggestNextActionForOffenderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextActionForOffenderPrompt',
  input: {schema: SuggestNextActionForOffenderInputSchema},
  output: {schema: SuggestNextActionForOffenderOutputSchema},
  prompt: `You are an AI assistant helping law enforcement officers determine the next action to take for an offender.

  Based on the offender's history, current status, and case details, suggest the next action to take (e.g., release, transfer, further investigation).
  Explain the reasoning behind your suggestion.

  Offender History: {{{offenderHistory}}}
  Current Status: {{{currentStatus}}}
  Case Details: {{{caseDetails}}}

  Your suggested action:`,
});

const suggestNextActionForOffenderFlow = ai.defineFlow(
  {
    name: 'suggestNextActionForOffenderFlow',
    inputSchema: SuggestNextActionForOffenderInputSchema,
    outputSchema: SuggestNextActionForOffenderOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
