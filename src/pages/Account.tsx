import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Package, Trash2, Edit, Phone, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { crops } from '@/data/mockData';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Account = () => {
  const { t } = useLanguage();
  const { user, isAuthenticated, updateProfile, userListings, deleteListing, logout } = useAuth();
  const navigate = useNavigate();
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    village: user?.village || '',
    district: user?.district || '',
  });

  if (!isAuthenticated || !user) {
    navigate('/login');
    return null;
  }

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveProfile = () => {
    updateProfile(profileData);
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PK', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getQualityBadge = (quality: 'A' | 'B' | 'C') => {
    const styles = {
      A: 'bg-success/10 text-success border-success/30',
      B: 'bg-secondary/50 text-secondary-foreground border-secondary',
      C: 'bg-muted text-muted-foreground border-border',
    };
    return styles[quality];
  };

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

        <h1 className="text-3xl font-bold text-foreground mb-8">{t('account.title')}</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl p-6 border border-border shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  {t('account.profile')}
                </h2>
                {!isEditing && (
                  <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">{t('auth.fullName')}</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={profileData.fullName}
                      onChange={handleProfileChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('sell.phone')}</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                      placeholder="0300-1234567"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="village">{t('sell.village')}</Label>
                    <Input
                      id="village"
                      name="village"
                      value={profileData.village}
                      onChange={handleProfileChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="district">{t('sell.district')}</Label>
                    <Input
                      id="district"
                      name="district"
                      value={profileData.district}
                      onChange={handleProfileChange}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="hero" size="sm" onClick={handleSaveProfile}>
                      {t('account.save')}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      {t('account.cancel')}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-muted-foreground">{t('auth.fullName')}</div>
                    <div className="font-medium text-foreground">{user.fullName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{t('auth.email')}</div>
                    <div className="font-medium text-foreground">{user.email}</div>
                  </div>
                  {user.phone && (
                    <div>
                      <div className="text-sm text-muted-foreground">{t('sell.phone')}</div>
                      <div className="font-medium text-foreground">{user.phone}</div>
                    </div>
                  )}
                  {user.village && (
                    <div>
                      <div className="text-sm text-muted-foreground">{t('sell.village')}</div>
                      <div className="font-medium text-foreground">{user.village}</div>
                    </div>
                  )}
                  {user.district && (
                    <div>
                      <div className="text-sm text-muted-foreground">{t('sell.district')}</div>
                      <div className="font-medium text-foreground">{user.district}</div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-border">
                <Button variant="destructive" size="sm" onClick={logout} className="w-full">
                  {t('nav.logout')}
                </Button>
              </div>
            </div>
          </div>

          {/* Listings Section */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl p-6 border border-border shadow-card">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-primary" />
                {t('account.myListings')}
              </h2>

              {userListings.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">{t('account.noListings')}</p>
                  <Button variant="hero" asChild>
                    <Link to="/#sell">{t('nav.listYourStock')}</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userListings.map((listing) => {
                    const cropData = crops.find(c => c.name === listing.crop);
                    return (
                      <div key={listing.id} className="bg-muted/30 rounded-lg p-4 border border-border">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{cropData?.icon}</span>
                            <div>
                              <h3 className="font-bold text-foreground">{listing.crop}</h3>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getQualityBadge(listing.quality)}`}>
                                  {t('stocks.grade')} {listing.quality}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => deleteListing(listing.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">{t('stocks.quantity')}:</span>{' '}
                            <span className="font-medium text-foreground">{listing.quantity} {listing.unit}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Price:</span>{' '}
                            <span className="font-medium text-primary">Rs {listing.expectedPrice.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            {listing.village}, {listing.district}
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {formatDate(listing.listedAt)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Account;
