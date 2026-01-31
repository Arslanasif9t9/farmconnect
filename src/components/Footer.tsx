import { Wheat, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-soil text-primary-foreground py-10">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-wheat">
                <Wheat className="w-6 h-6 text-soil" />
              </div>
              <div>
                <div className="font-bold text-lg">KisanMandi</div>
                <div className="text-xs opacity-80">کسان منڈی</div>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-xs">
              Empowering Pakistani farmers with real-time market prices and direct buyer connections.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#rates" className="hover:opacity-100 transition-opacity">Mandi Rates</a></li>
              <li><a href="#stocks" className="hover:opacity-100 transition-opacity">Available Stock</a></li>
              <li><a href="#sell" className="hover:opacity-100 transition-opacity">Sell Your Crop</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Helpline: 0800-KISAN</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@kisanmandi.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm opacity-60">
          <p>© 2026 KisanMandi. Made for Pakistan's farmers. 🇵🇰</p>
          <p className="mt-1">Data sourced from official Government Mandi records.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
