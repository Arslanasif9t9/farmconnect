import { Wheat, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-14 md:h-16">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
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
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#rates" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Mandi Rates
          </a>
          <a href="#stocks" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Available Stock
          </a>
          <a href="#sell" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sell Your Crop
          </a>
          <Button variant="hero" size="sm">
            List Your Stock
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-border bg-background animate-fade-in">
          <div className="container py-4 flex flex-col gap-3">
            <a
              href="#rates"
              className="py-2 text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              📊 Mandi Rates
            </a>
            <a
              href="#stocks"
              className="py-2 text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              📦 Available Stock
            </a>
            <a
              href="#sell"
              className="py-2 text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              💰 Sell Your Crop
            </a>
            <Button variant="hero" className="mt-2" onClick={() => setIsMenuOpen(false)}>
              List Your Stock
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
