import React, { useState } from 'react';
import { ArrowRight, Check, MessageCircle, RotateCcw, Sparkles } from 'lucide-react';
import { FINDER_STEPS, getTreatmentRecommendation } from '../../data/treatmentFinder';
import { buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';
import { FinderAnswers, Treatment } from '../../types';

interface TreatmentFinderProps {
  onSelectTreatment: (treatment: Treatment) => void;
}

const INITIAL_ANSWERS: FinderAnswers = {
  concern: '',
  sensitivity: '',
  experience: '',
};

export const TreatmentFinder: React.FC<TreatmentFinderProps> = ({ onSelectTreatment }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>(INITIAL_ANSWERS);
  const [completed, setCompleted] = useState(false);

  const currentStep = FINDER_STEPS[stepIndex];
  const progressPercent = completed ? 100 : Math.round(((stepIndex + 1) / FINDER_STEPS.length) * 100);

  const handleOptionSelect = (optionId: string) => {
    const updatedAnswers: FinderAnswers = {
      ...answers,
      [currentStep.key]: optionId,
    };
    setAnswers(updatedAnswers);

    if (stepIndex < FINDER_STEPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setStepIndex(0);
    setCompleted(false);
  };

  const recommendation = completed ? getTreatmentRecommendation(answers) : null;
  const content = SITE_CONTENT.treatmentFinder;
  const progressText = completed
    ? content.completedProgressLabel
    : content.stepProgressTemplate
        .replace('{current}', String(currentStep.stepNumber))
        .replace('{total}', String(FINDER_STEPS.length));

  return (
    <section
      id="finder"
      aria-labelledby="finder-heading"
      className="py-12 sm:py-20 bg-linen/70 border-y border-champagne"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-bronze-dark uppercase mb-2">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </span>
          <h2 id="finder-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal">
            {content.heading}
          </h2>
          <p className="text-sm sm:text-base text-graphite mt-3">
            {content.subtitle}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-champagne shadow-editorial p-5 sm:p-10">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-medium text-graphite mb-2">
              <span>{progressText}</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-linen overflow-hidden">
              <div
                className="h-full rounded-full bg-bronze-dark transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {!completed ? (
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-charcoal mb-1.5">
                {currentStep.title}
              </h3>
              <p className="text-sm text-graphite mb-6">{currentStep.subtitle}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentStep.options.map((option) => {
                  const isSelected = answers[currentStep.key] === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleOptionSelect(option.id)}
                      className={`text-start rounded-2xl border p-4 sm:p-5 transition-all flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'border-charcoal bg-alabaster shadow-sm'
                          : 'border-champagne bg-white hover:border-bronze hover:bg-alabaster/60'
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-base text-charcoal">{option.label}</p>
                        {option.description && (
                          <p className="text-xs sm:text-sm text-graphite mt-1">{option.description}</p>
                        )}
                      </div>
                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-charcoal bg-charcoal text-alabaster'
                            : 'border-champagne bg-linen'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-champagne">
                  <button
                    type="button"
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-graphite hover:text-charcoal"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    <span>{content.backButton}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite hover:text-charcoal"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.resetButton}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            recommendation && (
              <div className="space-y-6">
                <div className="rounded-2xl bg-alabaster border border-bronze/40 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-block rounded-full bg-white border border-champagne px-3 py-1 text-xs font-semibold text-bronze-dark">
                      {content.recommendationBadge}
                    </span>
                    {recommendation.treatment.price && (
                      <span className="inline-flex items-center rounded-full bg-charcoal px-3.5 py-1 text-xs sm:text-sm font-bold text-alabaster whitespace-nowrap">
                        {recommendation.treatment.price}
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal">
                    {recommendation.treatment.title}
                  </h3>
                  {recommendation.treatment.priceNote && (
                    <p className="text-xs font-semibold text-bronze-dark mt-1">
                      {recommendation.treatment.priceNote}
                    </p>
                  )}
                  <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
                    {recommendation.reason}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(recommendation.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm sm:text-base font-semibold text-alabaster hover:bg-bronze-dark transition-colors shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{content.whatsappCta}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(recommendation.treatment)}
                    className="inline-flex items-center justify-center rounded-full border border-champagne bg-white px-5 py-3.5 text-sm font-semibold text-charcoal hover:border-bronze transition-colors"
                  >
                    {content.detailsCta}
                  </button>
                </div>

                <div className="pt-3 border-t border-champagne flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-graphite">
                    {content.disclaimer}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze-dark hover:underline shrink-0 self-start sm:self-auto"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.retakeButton}</span>
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
