import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ur';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'nav.mandiRates': 'Mandi Rates',
    'nav.availableStock': 'Available Stock',
    'nav.sellYourCrop': 'Sell Your Crop',
    'nav.listYourStock': 'List Your Stock',
    'nav.login': 'Login',
    'nav.myAccount': 'My Account',
    'nav.logout': 'Logout',
    
    // Hero
    'hero.badge': 'Works on 2G • Ultra Light',
    'hero.headline1': 'Get Real Mandi Prices.',
    'hero.headline2': 'Sell Direct. Earn More.',
    'hero.subheadline': 'No more middlemen (آڑھتی). Check today\'s Government rates from Punjab & Sindh Mandis. List your crop for shops to buy directly.',
    'hero.checkRates': 'Check Today\'s Rates',
    'hero.sellCrop': 'Sell Your Crop',
    'hero.cities': 'Cities',
    'hero.crops': 'Crops',
    'hero.updates': 'Updates',
    'hero.sarkariRates': 'Sarkari Rates',
    'hero.sarkariDesc': 'Official Government prices from all major mandis',
    'hero.directSales': 'Direct Sales',
    'hero.directDesc': 'Connect with shops directly, skip the middleman',
    'hero.superFast': 'Super Fast',
    'hero.fastDesc': 'Loads on slow 2G connections, no heavy images',
    
    // Mandi Rates
    'rates.title': "Today's Mandi Rates",
    'rates.subtitle': 'Official Sarkari prices • Updated every hour',
    'rates.refresh': 'Refresh',
    'rates.refreshing': 'Refreshing...',
    'rates.allCrops': 'All Crops',
    'rates.allProvinces': 'All Provinces',
    'rates.priceRange': 'Price Range',
    'rates.updatedAt': 'Updated at',
    'rates.noResults': 'No rates found for selected filters.',
    'rates.lastRefresh': 'Last refreshed',
    
    // Available Stocks
    'stocks.title': 'Available Farmer Stock',
    'stocks.subtitle': 'Fresh crops directly from farmers. Contact them to buy wholesale – no middlemen!',
    'stocks.grade': 'Grade',
    'stocks.quantity': 'Quantity',
    'stocks.totalValue': 'Total Value',
    'stocks.callNow': 'Call Now',
    'stocks.farmerCTA': 'Are you a farmer with crops to sell?',
    'stocks.listFree': "List Your Stock – It's Free!",
    
    // Sell Form
    'sell.title': 'Sell Your Crop Directly',
    'sell.subtitle': 'List your available stock. Shops will contact you directly – no commission!',
    'sell.yourName': 'Your Name',
    'sell.phone': 'Phone Number',
    'sell.village': 'Village / Area',
    'sell.district': 'District',
    'sell.cropType': 'Crop Type',
    'sell.selectCrop': 'Select crop',
    'sell.quality': 'Quality Grade',
    'sell.gradeA': 'Grade A (Best)',
    'sell.gradeB': 'Grade B (Good)',
    'sell.gradeC': 'Grade C (Average)',
    'sell.quantity': 'Quantity (in Maunds / 40kg)',
    'sell.expectedPrice': 'Expected Price (Rs per 40kg)',
    'sell.submit': 'List My Stock – Free!',
    'sell.submitting': 'Listing...',
    'sell.disclaimer': 'Your listing will be visible to buyers immediately. No charges.',
    'sell.success': 'Stock Listed!',
    'sell.successMsg': "Your crop is now visible to buyers. You'll receive calls directly on your phone.",
    'sell.listAnother': 'List Another Crop',
    'sell.loginRequired': 'Please login to list your stock',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.contact': 'Contact',
    'footer.helpline': 'Helpline',
    'footer.tagline': 'Empowering Pakistani farmers with real-time market prices and direct buyer connections.',
    'footer.copyright': '© 2026 KisanMandi. Made for Pakistan\'s farmers.',
    'footer.dataSource': 'Data sourced from official Government Mandi records.',
    'footer.terms': 'Terms & Conditions',
    'footer.privacy': 'Privacy Policy',
    'footer.about': 'About Us',
    'footer.documentation': 'Documentation',
    'footer.govLinks': 'Government Links',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.fullName': 'Full Name',
    'auth.loginBtn': 'Login',
    'auth.registerBtn': 'Create Account',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'auth.loginError': 'Invalid email or password',
    'auth.registerError': 'Email already registered',
    'auth.passwordMismatch': 'Passwords do not match',
    
    // Account
    'account.title': 'My Account',
    'account.profile': 'Profile',
    'account.myListings': 'My Listings',
    'account.noListings': 'No listings yet. List your first crop!',
    'account.edit': 'Edit',
    'account.delete': 'Delete',
    'account.save': 'Save',
    'account.cancel': 'Cancel',
    
    // Theme
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    
    // Language
    'lang.english': 'English',
    'lang.urdu': 'اردو',
    
    // Pages
    'page.terms.title': 'Terms & Conditions',
    'page.privacy.title': 'Privacy Policy',
    'page.about.title': 'About KisanMandi',
    'page.docs.title': 'Project Documentation',
    'page.back': 'Back to Home',
  },
  ur: {
    // Header
    'nav.mandiRates': 'منڈی ریٹس',
    'nav.availableStock': 'دستیاب سٹاک',
    'nav.sellYourCrop': 'فصل فروخت کریں',
    'nav.listYourStock': 'سٹاک شامل کریں',
    'nav.login': 'لاگ ان',
    'nav.myAccount': 'میرا اکاؤنٹ',
    'nav.logout': 'لاگ آؤٹ',
    
    // Hero
    'hero.badge': '2G پر کام کرتا ہے • انتہائی ہلکا',
    'hero.headline1': 'اصلی منڈی ریٹس حاصل کریں۔',
    'hero.headline2': 'براہ راست بیچیں۔ زیادہ کمائیں۔',
    'hero.subheadline': 'آڑھتی کی ضرورت نہیں۔ پنجاب اور سندھ کی منڈیوں سے آج کے سرکاری ریٹس چیک کریں۔ دکانداروں کو براہ راست فروخت کریں۔',
    'hero.checkRates': 'آج کے ریٹس دیکھیں',
    'hero.sellCrop': 'فصل فروخت کریں',
    'hero.cities': 'شہر',
    'hero.crops': 'فصلیں',
    'hero.updates': 'اپڈیٹس',
    'hero.sarkariRates': 'سرکاری ریٹس',
    'hero.sarkariDesc': 'تمام بڑی منڈیوں سے سرکاری قیمتیں',
    'hero.directSales': 'براہ راست فروخت',
    'hero.directDesc': 'دکانداروں سے براہ راست رابطہ کریں، آڑھتی کو چھوڑیں',
    'hero.superFast': 'انتہائی تیز',
    'hero.fastDesc': 'سست 2G کنکشن پر بھی لوڈ ہوتا ہے',
    
    // Mandi Rates
    'rates.title': 'آج کے منڈی ریٹس',
    'rates.subtitle': 'سرکاری قیمتیں • ہر گھنٹے اپڈیٹ',
    'rates.refresh': 'ریفریش',
    'rates.refreshing': 'ریفریش ہو رہا ہے...',
    'rates.allCrops': 'تمام فصلیں',
    'rates.allProvinces': 'تمام صوبے',
    'rates.priceRange': 'قیمت کی حد',
    'rates.updatedAt': 'اپڈیٹ ہوا',
    'rates.noResults': 'منتخب فلٹرز کے لیے کوئی ریٹ نہیں ملا۔',
    'rates.lastRefresh': 'آخری ریفریش',
    
    // Available Stocks
    'stocks.title': 'کسانوں کا دستیاب سٹاک',
    'stocks.subtitle': 'کسانوں سے تازہ فصلیں۔ ہول سیل خریدنے کے لیے رابطہ کریں – کوئی آڑھتی نہیں!',
    'stocks.grade': 'درجہ',
    'stocks.quantity': 'مقدار',
    'stocks.totalValue': 'کل قیمت',
    'stocks.callNow': 'ابھی کال کریں',
    'stocks.farmerCTA': 'کیا آپ کسان ہیں اور فصل بیچنا چاہتے ہیں؟',
    'stocks.listFree': 'اپنا سٹاک شامل کریں – مفت!',
    
    // Sell Form
    'sell.title': 'فصل براہ راست بیچیں',
    'sell.subtitle': 'اپنا دستیاب سٹاک شامل کریں۔ دکاندار براہ راست رابطہ کریں گے – کوئی کمیشن نہیں!',
    'sell.yourName': 'آپ کا نام',
    'sell.phone': 'فون نمبر',
    'sell.village': 'گاؤں / علاقہ',
    'sell.district': 'ضلع',
    'sell.cropType': 'فصل کی قسم',
    'sell.selectCrop': 'فصل منتخب کریں',
    'sell.quality': 'کوالٹی درجہ',
    'sell.gradeA': 'درجہ A (بہترین)',
    'sell.gradeB': 'درجہ B (اچھا)',
    'sell.gradeC': 'درجہ C (اوسط)',
    'sell.quantity': 'مقدار (من / 40 کلو)',
    'sell.expectedPrice': 'متوقع قیمت (روپے فی 40 کلو)',
    'sell.submit': 'میرا سٹاک شامل کریں – مفت!',
    'sell.submitting': 'شامل ہو رہا ہے...',
    'sell.disclaimer': 'آپ کی لسٹنگ فوری طور پر خریداروں کو نظر آئے گی۔ کوئی چارجز نہیں۔',
    'sell.success': 'سٹاک شامل ہو گیا!',
    'sell.successMsg': 'آپ کی فصل اب خریداروں کو نظر آ رہی ہے۔ آپ کو براہ راست فون پر کالز آئیں گی۔',
    'sell.listAnother': 'مزید فصل شامل کریں',
    'sell.loginRequired': 'سٹاک شامل کرنے کے لیے لاگ ان کریں',
    
    // Footer
    'footer.quickLinks': 'فوری لنکس',
    'footer.contact': 'رابطہ',
    'footer.helpline': 'ہیلپ لائن',
    'footer.tagline': 'پاکستانی کسانوں کو ریئل ٹائم مارکیٹ قیمتوں اور براہ راست خریداروں سے جوڑنا۔',
    'footer.copyright': '© 2026 کسان منڈی۔ پاکستان کے کسانوں کے لیے۔',
    'footer.dataSource': 'ڈیٹا سرکاری منڈی ریکارڈز سے لیا گیا ہے۔',
    'footer.terms': 'شرائط و ضوابط',
    'footer.privacy': 'پرائیویسی پالیسی',
    'footer.about': 'ہمارے بارے میں',
    'footer.documentation': 'دستاویزات',
    'footer.govLinks': 'سرکاری لنکس',
    
    // Auth
    'auth.login': 'لاگ ان',
    'auth.register': 'رجسٹر',
    'auth.email': 'ای میل',
    'auth.password': 'پاس ورڈ',
    'auth.confirmPassword': 'پاس ورڈ کی تصدیق',
    'auth.fullName': 'مکمل نام',
    'auth.loginBtn': 'لاگ ان کریں',
    'auth.registerBtn': 'اکاؤنٹ بنائیں',
    'auth.noAccount': 'اکاؤنٹ نہیں ہے؟',
    'auth.hasAccount': 'پہلے سے اکاؤنٹ ہے؟',
    'auth.loginError': 'غلط ای میل یا پاس ورڈ',
    'auth.registerError': 'ای میل پہلے سے رجسٹرڈ ہے',
    'auth.passwordMismatch': 'پاس ورڈ مماثل نہیں ہیں',
    
    // Account
    'account.title': 'میرا اکاؤنٹ',
    'account.profile': 'پروفائل',
    'account.myListings': 'میری لسٹنگز',
    'account.noListings': 'ابھی کوئی لسٹنگ نہیں۔ اپنی پہلی فصل شامل کریں!',
    'account.edit': 'ترمیم',
    'account.delete': 'حذف',
    'account.save': 'محفوظ کریں',
    'account.cancel': 'منسوخ',
    
    // Theme
    'theme.light': 'لائٹ',
    'theme.dark': 'ڈارک',
    
    // Language
    'lang.english': 'English',
    'lang.urdu': 'اردو',
    
    // Pages
    'page.terms.title': 'شرائط و ضوابط',
    'page.privacy.title': 'پرائیویسی پالیسی',
    'page.about.title': 'کسان منڈی کے بارے میں',
    'page.docs.title': 'پراجیکٹ دستاویزات',
    'page.back': 'ہوم پر واپس جائیں',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('kisanmandi-language');
    return (saved as Language) || 'ur'; // Default to Urdu
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('kisanmandi-language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ur';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
