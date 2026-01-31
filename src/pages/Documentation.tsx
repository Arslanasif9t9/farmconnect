import { ArrowLeft, FileText, Code, Users, Target, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Documentation = () => {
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

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-10 h-10 text-primary" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('page.docs.title')}
              </h1>
              <p className="text-muted-foreground">KisanMandi - Project Proposal & Documentation</p>
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            {/* Executive Summary */}
            <section className="bg-card rounded-xl p-6 border border-border mb-8">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mt-0">
                <Target className="w-6 h-6 text-primary" />
                Executive Summary
              </h2>
              <p className="text-muted-foreground">
                <strong>KisanMandi</strong> is a lightweight web platform designed to empower Pakistani farmers by providing real-time government mandi rates and enabling direct buyer-seller connections. The platform addresses the critical issue of information asymmetry that allows middlemen (Arthis) to exploit farmers.
              </p>
              <div className="bg-primary/5 p-4 rounded-lg mt-4">
                <p className="text-foreground m-0">
                  <strong>Key Innovation:</strong> Ultra-lightweight design optimized for 2G networks prevalent in rural Pakistan, with bilingual support (English/Urdu) and accessibility-first approach.
                </p>
              </div>
            </section>

            {/* Problem Statement */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">1. Problem Statement</h2>
              
              <h3 className="text-lg font-semibold text-foreground">1.1 Current Situation</h3>
              <ul className="text-muted-foreground">
                <li>Pakistani farmers lose 20-40% of potential income to middlemen (Arthis)</li>
                <li>No accessible real-time market price information in rural areas</li>
                <li>Existing government portals are not mobile-friendly or require fast internet</li>
                <li>Language barrier - most platforms are English-only</li>
              </ul>

              <h3 className="text-lg font-semibold text-foreground">1.2 Target Users</h3>
              <ul className="text-muted-foreground">
                <li><strong>Primary:</strong> Small to medium farmers in Punjab and Sindh</li>
                <li><strong>Secondary:</strong> Small grocery shops and wholesale buyers</li>
                <li><strong>Tertiary:</strong> Agricultural cooperatives and government officials</li>
              </ul>
            </section>

            {/* Solution */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">2. Proposed Solution</h2>
              
              <h3 className="text-lg font-semibold text-foreground">2.1 Core Features</h3>
              <div className="grid md:grid-cols-2 gap-4 not-prose">
                <div className="bg-success/5 p-4 rounded-lg border border-success/20">
                  <CheckCircle className="w-5 h-5 text-success mb-2" />
                  <h4 className="font-bold text-foreground">Real-time Mandi Rates</h4>
                  <p className="text-sm text-muted-foreground">Daily government prices from all major mandis in Punjab & Sindh</p>
                </div>
                <div className="bg-success/5 p-4 rounded-lg border border-success/20">
                  <CheckCircle className="w-5 h-5 text-success mb-2" />
                  <h4 className="font-bold text-foreground">Stock Listing</h4>
                  <p className="text-sm text-muted-foreground">Farmers can list their available crops for direct purchase</p>
                </div>
                <div className="bg-success/5 p-4 rounded-lg border border-success/20">
                  <CheckCircle className="w-5 h-5 text-success mb-2" />
                  <h4 className="font-bold text-foreground">Bilingual Support</h4>
                  <p className="text-sm text-muted-foreground">Full Urdu and English interface with RTL support</p>
                </div>
                <div className="bg-success/5 p-4 rounded-lg border border-success/20">
                  <CheckCircle className="w-5 h-5 text-success mb-2" />
                  <h4 className="font-bold text-foreground">User Accounts</h4>
                  <p className="text-sm text-muted-foreground">Save listings and track history (localStorage-based)</p>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-foreground mt-6">2.2 Technical Specifications</h3>
              <div className="bg-muted/30 p-4 rounded-lg not-prose">
                <div className="flex items-center gap-2 mb-3">
                  <Code className="w-5 h-5 text-primary" />
                  <span className="font-bold text-foreground">Technology Stack</span>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>Frontend:</strong> React 18 + TypeScript + Vite</li>
                  <li><strong>Styling:</strong> Tailwind CSS with custom design tokens</li>
                  <li><strong>State Management:</strong> React Context API</li>
                  <li><strong>Data Storage:</strong> Browser localStorage (no backend required)</li>
                  <li><strong>Routing:</strong> React Router v6</li>
                  <li><strong>UI Components:</strong> shadcn/ui (Radix UI based)</li>
                </ul>
              </div>
            </section>

            {/* Architecture */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">3. System Architecture</h2>
              
              <h3 className="text-lg font-semibold text-foreground">3.1 Data Flow</h3>
              <div className="bg-muted/30 p-4 rounded-lg font-mono text-sm">
                <pre className="text-muted-foreground whitespace-pre-wrap">
{`┌─────────────────────────────────────────┐
│           KisanMandi Frontend           │
├─────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  │
│  │Language │  │  Theme  │  │  Auth   │  │
│  │ Context │  │ Context │  │ Context │  │
│  └────┬────┘  └────┬────┘  └────┬────┘  │
│       │            │            │       │
│       └────────────┼────────────┘       │
│                    │                    │
│  ┌─────────────────┴─────────────────┐  │
│  │         localStorage              │  │
│  │  - User preferences               │  │
│  │  - User accounts                  │  │
│  │  - Crop listings                  │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │         Mock Data (Rates)         │  │
│  │  - Simulated government rates     │  │
│  │  - Refreshable with variation     │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘`}
                </pre>
              </div>

              <h3 className="text-lg font-semibold text-foreground mt-6">3.2 Component Structure</h3>
              <ul className="text-muted-foreground">
                <li><code>Header</code> - Navigation, language toggle, theme toggle, auth</li>
                <li><code>Hero</code> - Landing section with CTAs</li>
                <li><code>MandiRates</code> - Rate display with filters and refresh</li>
                <li><code>AvailableStocks</code> - Farmer listings display</li>
                <li><code>SellForm</code> - Stock listing form</li>
                <li><code>Footer</code> - Links and contact info</li>
              </ul>
            </section>

            {/* Future Scope */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground">4. Future Roadmap</h2>
              
              <div className="space-y-4 not-prose">
                <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-bold">Phase 2</span>
                  <div>
                    <h4 className="font-bold text-foreground">Backend Integration</h4>
                    <p className="text-sm text-muted-foreground">Connect to real government APIs for live rate data</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-bold">Phase 3</span>
                  <div>
                    <h4 className="font-bold text-foreground">SMS Notifications</h4>
                    <p className="text-sm text-muted-foreground">Price alerts via SMS for farmers without smartphones</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-bold">Phase 4</span>
                  <div>
                    <h4 className="font-bold text-foreground">WhatsApp Integration</h4>
                    <p className="text-sm text-muted-foreground">Direct messaging between buyers and sellers</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-bold">Phase 5</span>
                  <div>
                    <h4 className="font-bold text-foreground">Mobile App</h4>
                    <p className="text-sm text-muted-foreground">Native Android app with offline support</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Impact */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Users className="w-6 h-6 text-primary" />
                5. Expected Impact
              </h2>
              <div className="grid md:grid-cols-3 gap-4 not-prose">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">20-40%</div>
                  <div className="text-sm text-muted-foreground">Income increase for farmers</div>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">10M+</div>
                  <div className="text-sm text-muted-foreground">Potential beneficiaries</div>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary">0</div>
                  <div className="text-sm text-muted-foreground">Commission fees</div>
                </div>
              </div>
            </section>

            {/* Contact */}
            <section className="bg-card rounded-xl p-6 border border-border">
              <h2 className="text-2xl font-bold text-foreground mt-0">Contact & Support</h2>
              <p className="text-muted-foreground">
                For technical support, partnerships, or government collaboration:
              </p>
              <ul className="text-muted-foreground">
                <li>Email: support@kisanmandi.pk</li>
                <li>Helpline: 0800-KISAN</li>
                <li>Website: www.kisanmandi.pk</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Documentation;
