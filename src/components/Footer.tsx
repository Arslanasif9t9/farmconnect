import { Wheat, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-soil text-primary-foreground py-10">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-wheat">
                <Wheat className="w-6 h-6 text-soil" />
              </div>
              <div>
                <div className="font-bold text-lg">KisanMandi</div>
                <div className="text-xs opacity-80">کسان منڈی</div>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-xs">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#rates" className="hover:opacity-100 transition-opacity">{t('nav.mandiRates')}</a></li>
              <li><a href="#stocks" className="hover:opacity-100 transition-opacity">{t('nav.availableStock')}</a></li>
              <li><a href="#sell" className="hover:opacity-100 transition-opacity">{t('nav.sellYourCrop')}</a></li>
            </ul>
          </div>

          {/* Legal / Pages */}
          <div>
            <h4 className="font-semibold mb-4">{language === 'ur' ? 'صفحات' : 'Pages'}</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">{t('footer.about')}</Link></li>
              <li><Link to="/terms" className="hover:opacity-100 transition-opacity">{t('footer.terms')}</Link></li>
              <li><Link to="/privacy" className="hover:opacity-100 transition-opacity">{t('footer.privacy')}</Link></li>
              <li><Link to="/documentation" className="hover:opacity-100 transition-opacity">{t('footer.documentation')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{t('footer.helpline')}: 0800-KISAN</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@kisanmandi.pk</span>
              </li>
            </ul>
            
            {/* Government Links */}
            <h4 className="font-semibold mt-6 mb-3">{t('footer.govLinks')}</h4>
            <ul className="space-y-1 text-xs opacity-70">
              <li><a href="https://amis.pk" target="_blank" rel="noopener" className="hover:opacity-100">AMIS Pakistan</a></li>
              <li><a href="https://punjab.gov.pk" target="_blank" rel="noopener" className="hover:opacity-100">Punjab Govt</a></li>
              <li><a href="https://sindh.gov.pk" target="_blank" rel="noopener" className="hover:opacity-100">Sindh Govt</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm opacity-60">
          <p>{t('footer.copyright')} 🇵🇰</p>
          <p className="mt-1">{t('footer.dataSource')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
