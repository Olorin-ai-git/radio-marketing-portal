import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Radio, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  const productLinks = [
    { path: '/features', label: t('footer.features') },
    { path: '/pricing', label: t('footer.pricing') },
  ];

  const companyLinks = [
    { path: '/about', label: t('footer.about') },
    { path: '/contact', label: t('footer.contact') },
  ];

  return (
    <footer className="glass-footer" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-dark-100">Olorin Radio</span>
            </Link>
            <p className="text-dark-400 text-sm">{t('footer.description')}</p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-dark-100 font-semibold mb-4">{t('footer.product')}</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-dark-100 font-semibold mb-4">{t('footer.company')}</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-dark-100 font-semibold mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <Mail className="w-4 h-4 text-primary-400" />
                <a href={`mailto:${t('contact.info.email')}`} className="hover:text-primary-400">
                  {t('contact.info.email')}
                </a>
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <Phone className="w-4 h-4 text-primary-400" />
                <a href={`tel:${t('contact.info.phone')}`} className="hover:text-primary-400">
                  {t('contact.info.phone')}
                </a>
              </li>
              <li className="flex items-start gap-2 text-dark-400 text-sm">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5" />
                <span>{t('contact.info.address')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center
                      justify-between gap-4">
          <p className="text-dark-400 text-sm">{t('footer.copyright')}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-dark-400 hover:text-primary-400 text-sm">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="text-dark-400 hover:text-primary-400 text-sm">
              {t('footer.terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
