'use server';
/**
 * @fileOverview Ensembles respiratory rate signals from optical flow and deep learning.
 *
 * - ensembleRespiratoryRateSignals - A function that ensembles RR signals.
 * - EnsembleRespiratoryRateSignalsInput - The input type for the ensembleRespiratoryRateSignals function.
 * - EnsembleRespiratoryRateSignalsOutput - The return type for the ensembleRespiratoryRateSignals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnsembleRespiratoryRateSignalsInputSchema = z.object({
  opticalFlowRR: z
    .number()
    .describe('The respiratory rate estimated using optical flow.'),
  deepLearningRR: z
    .number()
    .describe('The respiratory rate estimated using deep learning.'),
});
export type EnsembleRespiratoryRateSignalsInput =
  z.infer<typeof EnsembleRespiratoryRateSignalsInputSchema>;

const EnsembleRespiratoryRateSignalsOutputSchema = z.object({
  finalRR: z
    .number()
    .describe('The final respiratory rate, ensembled from optical flow and deep learning.'),
});
export type EnsembleRespiratoryRateSignalsOutput =
  z.infer<typeof EnsembleRespiratoryRateSignalsOutputSchema>;

export async function ensembleRespiratoryRateSignals(
  input: EnsembleRespiratoryRateSignalsInput
): Promise<EnsembleRespiratoryRateSignalsOutput> {
  return ensembleRespiratoryRateSignalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ensembleRespiratoryRateSignalsPrompt',
  input: {schema: EnsembleRespiratoryRateSignalsInputSchema},
  output: {schema: EnsembleRespiratoryRateSignalsOutputSchema},
  prompt: `You are an expert in signal processing and sensor fusion.

You are given two respiratory rate (RR) estimates, one from optical flow and one from deep learning.

Your task is to combine these two estimates into a single, more robust estimate.

The optical flow estimate ({{{opticalFlowRR}}}) is the primary signal and should be weighted more heavily.
The deep learning estimate ({{{deepLearningRR}}}) is used for noise removal and should be weighted less heavily.

Calculate the final RR as a weighted average of the two estimates, using the following formula:

RR_final = 0.7 * optical_flow + 0.3 * deep_model

Return the final RR value.
`,
});

const ensembleRespiratoryRateSignalsFlow = ai.defineFlow(
  {
    name: 'ensembleRespiratoryRateSignalsFlow',
    inputSchema: EnsembleRespiratoryRateSignalsInputSchema,
    outputSchema: EnsembleRespiratoryRateSignalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
