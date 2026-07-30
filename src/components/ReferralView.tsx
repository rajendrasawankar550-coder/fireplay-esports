import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Copy, Check, Share2, Gift, Sparkles, Trophy } from 'lucide-react';

export const ReferralView: React.FC = () => {
  const { user } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'FirePlay Esports',
        text: `Join me on FirePlay Esports for Custom Room Tournaments! Use my code ${user.referralCode} to get ₹25 Welcome Bonus!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      handleCopyCode();
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Title Header */}
      <div className="bg-gradient-to-r from-orange-600/30 via-red-600/20 to-amber-600/30 border border-orange-500/30 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600 text-white font-black flex items-center justify-center shadow-lg shadow-orange-600/30">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black uppercase text-white tracking-tight">Refer & Earn Real Cash (₹)</h2>
            <p className="text-xs text-zinc-300">Invite friends & get ₹25 Bonus per Signup!</p>
          </div>
        </div>
      </div>

      {/* Referral Code Box */}
      <div className="bg-[#0F0F12] border border-orange-500/40 p-5 rounded-2xl text-center space-y-3 shadow-xl">
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Your Unique Referral Code</span>
        
        <div className="flex items-center justify-center gap-2">
          <div className="bg-zinc-900 border-2 border-orange-500/60 px-6 py-3 rounded-xl font-mono text-2xl font-black text-amber-400 tracking-widest shadow-inner">
            {user.referralCode}
          </div>
          <button
            onClick={handleCopyCode}
            className="p-3.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-bold transition-all shadow-md active:scale-95"
            title="Copy Code"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>

        <button
          onClick={handleShare}
          className="w-full py-3 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          SHARE REFERRAL LINK ON WHATSAPP
        </button>
      </div>

      {/* Referral Rules */}
      <div className="bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800 space-y-3 text-xs">
        <h3 className="font-extrabold text-white uppercase text-xs flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" /> How Referral Rewards Work
        </h3>

        <div className="space-y-2 text-zinc-300">
          <div className="flex items-start gap-2.5 p-2.5 bg-zinc-950 rounded-xl border border-zinc-800">
            <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <div>
              <strong className="text-white block">Share Code with Friends</strong>
              <p className="text-[11px] text-zinc-400">Send your code via WhatsApp, Telegram, or Instagram.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2.5 bg-zinc-950 rounded-xl border border-zinc-800">
            <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <div>
              <strong className="text-white block">Friend Registers Account</strong>
              <p className="text-[11px] text-zinc-400">Friend gets ₹25 Welcome Bonus upon entering your referral code.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2.5 bg-zinc-950 rounded-xl border border-zinc-800">
            <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <div>
              <strong className="text-white block">You Get ₹25 Cash Bonus</strong>
              <p className="text-[11px] text-zinc-400">When your friend plays their 1st paid match, ₹25 cash is instantly credited to your wallet!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Invited Friends Stats */}
      <div className="grid grid-cols-2 gap-2 text-center text-xs">
        <div className="bg-zinc-900 p-3 rounded-2xl border border-zinc-800">
          <span className="text-[10px] uppercase font-semibold text-zinc-400 block">Total Friends Referred</span>
          <span className="text-xl font-extrabold text-white mt-1 block">12</span>
        </div>
        <div className="bg-zinc-900 p-3 rounded-2xl border border-amber-500/30">
          <span className="text-[10px] uppercase font-semibold text-amber-400 block">Referral Bonus Earned</span>
          <span className="text-xl font-extrabold text-amber-400 mt-1 block">₹300</span>
        </div>
      </div>
    </div>
  );
};
