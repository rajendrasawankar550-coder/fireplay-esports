import React from 'react';
import { Tournament } from '../types';
import { Users, Crosshair, Trophy, Calendar, Clock, Lock, CheckCircle2, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TournamentCardProps {
  tournament: Tournament;
  onSelect: (tournament: Tournament) => void;
}

export const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, onSelect }) => {
  const { user } = useApp();
  const isJoined = tournament.joinedUserIds.includes(user.id);
  const isFull = tournament.filledSlots >= tournament.totalSlots;
  const fillPercentage = Math.min(100, Math.round((tournament.filledSlots / tournament.totalSlots) * 100));

  const getStatusBadge = () => {
    switch (tournament.status) {
      case 'Live':
        return (
          <span className="px-2 py-0.5 rounded-full bg-red-600/90 text-white font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1 animate-pulse">
            <Play className="w-3 h-3 fill-current" />
            LIVE MATCH
          </span>
        );
      case 'Completed':
        return (
          <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 font-bold text-[10px] uppercase border border-zinc-700">
            COMPLETED
          </span>
        );
      case 'Cancelled':
        return (
          <span className="px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-500 font-bold text-[10px] uppercase">
            CANCELLED
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold text-[10px] uppercase">
            UPCOMING
          </span>
        );
    }
  };

  return (
    <div
      onClick={() => onSelect(tournament)}
      className="group relative bg-[#0F0F12] border border-zinc-800/80 hover:border-orange-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 cursor-pointer flex flex-col"
    >
      {/* Top Banner & Info Badges */}
      <div className="relative h-28 w-full overflow-hidden bg-zinc-900">
        <img
          src={tournament.bannerUrl}
          alt={tournament.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-[#0F0F12]/60 to-transparent" />

        {/* Game Mode & Status Tags */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 bg-orange-600 text-white font-black text-[10px] rounded uppercase tracking-wider shadow">
              {tournament.gameMode}
            </span>
            <span className="px-2 py-0.5 bg-zinc-900/90 text-zinc-300 font-bold text-[10px] rounded border border-zinc-700 uppercase">
              {tournament.matchType}
            </span>
          </div>
          {getStatusBadge()}
        </div>

        {/* Room Assigned Alert Badge */}
        {tournament.roomId && isJoined && (
          <div className="absolute bottom-2 left-2.5 px-2 py-0.5 bg-emerald-500/90 text-black font-extrabold text-[10px] rounded flex items-center gap-1 shadow">
            <Lock className="w-3 h-3" />
            ROOM ID READY
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-white group-hover:text-orange-400 transition-colors uppercase tracking-tight line-clamp-1">
            {tournament.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1 font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-orange-400" />
              {tournament.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              {tournament.time}
            </span>
          </div>
        </div>

        {/* Prize Pool & Entry Fee Grid (₹ INR) */}
        <div className="grid grid-cols-3 gap-2 bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800/80">
          {/* Prize Pool */}
          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase flex items-center gap-1">
              <Trophy className="w-3 h-3 text-amber-400" /> Prize Pool
            </span>
            <span className="text-sm font-extrabold text-amber-400 mt-0.5">₹{tournament.prizePool}</span>
          </div>

          {/* Per Kill */}
          <div className="flex flex-col items-center text-center border-x border-zinc-800">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase flex items-center gap-1">
              <Crosshair className="w-3 h-3 text-red-400" /> Per Kill
            </span>
            <span className="text-sm font-extrabold text-red-400 mt-0.5">₹{tournament.perKillPrize}</span>
          </div>

          {/* Entry Fee */}
          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Entry Fee</span>
            <span className="text-sm font-extrabold text-emerald-400 mt-0.5">
              {tournament.entryFee === 0 ? 'FREE' : `₹${tournament.entryFee}`}
            </span>
          </div>
        </div>

        {/* Slots Fill Progress & Action Button */}
        <div className="space-y-2 mt-1">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="flex items-center gap-1 text-[11px]">
              <Users className="w-3.5 h-3.5 text-zinc-400" />
              Slots Joined: <strong className="text-white">{tournament.filledSlots}/{tournament.totalSlots}</strong>
            </span>
            <span className="text-[10px] font-bold text-orange-400">{fillPercentage}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${fillPercentage}%` }}
            />
          </div>

          {/* Join / Status Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(tournament);
            }}
            className={`w-full py-2 px-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md ${
              isJoined
                ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-600/30'
                : isFull
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                : 'bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white shadow-orange-600/30 active:scale-98'
            }`}
          >
            {isJoined ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                JOINED (VIEW ROOM)
              </>
            ) : isFull ? (
              'MATCH FULL'
            ) : (
              `JOIN MATCH NOW (₹${tournament.entryFee})`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
