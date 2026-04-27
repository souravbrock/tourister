import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mountain, Mail, Lock, User, ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, signup, isLoading } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState<UserRole>('user');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.email || !formData.password) { setError('Please fill in all required fields'); return; }

    if (isSignUp) {
      if (!formData.name) { setError('Please enter your name'); return; }
      if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return; }
      const success = await signup(formData.name, formData.email, formData.password, role);
      if (success) { navigate(role === 'admin' ? '/admin' : '/'); }
      else { setError('An account with this email already exists'); }
    } else {
      const success = await login(formData.email, formData.password, role);
      if (success) { navigate(role === 'admin' ? '/admin' : '/'); }
      else { setError(role === 'admin' ? 'Invalid admin credentials. Use: admin@himalayanhomestays.com / admin123' : 'Invalid email or password'); }
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    const success = await loginWithGoogle(role);
    if (success) { navigate(role === 'admin' ? '/admin' : '/'); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex items-center justify-center p-4">
      <Link to="/" className="absolute top-4 left-4 flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to home
      </Link>

      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center pb-2">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mountain className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl" style={{ fontFamily: 'DM Serif Display, Georgia, serif' }}>
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </CardTitle>
          <CardDescription>{isSignUp ? 'Join Himalayan Homestays today' : 'Sign in to your account'}</CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="mb-6">
            <Label className="text-sm font-medium mb-2 block">I am a...</Label>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setRole('user')} className={cn('p-3 rounded-lg border-2 transition-all text-center', role === 'user' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50')}>
                <User className="h-5 w-5 mx-auto mb-1" />
                <span className="text-sm font-medium">Guest</span>
              </button>
              <button type="button" onClick={() => setRole('admin')} className={cn('p-3 rounded-lg border-2 transition-all text-center', role === 'admin' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50')}>
                <Lock className="h-5 w-5 mx-auto mb-1" />
                <span className="text-sm font-medium">Admin</span>
              </button>
            </div>
            {role === 'admin' && <p className="text-xs text-amber-600 mt-2 text-center">Admin: admin@himalayanhomestays.com / admin123</p>}
          </div>

          {error && <Alert variant="destructive" className="mb-4"><AlertDescription>{error}</AlertDescription></Alert>}

          <Button type="button" variant="outline" className="w-full mb-4 h-11" onClick={handleGoogleLogin} disabled={isLoading}>
            <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </Button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or continue with email</span></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && <div className="space-y-2"><Label htmlFor="name">Full Name</Label><Input id="name" type="text" placeholder="Enter your full name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="h-11" /></div>}
            <div className="space-y-2"><Label htmlFor="email">Email</Label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="email" type="email" placeholder="Enter your email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="pl-10 h-11" /></div></div>
            <div className="space-y-2"><Label htmlFor="password">Password</Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} className="pl-10 h-11" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
            {isSignUp && <div className="space-y-2"><Label htmlFor="confirmPassword">Confirm Password</Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="confirmPassword" type={showPassword ? 'text' : 'password'} placeholder="Confirm your password" value={formData.confirmPassword} onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })} className="pl-10 h-11" /></div></div>}
            <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90" disabled={isLoading}>{isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : null}{isSignUp ? 'Create Account' : 'Sign In'}</Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={() => { setIsSignUp(!isSignUp); setError(''); }} className="text-primary font-medium hover:underline">{isSignUp ? 'Sign In' : 'Sign Up'}</button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
