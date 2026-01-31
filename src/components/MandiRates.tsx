import { TrendingUp, TrendingDown, Minus, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { crops } from '@/data/mockData';
import { MandiRate } from '@/types';
import { Button } from './ui/button';
import { useMandiRates } from '@/hooks/useMandiRates';
import { useLanguage } from '@/contexts/LanguageContext';

const MandiRates = () => {
  const { t, language } = useLanguage();
  const { rates, isRefreshing, lastRefreshTime, refreshRates } = useMandiRates();
  const [selectedCrop, setSelectedCrop] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');

  const filteredRates = rates.filter((rate) => {
    const cropMatch = selectedCrop === 'all' || rate.crop === selectedCrop;
    const provinceMatch = selectedProvince === 'all' || rate.province === selectedProvince;
    return cropMatch && provinceMatch;
  });

  const getTrendIcon = (trend: MandiRate['trend']) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-success" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = (trend: MandiRate['trend']) => {
    switch (trend) {
      case 'up':
        return 'text-success';
      case 'down':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
  };

  const getCropName = (cropName: string) => {
    if (language === 'ur') {
      const cropData = crops.find(c => c.name === cropName);
      return cropData?.urduName || cropName;
    }
    return cropName;
  };

  return (
    <section id="rates" className="py-12 md:py-16 bg-muted/30">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              📊 {t('rates.title')}
            </h2>
            <p className="text-muted-foreground">
              {t('rates.subtitle')}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {t('rates.lastRefresh')}: {lastRefreshTime.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-fit"
            onClick={refreshRates}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? t('rates.refreshing') : t('rates.refresh')}
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Crop Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCrop('all')}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedCrop === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:bg-muted'
              }`}
            >
              {t('rates.allCrops')}
            </button>
            {crops.slice(0, 5).map((crop) => (
              <button
                key={crop.id}
                onClick={() => setSelectedCrop(crop.name)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedCrop === crop.name
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground hover:bg-muted'
                }`}
              >
                {crop.icon} {language === 'ur' ? crop.urduName : crop.name}
              </button>
            ))}
          </div>
        </div>

        {/* Province Filter */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSelectedProvince('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedProvince === 'all'
                ? 'bg-secondary text-secondary-foreground'
                : 'bg-card text-foreground hover:bg-muted border border-border'
            }`}
          >
            {t('rates.allProvinces')}
          </button>
          <button
            onClick={() => setSelectedProvince('Punjab')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedProvince === 'Punjab'
                ? 'bg-secondary text-secondary-foreground'
                : 'bg-card text-foreground hover:bg-muted border border-border'
            }`}
          >
            {language === 'ur' ? 'پنجاب' : 'Punjab'}
          </button>
          <button
            onClick={() => setSelectedProvince('Sindh')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedProvince === 'Sindh'
                ? 'bg-secondary text-secondary-foreground'
                : 'bg-card text-foreground hover:bg-muted border border-border'
            }`}
          >
            {language === 'ur' ? 'سندھ' : 'Sindh'}
          </button>
        </div>

        {/* Rates Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRates.map((rate) => {
            const cropData = crops.find((c) => c.name === rate.crop);
            return (
              <div
                key={rate.id}
                className="bg-card rounded-xl p-4 shadow-card border border-border hover:shadow-elevated transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{cropData?.icon}</span>
                      <span className="font-bold text-foreground">{getCropName(rate.crop)}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {rate.city}, {language === 'ur' ? (rate.province === 'Punjab' ? 'پنجاب' : 'سندھ') : rate.province}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getTrendColor(rate.trend)}`}>
                    {getTrendIcon(rate.trend)}
                    <span className="text-xs font-medium capitalize">{rate.trend}</span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-xs text-muted-foreground mb-1">{t('rates.priceRange')}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">
                      Rs {rate.minRate.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">-</span>
                    <span className="text-xl font-semibold text-foreground">
                      {rate.maxRate.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{rate.unit}</div>
                </div>

                <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1">
                  <span>{t('rates.updatedAt')} {formatTime(rate.lastUpdated)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredRates.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            {t('rates.noResults')}
          </div>
        )}
      </div>
    </section>
  );
};

export default MandiRates;
