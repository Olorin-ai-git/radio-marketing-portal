import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight, Check,
  Workflow, Bot, Zap, BarChart3,
  Megaphone, Mic2, Library, Calendar,
  FolderSync, Mail, Bell, Code,
  LayoutDashboard, Languages, Shield, Play
} from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  const featureCategories = [
    {
      categoryKey: 'aiAutomation',
      features: [
        {
          icon: Workflow,
          key: 'actionsStudio',
          highlights: ['Drag & Drop Builder', 'AI Natural Language Mode', 'Flow Scheduling'],
        },
        {
          icon: Bot,
          key: 'aiAgent',
          highlights: ['Full Autonomy Mode', 'Prompt-Based Approval', 'Decision Logging'],
        },
        {
          icon: Zap,
          key: 'automation',
          highlights: ['24/7 Broadcasting', 'Dead Air Prevention', 'Auto Error Recovery'],
        },
        {
          icon: BarChart3,
          key: 'analytics',
          highlights: ['Real-time Metrics', 'Engagement Insights', 'AI Recommendations'],
        },
      ],
    },
    {
      categoryKey: 'contentManagement',
      features: [
        {
          icon: Library,
          key: 'contentLibrary',
          highlights: ['6 Content Types', 'AI Categorization', 'Bulk Upload'],
        },
        {
          icon: Calendar,
          key: 'scheduling',
          highlights: ['Weekly Calendar', 'Recurring Events', 'Google Calendar Sync'],
        },
        {
          icon: Megaphone,
          key: 'campaignManager',
          highlights: ['Visual Heatmap', 'Priority Levels', 'Jingle Configuration'],
        },
        {
          icon: Mic2,
          key: 'voiceStudio',
          highlights: ['Voice Presets', 'ElevenLabs TTS', 'Voice Cloning'],
        },
      ],
    },
    {
      categoryKey: 'integrations',
      features: [
        {
          icon: FolderSync,
          key: 'cloudSync',
          highlights: ['Google Drive', 'Auto Sync', 'Genre Organization'],
        },
        {
          icon: Mail,
          key: 'emailIntegration',
          highlights: ['Gmail Watcher', 'Auto-Import MP3', 'Smart Queue'],
        },
        {
          icon: Bell,
          key: 'notifications',
          highlights: ['Push Notifications', 'SMS via Twilio', 'Email Alerts'],
        },
        {
          icon: Code,
          key: 'api',
          highlights: ['REST API', 'WebSocket', 'Full Documentation'],
        },
      ],
    },
    {
      categoryKey: 'operations',
      features: [
        {
          icon: LayoutDashboard,
          key: 'dashboard',
          highlights: ['Resizable Widgets', 'Now Playing', 'Quick Stats'],
        },
        {
          icon: Languages,
          key: 'bilingual',
          highlights: ['Hebrew RTL', 'English LTR', 'Auto Detection'],
        },
        {
          icon: Shield,
          key: 'adminPanel',
          highlights: ['Role-Based Access', 'User Management', 'System Health'],
        },
        {
          icon: Play,
          key: 'playback',
          highlights: ['VLC Engine', 'Multi-Format', 'Queue Management'],
        },
      ],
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

      {/* Feature Categories */}
      {featureCategories.map((category, categoryIndex) => (
        <section
          key={category.categoryKey}
          className={`py-20 ${categoryIndex % 2 === 0 ? 'bg-dark-900' : 'bg-dark-800/30'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Header */}
            <div className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-dark-100 mb-2">
                {t(`featureCategories.${category.categoryKey}`)}
              </h2>
              <div className="w-20 h-1 bg-primary-500 rounded-full" />
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {category.features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.key}
                    className="glass-card-hover p-8 flex flex-col md:flex-row gap-6"
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-primary-400" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-dark-100 mb-3">
                        {t(`features.${feature.key}.title`)}
                      </h3>
                      <p className="text-dark-400 mb-4">
                        {t(`features.${feature.key}.description`)}
                      </p>
                      <ul className="space-y-2">
                        {feature.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-primary-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 text-primary-400" />
                            </div>
                            <span className="text-dark-200 text-sm">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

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
