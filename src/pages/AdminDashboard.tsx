import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mountain, Home, Calendar, Users, DollarSign, Star, Plus, Edit, Trash2, Eye, CheckCircle, XCircle, LogOut, Menu, X, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getStats, homestays, bookings, reviews, deleteHomestay, updateReview, updateBooking } = useData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const stats = getStats();

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center py-12">
            <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-4">You need admin privileges.</p>
            <Button asChild><Link to="/login">Go to Login</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleLogout = () => { logout(); navigate('/login'); };
  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const pendingReviews = reviews.filter(r => r.status === 'pending');

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b z-40">
        <div className="flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2"><Mountain className="h-6 w-6 text-primary" /><span className="font-bold">Admin Panel</span></div>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</Button>
        </div>
      </header>

      <aside className={cn('fixed top-0 left-0 h-full w-64 bg-white border-r z-50 transform transition-transform lg:translate-x-0', sidebarOpen ? 'translate-x-0' : '-translate-x-full')}>
        <div className="p-6 border-b">
          <div className="flex items-center gap-3"><Mountain className="h-8 w-8 text-primary" /><div><h1 className="font-bold text-lg" style={{ fontFamily: 'DM Serif Display' }}>Himalayan Homestays</h1><p className="text-xs text-muted-foreground">Admin Dashboard</p></div></div>
        </div>
        <nav className="p-4 space-y-1">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium"><TrendingUp className="h-5 w-5" />Dashboard</Link>
          <Link to="/admin/homestays" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"><Home className="h-5 w-5" />Homestays<Badge variant="secondary" className="ml-auto">{homestays.length}</Badge></Link>
          <Link to="/admin/bookings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"><Calendar className="h-5 w-5" />Bookings{pendingBookings.length > 0 && <Badge variant="destructive" className="ml-auto">{pendingBookings.length}</Badge>}</Link>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t"><Button variant="outline" className="w-full justify-start" onClick={handleLogout}><LogOut className="h-4 w-4 mr-2" />Logout</Button></div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <main className="lg:ml-64 pt-16 lg:pt-0 p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">Here's what's happening with your homestays today.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card><CardContent className="pt-6"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Revenue</p><p className="text-2xl font-bold text-primary">{formatPrice(stats.totalRevenue)}</p></div><div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center"><DollarSign className="h-6 w-6 text-primary" /></div></div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Bookings</p><p className="text-2xl font-bold">{stats.totalBookings}</p></div><div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center"><Calendar className="h-6 w-6 text-blue-600" /></div></div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Total Users</p><p className="text-2xl font-bold">{stats.totalUsers}</p></div><div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center"><Users className="h-6 w-6 text-green-600" /></div></div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Homestays</p><p className="text-2xl font-bold">{stats.totalHomestays}</p></div><div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center"><Home className="h-6 w-6 text-amber-600" /></div></div></CardContent></Card>
        </div>

        <Tabs defaultValue="homestays" className="space-y-6">
          <TabsList>
            <TabsTrigger value="homestays">Homestays</TabsTrigger>
            <TabsTrigger value="bookings">Bookings{pendingBookings.length > 0 && <Badge variant="destructive" className="ml-2">{pendingBookings.length}</Badge>}</TabsTrigger>
          </TabsList>

          <TabsContent value="homestays">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Manage Homestays</h2>
              <Button asChild><Link to="/admin/homestays/new"><Plus className="h-4 w-4 mr-2" />Add New Homestay</Link></Button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {homestays.map(h => (
                <Card key={h.id} className="overflow-hidden">
                  <div className="aspect-[16/9] relative"><img src={h.images[0]} alt={h.name} className="w-full h-full object-cover" /><Badge className="absolute top-2 right-2" variant={h.status === 'active' ? 'default' : 'secondary'}>{h.status}</Badge></div>
                  <CardContent className="pt-4">
                    <h3 className="font-semibold mb-1 line-clamp-1">{h.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{h.location.village}, {h.location.district}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /><span className="text-sm font-medium">{h.rating}</span><span className="text-sm text-muted-foreground">({h.reviewCount})</span></div>
                      <p className="text-sm font-semibold text-primary">{formatPrice(h.pricing.basePrice)}/night</p>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1" asChild><Link to={`/admin/homestays/${h.id}`}><Edit className="h-3 w-3 mr-1" />Edit</Link></Button>
                      <Button variant="outline" size="sm" asChild><Link to={`/homestay/${h.id}`}><Eye className="h-3 w-3 mr-1" />View</Link></Button>
                      <Button variant="destructive" size="icon" onClick={() => setShowDeleteConfirm(h.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings">
            <h2 className="text-xl font-semibold mb-6">All Bookings</h2>
            {bookings.length === 0 ? (
              <Card><CardContent className="text-center py-12"><Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" /><h3 className="text-lg font-semibold mb-2">No bookings yet</h3></CardContent></Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead><tr className="border-b bg-muted/50"><th className="text-left p-4 font-medium">Booking ID</th><th className="text-left p-4 font-medium">Homestay</th><th className="text-left p-4 font-medium">Guest</th><th className="text-left p-4 font-medium">Dates</th><th className="text-left p-4 font-medium">Amount</th><th className="text-left p-4 font-medium">Status</th><th className="text-left p-4 font-medium">Actions</th></tr></thead>
                      <tbody>
                        {bookings.map(booking => {
                          const homestay = homestays.find(h => h.id === booking.homestayId);
                          return (
                            <tr key={booking.id} className="border-b">
                              <td className="p-4 font-mono text-sm">{booking.id}</td>
                              <td className="p-4"><p className="font-medium line-clamp-1">{homestay?.name}</p><p className="text-sm text-muted-foreground">{homestay?.location.village}</p></td>
                              <td className="p-4"><p className="font-medium">{booking.guestInfo.name}</p><p className="text-sm text-muted-foreground">{booking.guestInfo.email}</p></td>
                              <td className="p-4"><p className="text-sm">{formatDate(booking.dates.checkIn)}</p><p className="text-sm text-muted-foreground">to {formatDate(booking.dates.checkOut)}</p></td>
                              <td className="p-4 font-semibold">{formatPrice(booking.pricing.grandTotal)}</td>
                              <td className="p-4"><Badge variant={booking.status === 'confirmed' ? 'default' : booking.status === 'pending' ? 'secondary' : 'destructive'}>{booking.status}</Badge></td>
                              <td className="p-4">
                                {booking.status === 'pending' && <div className="flex gap-2"><Button size="sm" onClick={() => updateBooking(booking.id, { status: 'confirmed' })}><CheckCircle className="h-4 w-4 mr-1" />Confirm</Button><Button size="sm" variant="destructive" onClick={() => updateBooking(booking.id, { status: 'cancelled' })}><XCircle className="h-4 w-4" /></Button></div>}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={!!showDeleteConfirm} onOpenChange={() => setShowDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Delete Homestay</DialogTitle></DialogHeader>
          <p className="text-muted-foreground">Are you sure you want to delete this homestay? This cannot be undone.</p>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => { if (showDeleteConfirm) { deleteHomestay(showDeleteConfirm); setShowDeleteConfirm(null); } }}>Delete</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
