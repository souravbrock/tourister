import { useState } from 'react';
import { Check, CreditCard, Smartphone, Building2, Loader2, Shield, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

type PaymentMethod = 'razorpay' | 'paytm' | 'card' | 'upi' | 'netbanking';

interface PaymentGatewayProps {
  amount: number;
  bookingId: string;
  onSuccess: (transactionId: string) => void;
  onCancel: () => void;
}

export function PaymentGateway({ amount, bookingId, onSuccess, onCancel }: PaymentGatewayProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const handlePayment = async () => {
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setIsProcessing(false);
    onSuccess(transactionId);
  };

  const paymentMethods = [
    { value: 'razorpay' as PaymentMethod, label: 'Razorpay', icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6zm0-8H9V7h6v2z"/></svg>, popular: true },
    { value: 'paytm' as PaymentMethod, label: 'Paytm', icon: <svg className="h-5 w-5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#00BAF2"/><circle cx="12" cy="12" r="6" fill="#fff"/></svg> },
    { value: 'upi' as PaymentMethod, label: 'UPI', icon: <Smartphone className="h-5 w-5" /> },
    { value: 'card' as PaymentMethod, label: 'Credit/Debit Card', icon: <CreditCard className="h-5 w-5" /> },
    { value: 'netbanking' as PaymentMethod, label: 'Net Banking', icon: <Building2 className="h-5 w-5" /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center gap-2 text-sm text-green-600"><Shield className="h-4 w-4" /><span>Secure Payment - 256-bit SSL Encryption</span></div>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Amount to Pay</p>
            <p className="text-4xl font-bold text-primary">{formatPrice(amount)}</p>
            <p className="text-sm text-muted-foreground mt-1">Booking #{bookingId}</p>
          </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="font-semibold mb-4">Select Payment Method</h3>
        <RadioGroup value={selectedMethod} onValueChange={(v) => setSelectedMethod(v as PaymentMethod)}>
          <div className="space-y-3">
            {paymentMethods.map(method => (
              <label key={method.value} className={cn('flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all', selectedMethod === method.value ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}>
                <RadioGroupItem value={method.value} />
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', selectedMethod === method.value ? 'bg-primary text-primary-foreground' : 'bg-muted')}>{method.icon}</div>
                <div className="flex-1">
                  <p className="font-medium flex items-center gap-2">{method.label}{method.popular && <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Popular</span>}</p>
                  <p className="text-sm text-muted-foreground">{method.value === 'razorpay' && 'Fast & Secure'}{method.value === 'paytm' && 'Quick & Easy'}{method.value === 'upi' && 'Pay with any UPI app'}{method.value === 'card' && 'Visa, Mastercard, RuPay'}{method.value === 'netbanking' && 'All major banks'}</p>
                </div>
                {selectedMethod === method.value && <Check className="h-5 w-5 text-primary" />}
              </label>
            ))}
          </div>
        </RadioGroup>
      </div>

      {selectedMethod === 'upi' && (
        <div className="p-4 border rounded-lg bg-muted/50 space-y-3">
          <p className="text-sm font-medium">Enter UPI ID</p>
          <Input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" className="flex-1" />
          {upiId.includes('@') && <p className="text-sm text-green-600 flex items-center gap-1"><Check className="h-4 w-4" />UPI ID verified</p>}
        </div>
      )}

      {selectedMethod === 'card' && (
        <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
          <div className="space-y-2"><Label>Card Number</Label><Input value={cardDetails.number} onChange={e => setCardDetails(prev => ({ ...prev, number: e.target.value }))} placeholder="1234 5678 9012 3456" maxLength={19} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Expiry</Label><Input value={cardDetails.expiry} onChange={e => setCardDetails(prev => ({ ...prev, expiry: e.target.value }))} placeholder="MM/YY" maxLength={5} /></div>
            <div className="space-y-2"><Label>CVV</Label><Input type="password" value={cardDetails.cvv} onChange={e => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))} placeholder="123" maxLength={4} /></div>
          </div>
          <div className="space-y-2"><Label>Cardholder Name</Label><Input value={cardDetails.name} onChange={e => setCardDetails(prev => ({ ...prev, name: e.target.value }))} placeholder="Name on card" /></div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" /><span>Your card details are encrypted and secure</span></div>
        </div>
      )}

      {selectedMethod === 'netbanking' && (
        <div className="p-4 border rounded-lg bg-muted/50 space-y-3">
          <p className="text-sm font-medium">Select Your Bank</p>
          <select className="w-full h-10 px-3 border rounded-md bg-background">
            <option value="">Choose a bank</option>
            <option value="sbi">State Bank of India</option>
            <option value="hdfc">HDFC Bank</option>
            <option value="icici">ICICI Bank</option>
            <option value="axis">Axis Bank</option>
            <option value="kotak">Kotak Mahindra Bank</option>
          </select>
        </div>
      )}

      <div className="flex gap-4">
        <Button variant="outline" onClick={onCancel} className="flex-1">Cancel</Button>
        <Button onClick={handlePayment} disabled={isProcessing || (selectedMethod === 'upi' && !upiId.includes('@'))} className="flex-1 bg-primary hover:bg-primary/90">
          {isProcessing ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Processing...</> : <>Pay {formatPrice(amount)}</>}
        </Button>
      </div>

      <div className="flex items-center justify-center gap-6 pt-4 border-t">
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Shield className="h-4 w-4" /><span>Secure</span></div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Lock className="h-4 w-4" /><span>Encrypted</span></div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Check className="h-4 w-4" /><span>Verified</span></div>
      </div>
    </div>
  );
}

export function PaymentSuccess({ transactionId, amount, onClose }: { transactionId: string; amount: number; onClose: () => void }) {
  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  return (
    <div className="text-center py-8">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><Check className="h-10 w-10 text-green-600" /></div>
      <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>Payment Successful!</h2>
      <p className="text-muted-foreground mb-6">Your booking has been confirmed</p>
      <Card className="bg-muted/50 mb-6">
        <CardContent className="py-4">
          <div className="space-y-2">
            <div className="flex justify-between"><span className="text-muted-foreground">Amount Paid</span><span className="font-bold text-green-600">{formatPrice(amount)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Transaction ID</span><span className="font-mono text-sm">{transactionId}</span></div>
          </div>
        </CardContent>
      </Card>
      <Button onClick={onClose} className="w-full bg-primary hover:bg-primary/90">View Booking Details</Button>
    </div>
  );
}
