import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Terms = () => {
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

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            {t('page.terms.title')}
          </h1>

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
            {language === 'ur' ? (
              <>
                <section>
                  <h2 className="text-xl font-bold text-foreground">1. خدمات کی قبولیت</h2>
                  <p className="text-muted-foreground">
                    کسان منڈی استعمال کرنے سے، آپ ان شرائط و ضوابط سے متفق ہیں۔ یہ پلیٹ فارم پاکستانی کسانوں کو منڈی کی قیمتوں اور براہ راست خریداروں سے جوڑنے کے لیے بنایا گیا ہے۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">2. سروس کی تفصیل</h2>
                  <p className="text-muted-foreground">
                    کسان منڈی ایک معلوماتی پلیٹ فارم ہے جو سرکاری منڈی ریٹس فراہم کرتا ہے۔ ہم فصلوں کی خرید و فروخت میں براہ راست ملوث نہیں ہیں۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">3. صارف کی ذمہ داریاں</h2>
                  <ul className="text-muted-foreground list-disc list-inside">
                    <li>درست معلومات فراہم کرنا</li>
                    <li>اپنے اکاؤنٹ کی حفاظت کرنا</li>
                    <li>غیر قانونی سرگرمیوں سے پرہیز کرنا</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">4. ڈیٹا کی درستگی</h2>
                  <p className="text-muted-foreground">
                    منڈی ریٹس سرکاری ذرائع سے حاصل کیے جاتے ہیں لیکن ہم 100% درستگی کی ضمانت نہیں دیتے۔ فیصلے کرنے سے پہلے مقامی منڈی سے تصدیق کریں۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">5. ذمہ داری کی حد</h2>
                  <p className="text-muted-foreground">
                    کسان منڈی کسی بھی مالی نقصان کے لیے ذمہ دار نہیں ہے جو اس پلیٹ فارم کی معلومات کی بنیاد پر ہو۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">6. رابطہ</h2>
                  <p className="text-muted-foreground">
                    سوالات کے لیے: support@kisanmandi.pk
                  </p>
                </section>
              </>
            ) : (
              <>
                <section>
                  <h2 className="text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
                  <p className="text-muted-foreground">
                    By using KisanMandi, you agree to these terms and conditions. This platform is designed to connect Pakistani farmers with market prices and direct buyers.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">2. Service Description</h2>
                  <p className="text-muted-foreground">
                    KisanMandi is an informational platform that provides government mandi rates. We are not directly involved in buying or selling crops.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">3. User Responsibilities</h2>
                  <ul className="text-muted-foreground list-disc list-inside">
                    <li>Provide accurate information</li>
                    <li>Protect your account credentials</li>
                    <li>Avoid illegal activities</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">4. Data Accuracy</h2>
                  <p className="text-muted-foreground">
                    Mandi rates are sourced from official channels but we do not guarantee 100% accuracy. Please verify with local mandi before making decisions.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">5. Limitation of Liability</h2>
                  <p className="text-muted-foreground">
                    KisanMandi is not responsible for any financial loss based on information from this platform.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">6. Contact</h2>
                  <p className="text-muted-foreground">
                    For questions: support@kisanmandi.pk
                  </p>
                </section>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
