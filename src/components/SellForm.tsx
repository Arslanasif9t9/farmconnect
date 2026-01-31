import { useState } from 'react';
import { Check, Loader2, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { crops } from '@/data/mockData';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

const SellForm = () => {
  const { t, language } = useLanguage();
  const { isAuthenticated, user, addListing } = useAuth();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    farmerName: user?.fullName || '',
    phone: user?.phone || '',
    village: user?.village || '',
    district: user?.district || '',
    crop: '',
    quantity: '',
    expectedPrice: '',
    quality: 'A' as 'A' | 'B' | 'C',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    if (isAuthenticated) {
      addListing({
        farmerName: formData.farmerName,
        phone: formData.phone,
        village: formData.village,
        district: formData.district,
        crop: formData.crop,
        quantity: parseInt(formData.quantity),
        unit: 'maund (40kg)',
        expectedPrice: parseInt(formData.expectedPrice),
        quality: formData.quality,
        available: true,
      });
    }
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <section id="sell" className="py-12 md:py-16 bg-success/5">
        <div className="container max-w-lg">
          <div className="bg-card rounded-2xl p-8 shadow-elevated border border-success/20 text-center">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-success-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{t('sell.success')}</h3>
            <p className="text-muted-foreground mb-6">
              {t('sell.successMsg')}
            </p>
            <Button variant="outline" onClick={() => setIsSuccess(false)}>
              {t('sell.listAnother')}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="sell" className="py-12 md:py-16 bg-muted/30">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            💰 {t('sell.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('sell.subtitle')}
          </p>
        </div>

        {/* Login Prompt for non-authenticated users */}
        {!isAuthenticated && (
          <div className="bg-secondary/10 border border-secondary/30 rounded-xl p-4 mb-6 text-center">
            <p className="text-foreground mb-3">{t('sell.loginRequired')}</p>
            <Button variant="hero" asChild>
              <Link to="/login" className="gap-2">
                <LogIn className="w-4 h-4" />
                {t('nav.login')}
              </Link>
            </Button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border">
          <div className="grid gap-5 md:grid-cols-2">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="farmerName">{t('sell.yourName')} *</Label>
              <Input
                id="farmerName"
                name="farmerName"
                placeholder={language === 'ur' ? 'مثلاً محمد اسلم' : 'e.g., Muhammad Aslam'}
                value={formData.farmerName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">{t('sell.phone')} *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="0300-1234567"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Village */}
            <div className="space-y-2">
              <Label htmlFor="village">{t('sell.village')} *</Label>
              <Input
                id="village"
                name="village"
                placeholder={language === 'ur' ? 'مثلاً چک 45/جی بی' : 'e.g., Chak 45/GB'}
                value={formData.village}
                onChange={handleChange}
                required
              />
            </div>

            {/* District */}
            <div className="space-y-2">
              <Label htmlFor="district">{t('sell.district')} *</Label>
              <Input
                id="district"
                name="district"
                placeholder={language === 'ur' ? 'مثلاً فیصل آباد' : 'e.g., Faisalabad'}
                value={formData.district}
                onChange={handleChange}
                required
              />
            </div>

            {/* Crop */}
            <div className="space-y-2">
              <Label htmlFor="crop">{t('sell.cropType')} *</Label>
              <select
                id="crop"
                name="crop"
                value={formData.crop}
                onChange={handleChange}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">{t('sell.selectCrop')}</option>
                {crops.map((crop) => (
                  <option key={crop.id} value={crop.name}>
                    {crop.icon} {language === 'ur' ? crop.urduName : crop.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quality */}
            <div className="space-y-2">
              <Label htmlFor="quality">{t('sell.quality')} *</Label>
              <select
                id="quality"
                name="quality"
                value={formData.quality}
                onChange={handleChange}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="A">{t('sell.gradeA')}</option>
                <option value="B">{t('sell.gradeB')}</option>
                <option value="C">{t('sell.gradeC')}</option>
              </select>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <Label htmlFor="quantity">{t('sell.quantity')} *</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                placeholder={language === 'ur' ? 'مثلاً 100' : 'e.g., 100'}
                value={formData.quantity}
                onChange={handleChange}
                required
                min="1"
              />
            </div>

            {/* Expected Price */}
            <div className="space-y-2">
              <Label htmlFor="expectedPrice">{t('sell.expectedPrice')} *</Label>
              <Input
                id="expectedPrice"
                name="expectedPrice"
                type="number"
                placeholder={language === 'ur' ? 'مثلاً 4000' : 'e.g., 4000'}
                value={formData.expectedPrice}
                onChange={handleChange}
                required
                min="1"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="mt-8">
            <Button type="submit" variant="hero" size="xl" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t('sell.submitting')}
                </>
              ) : (
                t('sell.submit')
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              {t('sell.disclaimer')}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SellForm;
