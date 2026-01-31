import { TrendingUp, TrendingDown, Minus, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { mandiRates, crops } from '@/data/mockData';
import { MandiRate } from '@/types';
import { Button } from './ui/button';

const MandiRates = () => {
  const [selectedCrop, setSelectedCrop] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');

  const filteredRates = mandiRates.filter((rate) => {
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

  return (
    <section id="rates" className="py-12 md:py-16 bg-muted/30">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              📊 Today's Mandi Rates
            </h2>
            <p className="text-muted-foreground">
              Official Sarkari prices • Updated every hour
            </p>
          </div>
          <Button variant="outline" size="sm" className="w-fit">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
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
              All Crops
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
                {crop.icon} {crop.name}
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
            All Provinces
          </button>
          <button
            onClick={() => setSelectedProvince('Punjab')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedProvince === 'Punjab'
                ? 'bg-secondary text-secondary-foreground'
                : 'bg-card text-foreground hover:bg-muted border border-border'
            }`}
          >
            Punjab
          </button>
          <button
            onClick={() => setSelectedProvince('Sindh')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedProvince === 'Sindh'
                ? 'bg-secondary text-secondary-foreground'
                : 'bg-card text-foreground hover:bg-muted border border-border'
            }`}
          >
            Sindh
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
                      <span className="font-bold text-foreground">{rate.crop}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {rate.city}, {rate.province}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getTrendColor(rate.trend)}`}>
                    {getTrendIcon(rate.trend)}
                    <span className="text-xs font-medium capitalize">{rate.trend}</span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="text-xs text-muted-foreground mb-1">Price Range</div>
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
                  <span>Updated at {formatTime(rate.lastUpdated)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredRates.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No rates found for selected filters.
          </div>
        )}
      </div>
    </section>
  );
};

export default MandiRates;
