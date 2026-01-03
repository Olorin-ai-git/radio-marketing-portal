import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Target, BookOpen, Lightbulb, Shield, Heart, ArrowRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  const values = [
    { icon: Lightbulb, key: 'innovation' },
    { icon: Shield, key: 'reliability' },
    { icon: Heart, key: 'support' },
  ];

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className="py-24 bg-gradient-radial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-100 mb-6">
            {t('about.title')}
          </h1>
          <p className="text-xl text-dark-400 max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="glass-card p-8">
              <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center
                            justify-center mb-6">
                <Target className="w-8 h-8 text-primary-400" />
              </div>
              <h2 className="text-2xl font-bold text-dark-100 mb-4">
                {t('about.mission.title')}
              </h2>
              <p className="text-dark-400 leading-relaxed">
                {t('about.mission.description')}
              </p>
            </div>

            {/* Story */}
            <div className="glass-card p-8">
              <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center
                            justify-center mb-6">
                <BookOpen className="w-8 h-8 text-primary-400" />
              </div>
              <h2 className="text-2xl font-bold text-dark-100 mb-4">
                {t('about.story.title')}
              </h2>
              <p className="text-dark-400 leading-relaxed">
                {t('about.story.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark-100 text-center mb-12">
            {t('about.values.title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.key} className="text-center">
                  <div className="w-20 h-20 bg-primary-500/10 rounded-2xl flex items-center
                                justify-center mx-auto mb-6">
                    <Icon className="w-10 h-10 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-100">
                    {t(`about.values.${value.key}`)}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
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

export default AboutPage;
