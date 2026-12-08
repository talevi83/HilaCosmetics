import { SITE_CONTENT } from '../content';
import { PriceListGroup, Treatment, TreatmentCategory } from '../types';

export const TREATMENT_CATEGORIES: { id: TreatmentCategory; label: string }[] =
  SITE_CONTENT.treatments.categories as { id: TreatmentCategory; label: string }[];

export const TREATMENTS: Treatment[] = SITE_CONTENT.treatments.items as Treatment[];

export const PRICE_LIST_GROUPS: PriceListGroup[] =
  SITE_CONTENT.treatments.priceList.groups as PriceListGroup[];
