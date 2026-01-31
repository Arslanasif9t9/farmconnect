import { Phone, MapPin, Clock } from 'lucide-react';
import { farmerStocks, crops } from '@/data/mockData';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const AvailableStocks = () => {
  const { t, language } = useLanguage();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 1) return language === 'ur' ? 'ابھی' : 'Just now';
    if (diffHours < 24) return `${diffHours}${language === 'ur' ? ' گھنٹے پہلے' : 'h ago'}`;
    return `${Math.floor(diffHours / 24)}${language === 'ur' ? ' دن پہلے' : 'd ago'}`;
  };

  const getQualityBadge = (quality: 'A' | 'B' | 'C') => {
    const styles = {
      A: 'bg-success/10 text-success border-success/30',
      B: 'bg-secondary/50 text-secondary-foreground border-secondary',
      C: 'bg-muted text-muted-foreground border-border',
    };
    return styles[quality];
  };

  const getCropName = (cropName: string) => {
    if (language === 'ur') {
      const cropData = crops.find(c => c.name === cropName);
      return cropData?.urduName || cropName;
    }
    return cropName;
  };

  // Get all listings (mock + user listings from localStorage)
  const allListings = [...farmerStocks];
  try {
    const userListings = JSON.parse(localStorage.getItem('kisanmandi-all-listings') || '[]');
    allListings.push(...userListings);
  } catch (e) {}

  return (
    <section id="stocks" className="py-12 md:py-16">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            📦 {t('stocks.title')}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t('stocks.subtitle')}
          </p>
        </div>

        {/* Stocks Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {allListings.filter(s => s.available).map((stock) => {
            const cropData = crops.find((c) => c.name === stock.crop);
            return (
              <div
                key={stock.id}
                className="bg-card rounded-xl p-5 shadow-card border border-border hover:shadow-elevated transition-shadow"
              >
                {/* Top Row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{cropData?.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground">{getCropName(stock.crop)}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getQualityBadge(stock.quality)}`}>
                          {t('stocks.grade')} {stock.quality}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(stock.listedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      Rs {stock.expectedPrice.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">per 40kg</div>
                  </div>
                </div>

                {/* Details */}
                <div className="bg-muted/50 rounded-lg p-3 mb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground text-xs mb-1">{t('stocks.quantity')}</div>
                      <div className="font-semibold text-foreground">
                        {stock.quantity} {stock.unit}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs mb-1">{t('stocks.totalValue')}</div>
                      <div className="font-semibold text-foreground">
                        Rs {(stock.quantity * stock.expectedPrice).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Farmer Info */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-foreground">{stock.farmerName}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {stock.village}, {stock.district}
                    </div>
                  </div>
                  <Button variant="success" size="sm" asChild>
                    <a href={`tel:${stock.phone}`} className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {t('stocks.callNow')}
                    </a>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-4">{t('stocks.farmerCTA')}</p>
          <Button variant="hero" size="lg" asChild>
            <a href="#sell">{t('stocks.listFree')}</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AvailableStocks;
