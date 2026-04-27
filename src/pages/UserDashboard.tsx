import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Calendar, Star, LogOut, Home, CheckCircle, MapPin, Edit, Plus, XCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { cn } from '@/lib/utils';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();
  const { getBookingsByUser, getReviewsByHomestay, addReview, cancelBooking, homestays } = useData();
  const [showReviewModal, setShowReviewModal] = useState<string | null>(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, content: '', images: [] as string[] });
  const [imageInput, setImageInput] = useState('');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md"><CardContent className="text-center py-12"><User className="h-16 w-16 text-muted-foreground mx-auto mb-4" /><h2 className="text-xl font-bold mb-2">Sign in Required</h2><p className="text-muted-foreground mb-4">Please sign in to view your dashboard.</p><Button asChild><Link to="/login">Sign In</Link></Button></CardContent></Card>
      </div>
    );
  }

  const userBookings = getBookingsByUser(user.id);
  const upcomingBookings = userBookings.filter(b => new Date(b.dates.checkIn) >= new Date() && b.status !== 'cancelled');
  const pastBookings = userBookings.filter(b => new Date(b.dates.checkOut) < new Date() || b.status === 'completed');

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const handleLogout = () => { logout(); navigate('/'); };

  const submitReview = () => {
    if (!showReviewModal || !reviewForm.content.trim()) return;
    addReview({ homestayId: showReviewModal, userId: user.id, userName: user.name, userAvatar: user.avatar, rating: reviewForm.rating, content: reviewForm.content, images: reviewForm.images, videos: [], status: 'pending' });
    setShowReviewModal(null);
    setReviewForm({ rating: 5, content: '', images: [] });
  };

  const addReviewImage = () => {
    if (imageInput.trim()) { setReviewForm(prev => ({ ...prev, images: [...prev.images, imageInput.trim()] })); setImageInput(''); }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2"><Home className="h-5 w-5 text-primary" /><span className="font-bold">Himalayan Homestays</span></Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setShowEditProfile(true)}><Edit className="h-4 w-4 mr-2" />Edit Profile</Button>
            <Button variant="outline" size="sm" onClick={handleLogout}><LogOut className="h-4 w-4 mr-2" />Logout</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl p-6 mb-8 flex items-center gap-6">
          {user.avatar ? <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover" /> : <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center"><User className="h-10 w-10 text-primary" /></div>}
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
            <p className="text-muted-foreground">{user.email}</p>
            {user.phone && <p className="text-sm text-muted-foreground">{user.phone}</p>}
          </div>
          <div className="text-center"><p className="text-3xl font-bold">{userBookings.length}</p><p className="text-sm text-muted-foreground">Total Bookings</p></div>
        </div>

        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="bookings"><Calendar className="h-4 w-4 mr-2" />My Bookings{upcomingBookings.length > 0 && <Badge variant="secondary" className="ml-2">{upcomingBookings.length}</Badge>}</TabsTrigger>
            <TabsTrigger value="reviews"><Star className="h-4 w-4 mr-2" />My Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <h2 className="text-xl font-semibold mb-4">My Bookings</h2>
            {userBookings.length === 0 ? (
              <Card><CardContent className="text-center py-12"><Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" /><h3 className="text-lg font-semibold mb-2">No bookings yet</h3><p className="text-muted-foreground mb-4">Start exploring homestays!</p><Button asChild><Link to="/homestays">Explore Homestays</Link></Button></CardContent></Card>
            ) : (
              <div className="space-y-6">
                {upcomingBookings.length > 0 && (
                  <div>
                    <h3 className="text-lg font-medium mb-3">Upcoming</h3>
                    <div className="space-y-4">
                      {upcomingBookings.map(booking => {
                        const homestay = homestays.find(h => h.id === booking.homestayId);
                        return (
                          <Card key={booking.id}>
                            <CardContent className="p-0">
                              <div className="flex flex-col md:flex-row">
                                <div className="md:w-64 h-48 md:h-auto">
                                  <img src={homestay?.images[0]} alt={homestay?.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 p-6">
                                  <div className="flex items-start justify-between mb-4">
                                    <div>
                                      <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>{booking.status}</Badge>
                                      <h3 className="text-lg font-semibold mt-1">{homestay?.name}</h3>
                                      <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{homestay?.location.village}</p>
                                    </div>
                                    <p className="text-lg font-bold text-primary">{formatPrice(booking.pricing.grandTotal)}</p>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div><p className="text-sm text-muted-foreground">Check-in</p><p className="font-medium">{formatDate(booking.dates.checkIn)}</p></div>
                                    <div><p className="text-sm text-muted-foreground">Check-out</p><p className="font-medium">{formatDate(booking.dates.checkOut)}</p></div>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <div className="flex gap-2">
                                      <Button variant="outline" size="sm" asChild><Link to={`/homestay/${homestay?.id}`}>View Property</Link></Button>
                                      {booking.status === 'confirmed' && <Button variant="outline" size="sm" onClick={() => cancelBooking(booking.id)}>Cancel Booking</Button>}
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => setShowReviewModal(booking.homestayId)}><Star className="h-4 w-4 mr-1" />Write Review</Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="reviews">
            <h2 className="text-xl font-semibold mb-4">My Reviews</h2>
            <Card><CardContent className="text-center py-12"><Star className="h-16 w-16 text-muted-foreground mx-auto mb-4" /><h3 className="text-lg font-semibold mb-2">Share Your Experience</h3><p className="text-muted-foreground mb-4">Reviews from completed stays will appear here.</p><Button asChild variant="outline"><Link to="/homestays">Explore Homestays</Link></Button></CardContent></Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={!!showReviewModal} onOpenChange={() => setShowReviewModal(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Write a Review</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Your Rating</Label><div className="flex gap-2 mt-2">{Array.from({ length: 5 }).map((_, i) => (<button key={i} type="button" onClick={() => setReviewForm(prev => ({ ...prev, rating: i + 1 }))} className="p-1 hover:scale-110 transition-transform"><Star className={cn('h-8 w-8', i < reviewForm.rating ? 'fill-amber-400 text-amber-400' : 'text-muted hover:text-amber-200')} /></button>))}</div></div>
            <div><Label>Your Review</Label><Textarea value={reviewForm.content} onChange={e => setReviewForm(prev => ({ ...prev, content: e.target.value }))} placeholder="Share your experience..." rows={4} className="mt-2" /></div>
            <div><Label>Add Photos</Label><div className="flex gap-2 mt-2"><Input value={imageInput} onChange={e => setImageInput(e.target.value)} placeholder="Image URL" type="url" /><Button type="button" variant="outline" onClick={addReviewImage}><Plus className="h-4 w-4" /></Button></div>{reviewForm.images.length > 0 && <div className="flex gap-2 mt-2">{reviewForm.images.map((img, i) => (<div key={i} className="relative"><img src={img} alt="" className="w-16 h-16 rounded object-cover" /><button type="button" onClick={() => setReviewForm(prev => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))} className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full"><XCircle className="h-3 w-3" /></button></div>))}</div>}</div>
          </div>
          <DialogFooter className="mt-6"><Button variant="outline" onClick={() => setShowReviewModal(null)}>Cancel</Button><Button onClick={submitReview} disabled={!reviewForm.content.trim()}>Submit Review</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditProfile} onOpenChange={setShowEditProfile}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Profile</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-4">{user.avatar ? <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover" /> : <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"><User className="h-8 w-8 text-primary" /></div>}<div><p className="font-medium">{user.name}</p><p className="text-sm text-muted-foreground">{user.email}</p></div></div>
            <div className="space-y-2"><Label>Display Name</Label><Input value={user.name} onChange={e => updateProfile({ name: e.target.value })} /></div>
            <div className="space-y-2"><Label>Phone Number</Label><Input value={user.phone || ''} onChange={e => updateProfile({ phone: e.target.value })} placeholder="+91 98765 43210" /></div>
          </div>
          <DialogFooter><Button onClick={() => setShowEditProfile(false)}>Save Changes</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
