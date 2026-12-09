import { SITE_CONTENT } from '../content';
import { Treatment, TreatmentCategory } from '../types';

export const TREATMENT_CATEGORIES: { id: TreatmentCategory; label: string }[] =
  SITE_CONTENT.treatments.categories as { id: TreatmentCategory; label: string }[];

export const TREATMENTS: Treatment[] = SITE_CONTENT.treatments.items as Treatment[];
