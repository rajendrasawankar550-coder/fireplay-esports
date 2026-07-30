import React, { useState } from 'react';
import { Tournament } from '../types';
import { X, Trophy, Crosshair, Users, Calendar, Clock, Lock, Copy, Check, ShieldAlert, Award, Play, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TournamentDetailModalProps {
  tournament: Tournament | null;
  onClose: () => void;
  onOpenWallet: () => void;
}

export const TournamentDetailModal: React.FC<TournamentDetailModalProps> = ({
  tournament,
  onClose,
  onOpenWallet,
}) => {
  const { user, joinTournament } = useApp();
  const [copiedRoomId, setCopiedRoomId] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | undefined>(undefined);
  const [activeSubTab, setActiveSubTab] = useState<'details' | 'prizes' | 'rules' | 'room'>('details');
  const [statusMessage, setStatusMessage] = useState<{ success?: boolean; text?: string } | null>(null);

  if (!tournament) return null;

  const isJoined = tournament.joinedUserIds.includes(user.id);
  const isFull = tournament.filledSlots >= tournament.totalSlots;
  const totalWallet = user.depositBalance + user.winningBalance + user.bonusBalance;
  const canAfford = totalWallet >= tournament.entryFee;

  const handleCopy = (text: string, type: 'room' | 'pass') => {
    navigator.clipboard.writeText(text);
    if (type === 'room') {
      setCopiedRoomId(true);
      setTimeout(() => setCopiedRoomId(false), 2000);
    } else {
      setCopiedPassword(true);
      setTimeout(() => setCopiedPassword(false), 2000);
    }
  };

  const handleJoin = () => {
    setStatusMessage(null);
    const res = joinTournament(tournament.id, selectedSlot);
    if (res.success) {
      setStatusMessage({ success: true, text: res.message });
    } else {
      setStatusMessage({ success: false, text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0F0F12] border border-orange-500/30 rounded-2xl overflow-hidden shadow-2xl text-white max-h-[90vh] flex flex-col">
        {/* Header Image */}
        <div className="relative h-36 w-full bg-zinc-900 shrink-0">
          <img src={tournament.bannerUrl} alt={tournament.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-[#0F0F12]/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Overlay */}
          <div className="absolute bottom-3 left-4 right-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-orange-600 text-white font-black text-[10px] rounded uppercase">
                {tournament.gameMode}
              </span>
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 font-bold text-[10px] rounded uppercase border border-zinc-700">
                {tournament.matchType}
              </span>
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 font-bold text-[10px] rounded uppercase border border-amber-500/30">
                {tournament.status}
              </span>
            </div>
            <h2 className="text-lg font-black uppercase text-white tracking-tight">{tournament.title}</h2>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-zinc-800 bg-zinc-900/60 px-4 shrink-0 text-xs font-bold">
          <button
            onClick={() => setActiveSubTab('details')}
            className={`py-2.5 px-3 border-b-2 transition-colors ${
              activeSubTab === 'details' ? 'border-orange-500 text-orange-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Match Overview
          </button>
          <button
            onClick={() => setActiveSubTab('prizes')}
            className={`py-2.5 px-3 border-b-2 transition-colors ${
              activeSubTab === 'prizes' ? 'border-orange-500 text-orange-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Prize Breakdown
          </button>
          <button
            onClick={() => setActiveSubTab('rules')}
            className={`py-2.5 px-3 border-b-2 transition-colors ${
              activeSubTab === 'rules' ? 'border-orange-500 text-orange-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Rules & Regs
          </button>
          {isJoined && (
            <button
              onClick={() => setActiveSubTab('room')}
              className={`py-2.5 px-3 border-b-2 transition-colors flex items-center gap-1 ${
                activeSubTab === 'room' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-emerald-500/80 hover:text-emerald-400'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              Room ID
            </button>
          )}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {statusMessage && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                statusMessage.success
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-red-500/20 text-red-300 border border-red-500/40'
              }`}
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{statusMessage.text}</span>
            </div>
          )}

          {activeSubTab === 'details' && (
            <>
              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                  <Trophy className="w-5 h-5 text-amber-400 mb-1" />
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold">Total Pool</span>
                  <span className="text-base font-extrabold text-amber-400">₹{tournament.prizePool}</span>
                </div>
                <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                  <Crosshair className="w-5 h-5 text-red-400 mb-1" />
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold">Per Kill</span>
                  <span className="text-base font-extrabold text-red-400">₹{tournament.perKillPrize}</span>
                </div>
                <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                  <span className="text-sm font-extrabold text-emerald-400 mb-1">₹{tournament.entryFee}</span>
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold">Entry Fee</span>
                  <span className="text-xs font-bold text-emerald-400">Per Player</span>
                </div>
                <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                  <Users className="w-5 h-5 text-orange-400 mb-1" />
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold">Slots Joined</span>
                  <span className="text-xs font-extrabold text-white">{tournament.filledSlots} / {tournament.totalSlots}</span>
                </div>
              </div>

              {/* Schedule Info */}
              <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-orange-400" />
                    Match Date:
                  </span>
                  <span className="font-bold text-white">{tournament.date}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4 text-orange-400" />
                    Start Time:
                  </span>
                  <span className="font-bold text-white">{tournament.time}</span>
                </div>
              </div>

              {/* Room ID Banner if Available */}
              {isJoined && (
                <div className="bg-emerald-950/40 border border-emerald-500/40 p-3 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <Lock className="w-4 h-4" /> Room ID & Password
                    </span>
                    <button
                      onClick={() => setActiveSubTab('room')}
                      className="text-[11px] font-extrabold text-emerald-300 underline hover:text-white"
                    >
                      View Credentials
                    </button>
                  </div>
                  {tournament.roomId ? (
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-black/60 px-3 py-1.5 rounded text-xs font-mono font-bold text-emerald-300 border border-emerald-500/30">
                        ID: {tournament.roomId} | PASS: {tournament.roomPassword || 'None'}
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] text-zinc-400">
                      Room ID & Password will be published here 15 minutes before match start!
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          {activeSubTab === 'prizes' && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase text-amber-400 flex items-center gap-1">
                <Award className="w-4 h-4" /> Prize Money Distribution (₹ INR)
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-amber-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-500 text-black font-extrabold text-xs flex items-center justify-center">
                      1st
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white">1st Place Winner</span>
                      <p className="text-[10px] text-zinc-400">Booyah Champion Prize</p>
                    </div>
                  </div>
                  <span className="text-base font-black text-amber-400">₹{tournament.firstPrize || Math.round(tournament.prizePool * 0.5)}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-zinc-400 text-black font-extrabold text-xs flex items-center justify-center">
                      2nd
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white">2nd Place Runner-Up</span>
                    </div>
                  </div>
                  <span className="text-sm font-black text-zinc-200">₹{tournament.secondPrize || Math.round(tournament.prizePool * 0.25)}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-700 text-white font-extrabold text-xs flex items-center justify-center">
                      3rd
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white">3rd Place Runner-Up</span>
                    </div>
                  </div>
                  <span className="text-sm font-black text-zinc-300">₹{tournament.thirdPrize || Math.round(tournament.prizePool * 0.12)}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-zinc-900/80 rounded-xl border border-red-500/20">
                  <div className="flex items-center gap-2">
                    <Crosshair className="w-5 h-5 text-red-400" />
                    <div>
                      <span className="text-xs font-bold text-white">Per Elimination Kill</span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-red-400">₹{tournament.perKillPrize} / Kill</span>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'rules' && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase text-orange-400 flex items-center gap-1">
                <ShieldAlert className="w-4 h-4" /> Fair Play Rules & Regulations
              </h4>
              <ul className="space-y-2 text-xs text-zinc-300">
                {tournament.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800">
                    <span className="w-4 h-4 rounded-full bg-orange-500/20 text-orange-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeSubTab === 'room' && isJoined && (
            <div className="space-y-4 bg-emerald-950/20 border border-emerald-500/40 p-4 rounded-xl">
              <h4 className="text-xs font-extrabold uppercase text-emerald-400 flex items-center gap-1.5">
                <Lock className="w-4 h-4" /> Custom Room Credentials
              </h4>

              {tournament.roomId ? (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-zinc-400">Room ID</label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-black p-2.5 rounded-xl font-mono font-bold text-base text-emerald-400 border border-emerald-500/30">
                        {tournament.roomId}
                      </div>
                      <button
                        onClick={() => handleCopy(tournament.roomId || '', 'room')}
                        className="px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs rounded-xl flex items-center gap-1"
                      >
                        {copiedRoomId ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copiedRoomId ? 'COPIED' : 'COPY'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-zinc-400">Password</label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-black p-2.5 rounded-xl font-mono font-bold text-base text-emerald-400 border border-emerald-500/30">
                        {tournament.roomPassword || 'None'}
                      </div>
                      <button
                        onClick={() => handleCopy(tournament.roomPassword || '', 'pass')}
                        className="px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs rounded-xl flex items-center gap-1"
                      >
                        {copiedPassword ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copiedPassword ? 'COPIED' : 'COPY'}
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-400 italic">
                    Open your custom room in-game, enter Room ID & Password, and sit in your designated slot.
                  </p>
                </div>
              ) : (
                <div className="text-center py-4 space-y-2">
                  <Clock className="w-8 h-8 text-amber-400 mx-auto animate-pulse" />
                  <p className="text-xs font-bold text-zinc-200">Room Credentials Not Published Yet</p>
                  <p className="text-[11px] text-zinc-400 max-w-xs mx-auto">
                    Admin will publish the Room ID & Password 15 minutes prior to the scheduled start time.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer / Join Button */}
        <div className="p-4 bg-[#09090B] border-t border-zinc-800 shrink-0 space-y-2">
          {!isJoined && (
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>
                Wallet Balance: <strong className="text-amber-400">₹{totalWallet}</strong>
              </span>
              {!canAfford && (
                <button
                  onClick={onOpenWallet}
                  className="text-orange-400 hover:underline font-bold text-[11px]"
                >
                  + Add Funds via UPI
                </button>
              )}
            </div>
          )}

          {isJoined ? (
            <button
              onClick={() => setActiveSubTab('room')}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              ALREADY REGISTERED (VIEW ROOM ID)
            </button>
          ) : isFull ? (
            <button
              disabled
              className="w-full py-3 bg-zinc-800 text-zinc-500 font-extrabold text-xs uppercase rounded-xl cursor-not-allowed"
            >
              SLOTS FULL
            </button>
          ) : (
            <button
              onClick={handleJoin}
              disabled={!canAfford}
              className={`w-full py-3 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${
                canAfford
                  ? 'bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white shadow-orange-600/30'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
              }`}
            >
              {canAfford ? `CONFIRM & PAY ENTRY FEE (₹${tournament.entryFee})` : `INSUFFICIENT BALANCE (NEED ₹${tournament.entryFee})`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
