import React from 'react';
import { useApp } from '../context/AppContext';
import { Trophy, Crosshair, Crown, Award, Shield } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const { leaderboard, user } = useApp();

  return (
    <div className="space-y-4 pb-20">
      {/* Title Card */}
      <div className="bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-red-600/20 border border-amber-500/30 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-black font-extrabold flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black uppercase text-white tracking-tight">Top Fraggers Leaderboard</h2>
            <p className="text-xs text-zinc-400">Ranked by Total Tournament Earnings & Kills</p>
          </div>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-3 gap-2 pt-2">
        {/* Rank 2 */}
        {leaderboard[1] && (
          <div className="bg-[#0F0F12] border border-zinc-800 p-3 rounded-2xl flex flex-col items-center text-center relative mt-4 shadow-lg">
            <div className="absolute -top-3 w-6 h-6 rounded-full bg-zinc-400 text-black font-extrabold text-xs flex items-center justify-center shadow">
              2
            </div>
            <img src={leaderboard[1].photoUrl} alt={leaderboard[1].name} className="w-12 h-12 rounded-xl object-cover mt-1 border border-zinc-700" />
            <span className="text-xs font-bold text-white mt-1.5 truncate max-w-[90px]">{leaderboard[1].name}</span>
            <span className="text-[10px] text-zinc-400 flex items-center gap-0.5 mt-0.5">
              <Crosshair className="w-3 h-3 text-red-400" /> {leaderboard[1].kills} Kills
            </span>
            <span className="text-xs font-extrabold text-amber-400 mt-1">₹{leaderboard[1].earnings}</span>
          </div>
        )}

        {/* Rank 1 (Champion) */}
        {leaderboard[0] && (
          <div className="bg-[#0F0F12] border-2 border-amber-500/60 p-3.5 rounded-2xl flex flex-col items-center text-center relative shadow-xl shadow-amber-500/10 scale-105 z-10">
            <Crown className="w-5 h-5 text-amber-400 absolute -top-4 animate-bounce" />
            <div className="absolute -top-3.5 w-7 h-7 rounded-full bg-amber-500 text-black font-black text-xs flex items-center justify-center shadow">
              1
            </div>
            <img src={leaderboard[0].photoUrl} alt={leaderboard[0].name} className="w-14 h-14 rounded-xl object-cover mt-2 border-2 border-amber-400" />
            <span className="text-xs font-black text-amber-300 mt-1.5 truncate max-w-[100px]">{leaderboard[0].name}</span>
            <span className="text-[10px] text-zinc-300 flex items-center gap-0.5 mt-0.5 font-bold">
              <Crosshair className="w-3 h-3 text-red-400" /> {leaderboard[0].kills} Kills
            </span>
            <span className="text-sm font-black text-amber-400 mt-1">₹{leaderboard[0].earnings}</span>
          </div>
        )}

        {/* Rank 3 */}
        {leaderboard[2] && (
          <div className="bg-[#0F0F12] border border-zinc-800 p-3 rounded-2xl flex flex-col items-center text-center relative mt-4 shadow-lg">
            <div className="absolute -top-3 w-6 h-6 rounded-full bg-amber-700 text-white font-extrabold text-xs flex items-center justify-center shadow">
              3
            </div>
            <img src={leaderboard[2].photoUrl} alt={leaderboard[2].name} className="w-12 h-12 rounded-xl object-cover mt-1 border border-zinc-700" />
            <span className="text-xs font-bold text-white mt-1.5 truncate max-w-[90px]">{leaderboard[2].name}</span>
            <span className="text-[10px] text-zinc-400 flex items-center gap-0.5 mt-0.5">
              <Crosshair className="w-3 h-3 text-red-400" /> {leaderboard[2].kills} Kills
            </span>
            <span className="text-xs font-extrabold text-amber-400 mt-1">₹{leaderboard[2].earnings}</span>
          </div>
        )}
      </div>

      {/* User Own Rank Banner */}
      <div className="p-3 bg-amber-950/20 border border-amber-500/30 rounded-2xl flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-orange-600 text-white font-black text-xs flex items-center justify-center">
            #{user.rank}
          </div>
          <div>
            <span className="font-extrabold text-white block">{user.name} (You)</span>
            <span className="text-[10px] text-zinc-400">{user.totalKills} Kills • {user.totalMatchesJoined} Matches</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-extrabold text-amber-400 block">₹{user.totalWinnings}</span>
          <span className="text-[10px] text-zinc-500 font-medium">Your Earnings</span>
        </div>
      </div>

      {/* Full Leaderboard List */}
      <div className="space-y-2">
        <h3 className="text-xs font-extrabold uppercase text-zinc-400 px-1">Top Ranked Players</h3>
        {leaderboard.map((item) => (
          <div
            key={item.uid}
            className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-all ${
              item.uid === user.uid
                ? 'bg-amber-950/30 border-amber-500/50'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`w-6 text-center font-extrabold text-xs ${
                item.rank === 1 ? 'text-amber-400' : item.rank === 2 ? 'text-zinc-300' : item.rank === 3 ? 'text-amber-600' : 'text-zinc-500'
              }`}>
                #{item.rank}
              </span>
              <img src={item.photoUrl} alt={item.name} className="w-9 h-9 rounded-lg object-cover" />
              <div>
                <span className="font-bold text-white block">{item.name}</span>
                <span className="text-[10px] text-zinc-400 flex items-center gap-2">
                  <span>UID: {item.uid}</span>
                  <span>•</span>
                  <span className="text-red-400 font-semibold">{item.kills} Kills</span>
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-black text-amber-400 block">₹{item.earnings}</span>
              <span className="text-[9px] text-zinc-500">{item.wins} Wins</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
