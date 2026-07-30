import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { BannerSlider } from './components/BannerSlider';
import { TournamentCard } from './components/TournamentCard';
import { TournamentDetailModal } from './components/TournamentDetailModal';
import { WalletModal } from './components/WalletModal';
import { MyTournamentsView } from './components/MyTournamentsView';
import { LeaderboardView } from './components/LeaderboardView';
import { ReferralView } from './components/ReferralView';
import { SupportView } from './components/SupportView';
import { NotificationsModal } from './components/NotificationsModal';
import { AuthModal } from './components/AuthModal';
import { ProfileView } from './components/ProfileView';
import { AdminPanel } from './components/AdminPanel';
import { Tournament, GameMode, TournamentStatus } from './types';
import { Search, Flame, Filter, Play, Trophy, Users, ShieldAlert, Sparkles } from 'lucide-react';

function MainAppContent() {
  const { tournaments, activeTab, setActiveTab, isAdmin } = useApp();

  // Selected tournament for detail view
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);

  // Modals state
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isNotifsOpen, setIsNotifsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Filters for Home screen
  const [selectedModeFilter, setSelectedModeFilter] = useState<string>('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter tournaments
  const filteredTournaments = tournaments.filter(t => {
    if (selectedModeFilter !== 'All' && t.gameMode !== selectedModeFilter) return false;
    if (selectedStatusFilter !== 'All' && t.status !== selectedStatusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.matchType.toLowerCase().includes(q) ||
        t.gameMode.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 font-sans antialiased selection:bg-orange-500 selection:text-black">
      {/* Top Header */}
      <Header
        onOpenWallet={() => setIsWalletOpen(true)}
        onOpenNotifications={() => setIsNotifsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto px-3 sm:px-4 py-4">
        {/* Render Admin Panel if Admin Mode enabled */}
        {isAdmin ? (
          <AdminPanel />
        ) : (
          <>
            {/* HOME VIEW */}
            {activeTab === 'home' && (
              <div className="space-y-4 pb-20">
                {/* Banner Carousel */}
                <BannerSlider />

                {/* Search & Filter Controls */}
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search tournament title or map (Bermuda, Solo, Squad)..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full bg-[#0F0F12] border border-zinc-800 rounded-2xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500 shadow-inner"
                    />
                  </div>

                  {/* Mode Filters (All, Solo, Duo, Squad) */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-extrabold scrollbar-none">
                    {['All', 'Solo', 'Duo', 'Squad'].map(mode => (
                      <button
                        key={mode}
                        onClick={() => setSelectedModeFilter(mode)}
                        className={`px-3.5 py-1.5 rounded-xl border transition-all shrink-0 ${
                          selectedModeFilter === mode
                            ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-orange-500 shadow-md shadow-orange-600/20'
                            : 'bg-[#0F0F12] text-zinc-400 border-zinc-800/80 hover:text-white'
                        }`}
                      >
                        {mode === 'All' ? 'ALL MODES' : mode.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  {/* Status Tabs (All, Upcoming, Live, Completed) */}
                  <div className="flex items-center justify-between border-b border-zinc-800/80 text-xs font-bold pt-1">
                    {[
                      { id: 'All', label: 'All Matches' },
                      { id: 'Upcoming', label: 'Upcoming' },
                      { id: 'Live', label: 'Live' },
                      { id: 'Completed', label: 'Completed' },
                    ].map(st => (
                      <button
                        key={st.id}
                        onClick={() => setSelectedStatusFilter(st.id)}
                        className={`py-2 px-2 border-b-2 transition-all ${
                          selectedStatusFilter === st.id
                            ? 'border-orange-500 text-orange-400 font-extrabold'
                            : 'border-transparent text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tournaments Grid */}
                {filteredTournaments.length === 0 ? (
                  <div className="text-center py-12 bg-[#0F0F12] rounded-2xl border border-zinc-800 space-y-2 p-4">
                    <Flame className="w-8 h-8 text-zinc-600 mx-auto" />
                    <h3 className="text-sm font-bold text-zinc-300">No tournaments found</h3>
                    <p className="text-xs text-zinc-500">Try adjusting your filters or search term.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {filteredTournaments.map(t => (
                      <TournamentCard
                        key={t.id}
                        tournament={t}
                        onSelect={tournament => setSelectedTournament(tournament)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MY TOURNAMENTS VIEW */}
            {activeTab === 'my_tournaments' && (
              <MyTournamentsView
                onOpenDetail={t => setSelectedTournament(t)}
              />
            )}

            {/* WALLET TAB IN VIEW */}
            {activeTab === 'wallet' && (
              <div className="pb-20">
                <button
                  onClick={() => setIsWalletOpen(true)}
                  className="w-full p-4 bg-gradient-to-r from-amber-600 to-orange-600 text-black font-extrabold rounded-2xl text-sm uppercase tracking-wider mb-4 shadow-lg shadow-amber-500/20"
                >
                  OPEN WALLET HUB (INSTANT DEPOSIT & WITHDRAW)
                </button>
                <WalletModal
                  isOpen={true}
                  onClose={() => setActiveTab('home')}
                />
              </div>
            )}

            {/* LEADERBOARD VIEW */}
            {activeTab === 'leaderboard' && <LeaderboardView />}

            {/* REFERRAL VIEW */}
            {activeTab === 'referral' && <ReferralView />}

            {/* SUPPORT VIEW */}
            {activeTab === 'support' && <SupportView />}

            {/* PROFILE VIEW */}
            {activeTab === 'profile' && (
              <ProfileView
                onOpenWallet={() => setIsWalletOpen(true)}
                onOpenAuth={() => setIsAuthOpen(true)}
              />
            )}
          </>
        )}
      </main>

      {/* Modals */}
      <TournamentDetailModal
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
        onOpenWallet={() => setIsWalletOpen(true)}
      />

      <WalletModal
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
      />

      <NotificationsModal
        isOpen={isNotifsOpen}
        onClose={() => setIsNotifsOpen(false)}
        onSelectTournament={tId => {
          const t = tournaments.find(x => x.id === tId);
          if (t) setSelectedTournament(t);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* Sticky Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
