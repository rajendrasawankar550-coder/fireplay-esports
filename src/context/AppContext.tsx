import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Tournament,
  WalletTransaction,
  DepositRequest,
  WithdrawRequest,
  NotificationItem,
  Banner,
  SupportTicket,
  UPIProvider,
} from '../types';
import {
  INITIAL_USER,
  INITIAL_TOURNAMENTS,
  INITIAL_BANNERS,
  INITIAL_TRANSACTIONS,
  INITIAL_DEPOSITS,
  INITIAL_WITHDRAWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_LEADERBOARD,
} from '../data/initialData';

interface AppContextType {
  user: UserProfile;
  tournaments: Tournament[];
  banners: Banner[];
  transactions: WalletTransaction[];
  depositRequests: DepositRequest[];
  withdrawRequests: WithdrawRequest[];
  notifications: NotificationItem[];
  supportTickets: SupportTicket[];
  leaderboard: typeof INITIAL_LEADERBOARD;
  isAdmin: boolean;
  activeTab: string;
  unreadCount: number;
  
  // Navigation & UI state
  setActiveTab: (tab: string) => void;
  toggleAdminMode: (override?: boolean) => void;
  updateUserProfile: (data: Partial<UserProfile>) => void;
  
  // Tournament Actions
  joinTournament: (tournamentId: string, slotNumber?: number) => { success: boolean; message: string };
  
  // Wallet Actions (₹ INR)
  submitDepositRequest: (amount: number, method: UPIProvider, utrNumber: string, proofNote?: string) => { success: boolean; message: string };
  submitWithdrawRequest: (amount: number, upiId?: string, bankAccount?: string, ifscCode?: string) => { success: boolean; message: string };
  
  // Support
  submitSupportTicket: (subject: string, category: any, message: string) => void;
  
  // Admin Actions
  adminApproveDeposit: (requestId: string) => void;
  adminRejectDeposit: (requestId: string) => void;
  adminApproveWithdraw: (requestId: string) => void;
  adminRejectWithdraw: (requestId: string) => void;
  adminUpdateRoom: (tournamentId: string, roomId: string, password: string) => void;
  adminCreateTournament: (newT: Omit<Tournament, 'id' | 'filledSlots' | 'joinedUserIds' | 'status'>) => void;
  adminDeleteTournament: (tournamentId: string) => void;
  adminBroadcastNotification: (title: string, message: string) => void;
  adminAddBanner: (title: string, subtitle: string, imageUrl: string, tag?: string) => void;
  
  // Utility
  markNotificationsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'fireplay_esports_app_data_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_user`);
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [tournaments, setTournaments] = useState<Tournament[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_tournaments`);
    return saved ? JSON.parse(saved) : INITIAL_TOURNAMENTS;
  });

  const [banners, setBanners] = useState<Banner[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_banners`);
    return saved ? JSON.parse(saved) : INITIAL_BANNERS;
  });

  const [transactions, setTransactions] = useState<WalletTransaction[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_txns`);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [depositRequests, setDepositRequests] = useState<DepositRequest[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_deposits`);
    return saved ? JSON.parse(saved) : INITIAL_DEPOSITS;
  });

  const [withdrawRequests, setWithdrawRequests] = useState<WithdrawRequest[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_withdraws`);
    return saved ? JSON.parse(saved) : INITIAL_WITHDRAWS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_notifs`);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('home');

  // Persistence side effects
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_user`, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_tournaments`, JSON.stringify(tournaments));
  }, [tournaments]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_txns`, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_deposits`, JSON.stringify(depositRequests));
  }, [depositRequests]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_withdraws`, JSON.stringify(withdrawRequests));
  }, [withdrawRequests]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_notifs`, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_banners`, JSON.stringify(banners));
  }, [banners]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const toggleAdminMode = (override?: boolean) => {
    setIsAdmin(prev => (override !== undefined ? override : !prev));
  };

  const updateUserProfile = (data: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const joinTournament = (tournamentId: string, slotNumber?: number) => {
    const target = tournaments.find(t => t.id === tournamentId);
    if (!target) return { success: false, message: 'Tournament not found' };

    if (target.joinedUserIds.includes(user.id)) {
      return { success: false, message: 'You have already joined this tournament!' };
    }

    if (target.filledSlots >= target.totalSlots) {
      return { success: false, message: 'Tournament slots are full!' };
    }

    const totalAvailableWallet = user.depositBalance + user.winningBalance + user.bonusBalance;
    if (totalAvailableWallet < target.entryFee) {
      return { success: false, message: `Insufficient balance! You need ₹${target.entryFee} to join.` };
    }

    // Deduct entry fee: prioritize Deposit -> Bonus -> Winning
    let feeRemaining = target.entryFee;
    let newDeposit = user.depositBalance;
    let newBonus = user.bonusBalance;
    let newWinning = user.winningBalance;

    if (newDeposit >= feeRemaining) {
      newDeposit -= feeRemaining;
      feeRemaining = 0;
    } else {
      feeRemaining -= newDeposit;
      newDeposit = 0;
    }

    if (feeRemaining > 0 && newBonus >= feeRemaining) {
      newBonus -= feeRemaining;
      feeRemaining = 0;
    } else if (feeRemaining > 0) {
      feeRemaining -= newBonus;
      newBonus = 0;
    }

    if (feeRemaining > 0) {
      newWinning -= feeRemaining;
      feeRemaining = 0;
    }

    // Update User
    setUser(prev => ({
      ...prev,
      depositBalance: newDeposit,
      bonusBalance: newBonus,
      winningBalance: newWinning,
      totalMatchesJoined: prev.totalMatchesJoined + 1,
    }));

    // Update Tournament
    setTournaments(prev =>
      prev.map(t => {
        if (t.id === tournamentId) {
          const slotMap = { ...(t.joinedSlotMap || {}) };
          if (slotNumber) {
            slotMap[user.id] = slotNumber;
          } else {
            slotMap[user.id] = t.filledSlots + 1;
          }

          return {
            ...t,
            filledSlots: t.filledSlots + 1,
            joinedUserIds: [...t.joinedUserIds, user.id],
            joinedSlotMap: slotMap,
          };
        }
        return t;
      })
    );

    // Add Transaction
    const newTxn: WalletTransaction = {
      id: `TXN_${Date.now().toString().slice(-6)}`,
      userId: user.id,
      userName: user.name,
      amount: target.entryFee,
      type: 'Tournament Entry',
      status: 'Completed',
      date: new Date().toLocaleString('en-IN', { hour12: true, dateStyle: 'short', timeStyle: 'short' }),
      description: `Entry Fee for ${target.title} (${target.gameMode})`,
    };
    setTransactions(prev => [newTxn, ...prev]);

    // Add Notification
    const newNotif: NotificationItem = {
      id: `n_${Date.now()}`,
      title: 'Tournament Registration Successful! 🎮',
      message: `You registered for ${target.title}. Custom room ID & Password will be displayed in My Tournaments 15m before start!`,
      timestamp: 'Just now',
      isRead: false,
      type: 'tournament',
      tournamentId: target.id,
    };
    setNotifications(prev => [newNotif, ...prev]);

    return { success: true, message: `Successfully registered for ${target.title}!` };
  };

  // Submit UPI / QR Deposit request (₹ INR)
  const submitDepositRequest = (amount: number, method: UPIProvider, utrNumber: string, proofNote?: string) => {
    if (amount < 10) {
      return { success: false, message: 'Minimum deposit amount is ₹10.' };
    }
    if (!utrNumber || utrNumber.trim().length < 6) {
      return { success: false, message: 'Please enter a valid 12-digit UPI UTR / Transaction Reference Number.' };
    }

    const newReq: DepositRequest = {
      id: `DEP_${Date.now().toString().slice(-5)}`,
      userId: user.id,
      userName: user.name,
      userPhone: user.phone,
      amount,
      method,
      utrNumber: utrNumber.trim(),
      status: 'Pending',
      timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      proofNote,
    };

    setDepositRequests(prev => [newReq, ...prev]);

    // Also record a pending transaction
    const newTxn: WalletTransaction = {
      id: newReq.id,
      userId: user.id,
      userName: user.name,
      amount,
      type: 'Deposit',
      status: 'Pending',
      paymentMethod: `${method} UPI`,
      utrNumber: utrNumber.trim(),
      date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      description: `Deposit via ${method} (UTR: ${utrNumber})`,
    };
    setTransactions(prev => [newTxn, ...prev]);

    return {
      success: true,
      message: `Deposit request of ₹${amount} submitted! Pending admin verification (usually takes 2-10 mins).`,
    };
  };

  // Submit Withdraw request (₹ INR)
  const submitWithdrawRequest = (amount: number, upiId?: string, bankAccount?: string, ifscCode?: string) => {
    if (amount < 50) {
      return { success: false, message: 'Minimum withdrawal amount is ₹50.' };
    }
    if (user.winningBalance < amount) {
      return { success: false, message: `Insufficient Winnings balance! You have ₹${user.winningBalance} in Winnings.` };
    }
    if (!upiId && !bankAccount) {
      return { success: false, message: 'Please provide either a valid UPI ID or Bank Details.' };
    }

    // Deduct immediately from winning balance
    setUser(prev => ({
      ...prev,
      winningBalance: prev.winningBalance - amount,
    }));

    const newReq: WithdrawRequest = {
      id: `WTH_${Date.now().toString().slice(-5)}`,
      userId: user.id,
      userName: user.name,
      userPhone: user.phone,
      amount,
      upiId,
      bankAccount,
      ifscCode,
      status: 'Pending',
      timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
    };

    setWithdrawRequests(prev => [newReq, ...prev]);

    const newTxn: WalletTransaction = {
      id: newReq.id,
      userId: user.id,
      userName: user.name,
      amount,
      type: 'Withdraw',
      status: 'Pending',
      upiId: upiId || `${bankAccount} (${ifscCode})`,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
      description: `Withdrawal request to ${upiId || bankAccount}`,
    };
    setTransactions(prev => [newTxn, ...prev]);

    return {
      success: true,
      message: `Withdrawal request of ₹${amount} submitted to ${upiId || bankAccount}. Admin will process payout via UPI.`,
    };
  };

  const submitSupportTicket = (subject: string, category: any, message: string) => {
    const newTicket: SupportTicket = {
      id: `TKT_${Date.now().toString().slice(-4)}`,
      userId: user.id,
      userName: user.name,
      subject,
      category,
      message,
      status: 'Open',
      timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }),
    };
    setSupportTickets(prev => [newTicket, ...prev]);
  };

  // ADMIN ACTIONS
  const adminApproveDeposit = (requestId: string) => {
    const target = depositRequests.find(r => r.id === requestId);
    if (!target) return;

    // Credit deposit balance to user
    if (target.userId === user.id) {
      setUser(prev => ({
        ...prev,
        depositBalance: prev.depositBalance + target.amount,
      }));
    }

    // Update request
    setDepositRequests(prev =>
      prev.map(r => (r.id === requestId ? { ...r, status: 'Approved' } : r))
    );

    // Update txn
    setTransactions(prev =>
      prev.map(t => (t.id === requestId ? { ...t, status: 'Completed' } : t))
    );

    // Send notification
    setNotifications(prev => [
      {
        id: `n_dep_${Date.now()}`,
        title: `Deposit Approved! ₹${target.amount} Credited`,
        message: `Your deposit request via UTR ${target.utrNumber} was verified and ₹${target.amount} is added to your deposit wallet.`,
        timestamp: 'Just now',
        isRead: false,
        type: 'wallet',
      },
      ...prev,
    ]);
  };

  const adminRejectDeposit = (requestId: string) => {
    setDepositRequests(prev =>
      prev.map(r => (r.id === requestId ? { ...r, status: 'Rejected' } : r))
    );
    setTransactions(prev =>
      prev.map(t => (t.id === requestId ? { ...t, status: 'Rejected' } : t))
    );
  };

  const adminApproveWithdraw = (requestId: string) => {
    setWithdrawRequests(prev =>
      prev.map(r => (r.id === requestId ? { ...r, status: 'Approved' } : r))
    );
    setTransactions(prev =>
      prev.map(t => (t.id === requestId ? { ...t, status: 'Completed' } : t))
    );

    const target = withdrawRequests.find(r => r.id === requestId);
    if (target) {
      setNotifications(prev => [
        {
          id: `n_wth_${Date.now()}`,
          title: `Withdrawal Successful! ₹${target.amount}`,
          message: `Your payout of ₹${target.amount} to UPI ID ${target.upiId || 'Bank'} has been transferred successfully!`,
          timestamp: 'Just now',
          isRead: false,
          type: 'wallet',
        },
        ...prev,
      ]);
    }
  };

  const adminRejectWithdraw = (requestId: string) => {
    const target = withdrawRequests.find(r => r.id === requestId);
    if (!target) return;

    // Refund winning balance if user is current user
    if (target.userId === user.id) {
      setUser(prev => ({
        ...prev,
        winningBalance: prev.winningBalance + target.amount,
      }));
    }

    setWithdrawRequests(prev =>
      prev.map(r => (r.id === requestId ? { ...r, status: 'Rejected' } : r))
    );
    setTransactions(prev =>
      prev.map(t => (t.id === requestId ? { ...t, status: 'Rejected' } : t))
    );
  };

  const adminUpdateRoom = (tournamentId: string, roomId: string, password: string) => {
    setTournaments(prev =>
      prev.map(t => (t.id === tournamentId ? { ...t, roomId, roomPassword: password } : t))
    );

    const target = tournaments.find(t => t.id === tournamentId);
    if (target) {
      setNotifications(prev => [
        {
          id: `n_room_${Date.now()}`,
          title: `Room Credentials Updated! 🔑`,
          message: `Room ID (${roomId}) & Password (${password}) published for ${target.title}. Join room now!`,
          timestamp: 'Just now',
          isRead: false,
          type: 'room',
          tournamentId,
        },
        ...prev,
      ]);
    }
  };

  const adminCreateTournament = (newT: Omit<Tournament, 'id' | 'filledSlots' | 'joinedUserIds' | 'status'>) => {
    const tournament: Tournament = {
      ...newT,
      id: `t_${Date.now()}`,
      filledSlots: 0,
      joinedUserIds: [],
      status: 'Upcoming',
    };
    setTournaments(prev => [tournament, ...prev]);
  };

  const adminDeleteTournament = (tournamentId: string) => {
    setTournaments(prev => prev.filter(t => t.id !== tournamentId));
  };

  const adminBroadcastNotification = (title: string, message: string) => {
    setNotifications(prev => [
      {
        id: `n_b_${Date.now()}`,
        title,
        message,
        timestamp: 'Just now',
        isRead: false,
        type: 'system',
      },
      ...prev,
    ]);
  };

  const adminAddBanner = (title: string, subtitle: string, imageUrl: string, tag?: string) => {
    const newBanner: Banner = {
      id: `b_${Date.now()}`,
      title,
      subtitle,
      imageUrl,
      tag: tag || 'ANNOUNCEMENT',
    };
    setBanners(prev => [newBanner, ...prev]);
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        tournaments,
        banners,
        transactions,
        depositRequests,
        withdrawRequests,
        notifications,
        supportTickets,
        leaderboard: INITIAL_LEADERBOARD,
        isAdmin,
        activeTab,
        unreadCount,
        setActiveTab,
        toggleAdminMode,
        updateUserProfile,
        joinTournament,
        submitDepositRequest,
        submitWithdrawRequest,
        submitSupportTicket,
        adminApproveDeposit,
        adminRejectDeposit,
        adminApproveWithdraw,
        adminRejectWithdraw,
        adminUpdateRoom,
        adminCreateTournament,
        adminDeleteTournament,
        adminBroadcastNotification,
        adminAddBanner,
        markNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
