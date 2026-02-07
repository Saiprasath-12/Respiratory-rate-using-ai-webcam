import { config } from 'dotenv';
config();

import '@/ai/flows/ensemble-respiratory-rate-signals.ts';
import '@/ai/flows/refine-respiratory-rate-estimation.ts';