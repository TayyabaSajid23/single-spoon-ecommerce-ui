import { useState } from "react";
import { Package, Truck, CheckCircle, Clock, MapPin, Search, ArrowRight, Bell, Download } from "lucide-react";

interface OrderTrackingProps {
  onNavigate: (page: string) => void;
}

const trackingSteps = [
  { id: 1, label: 'Order Placed', desc: 'Your order has been confirmed', time: 'Jul 28, 2026 · 2:34 PM', done: true, icon: Package },
  { id: 2, label: 'Processing', desc: 'We\'re preparing your order', time: 'Jul 28, 2026 · 4:15 PM', done: true, icon: Clock },
  { id: 3, label: 'Shipped', desc: 'Your package is on its way', time: 'Jul 29, 2026 · 10:02 AM', done: true, icon: Truck },
  { id: 4, label: 'Out for Delivery', desc: 'With your delivery partner', time: 'Jul 29, 2026 · 8:30 AM', done: false, icon: MapPin },
  { id: 5, label: 'Delivered', desc: 'Package received', time: 'Expected Jul 30, 2026', done: false, icon: CheckCircle },
];

const sampleOrders = [
  {
    id: 'SP-847362',
    date: 'Jul 28, 2026',
    status: 'Out for Delivery',
    items: ['Ceremonial Grade Matcha × 1', 'Chamomile Bliss Tea × 2'],
    total: 64.00,
    eta: 'Expected today by 8 PM',
    image: 'https://images.unsplash.com/photo-1582793863018-7592ec7f82ec?w=80&h=80&fit=crop&auto=format',
  },
  {
    id: 'SP-721049',
    date: 'Jul 15, 2026',
    status: 'Delivered',
    items: ['Wellness Gift Box — Signature × 1'],
    total: 89.00,
    eta: 'Delivered Jul 17, 2026',
    image: 'https://images.unsplash.com/photo-1595246007497-15e0ed4b8d96?w=80&h=80&fit=crop&auto=format',
  },
];

export function OrderTrackingPage({ onNavigate }: OrderTrackingProps) {
  const [query, setQuery] = useState('SP-847362');
  const [selectedOrder, setSelectedOrder] = useState(sampleOrders[0]);
  const [searched, setSearched] = useState(true);

  const statusColor: Record<string, string> = {
    'Delivered': 'text-green-600 bg-green-50 border-green-200',
    'Out for Delivery': 'text-blue-600 bg-blue-50 border-blue-200',
    'Shipped': 'text-[#C9A227] bg-[#C9A227]/10 border-[#C9A227]/25',
    'Processing': 'text-orange-600 bg-orange-50 border-orange-200',
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#C9A227] mb-2">Track your order</div>
          <h1 className="text-[#123524]" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}>Order Tracking</h1>
          <p className="text-[#123524]/50 text-sm mt-1">Real-time updates on every shipment.</p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl p-5 border border-[#123524]/8 mb-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#123524]/35" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Enter Order ID (e.g. SP-847362)"
                className="w-full pl-10 pr-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/35 outline-none border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors"
              />
            </div>
            <button
              onClick={() => setSearched(true)}
              className="px-6 py-3 bg-[#123524] text-white rounded-xl text-sm font-medium hover:bg-[#1a4a31] transition-colors flex items-center gap-2"
            >
              Track <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {searched && (
          <div className="space-y-5">
            {/* Order Details Card */}
            <div className="bg-white rounded-2xl border border-[#123524]/8 overflow-hidden">
              <div className="px-6 py-5 border-b border-[#123524]/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-[#123524]">#{selectedOrder.id}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${statusColor[selectedOrder.status]}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#123524]/40">Placed {selectedOrder.date} · {selectedOrder.items.length} item{selectedOrder.items.length > 1 ? 's' : ''}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-sm font-semibold text-[#123524]">₹{selectedOrder.total.toFixed(2)}</div>
                    <div className="text-[10px] text-[#123524]/40">{selectedOrder.eta}</div>
                  </div>
                  <div className="w-10 h-10 rounded-xl overflow-hidden">
                    <img src={selectedOrder.image} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="px-6 py-4 border-b border-[#123524]/8">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="text-sm text-[#123524]/65 py-1">{item}</div>
                ))}
              </div>

              {/* Tracking Timeline */}
              <div className="px-6 py-6">
                <div className="text-xs font-medium text-[#123524]/50 uppercase tracking-wider mb-5">Shipment Progress</div>
                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-[#123524]/10" />
                  <div
                    className="absolute left-4 top-0 w-px bg-[#C9A227] transition-all duration-1000"
                    style={{ height: `${(trackingSteps.filter(s => s.done).length / (trackingSteps.length - 1)) * 100}%` }}
                  />

                  <div className="space-y-6 relative">
                    {trackingSteps.map((step, i) => {
                      const Icon = step.icon;
                      const current = i === trackingSteps.filter(s => s.done).length;
                      return (
                        <div key={step.id} className="flex items-start gap-4 pl-2">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 transition-all ${
                            step.done ? 'bg-[#C9A227] border-[#C9A227]' :
                            current ? 'bg-white border-[#C9A227] animate-pulse' :
                            'bg-white border-[#123524]/15'
                          }`}>
                            {step.done && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                          <div className={step.done || current ? 'opacity-100' : 'opacity-40'}>
                            <div className={`text-sm font-medium ${step.done || current ? 'text-[#123524]' : 'text-[#123524]/40'}`}>
                              {step.label}
                            </div>
                            <div className="text-xs text-[#123524]/45">{step.desc}</div>
                            <div className={`text-[10px] mt-0.5 ${step.done ? 'text-[#C9A227]' : 'text-[#123524]/30'}`}>{step.time}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Delivery Address + Actions */}
              <div className="px-6 py-4 bg-[#F8F5F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#123524]/55">
                  <MapPin size={13} />
                  <span>Delivering to: 123, Green Park Colony, Mumbai — 400001</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg text-xs text-[#123524]/60 border border-[#123524]/10 hover:border-[#123524]/25 transition-colors">
                    <Bell size={12} /> Notify Me
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg text-xs text-[#123524]/60 border border-[#123524]/10 hover:border-[#123524]/25 transition-colors">
                    <Download size={12} /> Invoice
                  </button>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl border border-[#123524]/8 overflow-hidden h-40 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#123524]/5 to-[#123524]/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={24} className="text-[#C9A227] mx-auto mb-2" />
                  <div className="text-xs text-[#123524]/50">Live map tracking available in the app</div>
                </div>
              </div>
            </div>

            {/* Past Orders */}
            <div>
              <div className="text-sm font-medium text-[#123524] mb-3">Your Recent Orders</div>
              <div className="space-y-3">
                {sampleOrders.map(order => (
                  <button
                    key={order.id}
                    onClick={() => { setSelectedOrder(order); setQuery(order.id); }}
                    className={`w-full bg-white rounded-xl border p-4 flex items-center gap-3 text-left hover:border-[#C9A227]/30 transition-all ${
                      selectedOrder.id === order.id ? 'border-[#C9A227]/50 bg-[#C9A227]/3' : 'border-[#123524]/8'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={order.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#123524]">#{order.id}</span>
                        <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full border ${statusColor[order.status]}`}>{order.status}</span>
                      </div>
                      <div className="text-xs text-[#123524]/45 truncate">{order.items[0]}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-semibold text-[#123524]">₹{order.total}</div>
                      <div className="text-[10px] text-[#123524]/35">{order.date}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
