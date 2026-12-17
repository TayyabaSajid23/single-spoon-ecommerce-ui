import { useState } from "react";
import { Package, Heart, Star, Settings, LogOut, ChevronRight, Gift, Bell, Shield, CreditCard, Truck, Award, Edit2, Camera, Check } from "lucide-react";
import { products } from "../../data";

interface AccountDashboardProps {
  onNavigate: (page: string) => void;
  wishlist: string[];
}

type DashTab = 'overview' | 'orders' | 'wishlist' | 'rewards' | 'settings';

const tabs: { id: DashTab; label: string; icon: any }[] = [
  { id: 'overview', label: 'Overview', icon: Award },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'rewards', label: 'Rewards', icon: Gift },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const sampleOrders = [
  { id: 'SP-847362', date: 'Jul 28, 2026', status: 'Out for Delivery', total: 64.00, items: 3 },
  { id: 'SP-721049', date: 'Jul 15, 2026', status: 'Delivered', total: 89.00, items: 1 },
  { id: 'SP-634218', date: 'Jun 30, 2026', status: 'Delivered', total: 46.00, items: 2 },
  { id: 'SP-592103', date: 'Jun 10, 2026', status: 'Delivered', total: 112.00, items: 4 },
];

export function AccountDashboard({ onNavigate, wishlist }: AccountDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashTab>('overview');
  const [editProfile, setEditProfile] = useState(false);
  const [profile, setProfile] = useState({ name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43210', city: 'Mumbai' });

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const statusColor: Record<string, string> = {
    'Delivered': 'text-green-600 bg-green-50',
    'Out for Delivery': 'text-blue-600 bg-blue-50',
    'Processing': 'text-orange-600 bg-orange-50',
    'Cancelled': 'text-red-600 bg-red-50',
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl border border-[#123524]/8 p-5 text-center">
              <div className="relative inline-block mb-3">
                <div className="w-16 h-16 rounded-full bg-[#123524] flex items-center justify-center mx-auto">
                  <span className="text-[#C9A227] text-2xl font-playfair">P</span>
                </div>
                <button className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-[#C9A227] rounded-full flex items-center justify-center">
                  <Camera size={9} className="text-[#123524]" />
                </button>
              </div>
              <div className="font-playfair text-[#123524] text-base">{profile.name}</div>
              <div className="text-xs text-[#123524]/45 mb-1">{profile.email}</div>
              <div className="inline-flex items-center gap-1 text-[9px] px-2 py-0.5 bg-[#C9A227]/15 text-[#C9A227] rounded-full font-medium uppercase tracking-wider">
                <Star size={8} fill="currentColor" /> Gold Member
              </div>
            </div>

            {/* Nav */}
            <div className="bg-white rounded-2xl border border-[#123524]/8 overflow-hidden">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm transition-all border-l-2 ${
                    activeTab === id
                      ? 'border-[#C9A227] bg-[#C9A227]/6 text-[#123524] font-medium'
                      : 'border-transparent text-[#123524]/60 hover:bg-[#F8F5F0]'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                  <ChevronRight size={13} className="ml-auto text-[#123524]/25" />
                </button>
              ))}
              <div className="border-t border-[#123524]/8">
                <button className="w-full flex items-center gap-3 px-4 py-3.5 text-sm text-red-500/70 hover:bg-red-50 transition-colors">
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Total Orders', value: '14', icon: Package },
                    { label: 'Wishlist Items', value: `${wishlist.length}`, icon: Heart },
                    { label: 'Spoon Points', value: '2,340', icon: Gift },
                    { label: 'Reviews Given', value: '8', icon: Star },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="bg-white rounded-xl border border-[#123524]/8 p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-8 bg-[#123524]/6 rounded-lg flex items-center justify-center">
                          <Icon size={14} className="text-[#123524]" />
                        </div>
                      </div>
                      <div className="text-2xl font-semibold text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</div>
                      <div className="text-xs text-[#123524]/45">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-2xl border border-[#123524]/8 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-playfair text-[#123524] text-lg">Recent Orders</div>
                    <button onClick={() => setActiveTab('orders')} className="text-xs text-[#C9A227] hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {sampleOrders.slice(0, 3).map(order => (
                      <div key={order.id} className="flex items-center justify-between py-2 border-b border-[#123524]/5 last:border-0">
                        <div>
                          <div className="text-sm font-medium text-[#123524]">#{order.id}</div>
                          <div className="text-xs text-[#123524]/40">{order.date} · {order.items} items</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${statusColor[order.status]}`}>
                            {order.status}
                          </span>
                          <span className="text-sm font-semibold text-[#123524]">₹{order.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subscription Banner */}
                <div className="bg-[#123524] rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#C9A227]/10 rounded-full" />
                  <div className="relative">
                    <div className="text-[10px] tracking-widest uppercase text-[#C9A227] mb-2">Loyalty Perks</div>
                    <div className="font-playfair text-white text-lg mb-1">You're a Gold Member!</div>
                    <p className="text-white/55 text-xs mb-4">2,340 Spoon Points · Enough for ₹200 off your next order</p>
                    <button className="px-4 py-2 bg-[#C9A227] text-[#123524] rounded-lg text-xs font-semibold hover:bg-[#e8c75e] transition-colors">
                      Redeem Points
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl border border-[#123524]/8 overflow-hidden">
                <div className="px-6 py-4 border-b border-[#123524]/8">
                  <div className="font-playfair text-[#123524] text-xl">My Orders</div>
                </div>
                <div className="divide-y divide-[#123524]/5">
                  {sampleOrders.map(order => (
                    <div key={order.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-[#F8F5F0]/50 transition-colors">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-[#123524] text-sm">#{order.id}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${statusColor[order.status]}`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="text-xs text-[#123524]/40">{order.date} · {order.items} items</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-[#123524]">₹{order.total}</span>
                        <button
                          onClick={() => onNavigate('order-tracking')}
                          className="text-xs px-3 py-1.5 border border-[#123524]/12 rounded-lg text-[#123524]/60 hover:border-[#123524]/30 transition-colors"
                        >
                          Track
                        </button>
                        <button className="text-xs px-3 py-1.5 border border-[#123524]/12 rounded-lg text-[#123524]/60 hover:border-[#123524]/30 transition-colors">
                          Reorder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <div className="font-playfair text-[#123524] text-xl mb-4">My Wishlist</div>
                {wishlistProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#123524]/8 py-16 text-center">
                    <Heart size={32} className="text-[#123524]/20 mx-auto mb-3" />
                    <div className="font-playfair text-[#123524] text-lg mb-2">Your wishlist is empty</div>
                    <p className="text-[#123524]/45 text-sm mb-4">Save your favourite products and come back to them anytime.</p>
                    <button onClick={() => onNavigate('shop')} className="px-6 py-2.5 bg-[#123524] text-white rounded-xl text-sm hover:bg-[#1a4a31] transition-colors">
                      Explore Products
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlistProducts.map(product => (
                      <div key={product.id} className="bg-white rounded-xl border border-[#123524]/8 overflow-hidden group">
                        <div className="aspect-square bg-[#F8F5F0] overflow-hidden">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-3">
                          <div className="text-[9px] tracking-widest uppercase text-[#123524]/40">{product.category}</div>
                          <div className="font-playfair text-[#123524] text-sm leading-snug mt-0.5">{product.name}</div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-semibold text-[#123524] text-sm">₹{product.price}</span>
                            <button className="text-xs px-2.5 py-1 bg-[#123524] text-white rounded-lg hover:bg-[#1a4a31] transition-colors">
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Rewards Tab */}
            {activeTab === 'rewards' && (
              <div className="space-y-5">
                {/* Points Card */}
                <div className="bg-[#123524] rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#C9A227]/10 rounded-full" />
                  <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-white/4 rounded-full" />
                  <div className="relative">
                    <div className="text-[10px] tracking-widest uppercase text-[#C9A227] mb-2">Spoon Points Balance</div>
                    <div className="text-5xl font-semibold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>2,340</div>
                    <div className="text-white/50 text-sm">= ₹234 in rewards · Expires Jan 2027</div>
                    <div className="mt-4 flex gap-3">
                      <button className="px-4 py-2 bg-[#C9A227] text-[#123524] rounded-lg text-xs font-semibold hover:bg-[#e8c75e] transition-colors">
                        Redeem
                      </button>
                      <button className="px-4 py-2 bg-white/10 text-white rounded-lg text-xs font-medium hover:bg-white/20 transition-colors">
                        History
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tier Progress */}
                <div className="bg-white rounded-2xl border border-[#123524]/8 p-5">
                  <div className="font-playfair text-[#123524] text-lg mb-4">Member Status</div>
                  <div className="flex justify-between text-xs text-[#123524]/50 mb-2">
                    <span>Gold — 2,340 pts</span>
                    <span>Platinum needs 5,000 pts</span>
                  </div>
                  <div className="h-2 bg-[#123524]/8 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-gradient-to-r from-[#C9A227] to-[#e8c75e] rounded-full" style={{ width: '46.8%' }} />
                  </div>
                  <div className="flex justify-between">
                    {['Bronze', 'Silver', 'Gold', 'Platinum'].map((tier, i) => (
                      <div key={tier} className={`text-center ${i <= 2 ? 'text-[#C9A227]' : 'text-[#123524]/25'}`}>
                        <div className="text-[9px] font-bold uppercase tracking-wider">{tier}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Earn Points */}
                <div className="bg-white rounded-2xl border border-[#123524]/8 p-5">
                  <div className="font-playfair text-[#123524] text-lg mb-4">Earn More Points</div>
                  <div className="space-y-3">
                    {[
                      { action: 'Make a purchase', pts: '₹1 = 1 pt', done: true },
                      { action: 'Write a product review', pts: '50 pts', done: true },
                      { action: 'Refer a friend', pts: '200 pts', done: false },
                      { action: 'Complete your profile', pts: '100 pts', done: true },
                      { action: 'Follow on Instagram', pts: '50 pts', done: false },
                    ].map(({ action, pts, done }) => (
                      <div key={action} className="flex items-center justify-between py-2 border-b border-[#123524]/5 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${done ? 'bg-green-100' : 'bg-[#123524]/6'}`}>
                            {done ? <Check size={10} className="text-green-600" /> : <span className="text-[#123524]/30 text-[9px]">○</span>}
                          </div>
                          <span className={`text-sm ${done ? 'text-[#123524]/40 line-through' : 'text-[#123524]'}`}>{action}</span>
                        </div>
                        <span className="text-xs font-medium text-[#C9A227]">{pts}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-4">
                {/* Profile */}
                <div className="bg-white rounded-2xl border border-[#123524]/8 p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div className="font-playfair text-[#123524] text-xl">Profile</div>
                    <button
                      onClick={() => setEditProfile(!editProfile)}
                      className="flex items-center gap-1.5 text-xs text-[#C9A227] hover:underline"
                    >
                      <Edit2 size={11} /> {editProfile ? 'Save' : 'Edit'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Full Name', key: 'name', value: profile.name },
                      { label: 'Email Address', key: 'email', value: profile.email },
                      { label: 'Phone Number', key: 'phone', value: profile.phone },
                      { label: 'City', key: 'city', value: profile.city },
                    ].map(field => (
                      <div key={field.key}>
                        <label className="block text-xs text-[#123524]/45 mb-1.5">{field.label}</label>
                        {editProfile ? (
                          <input
                            type="text"
                            value={field.value}
                            onChange={e => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                            className="w-full px-3 py-2.5 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] outline-none border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors"
                          />
                        ) : (
                          <div className="px-3 py-2.5 bg-[#F8F5F0] rounded-xl text-sm text-[#123524]">{field.value}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-2xl border border-[#123524]/8 p-5">
                  <div className="font-playfair text-[#123524] text-xl mb-4">Notifications</div>
                  <div className="space-y-3">
                    {[
                      { label: 'Order updates', sub: 'Shipping, delivery, returns' },
                      { label: 'New products & launches', sub: 'Be first to know' },
                      { label: 'Exclusive offers', sub: 'Discounts for members' },
                      { label: 'Weekly wellness tips', sub: 'Recipes and rituals' },
                    ].map((item, i) => (
                      <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#123524]/5 last:border-0">
                        <div>
                          <div className="text-sm text-[#123524]">{item.label}</div>
                          <div className="text-xs text-[#123524]/40">{item.sub}</div>
                        </div>
                        <label className="relative inline-flex cursor-pointer">
                          <input type="checkbox" defaultChecked={i < 2} className="sr-only peer" />
                          <div className="w-9 h-5 bg-[#123524]/15 peer-checked:bg-[#123524] rounded-full transition-all after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security */}
                <div className="bg-white rounded-2xl border border-[#123524]/8 p-5">
                  <div className="font-playfair text-[#123524] text-xl mb-4">Security</div>
                  {[
                    { icon: Shield, label: 'Change Password', desc: 'Last changed 3 months ago' },
                    { icon: CreditCard, label: 'Saved Payment Methods', desc: '1 card saved' },
                    { icon: Bell, label: 'Login Alerts', desc: 'Get notified of new sign-ins' },
                  ].map(({ icon: Icon, label, desc }) => (
                    <div key={label} className="flex items-center justify-between py-3 border-b border-[#123524]/5 last:border-0 cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#123524]/6 rounded-lg flex items-center justify-center">
                          <Icon size={14} className="text-[#123524]" />
                        </div>
                        <div>
                          <div className="text-sm text-[#123524]">{label}</div>
                          <div className="text-xs text-[#123524]/40">{desc}</div>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-[#123524]/25 group-hover:text-[#123524]/50 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
