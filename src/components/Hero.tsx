import { TrendingUp, Users, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="gradient-hero text-primary-foreground py-12 md:py-20">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-4 h-4 text-wheat" />
            <span className="text-sm font-medium">{t('hero.badge')}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4 text-balance">
            {t('hero.headline1')}
            <br />
            <span className="text-wheat">{t('hero.headline2')}</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto text-balance">
            {t('hero.subheadline')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="gold" size="xl" asChild>
              <a href="#rates">📊 {t('hero.checkRates')}</a>
            </Button>
            <Button variant="outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href="#sell">💰 {t('hero.sellCrop')}</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-wheat">15+</div>
              <div className="text-xs md:text-sm opacity-80">{t('hero.cities')}</div>
            </div>
            <div className="text-center border-x border-primary-foreground/20">
              <div className="text-2xl md:text-3xl font-bold text-wheat">8</div>
              <div className="text-xs md:text-sm opacity-80">{t('hero.crops')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-wheat">{t('hero.updates')}</div>
              <div className="text-xs md:text-sm opacity-80">Daily</div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-wheat/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-wheat" />
            </div>
            <h3 className="font-bold mb-2">{t('hero.sarkariRates')}</h3>
            <p className="text-sm opacity-80">{t('hero.sarkariDesc')}</p>
          </div>

          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-wheat/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-wheat" />
            </div>
            <h3 className="font-bold mb-2">{t('hero.directSales')}</h3>
            <p className="text-sm opacity-80">{t('hero.directDesc')}</p>
          </div>

          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-wheat/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-wheat" />
            </div>
            <h3 className="font-bold mb-2">{t('hero.superFast')}</h3>
            <p className="text-sm opacity-80">{t('hero.fastDesc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
