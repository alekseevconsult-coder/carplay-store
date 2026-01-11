import { useState } from 'react';
import { Navbar, Footer } from '@/components/StoreComponents';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  LayoutDashboard, Package, ShoppingCart, Users, Tag, Mail,
  Settings, BarChart3, TrendingUp, DollarSign, Eye, Edit,
  Trash2, Plus, Search, Filter, Download, Upload, Save,
  Bell, Globe, Palette, Database, Shield, Zap, FileText,
  MessageSquare, Gift, Percent, Calendar, Clock, CheckCircle,
  XCircle, AlertCircle, ArrowUp, ArrowDown
} from 'lucide-react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Super Admin Panel</h1>
            <p className="text-slate-600">Полное управление интернет-магазином CarPlay Connect</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            {/* Navigation Tabs */}
            <TabsList className="grid grid-cols-4 lg:grid-cols-9 gap-2 h-auto p-2 bg-white rounded-xl shadow-sm">
              <TabsTrigger value="dashboard" className="flex flex-col items-center gap-1 py-3">
                <LayoutDashboard className="w-5 h-5" />
                <span className="text-xs">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="products" className="flex flex-col items-center gap-1 py-3">
                <Package className="w-5 h-5" />
                <span className="text-xs">Products</span>
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex flex-col items-center gap-1 py-3">
                <ShoppingCart className="w-5 h-5" />
                <span className="text-xs">Orders</span>
              </TabsTrigger>
              <TabsTrigger value="customers" className="flex flex-col items-center gap-1 py-3">
                <Users className="w-5 h-5" />
                <span className="text-xs">Customers</span>
              </TabsTrigger>
              <TabsTrigger value="discounts" className="flex flex-col items-center gap-1 py-3">
                <Percent className="w-5 h-5" />
                <span className="text-xs">Discounts</span>
              </TabsTrigger>
              <TabsTrigger value="marketing" className="flex flex-col items-center gap-1 py-3">
                <Mail className="w-5 h-5" />
                <span className="text-xs">Marketing</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex flex-col items-center gap-1 py-3">
                <BarChart3 className="w-5 h-5" />
                <span className="text-xs">Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="content" className="flex flex-col items-center gap-1 py-3">
                <FileText className="w-5 h-5" />
                <span className="text-xs">Content</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex flex-col items-center gap-1 py-3">
                <Settings className="w-5 h-5" />
                <span className="text-xs">Settings</span>
              </TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              <DashboardView />
            </TabsContent>

            {/* Products Tab */}
            <TabsContent value="products" className="space-y-6">
              <ProductsManagement />
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-6">
              <OrdersManagement />
            </TabsContent>

            {/* Customers Tab */}
            <TabsContent value="customers" className="space-y-6">
              <CustomersManagement />
            </TabsContent>

            {/* Discounts Tab */}
            <TabsContent value="discounts" className="space-y-6">
              <DiscountsManagement />
            </TabsContent>

            {/* Marketing Tab */}
            <TabsContent value="marketing" className="space-y-6">
              <MarketingTools />
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <AnalyticsView />
            </TabsContent>

            {/* Content Tab */}
            <TabsContent value="content" className="space-y-6">
              <ContentManagement />
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <SiteSettings />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Dashboard View Component
function DashboardView() {
  const stats = [
    { label: 'Total Revenue', value: '$124,563', change: '+12.5%', icon: DollarSign, color: 'green' },
    { label: 'Orders Today', value: '47', change: '+8.2%', icon: ShoppingCart, color: 'blue' },
    { label: 'Active Customers', value: '2,847', change: '+15.3%', icon: Users, color: 'purple' },
    { label: 'Conversion Rate', value: '3.24%', change: '+0.5%', icon: TrendingUp, color: 'orange' }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
              <Badge className={`bg-${stat.color}-100 text-${stat.color}-700`}>
                {stat.change}
              </Badge>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
            <div className="text-sm text-slate-600">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Recent Orders & Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                    #{1000 + i}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">John Doe</div>
                    <div className="text-sm text-slate-600">Pro Wireless Adapter × 2</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-900">$199.98</div>
                  <Badge className="bg-green-100 text-green-700 text-xs">Paid</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button className="w-full justify-start">
              <Plus className="w-4 h-4 mr-2" />
              Add New Product
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Mail className="w-4 h-4 mr-2" />
              Send Newsletter
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Tag className="w-4 h-4 mr-2" />
              Create Discount Code
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="w-4 h-4 mr-2" />
              Export Reports
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

// Products Management Component
function ProductsManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input placeholder="Search products..." className="pl-10 w-80" />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left p-4 font-semibold text-slate-700">Product</th>
                <th className="text-left p-4 font-semibold text-slate-700">SKU</th>
                <th className="text-left p-4 font-semibold text-slate-700">Price</th>
                <th className="text-left p-4 font-semibold text-slate-700">Stock</th>
                <th className="text-left p-4 font-semibold text-slate-700">Status</th>
                <th className="text-left p-4 font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i} className="border-b hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg" />
                      <div>
                        <div className="font-semibold text-slate-900">Pro Wireless Adapter</div>
                        <div className="text-sm text-slate-600">CarPlay & Android Auto</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">CPA-{1000 + i}</td>
                  <td className="p-4 font-semibold text-slate-900">$99.99</td>
                  <td className="p-4">
                    <Badge className="bg-green-100 text-green-700">In Stock (245)</Badge>
                  </td>
                  <td className="p-4">
                    <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// Orders Management Component
function OrdersManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input placeholder="Search orders..." className="pl-10 w-80" />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left p-4 font-semibold text-slate-700">Order ID</th>
                <th className="text-left p-4 font-semibold text-slate-700">Customer</th>
                <th className="text-left p-4 font-semibold text-slate-700">Date</th>
                <th className="text-left p-4 font-semibold text-slate-700">Total</th>
                <th className="text-left p-4 font-semibold text-slate-700">Status</th>
                <th className="text-left p-4 font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 1005, customer: 'John Doe', date: '2 hours ago', total: 199.98, status: 'paid' },
                { id: 1004, customer: 'Sarah Smith', date: '5 hours ago', total: 99.99, status: 'shipped' },
                { id: 1003, customer: 'Mike Johnson', date: '1 day ago', total: 299.97, status: 'delivered' },
                { id: 1002, customer: 'Emily Brown', date: '2 days ago', total: 149.99, status: 'pending' },
                { id: 1001, customer: 'David Wilson', date: '3 days ago', total: 99.99, status: 'cancelled' }
              ].map(order => (
                <tr key={order.id} className="border-b hover:bg-slate-50">
                  <td className="p-4 font-semibold text-slate-900">#{order.id}</td>
                  <td className="p-4 text-slate-700">{order.customer}</td>
                  <td className="p-4 text-slate-600">{order.date}</td>
                  <td className="p-4 font-semibold text-slate-900">${order.total}</td>
                  <td className="p-4">
                    <Badge className={
                      order.status === 'paid' ? 'bg-green-100 text-green-700' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'delivered' ? 'bg-purple-100 text-purple-700' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// Customers Management Component
function CustomersManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input placeholder="Search customers..." className="pl-10 w-80" />
          </div>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { name: 'John Doe', email: 'john@example.com', orders: 5, spent: 499.95, status: 'VIP' },
          { name: 'Sarah Smith', email: 'sarah@example.com', orders: 3, spent: 299.97, status: 'Regular' },
          { name: 'Mike Johnson', email: 'mike@example.com', orders: 8, spent: 799.92, status: 'VIP' }
        ].map((customer, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {customer.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">{customer.name}</h4>
                <p className="text-sm text-slate-600">{customer.email}</p>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Orders:</span>
                <span className="font-semibold text-slate-900">{customer.orders}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Total Spent:</span>
                <span className="font-semibold text-slate-900">${customer.spent}</span>
              </div>
            </div>
            <Badge className={customer.status === 'VIP' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'}>
              {customer.status}
            </Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Discounts Management Component
function DiscountsManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Discount Codes & Promotions</h2>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Discount
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {[
          { code: 'WELCOME10', type: '10% Off', uses: 245, status: 'active' },
          { code: 'SUMMER25', type: '25% Off', uses: 89, status: 'active' },
          { code: 'FREESHIP', type: 'Free Shipping', uses: 567, status: 'active' },
          { code: 'BLACKFRIDAY', type: '50% Off', uses: 1234, status: 'expired' }
        ].map((discount, idx) => (
          <Card key={idx} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-2xl font-bold text-slate-900 font-mono">{discount.code}</h4>
                <p className="text-sm text-slate-600">{discount.type}</p>
              </div>
              <Badge className={discount.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                {discount.status.toUpperCase()}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Used {discount.uses} times</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Marketing Tools Component
function MarketingTools() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Marketing & Email Campaigns</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Email Templates</h3>
          <div className="space-y-3">
            {['Welcome Email', 'Order Confirmation', 'Shipping Notification', 'Cart Abandonment'].map((template, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="font-semibold text-slate-700">{template}</span>
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Campaign Performance</h3>
          <div className="space-y-4">
            {[
              { name: 'Summer Sale', sent: 2847, opened: 1423, clicked: 456 },
              { name: 'New Arrivals', sent: 1956, opened: 978, clicked: 234 }
            ].map((campaign, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-bold text-slate-900 mb-2">{campaign.name}</h4>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-slate-600">Sent</div>
                    <div className="font-semibold">{campaign.sent}</div>
                  </div>
                  <div>
                    <div className="text-slate-600">Opened</div>
                    <div className="font-semibold">{campaign.opened}</div>
                  </div>
                  <div>
                    <div className="text-slate-600">Clicked</div>
                    <div className="font-semibold">{campaign.clicked}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// Analytics View Component
function AnalyticsView() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Analytics & Reports</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Page Views', value: '45,234', change: '+12%' },
          { label: 'Unique Visitors', value: '12,847', change: '+8%' },
          { label: 'Avg. Session', value: '4m 32s', change: '+15%' },
          { label: 'Bounce Rate', value: '42.3%', change: '-5%' }
        ].map((metric, idx) => (
          <Card key={idx} className="p-6">
            <div className="text-sm text-slate-600 mb-2">{metric.label}</div>
            <div className="text-3xl font-bold text-slate-900 mb-2">{metric.value}</div>
            <Badge className="bg-green-100 text-green-700">{metric.change}</Badge>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Top Products</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-lg" />
                <div>
                  <div className="font-semibold text-slate-900">Pro Wireless Adapter</div>
                  <div className="text-sm text-slate-600">245 sales</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-slate-900">$24,475</div>
                <div className="text-sm text-green-600">+12% vs last month</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// Content Management Component
function ContentManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Content Management</h2>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Blog Posts</h3>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <div className="font-semibold text-slate-900">Guide to Wireless CarPlay</div>
                  <div className="text-sm text-slate-600">Published 2 days ago</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Pages</h3>
          <div className="space-y-3">
            {['About Us', 'Shipping Policy', 'Return Policy', 'Privacy Policy'].map((page, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="font-semibold text-slate-700">{page}</span>
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// Site Settings Component
function SiteSettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Site Settings</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">General Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Site Name</label>
              <Input defaultValue="CarPlay Connect" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Site Description</label>
              <Textarea defaultValue="Premium wireless CarPlay adapters" rows={3} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Contact Email</label>
              <Input type="email" defaultValue="support@carplayconnect.com" />
            </div>
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Payment & Shipping</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Currency</label>
              <Input defaultValue="USD" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Free Shipping Threshold</label>
              <Input type="number" defaultValue="50" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Tax Rate (%)</label>
              <Input type="number" defaultValue="8.5" />
            </div>
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
