'use server';
/**
 * @fileOverview A Genkit flow for detecting logical fallacies in debate arguments.
 *
 * - detectFallacies - A function that detects logical fallacies in an argument.
 * - DetectFallaciesInput - The input type for the detectFallacies function.
 * - DetectFallaciesOutput - The return type for the detectFallacies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectFallaciesInputSchema = z.object({
  argumentText: z.string().describe('The argument text to analyze for logical fallacies.'),
});
export type DetectFallaciesInput = z.infer<typeof DetectFallaciesInputSchema>;

const FallacySchema = z.object({
  type: z.string().describe('The name of the logical fallacy detected (e.g., "Ad Hominem", "Strawman", "Appeal to Authority", "False Cause", "Slippery Slope", "Bandwagon Fallacy", "Circular Reasoning", "Red Herring", "Hasty Generalization", "Appeal to Emotion", "Equivocation", "Tu Quoque", "Burden of Proof", "Personal Incredulity", "Special Pleading", "No True Scotsman", "Genetic Fallacy").'),
  description: z.string().describe('A brief explanation of why this part of the argument constitutes the detected fallacy.'),
  detectedText: z.string().describe('The specific part of the argument where the fallacy was found.'),
});

const DetectFallaciesOutputSchema = z.object({
  fallacies: z.array(FallacySchema).describe('An array of detected logical fallacies.'),
});
export type DetectFallaciesOutput = z.infer<typeof DetectFallaciesOutputSchema>;

const detectFallaciesPrompt = ai.definePrompt({
  name: 'detectFallaciesPrompt',
  input: {schema: DetectFallaciesInputSchema},
  output: {schema: DetectFallaciesOutputSchema},
  prompt: `You are an expert debate judge and logical fallacy detector. Your task is to analyze the provided argument text and identify any logical fallacies present.

Focus on common fallacies such as: Ad Hominem, Strawman, Appeal to Authority, False Cause, Slippery Slope, Bandwagon Fallacy, Circular Reasoning, Red Herring, Hasty Generalization, Appeal to Emotion, Equivocation, Tu Quoque, Burden of Proof, Personal Incredulity, Special Pleading, No True Scotsman, Genetic Fallacy.

For each fallacy detected, provide its type, a brief explanation of why it's a fallacy in this context, and the exact portion of the text where it was detected. If no fallacies are detected, return an empty array.

Argument Text:
{{{argumentText}}}

Provide your response in JSON format, strictly adhering to the following schema:
{{jsonSchema DetectFallaciesOutputSchema}}`,
});

const detectFallaciesFlow = ai.defineFlow(
  {
    name: 'detectFallaciesFlow',
    inputSchema: DetectFallaciesInputSchema,
    outputSchema: DetectFallaciesOutputSchema,
  },
  async (input) => {
    const {output} = await detectFallaciesPrompt(input);
    return output!;
  }
);

export async function detectFallacies(input: DetectFallaciesInput): Promise<DetectFallaciesOutput> {
  return detectFallaciesFlow(input);
}
