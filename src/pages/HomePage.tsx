import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Radio, Play, ArrowRight,
  Workflow, Bot, Megaphone, Mic2,
  FolderSync, Bell, LayoutDashboard, Languages
} from 'lucide-react';

const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  const features = [
    { icon: Workflow, key: 'actionsStudio' },
    { icon: Bot, key: 'aiAgent' },
    { icon: Megaphone, key: 'campaignManager' },
    { icon: Mic2, key: 'voiceStudio' },
    { icon: FolderSync, key: 'cloudSync' },
    { icon: Bell, key: 'notifications' },
    { icon: LayoutDashboard, key: 'dashboard' },
    { icon: Languages, key: 'bilingual' },
  ];

  const stats = [
    { value: '500+', label: t('hero.stats.stations') },
    { value: '1M+', label: t('hero.stats.broadcasts') },
    { value: '10M+', label: t('hero.stats.listeners') },
    { value: '99.9%', label: t('hero.stats.uptime') },
  ];

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="bg-gradient-radial absolute inset-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 rounded-full
                          border border-primary-500/20 mb-8 animate-fade-in">
              <Radio className="w-4 h-4 text-primary-400" />
              <span className="text-primary-400 text-sm font-medium">Next-Gen Radio Management</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-dark-100 mb-6 animate-fade-in-up">
              {t('hero.title')}{' '}
              <span className="text-gradient">{t('hero.titleHighlight')}</span>
            </h1>

            <p className="text-lg md:text-xl text-dark-400 mb-10 max-w-2xl mx-auto animate-fade-in-up
                        animate-delay-100">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4
                          animate-fade-in-up animate-delay-200">
              <Link to="/contact" className="glass-button-primary text-lg px-8 py-4 flex items-center gap-2">
                {t('hero.ctaStart')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="glass-button text-lg px-8 py-4 flex items-center gap-2">
                <Play className="w-5 h-5" />
                {t('hero.ctaDemo')}
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-fade-in-up animate-delay-300">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">{stat.value}</div>
                <div className="text-dark-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-100 mb-4">
              {t('features.title')}
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto">{t('features.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.key}
                  className="glass-card-hover p-6 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center
                                mb-4 group-hover:bg-primary-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-100 mb-2">
                    {t(`features.${feature.key}.title`)}
                  </h3>
                  <p className="text-dark-400 text-sm">
                    {t(`features.${feature.key}.description`)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/features" className="glass-button inline-flex items-center gap-2">
              {t('nav.features')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-transparent" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-dark-100 mb-4">
                {t('cta.title')}
              </h2>
              <p className="text-dark-400 mb-8 max-w-xl mx-auto">{t('cta.subtitle')}</p>
              <Link to="/contact" className="glass-button-primary text-lg px-8 py-4 inline-flex items-center gap-2">
                {t('cta.button')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
