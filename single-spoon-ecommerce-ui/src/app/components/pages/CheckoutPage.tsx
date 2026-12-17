import { useState } from "react";
import { Check, CreditCard, Smartphone, Shield, Lock, ChevronDown, ArrowRight, ArrowLeft, Package } from "lucide-react";
import { CartItem } from "../CartDrawer";

interface CheckoutPageProps {
  cartItems: CartItem[];
  onOrderPlaced: () => void;
  onBack: () => void;
}

type Step = 'details' | 'shipping' | 'payment' | 'confirm';
type PaymentMethod = 'card' | 'upi' | 'paypal' | 'apple' | 'google' | 'cod';

const steps: { id: Step; label: string }[] = [
  { id: 'details', label: 'Details' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'payment', label: 'Payment' },
  { id: 'confirm', label: 'Confirm' },
];

export function CheckoutPage({ cartItems, onOrderPlaced, onBack }: CheckoutPageProps) {
  const [step, setStep] = useState<Step>('details');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '',
    upi: '', saveInfo: true,
  });
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'overnight'>('standard');

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shippingCost = subtotal >= 999 ? 0 : shippingMethod === 'standard' ? 99 : shippingMethod === 'express' ? 149 : 299;
  const discount = 0;
  const total = subtotal + shippingCost - discount;

  const stepIndex = steps.findIndex(s => s.id === step);
  const isLast = step === 'payment';

  const handleNext = () => {
    const idx = steps.findIndex(s => s.id === step);
    if (idx < steps.length - 2) setStep(steps[idx + 1].id);
    else if (step === 'payment') setStep('confirm');
  };

  const inputClass = "w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/35 outline-none border border-[#123524]/8 focus:border-[#C9A227]/50 transition-colors";

  const paymentOptions: { id: PaymentMethod; label: string; icon: string; desc: string }[] = [
    { id: 'card', label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, Amex, RuPay' },
    { id: 'upi', label: 'UPI', icon: '📲', desc: 'GPay, PhonePe, Paytm, BHIM' },
    { id: 'apple', label: 'Apple Pay', icon: '', desc: 'Touch ID or Face ID' },
    { id: 'google', label: 'Google Pay', icon: 'G', desc: 'Pay with Google' },
    { id: 'paypal', label: 'PayPal', icon: 'P', desc: 'Pay with your PayPal account' },
    { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when your order arrives' },
  ];

  if (step === 'confirm') {
    return (
      <div className="min-h-screen bg-[#F8F5F0] pt-20 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-[0_4px_30px_rgba(18,53,36,0.08)]">
          <div className="w-20 h-20 bg-[#123524] rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={32} className="text-[#C9A227]" />
          </div>
          <div className="font-playfair text-[#123524] text-2xl mb-3">Order Confirmed!</div>
          <p className="text-[#123524]/55 text-sm mb-2">Order #SP-{Date.now().toString().slice(-6)}</p>
          <p className="text-[#123524]/65 text-sm leading-relaxed mb-8">
            Thank you for your order. We've sent a confirmation to {form.email || 'your email'}. Your wellness ritual is on its way.
          </p>
          <div className="bg-[#F8F5F0] rounded-xl p-4 mb-6 text-left space-y-2">
            <div className="text-xs text-[#123524]/40 uppercase tracking-wider mb-3">Order Summary</div>
            {cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm">
                <span className="text-[#123524]/70">{product.name} × {quantity}</span>
                <span className="text-[#123524] font-medium">₹{(product.price * quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm font-semibold pt-2 border-t border-[#123524]/8">
              <span className="text-[#123524]">Total Paid</span>
              <span className="text-[#123524]">₹{total.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={onOrderPlaced} className="flex-1 py-3 bg-[#123524] text-white rounded-xl text-sm font-medium hover:bg-[#1a4a31] transition-colors">
              Track Order
            </button>
            <button onClick={onBack} className="flex-1 py-3 bg-[#F8F5F0] text-[#123524] rounded-xl text-sm font-medium hover:bg-[#EAE6E0] transition-colors">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {steps.slice(0, 3).map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                s.id === step ? 'bg-[#123524] text-white' :
                stepIndex > i ? 'text-[#C9A227]' : 'text-[#123524]/35'
              }`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  stepIndex > i ? 'bg-[#C9A227] text-[#123524]' :
                  s.id === step ? 'bg-white/20 text-white' : 'bg-[#123524]/10 text-[#123524]/40'
                }`}>
                  {stepIndex > i ? <Check size={10} /> : i + 1}
                </div>
                <span className="text-xs font-medium">{s.label}</span>
              </div>
              {i < 2 && <div className={`w-8 h-px ${stepIndex > i ? 'bg-[#C9A227]' : 'bg-[#123524]/15'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          {/* Form */}
          <div className="space-y-4">

            {/* Step 1: Contact Details */}
            {step === 'details' && (
              <div className="bg-white rounded-2xl p-6 border border-[#123524]/8">
                <h2 className="font-playfair text-[#123524] text-xl mb-5">Contact Details</h2>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-xs text-[#123524]/50 mb-1.5">First Name</label>
                    <input type="text" placeholder="Priya" className={inputClass} value={form.firstName} onChange={e => setForm(f => ({...f, firstName: e.target.value}))} />
                  </div>
                  <div>
                    <label className="block text-xs text-[#123524]/50 mb-1.5">Last Name</label>
                    <input type="text" placeholder="Sharma" className={inputClass} value={form.lastName} onChange={e => setForm(f => ({...f, lastName: e.target.value}))} />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block text-xs text-[#123524]/50 mb-1.5">Email Address</label>
                  <input type="email" placeholder="priya@example.com" className={inputClass} value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                </div>
                <div>
                  <label className="block text-xs text-[#123524]/50 mb-1.5">Phone Number</label>
                  <div className="flex gap-2">
                    <div className="px-3 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] border border-[#123524]/8">🇮🇳 +91</div>
                    <input type="tel" placeholder="98765 43210" className={`${inputClass} flex-1`} value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Shipping */}
            {step === 'shipping' && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 border border-[#123524]/8">
                  <h2 className="font-playfair text-[#123524] text-xl mb-5">Delivery Address</h2>
                  <div className="mb-3">
                    <label className="block text-xs text-[#123524]/50 mb-1.5">Street Address</label>
                    <input type="text" placeholder="123, Green Park Colony" className={inputClass} value={form.address} onChange={e => setForm(f => ({...f, address: e.target.value}))} />
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <label className="block text-xs text-[#123524]/50 mb-1.5">City</label>
                      <input type="text" placeholder="Mumbai" className={inputClass} value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))} />
                    </div>
                    <div>
                      <label className="block text-xs text-[#123524]/50 mb-1.5">State</label>
                      <input type="text" placeholder="Maharashtra" className={inputClass} value={form.state} onChange={e => setForm(f => ({...f, state: e.target.value}))} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#123524]/50 mb-1.5">PIN Code</label>
                    <input type="text" placeholder="400001" className={`${inputClass} w-40`} value={form.pincode} onChange={e => setForm(f => ({...f, pincode: e.target.value}))} />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-[#123524]/8">
                  <h2 className="font-playfair text-[#123524] text-xl mb-5">Shipping Method</h2>
                  <div className="space-y-3">
                    {[
                      { id: 'standard', label: 'Standard Delivery', time: '5-7 business days', price: subtotal >= 999 ? 'Free' : '₹99' },
                      { id: 'express', label: 'Express Delivery', time: '2-3 business days', price: '₹149' },
                      { id: 'overnight', label: 'Overnight Delivery', time: 'Next business day', price: '₹299' },
                    ].map(method => (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                          shippingMethod === method.id
                            ? 'border-[#C9A227] bg-[#C9A227]/5'
                            : 'border-[#123524]/8 hover:border-[#123524]/20'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            shippingMethod === method.id ? 'border-[#C9A227]' : 'border-[#123524]/20'
                          }`}>
                            {shippingMethod === method.id && <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-[#123524]">{method.label}</div>
                            <div className="text-xs text-[#123524]/40">{method.time}</div>
                          </div>
                        </div>
                        <span className={`text-sm font-semibold ${method.price === 'Free' ? 'text-green-600' : 'text-[#123524]'}`}>
                          {method.price}
                        </span>
                        <input type="radio" className="sr-only" checked={shippingMethod === method.id as any} onChange={() => setShippingMethod(method.id as any)} />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 'payment' && (
              <div className="bg-white rounded-2xl p-6 border border-[#123524]/8">
                <h2 className="font-playfair text-[#123524] text-xl mb-5">Payment Method</h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                  {paymentOptions.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        paymentMethod === opt.id
                          ? 'border-[#C9A227] bg-[#C9A227]/5'
                          : 'border-[#123524]/8 hover:border-[#123524]/20'
                      }`}
                    >
                      <div className="text-lg mb-1">{opt.icon}</div>
                      <div className="text-xs font-medium text-[#123524]">{opt.label}</div>
                      <div className="text-[9px] text-[#123524]/40">{opt.desc}</div>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-3">
                    <div className="flex gap-2 justify-end mb-1">
                      {['Visa', 'MC', 'Amex', 'RuPay'].map(c => (
                        <div key={c} className="px-2 py-0.5 bg-[#F8F5F0] rounded text-[9px] text-[#123524]/40 font-medium">{c}</div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-xs text-[#123524]/50 mb-1.5">Card Number</label>
                      <div className="relative">
                        <input type="text" placeholder="4242 4242 4242 4242" maxLength={19} className={inputClass} value={form.cardNumber} onChange={e => setForm(f => ({...f, cardNumber: e.target.value}))} />
                        <CreditCard size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#123524]/25" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#123524]/50 mb-1.5">Cardholder Name</label>
                      <input type="text" placeholder="PRIYA SHARMA" className={inputClass} value={form.cardName} onChange={e => setForm(f => ({...f, cardName: e.target.value}))} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#123524]/50 mb-1.5">Expiry Date</label>
                        <input type="text" placeholder="MM / YY" maxLength={7} className={inputClass} value={form.cardExpiry} onChange={e => setForm(f => ({...f, cardExpiry: e.target.value}))} />
                      </div>
                      <div>
                        <label className="block text-xs text-[#123524]/50 mb-1.5">CVV</label>
                        <input type="text" placeholder="•••" maxLength={4} className={inputClass} value={form.cardCvv} onChange={e => setForm(f => ({...f, cardCvv: e.target.value}))} />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div>
                    <label className="block text-xs text-[#123524]/50 mb-1.5">UPI ID</label>
                    <input type="text" placeholder="yourname@okaxis" className={inputClass} value={form.upi} onChange={e => setForm(f => ({...f, upi: e.target.value}))} />
                    <div className="flex gap-2 mt-3">
                      {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                        <button key={app} className="flex-1 py-2 bg-[#F8F5F0] rounded-xl text-[10px] text-[#123524]/60 hover:bg-[#EAE6E0] transition-colors">{app}</button>
                      ))}
                    </div>
                  </div>
                )}

                {(paymentMethod === 'apple' || paymentMethod === 'google') && (
                  <div className="py-8 text-center">
                    <Smartphone size={32} className="mx-auto text-[#123524]/30 mb-3" />
                    <p className="text-sm text-[#123524]/60">
                      You'll be prompted to authenticate with {paymentMethod === 'apple' ? 'Face ID / Touch ID' : 'your Google account'} on the next step.
                    </p>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-sm text-amber-800">Cash on Delivery is available for orders up to ₹5,000. A ₹50 convenience fee applies.</p>
                  </div>
                )}

                <div className="flex items-center gap-2 mt-5 text-xs text-[#123524]/40">
                  <Lock size={12} />
                  <span>Your payment information is encrypted and secure. We never store card details.</span>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              {stepIndex > 0 && (
                <button
                  onClick={() => setStep(steps[stepIndex - 1].id)}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-[#123524]/12 text-[#123524] rounded-xl text-sm hover:bg-[#F8F5F0] transition-colors"
                >
                  <ArrowLeft size={15} /> Back
                </button>
              )}
              <button
                onClick={handleNext}
                className="flex-1 py-3 bg-[#123524] text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1a4a31] transition-all active:scale-[0.98]"
              >
                {step === 'payment' ? 'Place Order' : 'Continue'}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl border border-[#123524]/8 p-5 sticky top-24">
              <div className="font-playfair text-[#123524] text-lg mb-4">Order Summary</div>
              <div className="space-y-3 mb-4">
                {cartItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-[#F8F5F0] rounded-lg overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-medium text-[#123524] leading-snug">{product.name}</div>
                      <div className="text-[10px] text-[#123524]/40">Qty: {quantity}</div>
                    </div>
                    <div className="text-xs font-semibold text-[#123524]">₹{(product.price * quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#123524]/8 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-[#123524]/55">
                  <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-[#123524]/55">
                  <span>Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span><span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-[#123524] pt-2 border-t border-[#123524]/8">
                  <span>Total</span><span>₹{total.toFixed(2)}</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[10px] text-[#123524]/35">
                <Shield size={11} /><span>SSL encrypted · 128-bit security</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
