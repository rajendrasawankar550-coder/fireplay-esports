import React from 'react';
import { Flame, Wallet, Bell, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  onOpenWallet: () => void;
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenWallet, onOpenNotifications, onOpenAuth }) => {
  const { user, unreadCount, isAdmin, toggleAdminMode } = useApp();

  const totalWalletBalance = user.depositBalance + user.winningBalance + user.bonusBalance;

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/90 backdrop-blur-md border-b border-orange-500/20 px-4 py-3 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 via-red-600 to-amber-500 p-0.5 shadow-lg shadow-orange-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#0F0F12] rounded-[10px] flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-wider text-xl bg-gradient-to-r from-orange-400 via-amber-300 to-red-500 bg-clip-text text-transparent uppercase">
                FIREPLAY
              </span>
              <span className="text-[10px] font-bold tracking-widest px-1.5 py-0.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded uppercase">
                ESPORTS
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 -mt-0.5 font-medium">Custom Room Tournaments</p>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-2">
          {/* Admin Toggle Button */}
          <button
            onClick={() => toggleAdminMode()}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isAdmin
                ? 'bg-red-500 text-white shadow-md shadow-red-500/30 border border-red-400'
                : 'bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 border border-zinc-700/60'
            }`}
            title="Toggle Admin Portal"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
            <span className="hidden sm:inline">{isAdmin ? 'Admin Mode On' : 'Admin'}</span>
          </button>

          {/* Wallet Balance Pill (₹ INR) */}
          <button
            onClick={onOpenWallet}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/30 hover:border-amber-500/60 rounded-xl transition-all shadow-inner group"
          >
            <Wallet className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-amber-300">₹{totalWalletBalance}</span>
            <div className="w-4 h-4 rounded-full bg-orange-500 text-black font-extrabold text-[10px] flex items-center justify-center ml-0.5">
              +
            </div>
          </button>

          {/* Notification Bell with Badge */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors text-zinc-300 hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white font-bold text-[9px] rounded-full flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Profile / Auth Button */}
          <button
            onClick={onOpenAuth}
            className="p-1 rounded-xl bg-zinc-900 border border-orange-500/20 hover:border-orange-500/50 transition-all flex items-center gap-1"
          >
            {user.photoUrl ? (
              <img src={user.photoUrl} alt={user.name} className="w-7 h-7 rounded-lg object-cover" />
            ) : (
              <User className="w-4 h-4 text-orange-400 m-1" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
