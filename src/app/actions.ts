'use server';

import {
  ensembleRespiratoryRateSignals,
  type EnsembleRespiratoryRateSignalsInput,
} from '@/ai/flows/ensemble-respiratory-rate-signals';

export async function getEnsembledRR(
  input: EnsembleRespiratoryRateSignalsInput
) {
  try {
    const result = await ensembleRespiratoryRateSignals(input);
    return result;
  } catch (error) {
    console.error('Error in getEnsembledRR:', error);
    // As a fallback, return the average of the two inputs
    return { finalRR: (input.opticalFlowRR + input.deepLearningRR) / 2 };
  }
}
