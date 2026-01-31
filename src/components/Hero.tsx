import { TrendingUp, Users, Zap } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="gradient-hero text-primary-foreground py-12 md:py-20">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-4 h-4 text-wheat" />
            <span className="text-sm font-medium">Works on 2G • Ultra Light</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4 text-balance">
            Get Real Mandi Prices.
            <br />
            <span className="text-wheat">Sell Direct. Earn More.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto text-balance">
            No more middlemen (آڑھتی). Check today's Government rates from Punjab & Sindh Mandis. 
            List your crop for shops to buy directly.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="gold" size="xl" asChild>
              <a href="#rates">📊 Check Today's Rates</a>
            </Button>
            <Button variant="outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href="#sell">💰 Sell Your Crop</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-wheat">15+</div>
              <div className="text-xs md:text-sm opacity-80">Cities</div>
            </div>
            <div className="text-center border-x border-primary-foreground/20">
              <div className="text-2xl md:text-3xl font-bold text-wheat">8</div>
              <div className="text-xs md:text-sm opacity-80">Crops</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-wheat">Daily</div>
              <div className="text-xs md:text-sm opacity-80">Updates</div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-wheat/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-wheat" />
            </div>
            <h3 className="font-bold mb-2">Sarkari Rates</h3>
            <p className="text-sm opacity-80">Official Government prices from all major mandis</p>
          </div>

          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-wheat/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-wheat" />
            </div>
            <h3 className="font-bold mb-2">Direct Sales</h3>
            <p className="text-sm opacity-80">Connect with shops directly, skip the middleman</p>
          </div>

          <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-wheat/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-wheat" />
            </div>
            <h3 className="font-bold mb-2">Super Fast</h3>
            <p className="text-sm opacity-80">Loads on slow 2G connections, no heavy images</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
