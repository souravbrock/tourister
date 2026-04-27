import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { cn } from '@/lib/utils';
import type { Homestay } from '@/types/auth';

const AMENITY_OPTIONS = ['wifi', 'parking', 'meals', 'breakfast', 'fireplace', 'mountain-view', 'garden', 'lake-view', 'bonfire', 'ac', 'tv', 'hot-water', 'pet-friendly'];

export default function HomestayForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { addHomestay, updateHomestay, getHomestay } = useData();
  const isEditing = id && id !== 'new';
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<Partial<Homestay>>({
    name: '', location: { region: 'darjeeling', district: 'Darjeeling', village: '', coordinates: { lat: 0, lng: 0 } },
    description: '', highlights: [], amenities: [], images: [],
    host: { name: '', image: '', responseTime: '' },
    pricing: { basePrice: 0, currency: 'INR', cleaningFee: 0, tax: 0 },
    capacity: { guests: 2, bedrooms: 1, beds: 1, bathrooms: 1 },
    rules: { checkIn: '12:00 PM', checkOut: '11:00 AM', petsAllowed: false, smokingAllowed: false, cancellationPolicy: '' },
    status: 'active',
  });

  const [highlightInput, setHighlightInput] = useState('');
  const [imageInput, setImageInput] = useState('');

  useEffect(() => { if (isEditing) { const existing = getHomestay(id); if (existing) setFormData(existing); } }, [id, isEditing, getHomestay]);
  if (!user || user.role !== 'admin') { navigate('/login'); return null; }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 500));
    if (isEditing) { updateHomestay(id, formData); navigate(`/admin/homestays/${id}`); }
    else { const newH = addHomestay({ ...formData as Omit<Homestay, 'id' | 'createdAt' | 'updatedAt' | 'reviews' | 'rating' | 'reviewCount'>, ownerId: user.id }); navigate(`/admin/homestays/${newH.id}`); }
    setIsSaving(false);
  };

  const addHighlight = () => { if (highlightInput.trim()) { setFormData(prev => ({ ...prev, highlights: [...(prev.highlights || []), highlightInput.trim()] })); setHighlightInput(''); } };
  const removeHighlight = (i: number) => setFormData(prev => ({ ...prev, highlights: prev.highlights?.filter((_, idx) => idx !== i) }));
  const addImage = () => { if (imageInput.trim()) { setFormData(prev => ({ ...prev, images: [...(prev.images || []), imageInput.trim()] })); setImageInput(''); } };
  const removeImage = (i: number) => setFormData(prev => ({ ...prev, images: prev.images?.filter((_, idx) => idx !== i) }));
  const toggleAmenity = (a: string) => setFormData(prev => ({ ...prev, amenities: prev.amenities?.includes(a) ? prev.amenities.filter(x => x !== a) : [...(prev.amenities || []), a] }));

  const updateNested = (path: string, value: unknown) => {
    setFormData(prev => { const newData = { ...prev }; const keys = path.split('.'); let obj: Record<string, unknown> = newData as Record<string, unknown>; for (let i = 0; i < keys.length - 1; i++) { obj[keys[i]] = { ...obj[keys[i]] as Record<string, unknown> }; obj = obj[keys[i]] as Record<string, unknown>; } obj[keys[keys.length - 1]] = value; return newData; });
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" asChild><Link to="/admin"><ArrowLeft className="h-4 w-4 mr-2" />Back</Link></Button>
          <div><h1 className="text-3xl font-bold" style={{ fontFamily: 'DM Serif Display' }}>{isEditing ? 'Edit Homestay' : 'Add New Homestay'}</h1><p className="text-muted-foreground">{isEditing ? 'Update property details' : 'Fill in the details for your new property'}</p></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card><CardHeader><CardTitle>Basic Information</CardTitle><CardDescription>Name, location, and description</CardDescription></CardHeader><CardContent className="space-y-4">
            <div className="space-y-2"><Label>Property Name *</Label><Input value={formData.name || ''} onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g., Mountain View Retreat" /></div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2"><Label>Region *</Label><select value={formData.location?.region || 'darjeeling'} onChange={e => setFormData(prev => ({ ...prev, location: { ...prev.location!, region: e.target.value as 'darjeeling' | 'sikkim', village: '' } }))} className="w-full h-10 px-3 border rounded-md bg-background">{['darjeeling', 'sikkim'].map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}</select></div>
              <div className="space-y-2"><Label>Village/Town *</Label><Input value={formData.location?.village || ''} onChange={e => updateNested('location.village', e.target.value)} placeholder="e.g., Gangtok" /></div>
              <div className="space-y-2"><Label>Base Price (₹) *</Label><Input type="number" value={formData.pricing?.basePrice || ''} onChange={e => updateNested('pricing.basePrice', parseInt(e.target.value) || 0)} placeholder="2500" min="0" /></div>
            </div>
            <div className="space-y-2"><Label>Description *</Label><Textarea value={formData.description || ''} onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))} placeholder="Describe your property..." rows={5} /></div>
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Images</CardTitle><CardDescription>Add image URLs</CardDescription></CardHeader><CardContent className="space-y-4">
            <div className="flex gap-2"><Input value={imageInput} onChange={e => setImageInput(e.target.value)} placeholder="https://example.com/image.jpg" type="url" /><Button type="button" variant="outline" onClick={addImage}><Plus className="h-4 w-4 mr-1" />Add</Button></div>
            {formData.images && formData.images.length > 0 && <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{formData.images.map((img, i) => (<div key={i} className="relative group"><img src={img} alt="" className="w-full aspect-square object-cover rounded-lg" /><button type="button" onClick={() => removeImage(i)} className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100"><X className="h-4 w-4" /></button>{i === 0 && <span className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">Cover</span>}</div>))}</div>}
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Capacity</CardTitle></CardHeader><CardContent><div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2"><Label>Guests</Label><Input type="number" value={formData.capacity?.guests || 2} onChange={e => updateNested('capacity.guests', parseInt(e.target.value) || 2)} min="1" /></div>
            <div className="space-y-2"><Label>Bedrooms</Label><Input type="number" value={formData.capacity?.bedrooms || 1} onChange={e => updateNested('capacity.bedrooms', parseInt(e.target.value) || 1)} min="1" /></div>
            <div className="space-y-2"><Label>Beds</Label><Input type="number" value={formData.capacity?.beds || 1} onChange={e => updateNested('capacity.beds', parseInt(e.target.value) || 1)} min="1" /></div>
            <div className="space-y-2"><Label>Bathrooms</Label><Input type="number" value={formData.capacity?.bathrooms || 1} onChange={e => updateNested('capacity.bathrooms', parseInt(e.target.value) || 1)} min="1" /></div>
          </div></CardContent></Card>

          <Card><CardHeader><CardTitle>Amenities</CardTitle></CardHeader><CardContent><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{AMENITY_OPTIONS.map(a => (<button key={a} type="button" onClick={() => toggleAmenity(a)} className={cn('p-3 rounded-lg border text-left transition-all', formData.amenities?.includes(a) ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50')}><span className="text-sm font-medium capitalize">{a.replace(/-/g, ' ')}</span></button>))}</div></CardContent></Card>

          <Card><CardHeader><CardTitle>Highlights</CardTitle></CardHeader><CardContent className="space-y-4">
            <div className="flex gap-2"><Input value={highlightInput} onChange={e => setHighlightInput(e.target.value)} placeholder="e.g., Beautiful sunset views" onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addHighlight())} /><Button type="button" variant="outline" onClick={addHighlight}><Plus className="h-4 w-4 mr-1" />Add</Button></div>
            {formData.highlights && formData.highlights.length > 0 && <div className="flex flex-wrap gap-2">{formData.highlights.map((h, i) => (<span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">{h}<button type="button" onClick={() => removeHighlight(i)}><X className="h-3 w-3" /></button></span>))}</div>}
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Host Information</CardTitle></CardHeader><CardContent className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Host Name</Label><Input value={formData.host?.name || ''} onChange={e => updateNested('host.name', e.target.value)} placeholder="Host name" /></div>
            <div className="space-y-2"><Label>Response Time</Label><Input value={formData.host?.responseTime || ''} onChange={e => updateNested('host.responseTime', e.target.value)} placeholder="e.g., within an hour" /></div>
            <div className="space-y-2"><Label>Host Photo URL</Label><Input value={formData.host?.image || ''} onChange={e => updateNested('host.image', e.target.value)} placeholder="https://example.com/photo.jpg" type="url" /></div>
            <div className="space-y-2"><Label>Cleaning Fee (₹)</Label><Input type="number" value={formData.pricing?.cleaningFee || ''} onChange={e => updateNested('pricing.cleaningFee', parseInt(e.target.value) || 0)} placeholder="500" min="0" /></div>
          </CardContent></Card>

          <div className="flex gap-4 justify-end">
            <Button type="button" variant="outline" onClick={() => navigate('/admin')}>Cancel</Button>
            <Button type="submit" disabled={isSaving} className="bg-primary hover:bg-primary/90">{isSaving ? 'Saving...' : <><Save className="h-4 w-4 mr-2" />{isEditing ? 'Update' : 'Create'}</>}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
