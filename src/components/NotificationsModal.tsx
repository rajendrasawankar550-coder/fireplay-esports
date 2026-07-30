import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Bell, Lock, Wallet, Trophy, ShieldAlert, Check } from 'lucide-react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTournament?: (id: string) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({ isOpen, onClose, onSelectTournament }) => {
  const { notifications, markNotificationsRead } = useApp();

  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'room':
        return <Lock className="w-4 h-4 text-emerald-400" />;
      case 'wallet':
        return <Wallet className="w-4 h-4 text-amber-400" />;
      case 'tournament':
        return <Trophy className="w-4 h-4 text-orange-400" />;
      default:
        return <Bell className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0F0F12] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl text-white max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-orange-400" />
            <h3 className="font-extrabold text-base text-white uppercase">Notifications & Alerts</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={markNotificationsRead}
              className="text-[11px] font-bold text-orange-400 hover:underline flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="text-center py-10 text-zinc-500 text-xs">
              No notifications yet.
            </div>
          ) : (
            notifications.map(n => (
              <div
                key={n.id}
                onClick={() => {
                  if (n.tournamentId && onSelectTournament) {
                    onSelectTournament(n.tournamentId);
                    onClose();
                  }
                }}
                className={`p-3 rounded-xl border transition-all text-xs flex items-start gap-3 cursor-pointer ${
                  !n.isRead ? 'bg-zinc-900 border-orange-500/40' : 'bg-zinc-900/40 border-zinc-800/80'
                }`}
              >
                <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 shrink-0 mt-0.5">
                  {getIcon(n.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-extrabold text-white block">{n.title}</span>
                    <span className="text-[9px] text-zinc-500 shrink-0">{n.timestamp}</span>
                  </div>
                  <p className="text-zinc-300 mt-0.5 leading-snug">{n.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
