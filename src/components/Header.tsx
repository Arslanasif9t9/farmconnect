import { Wheat, Menu, X, Moon, Sun, Globe, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ur' : 'en');
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-14 md:h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary">
            <Wheat className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-bold text-foreground leading-tight">
              KisanMandi
            </span>
            <span className="text-2xs md:text-xs text-muted-foreground leading-tight">
              کسان منڈی
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4">
          <a href="/#rates" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            {t('nav.mandiRates')}
          </a>
          <a href="/#stocks" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            {t('nav.availableStock')}
          </a>
          <a href="/#sell" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            {t('nav.sellYourCrop')}
          </a>
          
          {/* Language Toggle */}
          <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-1">
            <Globe className="w-4 h-4" />
            <span className="text-xs">{language === 'en' ? 'اردو' : 'EN'}</span>
          </Button>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </Button>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link to="/account" className="gap-1">
                  <User className="w-4 h-4" />
                  {user?.fullName?.split(' ')[0]}
                </Link>
              </Button>
              <Button variant="ghost" size="icon" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <Button variant="hero" size="sm" asChild>
              <Link to="/login">{t('nav.login')}</Link>
            </Button>
          )}
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleLanguage}>
            <Globe className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>
          <button
            className="p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-border bg-background animate-fade-in">
          <div className="container py-4 flex flex-col gap-3">
            <a
              href="/#rates"
              className="py-2 text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              📊 {t('nav.mandiRates')}
            </a>
            <a
              href="/#stocks"
              className="py-2 text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              📦 {t('nav.availableStock')}
            </a>
            <a
              href="/#sell"
              className="py-2 text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              💰 {t('nav.sellYourCrop')}
            </a>
            
            {isAuthenticated ? (
              <>
                <Link
                  to="/account"
                  className="py-2 text-base font-medium text-foreground flex items-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="w-4 h-4" /> {t('nav.myAccount')}
                </Link>
                <Button variant="outline" onClick={() => { logout(); setIsMenuOpen(false); }}>
                  <LogOut className="w-4 h-4 mr-2" /> {t('nav.logout')}
                </Button>
              </>
            ) : (
              <Button variant="hero" className="mt-2" asChild onClick={() => setIsMenuOpen(false)}>
                <Link to="/login">{t('nav.login')}</Link>
              </Button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
