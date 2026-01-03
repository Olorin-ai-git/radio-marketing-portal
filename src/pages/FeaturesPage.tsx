import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bot, Calendar, Zap, BarChart3, Music, Plug, ArrowRight, Check } from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  const features = [
    {
      icon: Bot,
      key: 'aiChatbot',
      highlights: ['WhatsApp & Telegram', '24/7 Availability', 'Natural Language'],
    },
    {
      icon: Calendar,
      key: 'scheduling',
      highlights: ['AI Optimization', 'Listener Patterns', 'Auto-adjusting'],
    },
    {
      icon: Zap,
      key: 'automation',
      highlights: ['Seamless Transitions', 'Jingle Management', 'No Downtime'],
    },
    {
      icon: BarChart3,
      key: 'analytics',
      highlights: ['Real-time Data', 'Engagement Metrics', 'Recommendations'],
    },
    {
      icon: Music,
      key: 'library',
      highlights: ['AI Categorization', 'Smart Search', 'Bulk Upload'],
    },
    {
      icon: Plug,
      key: 'integration',
      highlights: ['Streaming Platforms', 'Social Media', 'REST API'],
    },
  ];

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className="py-24 bg-gradient-radial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-100 mb-6">
            {t('features.title')}
          </h1>
          <p className="text-xl text-dark-400 max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={feature.key}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}
                             items-center gap-12`}
                >
                  {/* Content */}
                  <div className="flex-1">
                    <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center
                                  justify-center mb-6">
                      <Icon className="w-8 h-8 text-primary-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-dark-100 mb-4">
                      {t(`features.${feature.key}.title`)}
                    </h2>
                    <p className="text-dark-400 text-lg mb-6">
                      {t(`features.${feature.key}.description`)}
                    </p>
                    <ul className="space-y-3">
                      {feature.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-5 h-5 bg-primary-500/20 rounded-full flex items-center
                                        justify-center">
                            <Check className="w-3 h-3 text-primary-400" />
                          </div>
                          <span className="text-dark-200">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className="flex-1 w-full">
                    <div className="glass-card aspect-video flex items-center justify-center">
                      <Icon className="w-24 h-24 text-primary-500/30" />
                    </div>
                  </div>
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

export default FeaturesPage;
