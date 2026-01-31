import { ArrowLeft, Users, TrendingUp, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const About = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8 md:py-12">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('page.back')}
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('page.about.title')}
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12">
            {language === 'ur' 
              ? 'پاکستانی کسانوں کے لیے ایک ڈیجیٹل پلیٹ فارم جو انہیں آڑھتیوں سے آزاد کرے'
              : 'A digital platform for Pakistani farmers to break free from middlemen'}
          </p>

          {/* Mission */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {language === 'ur' ? '🎯 ہمارا مشن' : '🎯 Our Mission'}
            </h2>
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
              <p className="text-lg text-foreground">
                {language === 'ur'
                  ? 'کسان منڈی کا مقصد پاکستانی کسانوں کو حقیقی وقت میں منڈی کی قیمتیں فراہم کرنا اور انہیں براہ راست خریداروں سے جوڑنا ہے، تاکہ وہ اپنی فصل کی منصفانہ قیمت حاصل کر سکیں۔'
                  : 'KisanMandi aims to provide Pakistani farmers with real-time market prices and connect them directly with buyers, so they can get fair prices for their crops.'}
              </p>
            </div>
          </section>

          {/* Problem */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {language === 'ur' ? '❌ مسئلہ' : '❌ The Problem'}
            </h2>
            <div className="bg-destructive/5 rounded-xl p-6 border border-destructive/20">
              <ul className="space-y-3 text-foreground">
                {language === 'ur' ? (
                  <>
                    <li>• آڑھتی کسانوں سے کم قیمت پر خریدتے ہیں اور زیادہ پر بیچتے ہیں</li>
                    <li>• کسانوں کو اصلی منڈی ریٹس کا علم نہیں ہوتا</li>
                    <li>• دیہاتوں میں انٹرنیٹ کی رفتار کم ہوتی ہے</li>
                    <li>• کسانوں کے پاس براہ راست خریداروں سے رابطے کا ذریعہ نہیں</li>
                  </>
                ) : (
                  <>
                    <li>• Middlemen (Arthis) buy from farmers at low prices and sell high</li>
                    <li>• Farmers don't know the actual market rates</li>
                    <li>• Internet speed in villages is very slow (2G)</li>
                    <li>• Farmers have no way to connect directly with buyers</li>
                  </>
                )}
              </ul>
            </div>
          </section>

          {/* Solution */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {language === 'ur' ? '✅ حل' : '✅ Our Solution'}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-card rounded-xl p-5 border border-border">
                <TrendingUp className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-foreground mb-2">
                  {language === 'ur' ? 'سرکاری ریٹس' : 'Government Rates'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ur'
                    ? 'پنجاب اور سندھ کی تمام منڈیوں سے روزانہ سرکاری ریٹس'
                    : 'Daily official rates from all Punjab & Sindh mandis'}
                </p>
              </div>
              
              <div className="bg-card rounded-xl p-5 border border-border">
                <Users className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-foreground mb-2">
                  {language === 'ur' ? 'براہ راست رابطہ' : 'Direct Connection'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ur'
                    ? 'دکانداروں سے براہ راست رابطہ، کوئی آڑھتی نہیں'
                    : 'Connect directly with shops, no middlemen'}
                </p>
              </div>
              
              <div className="bg-card rounded-xl p-5 border border-border">
                <Zap className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-foreground mb-2">
                  {language === 'ur' ? 'تیز لوڈنگ' : 'Fast Loading'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ur'
                    ? '2G کنکشن پر بھی تیزی سے لوڈ ہوتا ہے'
                    : 'Works fast even on slow 2G connections'}
                </p>
              </div>
              
              <div className="bg-card rounded-xl p-5 border border-border">
                <Shield className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-foreground mb-2">
                  {language === 'ur' ? 'مفت سروس' : 'Free Service'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ur'
                    ? 'کوئی فیس نہیں، کوئی کمیشن نہیں'
                    : 'No fees, no commission'}
                </p>
              </div>
            </div>
          </section>

          {/* Government Links */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {language === 'ur' ? '🏛️ سرکاری ذرائع' : '🏛️ Government Sources'}
            </h2>
            <div className="bg-muted/30 rounded-xl p-6 border border-border">
              <ul className="space-y-3">
                <li>
                  <a href="https://amis.pk" target="_blank" rel="noopener" className="text-primary hover:underline">
                    AMIS Pakistan - Agricultural Market Information System
                  </a>
                </li>
                <li>
                  <a href="https://www.pakistan.gov.pk" target="_blank" rel="noopener" className="text-primary hover:underline">
                    Government of Pakistan Official Portal
                  </a>
                </li>
                <li>
                  <a href="https://punjab.gov.pk" target="_blank" rel="noopener" className="text-primary hover:underline">
                    Government of Punjab
                  </a>
                </li>
                <li>
                  <a href="https://sindh.gov.pk" target="_blank" rel="noopener" className="text-primary hover:underline">
                    Government of Sindh
                  </a>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
