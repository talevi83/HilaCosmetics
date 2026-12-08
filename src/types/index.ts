export type TreatmentCategory = 'all' | 'acne' | 'cleansing' | 'rejuvenation' | 'diagnosis';

export interface Treatment {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  price?: string;
  priceNote?: string;
  badge?: string;
  shortDescription: string;
  whatItIs: string;
  whoItIsFor: string[];
  whatToExpect: string[];
  preCareTips: string[];
  postCareTips: string[];
  whatsappMessage: string;
}

export interface Testimonial {
  id: string;
  author: string;
  source: string;
  treatmentTag: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  treatmentName: string;
  sessionsLabel: string;
  summary: string;
  beforeCaption: string;
  afterCaption: string;
  beforeImage?: string;
  afterImage?: string;
  beforeAlt?: string;
  afterAlt?: string;
  compositeImage?: string;
  compositeAlt?: string;
}

export interface FinderOption {
  id: string;
  label: string;
  description?: string;
}

export interface FinderAnswers {
  concern: string;
  sensitivity: string;
  experience: string;
}

export interface FinderRecommendation {
  treatment: Treatment;
  reason: string;
  whatsappMessage: string;
}

export interface PriceListItem {
  id: string;
  title: string;
  details?: string[];
  price: string;
  secondaryPriceLabel?: string;
  secondaryPrice?: string;
  treatmentId?: string;
}

export interface PriceListGroup {
  id: string;
  title: string;
  items: PriceListItem[];
}
