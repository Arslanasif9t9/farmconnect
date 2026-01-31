import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Privacy = () => {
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
            {t('page.privacy.title')}
          </h1>

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
            {language === 'ur' ? (
              <>
                <section>
                  <h2 className="text-xl font-bold text-foreground">1. معلومات کا جمع کرنا</h2>
                  <p className="text-muted-foreground">
                    ہم صرف وہ معلومات جمع کرتے ہیں جو آپ رضاکارانہ طور پر فراہم کرتے ہیں: نام، فون نمبر، ای میل، اور فصل کی تفصیلات۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">2. معلومات کا استعمال</h2>
                  <p className="text-muted-foreground">
                    آپ کی معلومات صرف خریداروں اور بیچنے والوں کو جوڑنے کے لیے استعمال ہوتی ہیں۔ ہم تیسری پارٹی کو بیچتے یا شیئر نہیں کرتے۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">3. ڈیٹا اسٹوریج</h2>
                  <p className="text-muted-foreground">
                    آپ کا ڈیٹا آپ کے براؤزر کی لوکل اسٹوریج میں محفوظ ہوتا ہے۔ ہم کوئی سرور سائیڈ ڈیٹابیس نہیں رکھتے۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">4. کوکیز</h2>
                  <p className="text-muted-foreground">
                    ہم صرف ضروری کوکیز استعمال کرتے ہیں جیسے زبان اور تھیم کی ترجیحات۔
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">5. آپ کے حقوق</h2>
                  <ul className="text-muted-foreground list-disc list-inside">
                    <li>اپنا ڈیٹا دیکھنے کا حق</li>
                    <li>اپنا ڈیٹا حذف کرنے کا حق</li>
                    <li>اپنی لسٹنگز میں ترمیم کرنے کا حق</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">6. رابطہ</h2>
                  <p className="text-muted-foreground">
                    پرائیویسی کے سوالات کے لیے: privacy@kisanmandi.pk
                  </p>
                </section>
              </>
            ) : (
              <>
                <section>
                  <h2 className="text-xl font-bold text-foreground">1. Information Collection</h2>
                  <p className="text-muted-foreground">
                    We only collect information you voluntarily provide: name, phone number, email, and crop details.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">2. Use of Information</h2>
                  <p className="text-muted-foreground">
                    Your information is only used to connect buyers and sellers. We do not sell or share with third parties.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">3. Data Storage</h2>
                  <p className="text-muted-foreground">
                    Your data is stored in your browser's local storage. We do not maintain any server-side database.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">4. Cookies</h2>
                  <p className="text-muted-foreground">
                    We only use essential cookies for language and theme preferences.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">5. Your Rights</h2>
                  <ul className="text-muted-foreground list-disc list-inside">
                    <li>Right to view your data</li>
                    <li>Right to delete your data</li>
                    <li>Right to modify your listings</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-foreground">6. Contact</h2>
                  <p className="text-muted-foreground">
                    For privacy questions: privacy@kisanmandi.pk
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

export default Privacy;
