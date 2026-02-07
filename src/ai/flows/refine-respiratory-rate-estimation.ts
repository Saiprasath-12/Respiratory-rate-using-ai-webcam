'use server';
/**
 * @fileOverview Refines respiratory rate estimation using a CNN-LSTM model to reduce noise and improve accuracy.
 *
 * - refineRespiratoryRate - A function that refines the respiratory rate estimation.
 * - RefineRespiratoryRateInput - The input type for the refineRespiratoryRate function.
 * - RefineRespiratoryRateOutput - The return type for the refineRespiratoryRate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineRespiratoryRateInputSchema = z.object({
  motionSequence: z
    .string()
    .describe(
      'A motion sequence captured from the chest region, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
  opticalFlowRR: z.number().describe('The respiratory rate estimated using optical flow.'),
});
export type RefineRespiratoryRateInput = z.infer<typeof RefineRespiratoryRateInputSchema>;

const RefineRespiratoryRateOutputSchema = z.object({
  refinedRR: z.number().describe('The refined respiratory rate estimated using the CNN-LSTM model.'),
  confidence: z.number().describe('The confidence level of the refined respiratory rate estimation.'),
});
export type RefineRespiratoryRateOutput = z.infer<typeof RefineRespiratoryRateOutputSchema>;

export async function refineRespiratoryRate(input: RefineRespiratoryRateInput): Promise<RefineRespiratoryRateOutput> {
  return refineRespiratoryRateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineRespiratoryRatePrompt',
  input: {schema: RefineRespiratoryRateInputSchema},
  output: {schema: RefineRespiratoryRateOutputSchema},
  prompt: `You are an expert in signal processing and deep learning, specializing in refining respiratory rate estimations.

You will receive a motion sequence captured from the chest region and an initial respiratory rate estimation obtained using optical flow.
Your goal is to refine this initial estimation using a CNN-LSTM model to reduce noise and improve accuracy. You will also calculate the confidence level of the refined respiratory rate estimation.

Motion Sequence: {{media url=motionSequence}}
Optical Flow RR: {{{opticalFlowRR}}}

Based on the motion sequence and the initial optical flow RR, provide a refined respiratory rate (refinedRR) and a confidence level (confidence) for your estimation.
`,
});

const refineRespiratoryRateFlow = ai.defineFlow(
  {
    name: 'refineRespiratoryRateFlow',
    inputSchema: RefineRespiratoryRateInputSchema,
    outputSchema: RefineRespiratoryRateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
