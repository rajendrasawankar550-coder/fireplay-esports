export type GameMode = 'Solo' | 'Duo' | 'Squad';
export type MatchType = 'Bermuda' | 'Purgatory' | 'Kalahari' | 'Alpine' | 'Nexterra' | 'Custom Map';
export type TournamentStatus = 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';

export interface Tournament {
  id: string;
  title: string;
  gameMode: GameMode;
  matchType: MatchType;
  entryFee: number; // in INR ₹
  prizePool: number; // in INR ₹
  perKillPrize: number; // in INR ₹
  firstPrize: number; // in INR ₹
  secondPrize: number; // in INR ₹
  thirdPrize: number; // in INR ₹
  startTime: string; // ISO or formatted date string
  date: string;
  time: string;
  totalSlots: number;
  filledSlots: number;
  joinedUserIds: string[];
  joinedSlotMap?: Record<string, number>; // userId -> slot number
  roomId?: string;
  roomPassword?: string;
  status: TournamentStatus;
  rules: string[];
  bannerUrl: string;
  streamUrl?: string;
  winners?: { rank: number; userName: string; kills: number; prize: number }[];
}

export interface UserProfile {
  id: string;
  uid: string; // e.g., FP-982341
  name: string;
  email: string;
  phone: string;
  inGameName: string;
  inGameId: string;
  photoUrl: string;
  depositBalance: number; // ₹
  winningBalance: number; // ₹
  bonusBalance: number; // ₹
  referralCode: string;
  referredBy?: string;
  totalMatchesJoined: number;
  totalKills: number;
  totalWinnings: number; // ₹
  rank: number;
  isAdmin?: boolean;
}

export type TransactionType = 'Deposit' | 'Withdraw' | 'Tournament Entry' | 'Tournament Winning' | 'Referral Bonus' | 'Refund';
export type TransactionStatus = 'Pending' | 'Completed' | 'Failed' | 'Rejected';
export type UPIProvider = 'PhonePe' | 'Google Pay' | 'Paytm' | 'BHIM UPI' | 'Cred' | 'Direct QR';

export interface WalletTransaction {
  id: string;
  userId: string;
  userName: string;
  amount: number; // in ₹
  type: TransactionType;
  status: TransactionStatus;
  paymentMethod?: string; // e.g. PhonePe UPI, GPay, Bank
  upiId?: string;
  utrNumber?: string;
  date: string;
  description: string;
  referenceId?: string;
}

export interface DepositRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  amount: number;
  method: UPIProvider;
  utrNumber: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  timestamp: string;
  proofNote?: string;
}

export interface WithdrawRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  amount: number;
  upiId?: string;
  bankAccount?: string;
  ifscCode?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'tournament' | 'wallet' | 'system' | 'room';
  tournamentId?: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  uid: string;
  photoUrl: string;
  matchesPlayed: number;
  kills: number;
  wins: number;
  earnings: number; // in ₹
}

export interface Banner {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  actionUrl?: string;
  tag?: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  timestamp: string;
  category: 'Wallet/Deposit' | 'Match Issue' | 'Room Password' | 'Other';
}
