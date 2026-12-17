import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, Package, Users, ShoppingBag, DollarSign, Settings, BarChart2, Tag, Star, Truck, AlertCircle, ChevronRight, Bell, Search, Menu, X } from "lucide-react";
import { products } from "../../data";

type AdminSection = 'overview' | 'products' | 'orders' | 'customers' | 'marketing' | 'reviews';

const revenueData = [
  { month: 'Feb', revenue: 42000, orders: 124 },
  { month: 'Mar', revenue: 58000, orders: 167 },
  { month: 'Apr', revenue: 51000, orders: 145 },
  { month: 'May', revenue: 67000, orders: 189 },
  { month: 'Jun', revenue: 84000, orders: 234 },
  { month: 'Jul', revenue: 96000, orders: 278 },
];

const categoryData = [
  { name: 'Matcha', value: 31, color: '#123524' },
  { name: 'Herbal Tea', value: 22, color: '#C9A227' },
  { name: 'Coffee', value: 18, color: '#2d6a4f' },
  { name: 'Honey', value: 15, color: '#e8c75e' },
  { name: 'Gift Boxes', value: 14, color: '#52b788' },
];

const topProducts = products.slice(0, 5).map((p, i) => ({
  ...p,
  sold: [312, 245, 203, 189, 156][i],
  revenue: [8736, 5880, 4466, 6048, 7020][i],
}));

const recentOrders = [
  { id: 'SP-847362', customer: 'Priya Sharma', items: 3, total: 64, status: 'Shipped', date: '2h ago' },
  { id: 'SP-847361', customer: 'Rohan Gupta', items: 1, total: 28, status: 'Processing', date: '3h ago' },
  { id: 'SP-847360', customer: 'Meera Nair', items: 5, total: 156, status: 'Delivered', date: '5h ago' },
  { id: 'SP-847359', customer: 'Arjun Mehta', items: 1, total: 89, status: 'Pending', date: '7h ago' },
  { id: 'SP-847358', customer: 'Ananya K.', items: 2, total: 46, status: 'Delivered', date: '1d ago' },
];

const statusColor: Record<string, string> = {
  'Shipped': 'text-blue-600 bg-blue-50',
  'Processing': 'text-orange-600 bg-orange-50',
  'Delivered': 'text-green-600 bg-green-50',
  'Pending': 'text-[#C9A227] bg-[#C9A227]/10',
  'Cancelled': 'text-red-500 bg-red-50',
};

const navItems: { id: AdminSection; label: string; icon: any }[] = [
  { id: 'overview', label: 'Overview', icon: BarChart2 },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'marketing', label: 'Marketing', icon: Tag },
  { id: 'reviews', label: 'Reviews', icon: Star },
];

export function AdminDashboard() {
  const [section, setSection] = useState<AdminSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F8F5F0] pt-8">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 bottom-0 w-56 bg-[#0e2a1c] z-40 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="px-5 py-5 border-b border-white/8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#C9A227]/20 flex items-center justify-center">
              <span className="text-[#C9A227] text-sm">𝒮</span>
            </div>
            <div>
              <div className="font-playfair text-sm text-white">Single Spoon</div>
              <div className="text-[8px] tracking-widest uppercase text-white/30">Admin Portal</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setSection(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                section === id
                  ? 'bg-[#C9A227]/15 text-[#C9A227]'
                  : 'text-white/55 hover:bg-white/6 hover:text-white'
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/8">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/55 hover:bg-white/6 hover:text-white transition-all">
            <Settings size={15} /> Settings
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 lg:ml-56 min-w-0">
        {/* Top Bar */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#123524]/8 px-4 md:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-1.5 text-[#123524]/60">
              <Menu size={18} />
            </button>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#123524]/30" />
              <input
                type="text"
                placeholder="Search orders, products..."
                className="pl-8 pr-4 py-2 bg-[#F8F5F0] rounded-lg text-xs text-[#123524] placeholder:text-[#123524]/30 outline-none w-48 md:w-64 border border-[#123524]/8 focus:border-[#C9A227]/40 transition-colors"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 text-[#123524]/50 hover:text-[#123524] transition-colors">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-7 h-7 bg-[#123524] rounded-full flex items-center justify-center">
              <span className="text-[#C9A227] text-xs font-bold">A</span>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6">
          {/* Overview */}
          {section === 'overview' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-[#123524] text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>Dashboard</h1>
                <p className="text-xs text-[#123524]/45 mt-0.5">Wednesday, July 29, 2026</p>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { label: 'Revenue (Jul)', value: '₹96,420', delta: '+14.2%', up: true, icon: DollarSign, color: 'bg-[#123524]' },
                  { label: 'Total Orders', value: '278', delta: '+8.7%', up: true, icon: ShoppingBag, color: 'bg-[#C9A227]' },
                  { label: 'Customers', value: '1,847', delta: '+23.1%', up: true, icon: Users, color: 'bg-[#2d6a4f]' },
                  { label: 'Avg. Order Value', value: '₹347', delta: '-2.3%', up: false, icon: TrendingUp, color: 'bg-[#52b788]' },
                ].map(({ label, value, delta, up, icon: Icon, color }) => (
                  <div key={label} className="bg-white rounded-xl border border-[#123524]/8 p-4 overflow-hidden relative">
                    <div className={`absolute -right-3 -top-3 w-14 h-14 ${color} opacity-6 rounded-full`} />
                    <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center mb-3`}>
                      <Icon size={14} className="text-white" />
                    </div>
                    <div className="text-xl font-semibold text-[#123524]" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</div>
                    <div className="text-xs text-[#123524]/45 mb-1.5">{label}</div>
                    <div className={`flex items-center gap-1 text-[10px] font-medium ${up ? 'text-green-600' : 'text-red-500'}`}>
                      {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                      {delta} vs last month
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-white rounded-xl border border-[#123524]/8 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-playfair text-[#123524] text-base">Revenue & Orders</div>
                    <div className="flex gap-3 text-[10px] text-[#123524]/40">
                      <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#123524] inline-block" />Revenue</span>
                      <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#C9A227] inline-block" />Orders</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={revenueData}>
                      <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#123524', opacity: 0.4 }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip
                        contentStyle={{ background: '#fff', border: '1px solid rgba(18,53,36,0.1)', borderRadius: '8px', fontSize: '11px' }}
                        formatter={(val: any, name: string) => [name === 'revenue' ? `₹${val.toLocaleString()}` : val, name]}
                      />
                      <Line type="monotone" dataKey="revenue" stroke="#123524" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="orders" stroke="#C9A227" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl border border-[#123524]/8 p-5">
                  <div className="font-playfair text-[#123524] text-base mb-4">Sales by Category</div>
                  <ResponsiveContainer width="100%" height={120}>
                    <PieChart>
                      <Pie data={categoryData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={2} dataKey="value">
                        {categoryData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val: any) => [`${val}%`, '']} contentStyle={{ fontSize: '11px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1.5 mt-2">
                    {categoryData.map(cat => (
                      <div key={cat.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                          <span className="text-[10px] text-[#123524]/60">{cat.name}</span>
                        </div>
                        <span className="text-[10px] font-medium text-[#123524]">{cat.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Products + Recent Orders */}
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-[#123524]/8 p-5">
                  <div className="font-playfair text-[#123524] text-base mb-4">Top Products</div>
                  <div className="space-y-3">
                    {topProducts.map((p, i) => (
                      <div key={p.id} className="flex items-center gap-3">
                        <div className="text-[10px] font-bold text-[#123524]/25 w-4">#{i+1}</div>
                        <div className="w-8 h-8 bg-[#F8F5F0] rounded-lg overflow-hidden flex-shrink-0">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#123524] truncate">{p.name}</div>
                          <div className="text-[9px] text-[#123524]/35">{p.sold} sold</div>
                        </div>
                        <div className="text-xs font-semibold text-[#123524]">₹{p.revenue.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#123524]/8 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-playfair text-[#123524] text-base">Recent Orders</div>
                    <button
                      onClick={() => setSection('orders')}
                      className="text-[10px] text-[#C9A227] hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-3">
                    {recentOrders.map(order => (
                      <div key={order.id} className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-[#123524] rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-[#C9A227] text-[9px] font-bold">{order.customer[0]}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#123524] truncate">{order.customer}</div>
                          <div className="text-[9px] text-[#123524]/35">#{order.id} · {order.items} items · {order.date}</div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${statusColor[order.status]}`}>{order.status}</span>
                          <span className="text-xs font-semibold text-[#123524]">₹{order.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Alerts */}
              <div className="bg-white rounded-xl border border-[#123524]/8 p-5">
                <div className="font-playfair text-[#123524] text-base mb-3">Alerts</div>
                <div className="space-y-2">
                  {[
                    { type: 'warning', text: 'Ceremonial Matcha stock low — 12 units remaining' },
                    { type: 'info', text: '3 new customer reviews awaiting moderation' },
                    { type: 'warning', text: 'Single Origin Coffee — Limited edition ending in 5 days' },
                  ].map(({ type, text }, i) => (
                    <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs ${type === 'warning' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-600'}`}>
                      <AlertCircle size={13} />
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Products Section */}
          {section === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h1 className="text-[#123524] text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>Products</h1>
                  <p className="text-xs text-[#123524]/45 mt-0.5">{products.length} products</p>
                </div>
                <button className="px-4 py-2.5 bg-[#123524] text-white rounded-xl text-xs font-medium hover:bg-[#1a4a31] transition-colors">
                  + Add Product
                </button>
              </div>
              <div className="bg-white rounded-xl border border-[#123524]/8 overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-[#123524]/8 bg-[#F8F5F0]">
                      <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45">Product</th>
                      <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45 hidden md:table-cell">Category</th>
                      <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45">Price</th>
                      <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45 hidden lg:table-cell">Rating</th>
                      <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45 hidden lg:table-cell">Stock</th>
                      <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-[#123524]/5 last:border-0 hover:bg-[#F8F5F0]/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-[#F8F5F0] rounded-lg overflow-hidden flex-shrink-0">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-[#123524] leading-snug">{p.name}</div>
                              {p.tag && <div className="text-[8px] text-[#C9A227] font-medium">{p.tag}</div>}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-[10px] px-2 py-0.5 bg-[#123524]/6 text-[#123524]/60 rounded">{p.category}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs font-semibold text-[#123524]">₹{p.price}</div>
                          {p.originalPrice && <div className="text-[9px] text-[#123524]/30 line-through">₹{p.originalPrice}</div>}
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <div className="flex items-center gap-1">
                            <Star size={10} className="text-[#C9A227]" fill="currentColor" />
                            <span className="text-xs text-[#123524]/60">{p.rating}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${p.inStock ? 'text-green-600 bg-green-50' : 'text-red-500 bg-red-50'}`}>
                            {p.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button className="px-2.5 py-1 text-[10px] border border-[#123524]/12 text-[#123524]/60 rounded-lg hover:border-[#123524]/25 transition-colors">Edit</button>
                            <button className="px-2.5 py-1 text-[10px] border border-red-200 text-red-400 rounded-lg hover:bg-red-50 transition-colors">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Section */}
          {section === 'orders' && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h1 className="text-[#123524] text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>Orders</h1>
                  <p className="text-xs text-[#123524]/45 mt-0.5">278 orders this month</p>
                </div>
                <div className="flex gap-2">
                  {['All', 'Processing', 'Shipped', 'Delivered'].map(f => (
                    <button key={f} className="px-3 py-1.5 text-xs rounded-lg bg-white border border-[#123524]/10 text-[#123524]/60 hover:border-[#123524]/25 transition-colors">
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl border border-[#123524]/8 overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-[#123524]/8 bg-[#F8F5F0]">
                      {['Order ID', 'Customer', 'Date', 'Items', 'Total', 'Status', 'Action'].map(h => (
                        <th key={h} className={`px-4 py-3 text-[10px] uppercase tracking-wider text-[#123524]/45 ${['Date','Items'].includes(h) ? 'hidden md:table-cell' : ''}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[...recentOrders, ...recentOrders].map((order, i) => (
                      <tr key={`${order.id}-${i}`} className="border-b border-[#123524]/5 last:border-0 hover:bg-[#F8F5F0]/50 transition-colors">
                        <td className="px-4 py-3 text-xs font-medium text-[#123524]">#{order.id}</td>
                        <td className="px-4 py-3 text-xs text-[#123524]/70">{order.customer}</td>
                        <td className="px-4 py-3 text-xs text-[#123524]/40 hidden md:table-cell">{order.date}</td>
                        <td className="px-4 py-3 text-xs text-[#123524]/60 hidden md:table-cell">{order.items}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-[#123524]">₹{order.total}</td>
                        <td className="px-4 py-3">
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${statusColor[order.status]}`}>{order.status}</span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-[10px] text-[#C9A227] hover:underline">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Customers, Marketing, Reviews — placeholder tabs */}
          {(section === 'customers' || section === 'marketing' || section === 'reviews') && (
            <div className="flex items-center justify-center py-24">
              <div className="text-center">
                <div className="w-16 h-16 bg-white border border-[#123524]/8 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                  {section === 'customers' && <Users size={24} className="text-[#123524]/30" />}
                  {section === 'marketing' && <Tag size={24} className="text-[#123524]/30" />}
                  {section === 'reviews' && <Star size={24} className="text-[#123524]/30" />}
                </div>
                <div className="font-playfair text-[#123524] text-xl mb-2 capitalize">{section}</div>
                <p className="text-[#123524]/45 text-sm">This section is coming soon.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
