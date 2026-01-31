import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { crops } from '@/data/mockData';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

const SellForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    farmerName: '',
    phone: '',
    village: '',
    district: '',
    crop: '',
    quantity: '',
    expectedPrice: '',
    quality: 'A',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <section id="sell" className="py-12 md:py-16 bg-success/5">
        <div className="container max-w-lg">
          <div className="bg-card rounded-2xl p-8 shadow-elevated border border-success/20 text-center">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-success-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Stock Listed!</h3>
            <p className="text-muted-foreground mb-6">
              Your crop is now visible to buyers. You'll receive calls directly on your phone.
            </p>
            <Button variant="outline" onClick={() => setIsSuccess(false)}>
              List Another Crop
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="sell" className="py-12 md:py-16 bg-muted/30">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            💰 Sell Your Crop Directly
          </h2>
          <p className="text-muted-foreground">
            List your available stock. Shops will contact you directly – no commission!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border">
          <div className="grid gap-5 md:grid-cols-2">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="farmerName">Your Name *</Label>
              <Input
                id="farmerName"
                name="farmerName"
                placeholder="e.g., Muhammad Aslam"
                value={formData.farmerName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="e.g., 0300-1234567"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Village */}
            <div className="space-y-2">
              <Label htmlFor="village">Village / Area *</Label>
              <Input
                id="village"
                name="village"
                placeholder="e.g., Chak 45/GB"
                value={formData.village}
                onChange={handleChange}
                required
              />
            </div>

            {/* District */}
            <div className="space-y-2">
              <Label htmlFor="district">District *</Label>
              <Input
                id="district"
                name="district"
                placeholder="e.g., Faisalabad"
                value={formData.district}
                onChange={handleChange}
                required
              />
            </div>

            {/* Crop */}
            <div className="space-y-2">
              <Label htmlFor="crop">Crop Type *</Label>
              <select
                id="crop"
                name="crop"
                value={formData.crop}
                onChange={handleChange}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Select crop</option>
                {crops.map((crop) => (
                  <option key={crop.id} value={crop.name}>
                    {crop.icon} {crop.name} ({crop.urduName})
                  </option>
                ))}
              </select>
            </div>

            {/* Quality */}
            <div className="space-y-2">
              <Label htmlFor="quality">Quality Grade *</Label>
              <select
                id="quality"
                name="quality"
                value={formData.quality}
                onChange={handleChange}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="A">Grade A (Best)</option>
                <option value="B">Grade B (Good)</option>
                <option value="C">Grade C (Average)</option>
              </select>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity (in Maunds / 40kg) *</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                placeholder="e.g., 100"
                value={formData.quantity}
                onChange={handleChange}
                required
                min="1"
              />
            </div>

            {/* Expected Price */}
            <div className="space-y-2">
              <Label htmlFor="expectedPrice">Expected Price (Rs per 40kg) *</Label>
              <Input
                id="expectedPrice"
                name="expectedPrice"
                type="number"
                placeholder="e.g., 4000"
                value={formData.expectedPrice}
                onChange={handleChange}
                required
                min="1"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="mt-8">
            <Button type="submit" variant="hero" size="xl" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Listing...
                </>
              ) : (
                'List My Stock – Free!'
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              Your listing will be visible to buyers immediately. No charges.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SellForm;
