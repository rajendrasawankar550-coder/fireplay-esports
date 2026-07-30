import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Gamepad2, Lock, Copy, Check, Play, Trophy, Clock, Calendar, ShieldCheck } from 'lucide-react';

export const MyTournamentsView: React.FC<{ onOpenDetail: (t: any) => void }> = ({ onOpenDetail }) => {
  const { tournaments, user } = useApp();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'live' | 'completed'>('upcoming');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const joinedTournaments = tournaments.filter(t => t.joinedUserIds.includes(user.id));

  const filtered = joinedTournaments.filter(t => {
    if (activeTab === 'upcoming') return t.status === 'Upcoming';
    if (activeTab === 'live') return t.status === 'Live';
    if (activeTab === 'completed') return t.status === 'Completed';
    return true;
  });

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(label);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* View Title */}
      <div className="flex items-center justify-between bg-zinc-900/90 p-4 rounded-2xl border border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black uppercase text-white tracking-tight">My Registered Matches</h2>
            <p className="text-xs text-zinc-400">Total Joined: <strong className="text-orange-400">{joinedTournaments.length}</strong></p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="grid grid-cols-3 bg-zinc-900 p-1 rounded-xl border border-zinc-800 text-xs font-extrabold">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`py-2 rounded-lg transition-all ${
            activeTab === 'upcoming' ? 'bg-orange-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Upcoming ({joinedTournaments.filter(t => t.status === 'Upcoming').length})
        </button>
        <button
          onClick={() => setActiveTab('live')}
          className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1 ${
            activeTab === 'live' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Play className="w-3 h-3 fill-current" />
          Live ({joinedTournaments.filter(t => t.status === 'Live').length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`py-2 rounded-lg transition-all ${
            activeTab === 'completed' ? 'bg-zinc-800 text-zinc-300' : 'text-zinc-400 hover:text-white'
          }`}
        >
          Completed ({joinedTournaments.filter(t => t.status === 'Completed').length})
        </button>
      </div>

      {/* Tournaments List */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 bg-zinc-900/50 rounded-2xl border border-zinc-800 space-y-2 p-4">
          <Gamepad2 className="w-10 h-10 text-zinc-600 mx-auto" />
          <h3 className="text-sm font-bold text-zinc-300">No {activeTab} matches found</h3>
          <p className="text-xs text-zinc-500 max-w-xs mx-auto">
            You haven't registered for any {activeTab} custom room tournaments yet. Go to Home to join!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(t => (
            <div
              key={t.id}
              className="bg-[#0F0F12] border border-zinc-800 hover:border-orange-500/40 rounded-2xl overflow-hidden p-4 space-y-3 transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="px-2 py-0.5 bg-orange-600 text-white font-black text-[10px] rounded uppercase">
                      {t.gameMode}
                    </span>
                    <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 font-bold text-[10px] rounded uppercase border border-zinc-700">
                      {t.matchType}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-white uppercase tracking-tight">{t.title}</h3>
                </div>
                <button
                  onClick={() => onOpenDetail(t)}
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-xl text-xs font-bold border border-zinc-700"
                >
                  Details
                </button>
              </div>

              {/* Time & Prize Info */}
              <div className="flex items-center justify-between text-xs text-zinc-400 bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-orange-400" />
                  {t.date} @ {t.time}
                </span>
                <span className="flex items-center gap-1 font-extrabold text-amber-400">
                  <Trophy className="w-3.5 h-3.5" />
                  Prize Pool ₹{t.prizePool}
                </span>
              </div>

              {/* Custom Room ID Box */}
              <div className="bg-emerald-950/30 border border-emerald-500/40 p-3 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" /> Room Credentials
                  </span>
                  {t.roomId ? (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded uppercase">
                      READY TO JOIN
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Publishing 15m before
                    </span>
                  )}
                </div>

                {t.roomId ? (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-black/80 p-2 rounded-lg border border-emerald-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-zinc-400 uppercase block">Room ID</span>
                        <span className="font-mono font-bold text-white text-sm">{t.roomId}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(t.roomId || '', `id_${t.id}`)}
                        className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded"
                      >
                        {copiedId === `id_${t.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="bg-black/80 p-2 rounded-lg border border-emerald-500/30 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-zinc-400 uppercase block">Password</span>
                        <span className="font-mono font-bold text-white text-sm">{t.roomPassword || 'None'}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(t.roomPassword || '', `pass_${t.id}`)}
                        className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded"
                      >
                        {copiedId === `pass_${t.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-zinc-400">
                    Room ID & Password will be revealed here automatically once the match administrator creates the room.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
