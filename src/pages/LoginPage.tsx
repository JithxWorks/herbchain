import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { UserRole } from '../types';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { ShieldCheck, User, Store, ShieldAlert, CheckCircle2, ArrowRight, Lock, Mail, Sparkles } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginWithGoogle, loginWithCredentials, isAuthenticated, user } = useAuthStore();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [selectedRole, setSelectedRole] = useState<UserRole>('SELLER');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      // Simulate real Google OAuth Sign In popup
      const loggedUser = await loginWithGoogle(selectedRole, 'jitheshsuvarna9731829845@gmail.com');
      if (loggedUser.role === 'SELLER') {
        navigate('/seller');
      } else if (loggedUser.role === 'RECEIVER') {
        navigate('/receiver');
      } else {
        navigate('/audit');
      }
    } catch (err: any) {
      setErrorMsg('Google Sign-In failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const loggedUser = await loginWithCredentials(email, selectedRole, fullName || email.split('@')[0]);
      if (loggedUser.role === 'SELLER') {
        navigate('/seller');
      } else if (loggedUser.role === 'RECEIVER') {
        navigate('/receiver');
      } else {
        navigate('/audit');
      }
    } catch (err: any) {
      setErrorMsg('Login failed. Please check your details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col justify-center items-center">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Hero / Role Explanation Panel */}
          <div className="lg:col-span-5 bg-[#002d1c] text-[#fef9f2] p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#c0edd3]/10 blur-2xl pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#c0edd3]/20 border border-[#c0edd3]/30 px-3 py-1 rounded-full text-xs text-[#c0edd3] font-data-mono font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#c0edd3]" />
                <span>Single Sign-On Authentication</span>
              </div>

              <div>
                <h1 className="font-display-lg text-2xl md:text-3xl font-bold tracking-tight text-[#ffffff]">
                  Access Your HerbChain Portal
                </h1>
                <p className="text-xs text-[#a0c5b0] mt-2 leading-relaxed">
                  Connect as a Producer/Seller, Buyer/Customer, or Regulatory Auditor to access real-time botanical supply chain records.
                </p>
              </div>

              {/* Role Selection Tabs */}
              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-bold uppercase font-data-mono text-[#85b098]">Select Your Portal Role:</span>
                
                <button
                  type="button"
                  onClick={() => setSelectedRole('SELLER')}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    selectedRole === 'SELLER'
                      ? 'bg-[#c0edd3] text-[#002114] border-[#c0edd3] font-bold shadow-md'
                      : 'bg-[#002114]/50 text-[#fef9f2] border-[#1a4331] hover:bg-[#1a4331]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${selectedRole === 'SELLER' ? 'bg-[#002d1c] text-[#c0edd3]' : 'bg-[#1a4331] text-[#a0c5b0]'}`}>
                      <Store className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Seller / Herb Producer</div>
                      <div className="text-[10px] opacity-80 font-normal">Manage inventory, batch QR, GPS field entry</div>
                    </div>
                  </div>
                  {selectedRole === 'SELLER' && <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('RECEIVER')}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    selectedRole === 'RECEIVER'
                      ? 'bg-[#c0edd3] text-[#002114] border-[#c0edd3] font-bold shadow-md'
                      : 'bg-[#002114]/50 text-[#fef9f2] border-[#1a4331] hover:bg-[#1a4331]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${selectedRole === 'RECEIVER' ? 'bg-[#002d1c] text-[#c0edd3]' : 'bg-[#1a4331] text-[#a0c5b0]'}`}>
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Buyer / Customer</div>
                      <div className="text-[10px] opacity-80 font-normal">Verify passports, track deliveries & orders</div>
                    </div>
                  </div>
                  {selectedRole === 'RECEIVER' && <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('AUDITOR')}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    selectedRole === 'AUDITOR'
                      ? 'bg-[#c0edd3] text-[#002114] border-[#c0edd3] font-bold shadow-md'
                      : 'bg-[#002114]/50 text-[#fef9f2] border-[#1a4331] hover:bg-[#1a4331]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${selectedRole === 'AUDITOR' ? 'bg-[#002d1c] text-[#c0edd3]' : 'bg-[#1a4331] text-[#a0c5b0]'}`}>
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Regulatory Auditor</div>
                      <div className="text-[10px] opacity-80 font-normal">ISO 17025 verification, mass balance checks</div>
                    </div>
                  </div>
                  {selectedRole === 'AUDITOR' && <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />}
                </button>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#1a4331] text-[11px] text-[#85b098] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#c0edd3]" />
              <span>Immutable cryptographic provenance keys enabled</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-[#ffffff] p-8 rounded-3xl border border-[#e6e2db] shadow-xl flex flex-col justify-between">
            <div>
              {/* Header Toggles */}
              <div className="flex items-center justify-between pb-6 border-b border-[#e6e2db] mb-6">
                <div>
                  <h2 className="font-display-lg text-xl font-bold text-[#002d1c]">
                    {mode === 'signin' ? 'Sign In' : 'Create Account'}
                  </h2>
                  <p className="text-xs text-[#717973] font-body-sm mt-0.5">
                    {mode === 'signin' ? 'Welcome back! Choose your preferred login method.' : 'Register as an authenticated participant.'}
                  </p>
                </div>
                <div className="bg-[#f2ede6] p-1 rounded-xl flex text-xs font-bold border border-[#e6e2db]">
                  <button
                    type="button"
                    onClick={() => setMode('signin')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      mode === 'signin' ? 'bg-[#002d1c] text-[#fef9f2] shadow-sm' : 'text-[#414944] hover:text-[#002d1c]'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      mode === 'signup' ? 'bg-[#002d1c] text-[#fef9f2] shadow-sm' : 'text-[#414944] hover:text-[#002d1c]'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-[#ffdad6] border border-[#ba1a1a]/30 text-[#ba1a1a] text-xs font-medium flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Google Sign In Button */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-2xl bg-[#ffffff] border-2 border-[#e6e2db] hover:border-[#002d1c] text-[#1d1c18] font-bold text-xs flex items-center justify-center gap-3 transition-all shadow-xs hover:shadow-md mb-6 group"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative flex py-2 items-center mb-6">
                <div className="flex-grow border-t border-[#e6e2db]"></div>
                <span className="flex-shrink mx-4 text-[10px] font-bold text-[#717973] uppercase font-data-mono">
                  Or Sign In With Email
                </span>
                <div className="flex-grow border-t border-[#e6e2db]"></div>
              </div>

              {/* Form inputs */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-bold text-[#414944] mb-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Jithesh Suvarna"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="e.g. jitheshsuvarna9731829845@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                    />
                    <Mail className="w-4 h-4 text-[#717973] absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                    />
                    <Lock className="w-4 h-4 text-[#717973] absolute left-3 top-3" />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-bold text-[#414944] mb-1">Company or Farm Name</label>
                    <input
                      type="text"
                      placeholder="e.g. GreenRoot Organics / AyurPharm Labs"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-[#002d1c] hover:bg-[#1a4331] text-[#fef9f2] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-50 mt-2"
                >
                  <span>{mode === 'signin' ? `Sign In as ${selectedRole}` : `Create ${selectedRole} Account`}</span>
                  <ArrowRight className="w-4 h-4 text-[#c0edd3]" />
                </button>
              </form>
            </div>

            {/* Quick Demo Pre-fill Links */}
            <div className="pt-6 border-t border-[#e6e2db] mt-6 flex items-center justify-between text-xs text-[#717973]">
              <span>Quick Test Accounts:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('seller@greenroot.org');
                    setSelectedRole('SELLER');
                  }}
                  className="text-[11px] font-bold text-[#002d1c] hover:underline"
                >
                  Seller Demo
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('buyer@ayurpharm.com');
                    setSelectedRole('RECEIVER');
                  }}
                  className="text-[11px] font-bold text-[#002d1c] hover:underline"
                >
                  Buyer Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
