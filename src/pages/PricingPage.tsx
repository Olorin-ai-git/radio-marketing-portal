import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

type PlanKey = 'starter' | 'professional' | 'enterprise';

interface PlanConfig {
  key: PlanKey;
  popular?: boolean;
}

const PricingPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';
  const [isYearly, setIsYearly] = useState(false);

  const plans: PlanConfig[] = [
    { key: 'starter' },
    { key: 'professional', popular: true },
    { key: 'enterprise' },
  ];

  const getPrice = (planKey: PlanKey): string => {
    const basePrice = t(`pricing.${planKey}.price`);
    if (planKey === 'enterprise' || !isYearly) return basePrice;

    const numPrice = parseInt(basePrice.replace('$', ''));
    const yearlyPrice = Math.round(numPrice * 12 * 0.8);
    return `$${yearlyPrice}`;
  };

  const getPeriod = (planKey: PlanKey): string => {
    if (planKey === 'enterprise') return '';
    return isYearly ? '/year' : t(`pricing.${planKey}.period`);
  };

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className="py-24 bg-gradient-radial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-100 mb-6">
            {t('pricing.title')}
          </h1>
          <p className="text-xl text-dark-400 max-w-2xl mx-auto mb-10">
            {t('pricing.subtitle')}
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 p-1 bg-dark-800/60 rounded-xl">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all
                ${!isYearly ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-dark-100'}`}
            >
              {t('pricing.monthly')}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2
                ${isYearly ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-dark-100'}`}
            >
              {t('pricing.yearly')}
              <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full">
                {t('pricing.savePercent')}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => {
              const features = t(`pricing.${plan.key}.features`, { returnObjects: true }) as string[];

              return (
                <div
                  key={plan.key}
                  className={`glass-card p-8 relative ${
                    plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="flex items-center gap-1 bg-primary-500 text-white text-xs
                                    font-semibold px-4 py-1 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        {t(`pricing.${plan.key}.popular`)}
                      </div>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-dark-100 mb-2">
                    {t(`pricing.${plan.key}.name`)}
                  </h3>
                  <p className="text-dark-400 text-sm mb-6">
                    {t(`pricing.${plan.key}.description`)}
                  </p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-dark-100">{getPrice(plan.key)}</span>
                    <span className="text-dark-400">{getPeriod(plan.key)}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-primary-500/20 rounded-full flex items-center
                                      justify-center mt-0.5 flex-shrink-0">
                          <Check className="w-3 h-3 text-primary-400" />
                        </div>
                        <span className="text-dark-200 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`w-full py-3 rounded-xl font-semibold text-center block transition-all
                      ${plan.popular
                        ? 'glass-button-primary'
                        : 'glass-button'
                      }`}
                  >
                    {t(`pricing.${plan.key}.cta`)}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-dark-100 mb-4">{t('cta.title')}</h2>
          <p className="text-dark-400 mb-8">{t('cta.subtitle')}</p>
          <Link to="/contact" className="glass-button-primary text-lg px-8 py-4 inline-flex items-center gap-2">
            {t('cta.button')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
