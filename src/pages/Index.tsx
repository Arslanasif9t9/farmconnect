import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MandiRates from '@/components/MandiRates';
import AvailableStocks from '@/components/AvailableStocks';
import SellForm from '@/components/SellForm';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <MandiRates />
        <AvailableStocks />
        <SellForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
