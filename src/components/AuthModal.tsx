import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Phone, Mail, Lock, LogIn, CheckCircle2, ShieldCheck, Flame, Smartphone } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, updateUserProfile } = useApp();

  const [authMode, setAuthMode] = useState<'phone' | 'email' | 'google'>('phone');
  
  // Phone OTP State
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  // Email state
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('••••••••');
  const [inGameName, setInGameName] = useState(user.inGameName);
  const [inGameId, setInGameId] = useState(user.inGameId);

  const [msg, setMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
    setMsg('SMS OTP sent to +91 ' + phoneNumber + '! (Use 123456 to verify)');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '123456' || otpCode.length === 6) {
      updateUserProfile({
        phone: `+91 ${phoneNumber}`,
        inGameName: inGameName || user.inGameName,
        inGameId: inGameId || user.inGameId,
      });
      setMsg('Phone Login verified successfully! Welcome to FirePlay.');
      setTimeout(() => {
        onClose();
        setMsg(null);
      }, 1500);
    } else {
      setMsg('Invalid OTP! Please enter 123456.');
    }
  };

  const handleGoogleLogin = () => {
    updateUserProfile({
      name: 'Rahul Sharma (Google Verified)',
      email: 'rahul.esports@gmail.com',
    });
    setMsg('Google Account linked successfully!');
    setTimeout(() => {
      onClose();
      setMsg(null);
    }, 1200);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      email,
      inGameName,
      inGameId,
    });
    setMsg('Account settings updated successfully!');
    setTimeout(() => {
      onClose();
      setMsg(null);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0F0F12] border border-orange-500/40 rounded-2xl overflow-hidden shadow-2xl text-white">
        {/* Header Banner */}
        <div className="p-4 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-yellow-300" />
            <div>
              <h3 className="font-black text-base uppercase">User Login & Authentication</h3>
              <p className="text-[10px] text-zinc-200">Phone OTP • Google • In-Game UID</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-black/40 hover:bg-black/60 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-3 border-b border-zinc-800 bg-zinc-950 text-xs font-bold text-center">
          <button
            onClick={() => setAuthMode('phone')}
            className={`py-3 flex items-center justify-center gap-1 border-b-2 transition-all ${
              authMode === 'phone' ? 'border-orange-500 text-orange-400 bg-orange-500/10' : 'border-transparent text-zinc-400'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Phone OTP
          </button>
          <button
            onClick={() => setAuthMode('google')}
            className={`py-3 flex items-center justify-center gap-1 border-b-2 transition-all ${
              authMode === 'google' ? 'border-orange-500 text-orange-400 bg-orange-500/10' : 'border-transparent text-zinc-400'
            }`}
          >
            Google
          </button>
          <button
            onClick={() => setAuthMode('email')}
            className={`py-3 flex items-center justify-center gap-1 border-b-2 transition-all ${
              authMode === 'email' ? 'border-orange-500 text-orange-400 bg-orange-500/10' : 'border-transparent text-zinc-400'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Email/UID
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {msg && (
            <div className="p-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{msg}</span>
            </div>
          )}

          {/* PHONE OTP MODE */}
          {authMode === 'phone' && (
            <div className="space-y-3">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Enter Mobile Number (India)</label>
                    <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2">
                      <span className="font-bold text-amber-400 mr-2">+91</span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={phoneNumber}
                        onChange={e => setPhoneNumber(e.target.value)}
                        className="w-full bg-transparent text-white font-bold focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs uppercase rounded-xl shadow-lg"
                  >
                    SEND SMS OTP
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Enter 6-Digit Verification Code</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="Enter 123456"
                      value={otpCode}
                      onChange={e => setOtpCode(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-center font-mono font-bold text-lg text-amber-400 focus:outline-none focus:border-orange-500"
                    />
                    <p className="text-[10px] text-zinc-500 mt-1">Default demo OTP: <strong>123456</strong></p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs uppercase rounded-xl shadow-lg"
                  >
                    VERIFY OTP & LOGIN
                  </button>
                </form>
              )}
            </div>
          )}

          {/* GOOGLE MODE */}
          {authMode === 'google' && (
            <div className="space-y-4 text-center py-2">
              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800 space-y-2">
                <ShieldCheck className="w-8 h-8 text-amber-400 mx-auto" />
                <h4 className="text-sm font-extrabold text-white">Sign in with Google</h4>
                <p className="text-xs text-zinc-400">Instantly sync your tournament statistics and wallet balance.</p>
              </div>

              <button
                onClick={handleGoogleLogin}
                className="w-full py-3 bg-white text-zinc-900 font-extrabold text-xs uppercase rounded-xl hover:bg-zinc-100 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <LogIn className="w-4 h-4 text-red-600" />
                CONTINUE WITH GOOGLE ACCOUNT
              </button>
            </div>
          )}

          {/* EMAIL & GAME UID MODE */}
          {authMode === 'email' && (
            <form onSubmit={handleEmailLogin} className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">In-Game Nickname</label>
                <input
                  type="text"
                  value={inGameName}
                  onChange={e => setInGameName(e.target.value)}
                  placeholder="e.g. R4HUL_FRAGGER"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500 font-bold"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">In-Game Numeric UID</label>
                <input
                  type="text"
                  value={inGameId}
                  onChange={e => setInGameId(e.target.value)}
                  placeholder="e.g. 5492810482"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500 font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs uppercase rounded-xl shadow-lg"
              >
                SAVE PROFILE DETAILS
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
