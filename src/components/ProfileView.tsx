import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, ShieldCheck, Wallet, Trophy, Phone, Mail, Edit, Check, LogOut, Copy, Crosshair, Award } from 'lucide-react';

export const ProfileView: React.FC<{ onOpenWallet: () => void; onOpenAuth: () => void }> = ({
  onOpenWallet,
  onOpenAuth,
}) => {
  const { user, updateUserProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [inGameName, setInGameName] = useState(user.inGameName);
  const [inGameId, setInGameId] = useState(user.inGameId);
  const [copiedUid, setCopiedUid] = useState(false);

  const handleCopyUid = () => {
    navigator.clipboard.writeText(user.uid);
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 2000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, inGameName, inGameId });
    setIsEditing(false);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Player Header Card */}
      <div className="relative bg-[#0F0F12] border border-orange-500/40 rounded-2xl overflow-hidden p-4 space-y-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={user.photoUrl} alt={user.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-500" />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-black font-extrabold text-[10px] flex items-center justify-center border border-black" title="Verified Player">
              ✓
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black text-white">{user.name}</h2>
              <span className="px-2 py-0.5 bg-orange-600/20 text-orange-400 border border-orange-500/30 text-[10px] font-extrabold rounded uppercase">
                RANK #{user.rank}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1 font-mono">
              <span>UID: <strong>{user.uid}</strong></span>
              <button onClick={handleCopyUid} className="p-0.5 hover:text-amber-400">
                {copiedUid ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
          >
            <Edit className="w-4 h-4 text-orange-400" />
          </button>
        </div>

        {/* Edit Drawer */}
        {isEditing && (
          <form onSubmit={handleSave} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 space-y-3 text-xs">
            <div>
              <label className="text-[10px] uppercase font-bold text-zinc-400">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-lg p-2 text-white font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-400">Game Nickname</label>
                <input
                  type="text"
                  value={inGameName}
                  onChange={e => setInGameName(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-lg p-2 text-white font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-zinc-400">In-Game Numeric ID</label>
                <input
                  type="text"
                  value={inGameId}
                  onChange={e => setInGameId(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-lg p-2 text-white font-mono"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs uppercase rounded-lg"
            >
              SAVE CHANGES
            </button>
          </form>
        )}

        {/* Career Stats Grid */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1 border-t border-zinc-800">
          <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
            <span className="text-[10px] text-zinc-400 uppercase font-semibold flex items-center justify-center gap-1">
              <Trophy className="w-3 h-3 text-amber-400" /> Matches
            </span>
            <span className="text-sm font-black text-white mt-0.5 block">{user.totalMatchesJoined}</span>
          </div>

          <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
            <span className="text-[10px] text-zinc-400 uppercase font-semibold flex items-center justify-center gap-1">
              <Crosshair className="w-3 h-3 text-red-400" /> Total Kills
            </span>
            <span className="text-sm font-black text-red-400 mt-0.5 block">{user.totalKills}</span>
          </div>

          <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
            <span className="text-[10px] text-zinc-400 uppercase font-semibold flex items-center justify-center gap-1">
              <Award className="w-3 h-3 text-amber-400" /> Winnings
            </span>
            <span className="text-sm font-black text-amber-400 mt-0.5 block">₹{user.totalWinnings}</span>
          </div>
        </div>
      </div>

      {/* Wallet Shortcut Banner */}
      <div
        onClick={onOpenWallet}
        className="p-4 bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-red-600/20 border border-amber-500/40 rounded-2xl flex items-center justify-between cursor-pointer hover:border-amber-500/80 transition-all shadow-md"
      >
        <div className="flex items-center gap-3">
          <Wallet className="w-6 h-6 text-amber-400" />
          <div>
            <span className="text-xs font-bold text-zinc-400 uppercase block">Wallet Balance</span>
            <span className="text-xl font-black text-amber-400">
              ₹{user.depositBalance + user.winningBalance + user.bonusBalance}
            </span>
          </div>
        </div>
        <span className="px-3 py-1.5 bg-amber-500 text-black font-extrabold text-xs uppercase rounded-xl">
          MANAGE WALLET
        </span>
      </div>

      {/* Account Info Details */}
      <div className="bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800 space-y-3 text-xs">
        <h3 className="font-extrabold text-white uppercase text-xs">Account Credentials</h3>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-2.5 bg-zinc-950 rounded-xl border border-zinc-800/80">
            <span className="text-zinc-400 flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange-400" /> Phone
            </span>
            <span className="font-mono font-bold text-white">{user.phone}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 bg-zinc-950 rounded-xl border border-zinc-800/80">
            <span className="text-zinc-400 flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-400" /> Email
            </span>
            <span className="font-mono font-bold text-white">{user.email}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 bg-zinc-950 rounded-xl border border-zinc-800/80">
            <span className="text-zinc-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Game UID
            </span>
            <span className="font-mono font-bold text-amber-400">{user.inGameName} ({user.inGameId})</span>
          </div>
        </div>
      </div>

      {/* Logout / Switch Account */}
      <button
        onClick={onOpenAuth}
        className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-red-400 hover:text-red-300 font-extrabold text-xs uppercase rounded-2xl border border-zinc-800 flex items-center justify-center gap-2 transition-all"
      >
        <LogOut className="w-4 h-4" />
        SWITCH ACCOUNT / LOGOUT
      </button>
    </div>
  );
};
