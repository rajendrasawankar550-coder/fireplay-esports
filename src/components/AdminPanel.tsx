import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GameMode, MatchType } from '../types';
import { ShieldCheck, Plus, Check, X, Lock, Send, Image, Trash2, Trophy, ArrowDownRight, ArrowUpRight, DollarSign, Bell, Edit3 } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    tournaments,
    depositRequests,
    withdrawRequests,
    adminApproveDeposit,
    adminRejectDeposit,
    adminApproveWithdraw,
    adminRejectWithdraw,
    adminUpdateRoom,
    adminCreateTournament,
    adminDeleteTournament,
    adminBroadcastNotification,
    adminAddBanner,
    toggleAdminMode,
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'matches' | 'rooms' | 'deposits' | 'withdraws' | 'announcements' | 'banners'>('matches');

  // New Tournament state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [gameMode, setGameMode] = useState<GameMode>('Squad');
  const [matchType, setMatchType] = useState<MatchType>('Bermuda');
  const [entryFee, setEntryFee] = useState(50);
  const [prizePool, setPrizePool] = useState(2000);
  const [perKillPrize, setPerKillPrize] = useState(15);
  const [firstPrize, setFirstPrize] = useState(1000);
  const [secondPrize, setSecondPrize] = useState(500);
  const [thirdPrize, setThirdPrize] = useState(250);
  const [date, setDate] = useState('Today');
  const [time, setTime] = useState('09:00 PM IST');
  const [totalSlots, setTotalSlots] = useState(48);
  const [bannerUrl, setBannerUrl] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80');

  // Room ID state map
  const [roomInputMap, setRoomInputMap] = useState<Record<string, { roomId: string; password: string }>>({});

  // Notification Broadcast
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMsg, setNotifMsg] = useState('');
  const [broadcastSent, setBroadcastSent] = useState(false);

  // Banner state
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerImg, setBannerImg] = useState('');

  const pendingDeposits = depositRequests.filter(d => d.status === 'Pending');
  const pendingWithdraws = withdrawRequests.filter(w => w.status === 'Pending');

  const handleRoomInputChange = (tId: string, field: 'roomId' | 'password', val: string) => {
    setRoomInputMap(prev => ({
      ...prev,
      [tId]: {
        roomId: field === 'roomId' ? val : prev[tId]?.roomId || '',
        password: field === 'password' ? val : prev[tId]?.password || '',
      },
    }));
  };

  const handlePublishRoom = (tId: string) => {
    const creds = roomInputMap[tId];
    if (!creds || !creds.roomId) return;
    adminUpdateRoom(tId, creds.roomId, creds.password || '1234');
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    adminCreateTournament({
      title,
      gameMode,
      matchType,
      entryFee,
      prizePool,
      perKillPrize,
      firstPrize,
      secondPrize,
      thirdPrize,
      date,
      time,
      startTime: new Date().toISOString(),
      totalSlots,
      rules: [
        'Mobile devices only.',
        'Must register with valid In-Game UID.',
        'Room credentials shared 15m prior to start time.'
      ],
      bannerUrl,
    });
    setShowCreateModal(false);
    setTitle('');
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifMsg) return;
    adminBroadcastNotification(notifTitle, notifMsg);
    setBroadcastSent(true);
    setNotifTitle('');
    setNotifMsg('');
    setTimeout(() => setBroadcastSent(false), 3000);
  };

  const handleAddBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerTitle || !bannerImg) return;
    adminAddBanner(bannerTitle, bannerSubtitle, bannerImg);
    setBannerTitle('');
    setBannerSubtitle('');
    setBannerImg('');
  };

  return (
    <div className="space-y-4 pb-20 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 p-4 rounded-2xl text-white shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-8 h-8 text-yellow-300 shrink-0" />
          <div>
            <h2 className="text-lg font-black uppercase tracking-tight">Admin Esports Portal</h2>
            <p className="text-xs text-zinc-100 font-medium">Manage Custom Rooms, Payments & Matches</p>
          </div>
        </div>
        <button
          onClick={() => toggleAdminMode(false)}
          className="px-3 py-1.5 bg-black/60 hover:bg-black text-white text-xs font-bold rounded-xl border border-white/20"
        >
          Exit Admin
        </button>
      </div>

      {/* Stats Quick Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="bg-[#0F0F12] p-3 rounded-2xl border border-zinc-800 text-center">
          <span className="text-[10px] text-zinc-400 uppercase font-semibold">Total Tournaments</span>
          <span className="text-lg font-black text-white mt-0.5 block">{tournaments.length}</span>
        </div>
        <div className="bg-[#0F0F12] p-3 rounded-2xl border border-amber-500/30 text-center">
          <span className="text-[10px] text-amber-400 uppercase font-semibold">Pending Deposits</span>
          <span className="text-lg font-black text-amber-400 mt-0.5 block">{pendingDeposits.length}</span>
        </div>
        <div className="bg-[#0F0F12] p-3 rounded-2xl border border-orange-500/30 text-center">
          <span className="text-[10px] text-orange-400 uppercase font-semibold">Pending Withdrawals</span>
          <span className="text-lg font-black text-orange-400 mt-0.5 block">{pendingWithdraws.length}</span>
        </div>
        <div className="bg-[#0F0F12] p-3 rounded-2xl border border-emerald-500/30 text-center">
          <span className="text-[10px] text-emerald-400 uppercase font-semibold">Total Active Users</span>
          <span className="text-lg font-black text-emerald-400 mt-0.5 block">142</span>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold">
        {[
          { id: 'matches', label: 'Matches', badge: tournaments.length },
          { id: 'rooms', label: 'Publish Rooms', badge: tournaments.filter(t => !t.roomId).length },
          { id: 'deposits', label: 'UPI Deposits', badge: pendingDeposits.length },
          { id: 'withdraws', label: 'Withdrawals', badge: pendingWithdraws.length },
          { id: 'announcements', label: 'Push Broadcast' },
          { id: 'banners', label: 'Banners' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveAdminTab(tab.id as any)}
            className={`px-3 py-2 rounded-xl border transition-all shrink-0 flex items-center gap-1.5 ${
              activeAdminTab === tab.id
                ? 'bg-red-600 text-white border-red-500 shadow-md font-extrabold'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className="px-1.5 py-0.2 bg-amber-500 text-black font-black text-[10px] rounded-full">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* MATCHES MANAGEMENT */}
      {activeAdminTab === 'matches' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase text-white">All Tournaments</h3>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-3 py-1.5 bg-gradient-to-r from-orange-600 to-red-600 text-white font-extrabold text-xs uppercase rounded-xl flex items-center gap-1 shadow"
            >
              <Plus className="w-4 h-4" /> CREATE MATCH
            </button>
          </div>

          <div className="space-y-2">
            {tournaments.map(t => (
              <div key={t.id} className="bg-[#0F0F12] border border-zinc-800 p-3 rounded-xl flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="px-1.5 py-0.2 bg-orange-600 text-white text-[9px] font-bold rounded uppercase">{t.gameMode}</span>
                    <span className="text-[10px] text-zinc-400">Entry: ₹{t.entryFee} • Pool: ₹{t.prizePool}</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">{t.title}</h4>
                  <span className="text-[10px] text-zinc-500">{t.date} @ {t.time} • {t.filledSlots}/{t.totalSlots} Slots</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => adminDeleteTournament(t.id)}
                    className="p-2 bg-red-950/40 hover:bg-red-900 text-red-400 rounded-lg border border-red-800/60"
                    title="Delete Tournament"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PUBLISH ROOM CREDENTIALS */}
      {activeAdminTab === 'rooms' && (
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase text-white">Publish Room ID & Password to Joined Players</h3>

          <div className="space-y-3">
            {tournaments.map(t => {
              const currentInput = roomInputMap[t.id] || { roomId: t.roomId || '', password: t.roomPassword || '' };
              return (
                <div key={t.id} className="bg-[#0F0F12] border border-zinc-800 p-3.5 rounded-2xl space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-white text-sm uppercase">{t.title}</h4>
                      <span className="text-[10px] text-zinc-400">{t.date} @ {t.time} • {t.joinedUserIds.length} Joined</span>
                    </div>
                    {t.roomId ? (
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold rounded uppercase">
                        Published
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold rounded uppercase">
                        Pending Room
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold uppercase text-zinc-400">Room ID</label>
                      <input
                        type="text"
                        placeholder="e.g. 889201"
                        value={currentInput.roomId}
                        onChange={e => handleRoomInputChange(t.id, 'roomId', e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase text-zinc-400">Password</label>
                      <input
                        type="text"
                        placeholder="e.g. 7788"
                        value={currentInput.password}
                        onChange={e => handleRoomInputChange(t.id, 'password', e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-white font-mono font-bold"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handlePublishRoom(t.id)}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs uppercase rounded-xl flex items-center justify-center gap-1.5 shadow"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    BROADCAST ROOM CREDENTIALS
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PENDING UPI DEPOSITS */}
      {activeAdminTab === 'deposits' && (
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase text-white">Pending UPI Deposit UTR Verification</h3>

          {pendingDeposits.length === 0 ? (
            <div className="text-center py-8 text-zinc-500 text-xs bg-zinc-900/50 rounded-xl border border-zinc-800">
              No pending deposit requests.
            </div>
          ) : (
            <div className="space-y-2">
              {pendingDeposits.map(req => (
                <div key={req.id} className="bg-[#0F0F12] border border-amber-500/40 p-3.5 rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-white text-sm block">{req.userName} ({req.userPhone})</strong>
                      <span className="text-[10px] text-zinc-400">{req.method} UPI • {req.timestamp}</span>
                    </div>
                    <span className="text-lg font-black text-amber-400">₹{req.amount}</span>
                  </div>

                  <div className="p-2 bg-black rounded-xl font-mono text-xs text-amber-300 border border-zinc-800 flex items-center justify-between">
                    <span>UTR: <strong>{req.utrNumber}</strong></span>
                    <button
                      onClick={() => navigator.clipboard.writeText(req.utrNumber)}
                      className="text-[10px] text-zinc-400 underline"
                    >
                      Copy
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => adminApproveDeposit(req.id)}
                      className="py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs uppercase rounded-xl flex items-center justify-center gap-1"
                    >
                      <Check className="w-4 h-4" /> APPROVE DEPOSIT
                    </button>
                    <button
                      onClick={() => adminRejectDeposit(req.id)}
                      className="py-2 bg-red-950/80 hover:bg-red-900 text-red-400 font-extrabold text-xs uppercase rounded-xl border border-red-800 flex items-center justify-center gap-1"
                    >
                      <X className="w-4 h-4" /> REJECT
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PENDING WITHDRAWALS */}
      {activeAdminTab === 'withdraws' && (
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase text-white">Pending Withdrawal Payout Requests</h3>

          {pendingWithdraws.length === 0 ? (
            <div className="text-center py-8 text-zinc-500 text-xs bg-zinc-900/50 rounded-xl border border-zinc-800">
              No pending withdrawal requests.
            </div>
          ) : (
            <div className="space-y-2">
              {pendingWithdraws.map(req => (
                <div key={req.id} className="bg-[#0F0F12] border border-orange-500/40 p-3.5 rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-white text-sm block">{req.userName} ({req.userPhone})</strong>
                      <span className="text-[10px] text-zinc-400">{req.timestamp}</span>
                    </div>
                    <span className="text-lg font-black text-orange-400">₹{req.amount}</span>
                  </div>

                  <div className="p-2 bg-black rounded-xl font-mono text-xs text-orange-300 border border-zinc-800">
                    <span>Pay to UPI: <strong>{req.upiId || `${req.bankAccount} (${req.ifscCode})`}</strong></span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => adminApproveWithdraw(req.id)}
                      className="py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-xs uppercase rounded-xl flex items-center justify-center gap-1"
                    >
                      <Check className="w-4 h-4" /> MARK TRANSFERRED
                    </button>
                    <button
                      onClick={() => adminRejectWithdraw(req.id)}
                      className="py-2 bg-red-950/80 hover:bg-red-900 text-red-400 font-extrabold text-xs uppercase rounded-xl border border-red-800 flex items-center justify-center gap-1"
                    >
                      <X className="w-4 h-4" /> REJECT & REFUND
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PUSH BROADCAST */}
      {activeAdminTab === 'announcements' && (
        <form onSubmit={handleSendBroadcast} className="bg-[#0F0F12] border border-zinc-800 p-4 rounded-2xl space-y-3 text-xs">
          <h3 className="font-extrabold uppercase text-white flex items-center gap-1.5">
            <Bell className="w-4 h-4 text-orange-400" /> Send Push Notification Broadcast
          </h3>

          {broadcastSent && (
            <div className="p-2.5 bg-emerald-500/20 text-emerald-300 rounded-xl font-bold text-xs">
              Broadcast sent to all app users!
            </div>
          )}

          <div>
            <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Notification Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Mega Tournament Tonight 8 PM!"
              value={notifTitle}
              onChange={e => setNotifTitle(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Message Content</label>
            <textarea
              rows={3}
              required
              placeholder="Enter match update or wallet bonus offer details..."
              value={notifMsg}
              onChange={e => setNotifMsg(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs uppercase rounded-xl flex items-center justify-center gap-1.5 shadow"
          >
            <Send className="w-4 h-4" />
            BROADCAST TO ALL USERS
          </button>
        </form>
      )}

      {/* CREATE MATCH MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-[#0F0F12] border border-orange-500/40 rounded-2xl overflow-hidden shadow-2xl text-white max-h-[90vh] flex flex-col">
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between shrink-0">
              <h3 className="font-black text-sm uppercase">Create Custom Room Tournament</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 rounded bg-zinc-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-4 overflow-y-auto space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Tournament Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SQUAD BOOYAH SHOWDOWN #105"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Game Mode</label>
                  <select
                    value={gameMode}
                    onChange={e => setGameMode(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-2 text-white font-bold"
                  >
                    <option value="Solo">Solo</option>
                    <option value="Duo">Duo</option>
                    <option value="Squad">Squad</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Map</label>
                  <select
                    value={matchType}
                    onChange={e => setMatchType(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-2 text-white font-bold"
                  >
                    <option value="Bermuda">Bermuda</option>
                    <option value="Purgatory">Purgatory</option>
                    <option value="Kalahari">Kalahari</option>
                    <option value="Alpine">Alpine</option>
                    <option value="Nexterra">Nexterra</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Entry Fee (₹)</label>
                  <input
                    type="number"
                    value={entryFee}
                    onChange={e => setEntryFee(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-white font-bold text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Prize Pool (₹)</label>
                  <input
                    type="number"
                    value={prizePool}
                    onChange={e => setPrizePool(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-amber-400 font-bold text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Per Kill (₹)</label>
                  <input
                    type="number"
                    value={perKillPrize}
                    onChange={e => setPerKillPrize(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-2 text-red-400 font-bold text-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Date</label>
                  <input
                    type="text"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Time</label>
                  <input
                    type="text"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-extrabold text-xs uppercase rounded-xl shadow"
              >
                PUBLISH NEW TOURNAMENT
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
