import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Check, Loader2, CreditCard, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { PaymentGateway, PaymentSuccess } from '@/components/PaymentGateway';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { getHomestayById } from '@/data/homestays';
import { cn } from '@/lib/utils';

export default function BookingPage() {
  const { user } = useAuth();
  const { addBooking } = useData();
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', specialRequests: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const pendingBooking = typeof window !== 'undefined' ? JSON.parse(sessionStorage.getItem('pendingBooking') || 'null') : null;
  const homestay = pendingBooking?.homestayId ? getHomestayById(pendingBooking.homestayId) : null;

  if (!pendingBooking || !homestay) {
    return <div className="min-h-screen flex items-center justify-center"><Card className="max-w-md"><CardContent className="text-center py-12"><h2 className="text-xl font-bold mb-2">No Booking Selected</h2><p className="text-muted-foreground mb-4">Please select dates first.</p><Button asChild><Link to="/homestays">Browse Homestays</Link></Button></CardContent></Card></div>;
  }

  const nights = Math.ceil((new Date(pendingBooking.dates.checkOut).getTime() - new Date(pendingBooking.dates.checkIn).getTime()) / (1000 * 60 * 60 * 24));
  const subtotal = homestay.pricing.basePrice * nights;
  const cleaningFee = homestay.pricing.cleaningFee;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + cleaningFee + tax;

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Valid email required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueToPayment = () => { if (validateForm()) setStep('payment'); };

  const handlePaymentSuccess = (txnId: string) => {
    setTransactionId(txnId);
    const newBooking = addBooking({
      homestayId: pendingBooking.homestayId, userId: user?.id || 'guest',
      guestInfo: { name: formData.name, email: formData.email, phone: formData.phone, specialRequests: formData.specialRequests || undefined },
      dates: pendingBooking.dates, guests: pendingBooking.guests,
      pricing: { nights, pricePerNight: homestay.pricing.basePrice, subtotal, cleaningFee, tax, grandTotal: total },
      payment: { id: `PAY-${Date.now()}`, bookingId: '', amount: total, currency: 'INR', method: 'razorpay', status: 'completed', transactionId: txnId, createdAt: new Date().toISOString(), completedAt: new Date().toISOString() },
      status: 'confirmed',
    });
    setBookingId(newBooking.id);
    sessionStorage.removeItem('pendingBooking');
    setStep('success');
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-4">
            <div className={cn('w-8 h-8 rounded-full flex items-center justify-center font-medium', step === 'details' ? 'bg-primary text-primary-foreground' : 'bg-green-500 text-white')}><Check className="h-4 w-4" /></div>
            <div className="w-16 h-0.5 bg-muted" />
            <div className={cn('w-8 h-8 rounded-full flex items-center justify-center font-medium', step === 'payment' ? 'bg-primary text-primary-foreground' : step === 'success' ? 'bg-green-500 text-white' : 'bg-muted')}><Check className="h-4 w-4" /></div>
            <div className="w-16 h-0.5 bg-muted" />
            <div className={cn('w-8 h-8 rounded-full flex items-center justify-center font-medium', step === 'success' ? 'bg-green-500 text-white' : 'bg-muted')}>3</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 'details' && (
              <Card>
                <CardHeader><CardTitle>Guest Information</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2"><Label htmlFor="name">Full Name *</Label><Input id="name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className={cn(errors.name && 'border-destructive')} /><p className="text-sm text-destructive">{errors.name}</p></div>
                  <div className="space-y-2"><Label htmlFor="email">Email *</Label><Input id="email" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className={cn(errors.email && 'border-destructive')} /><p className="text-sm text-destructive">{errors.email}</p></div>
                  <div className="space-y-2"><Label htmlFor="phone">Phone *</Label><Input id="phone" type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className={cn(errors.phone && 'border-destructive')} /><p className="text-sm text-destructive">{errors.phone}</p></div>
                  <div className="space-y-2"><Label htmlFor="requests">Special Requests</Label><Textarea id="requests" value={formData.specialRequests} onChange={e => setFormData({ ...formData, specialRequests: e.target.value })} placeholder="Any special requirements..." rows={3} /></div>
                  <Alert><AlertDescription className="text-sm">Your information is secure.</AlertDescription></Alert>
                  <Button onClick={handleContinueToPayment} className="w-full bg-primary hover:bg-primary/90">Continue to Payment</Button>
                </CardContent>
              </Card>
            )}

            {step === 'payment' && (
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" />Payment</CardTitle></CardHeader>
                <CardContent><PaymentGateway amount={total} bookingId="PENDING" onSuccess={handlePaymentSuccess} onCancel={() => setStep('details')} /></CardContent>
              </Card>
            )}

            {step === 'success' && transactionId && (
              <Card><CardContent className="py-12"><PaymentSuccess transactionId={transactionId} amount={total} onClose={() => window.location.href = '/dashboard'} /></CardContent></Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader className="pb-4"><CardTitle className="text-lg">Booking Summary</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3"><img src={homestay.images[0]} alt={homestay.name} className="w-24 h-24 rounded-lg object-cover" /><div><h4 className="font-medium text-sm line-clamp-2">{homestay.name}</h4><p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="h-3 w-3" />{homestay.location.village}</p></div></div>
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center gap-3"><Calendar className="h-5 w-5 text-muted-foreground" /><div><p className="text-sm font-medium">{formatDate(pendingBooking.dates.checkIn)}</p><p className="text-xs text-muted-foreground">to</p><p className="text-sm font-medium">{formatDate(pendingBooking.dates.checkOut)}</p></div></div>
                  <div className="flex items-center gap-3"><Users className="h-5 w-5 text-muted-foreground" /><p className="text-sm font-medium">{pendingBooking.guests.adults} adults{pendingBooking.guests.children > 0 && `, ${pendingBooking.guests.children} children`}</p></div>
                </div>
                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">{formatPrice(homestay.pricing.basePrice)} x {nights} nights</span><span>{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Cleaning fee</span><span>{formatPrice(cleaningFee)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Taxes & fees</span><span>{formatPrice(tax)}</span></div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>Total</span><span className="text-primary">{formatPrice(total)}</span></div>
                </div>
                <div className="pt-4 border-t"><div className="flex items-center gap-3"><img src={homestay.host.image} alt={homestay.host.name} className="w-10 h-10 rounded-full object-cover" /><div><p className="text-sm font-medium">Hosted by {homestay.host.name}</p><p className="text-xs text-muted-foreground">Responds {homestay.host.responseTime}</p></div></div></div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
