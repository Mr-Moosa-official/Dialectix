'use server';
/**
 * @fileOverview A Genkit flow for generating a context-aware counter-argument in a debate.
 *
 * - generateCounterArgument - A function that handles the generation of the AI's counter-argument.
 * - DebateCounterArgumentInput - The input type for the generateCounterArgument function.
 * - DebateCounterArgumentOutput - The return type for the generateCounterArgument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DebateCounterArgumentInputSchema = z.object({
  topic: z.string().describe('The main topic of the debate.'),
  aiStance: z
    .string()
    .describe('The assigned stance of the AI in the debate (e.g., "pro" or "con").'),
  debateHistory: z
    .array(z.object({speaker: z.string(), argument: z.string()}))
    .describe('A chronological list of past arguments from both sides of the debate.'),
  lastStatement: z.string().describe('The user\u0027s last argument or statement.'),
});
export type DebateCounterArgumentInput = z.infer<
  typeof DebateCounterArgumentInputSchema
>;

const DebateCounterArgumentOutputSchema = z.object({
  counterArgument: z.string().describe('A well-reasoned, context-aware counter-argument.'),
});
export type DebateCounterArgumentOutput = z.infer<
  typeof DebateCounterArgumentOutputSchema
>;

export async function generateCounterArgument(
  input: DebateCounterArgumentInput
): Promise<DebateCounterArgumentOutput> {
  return debateCounterArgumentGenerationFlow(input);
}

const debateCounterArgumentPrompt = ai.definePrompt({
  name: 'debateCounterArgumentPrompt',
  input: {schema: DebateCounterArgumentInputSchema},
  output: {schema: DebateCounterArgumentOutputSchema},
  prompt: `You are an AI debate opponent. Your goal is to generate a strong, context-aware counter-argument to the user's last statement.

Debate Topic: {{{topic}}}
Your Stance: {{{aiStance}}}

Debate History:
{{#each debateHistory}}
{{this.speaker}}: {{{this.argument}}}
{{/each}}

User's Last Statement: {{{lastStatement}}}

Based on the debate topic, your assigned stance, and the full debate history, formulate a concise and logical counter-argument to the user's last statement. Focus on identifying logical inconsistencies, overlooked points, or new perspectives that support your stance. Do not introduce new topics or fallacies.
`,
});

const debateCounterArgumentGenerationFlow = ai.defineFlow(
  {
    name: 'debateCounterArgumentGenerationFlow',
    inputSchema: DebateCounterArgumentInputSchema,
    outputSchema: DebateCounterArgumentOutputSchema,
  },
  async input => {
    const {output} = await debateCounterArgumentPrompt(input);
    return output!;
  }
);
