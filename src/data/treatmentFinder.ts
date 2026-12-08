import { SITE_CONTENT } from '../content';
import { FinderAnswers, FinderOption, FinderRecommendation } from '../types';
import { TREATMENTS } from './treatments';

export const FINDER_STEPS = SITE_CONTENT.treatmentFinder.steps as {
  key: keyof FinderAnswers;
  stepNumber: number;
  title: string;
  subtitle: string;
  options: FinderOption[];
}[];

const OPTION_LABELS: Record<string, string> =
  SITE_CONTENT.treatmentFinder.optionSummaryLabels;

export function getTreatmentRecommendation(answers: FinderAnswers): FinderRecommendation {
  const { recommendationReasons, whatsappMessageTemplate } = SITE_CONTENT.treatmentFinder;

  let treatmentId = 'skin-diagnosis-homecare';
  let reason = recommendationReasons.default;

  if (answers.concern === 'acne') {
    if (answers.experience === 'first-time' && answers.sensitivity === 'sensitive') {
      treatmentId = 'skin-diagnosis-homecare';
      reason = recommendationReasons.acneSensitiveFirstTime;
    } else {
      treatmentId = 'active-acne';
      reason = recommendationReasons.acne;
    }
  } else if (answers.concern === 'scars') {
    if (answers.experience === 'first-time') {
      treatmentId = 'skin-diagnosis-homecare';
      reason = recommendationReasons.scarsFirstTime;
    } else {
      treatmentId = 'post-acne-microneedling';
      reason = recommendationReasons.scars;
    }
  } else if (answers.concern === 'pores') {
    treatmentId = 'deep-cleansing';
    reason = recommendationReasons.pores;
  } else if (answers.concern === 'antiaging') {
    treatmentId = 'mesotherapy-anti-aging';
    reason = recommendationReasons.antiaging;
  }

  const treatment = TREATMENTS.find((item) => item.id === treatmentId) ?? TREATMENTS[0];

  const concernText = OPTION_LABELS[answers.concern] ?? answers.concern;
  const sensitivityText = OPTION_LABELS[answers.sensitivity] ?? answers.sensitivity;
  const experienceText = OPTION_LABELS[answers.experience] ?? answers.experience;

  const whatsappMessage = whatsappMessageTemplate
    .replace('{treatmentTitle}', treatment.title)
    .replace('{concern}', concernText)
    .replace('{sensitivity}', sensitivityText)
    .replace('{experience}', experienceText);

  return {
    treatment,
    reason,
    whatsappMessage,
  };
}
