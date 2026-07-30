import { Tournament, UserProfile, Banner, LeaderboardUser, WalletTransaction, DepositRequest, WithdrawRequest, NotificationItem } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_101',
  uid: 'FP-884920',
  name: 'Rahul Sharma',
  email: 'rahul.esports@gmail.com',
  phone: '+91 98765 43210',
  inGameName: 'R4HUL_FRAGGER',
  inGameId: '5492810482',
  photoUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
  depositBalance: 250, // ₹250
  winningBalance: 420, // ₹420
  bonusBalance: 50,   // ₹50
  referralCode: 'FIREPLAY99',
  totalMatchesJoined: 18,
  totalKills: 64,
  totalWinnings: 1850, // ₹1,850
  rank: 14,
  isAdmin: false,
};

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'b1',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000&auto=format&fit=crop&q=80',
    title: 'MEGA SQUAD SHOWDOWN',
    subtitle: 'Prize Pool ₹10,000 INR • Daily 8:00 PM',
    tag: 'FEATURED',
  },
  {
    id: 'b2',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000&auto=format&fit=crop&q=80',
    title: '100% DEPOSIT BONUS VIA PHONEPE',
    subtitle: 'Add ₹200 or more & get ₹50 Instant Bonus',
    tag: 'OFFER',
  },
  {
    id: 'b3',
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1000&auto=format&fit=crop&q=80',
    title: 'SOLO SURVIVOR CUP',
    subtitle: '₹15 Per Kill + ₹500 Winner Cash Prize',
    tag: 'SOLO',
  },
];

export const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: 't_1',
    title: 'NIGHT PRO DUO BATTLE',
    gameMode: 'Duo',
    matchType: 'Bermuda',
    entryFee: 30, // ₹30
    prizePool: 1200, // ₹1,200
    perKillPrize: 10, // ₹10
    firstPrize: 500,
    secondPrize: 300,
    thirdPrize: 150,
    date: 'Today',
    time: '08:30 PM IST',
    startTime: new Date(Date.now() + 3600000 * 2).toISOString(),
    totalSlots: 48,
    filledSlots: 38,
    joinedUserIds: ['usr_101', 'usr_102', 'usr_105'],
    roomId: 'FP-ROOM-8821',
    roomPassword: '7788',
    status: 'Upcoming',
    rules: [
      'No emulator players allowed. Strictly Mobile only.',
      'Hacking or teaming up will result in an immediate permanent ban.',
      'Room ID & Password will be shared 15 minutes before match start time.',
      'Take a screenshot of end game results with kill counts for instant payout verification.',
      'Join the custom room slot assigned to your squad.'
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 't_2',
    title: 'BERMUDA SQUAD WARRIORS',
    gameMode: 'Squad',
    matchType: 'Bermuda',
    entryFee: 50, // ₹50
    prizePool: 2500, // ₹2,500
    perKillPrize: 15, // ₹15
    firstPrize: 1200,
    secondPrize: 600,
    thirdPrize: 300,
    date: 'Today',
    time: '09:45 PM IST',
    startTime: new Date(Date.now() + 3600000 * 3.5).toISOString(),
    totalSlots: 48,
    filledSlots: 44,
    joinedUserIds: ['usr_103', 'usr_104'],
    status: 'Upcoming',
    rules: [
      'Mobile devices only.',
      'Must enter valid In-Game UID during registration.',
      'Do not share custom room password with non-registered players.',
      'Minimum Level 30 Account required to participate.'
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 't_3',
    title: 'MIDDAY SOLO KING',
    gameMode: 'Solo',
    matchType: 'Kalahari',
    entryFee: 20, // ₹20
    prizePool: 800, // ₹800
    perKillPrize: 8, // ₹8
    firstPrize: 350,
    secondPrize: 200,
    thirdPrize: 100,
    date: 'Live Now',
    time: '07:00 PM IST',
    startTime: new Date(Date.now() - 1800000).toISOString(),
    totalSlots: 48,
    filledSlots: 48,
    joinedUserIds: ['usr_101'],
    roomId: 'FP-LIVE-9002',
    roomPassword: '1122',
    status: 'Live',
    streamUrl: 'https://www.youtube.com',
    rules: [
      'Match is currently LIVE! Join custom room immediately.',
      'In-game spectator mode active for tournament referees.'
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 't_4',
    title: 'SUNDAY SUPREME SQUAD CUP',
    gameMode: 'Squad',
    matchType: 'Alpine',
    entryFee: 100, // ₹100
    prizePool: 5000, // ₹5,000
    perKillPrize: 25, // ₹25
    firstPrize: 2200,
    secondPrize: 1200,
    thirdPrize: 600,
    date: 'Tomorrow',
    time: '06:00 PM IST',
    startTime: new Date(Date.now() + 86400000).toISOString(),
    totalSlots: 48,
    filledSlots: 18,
    joinedUserIds: [],
    status: 'Upcoming',
    rules: [
      'High prize tournament with verified referee monitoring.',
      'Top 3 teams earn custom trophy badges in FirePlay leaderboard.'
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 't_5',
    title: 'PURGATORY SQUAD RUMBLE #104',
    gameMode: 'Squad',
    matchType: 'Purgatory',
    entryFee: 40,
    prizePool: 1800,
    perKillPrize: 12,
    firstPrize: 800,
    secondPrize: 400,
    thirdPrize: 200,
    date: 'Yesterday',
    time: '08:00 PM IST',
    startTime: new Date(Date.now() - 86400000).toISOString(),
    totalSlots: 48,
    filledSlots: 48,
    joinedUserIds: ['usr_101'],
    status: 'Completed',
    winners: [
      { rank: 1, userName: 'R4HUL_FRAGGER (Squad)', kills: 14, prize: 800 + (14 * 12) },
      { rank: 2, userName: 'Team Venom Gaming', kills: 9, prize: 400 + (9 * 12) },
      { rank: 3, userName: 'Alpha Predators', kills: 6, prize: 200 + (6 * 12) },
    ],
    rules: ['Match completed successfully. Rewards distributed.'],
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80',
  },
];

export const INITIAL_LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: 'Viper_Esports', uid: 'FP-100291', photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80', matchesPlayed: 142, kills: 512, wins: 48, earnings: 28450 },
  { rank: 2, name: 'Aman_GodLike', uid: 'FP-882319', photoUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80', matchesPlayed: 120, kills: 430, wins: 39, earnings: 22100 },
  { rank: 3, name: 'Dark_Phantom', uid: 'FP-773821', photoUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&auto=format&fit=crop&q=80', matchesPlayed: 98, kills: 388, wins: 31, earnings: 17800 },
  { rank: 4, name: 'Legend_Pawan', uid: 'FP-908123', photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=80', matchesPlayed: 85, kills: 290, wins: 22, earnings: 12400 },
  { rank: 5, name: 'Hydra_Rohan', uid: 'FP-448210', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80', matchesPlayed: 74, kills: 245, wins: 18, earnings: 9800 },
  { rank: 14, name: 'Rahul Sharma (You)', uid: 'FP-884920', photoUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=120&auto=format&fit=crop&q=80', matchesPlayed: 18, kills: 64, wins: 4, earnings: 1850 },
];

export const INITIAL_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'TXN_998101',
    userId: 'usr_101',
    userName: 'Rahul Sharma',
    amount: 200,
    type: 'Deposit',
    status: 'Completed',
    paymentMethod: 'PhonePe UPI',
    upiId: 'rahul@ybl',
    utrNumber: '420918237102',
    date: '2026-07-29 18:40',
    description: 'Deposit via PhonePe UPI App',
  },
  {
    id: 'TXN_998102',
    userId: 'usr_101',
    userName: 'Rahul Sharma',
    amount: 50,
    type: 'Referral Bonus',
    status: 'Completed',
    paymentMethod: 'FirePlay System',
    date: '2026-07-28 14:12',
    description: 'Referral bonus from Friend (FP-339281)',
  },
  {
    id: 'TXN_998103',
    userId: 'usr_101',
    userName: 'Rahul Sharma',
    amount: 30,
    type: 'Tournament Entry',
    status: 'Completed',
    date: '2026-07-30 10:15',
    description: 'Entry fee for Night Pro Duo Battle',
  },
  {
    id: 'TXN_998104',
    userId: 'usr_101',
    userName: 'Rahul Sharma',
    amount: 968,
    type: 'Tournament Winning',
    status: 'Completed',
    date: '2026-07-29 21:30',
    description: '1st Rank Prize & 14 Kills in Purgatory Squad Rumble #104',
  }
];

export const INITIAL_DEPOSITS: DepositRequest[] = [
  {
    id: 'DEP_1001',
    userId: 'usr_202',
    userName: 'Vikram Singh',
    userPhone: '+91 98234 11223',
    amount: 500,
    method: 'PhonePe',
    utrNumber: '420988172635',
    status: 'Pending',
    timestamp: '2026-07-30 11:05 AM',
    proofNote: 'Paid via PhonePe QR code',
  },
  {
    id: 'DEP_1002',
    userId: 'usr_203',
    userName: 'Anish Verma',
    userPhone: '+91 91234 55667',
    amount: 200,
    method: 'Google Pay',
    utrNumber: '420977261544',
    status: 'Pending',
    timestamp: '2026-07-30 10:48 AM',
  }
];

export const INITIAL_WITHDRAWS: WithdrawRequest[] = [
  {
    id: 'WTH_2001',
    userId: 'usr_101',
    userName: 'Rahul Sharma',
    userPhone: '+91 98765 43210',
    amount: 300,
    upiId: 'rahul@ybl',
    status: 'Pending',
    timestamp: '2026-07-30 09:30 AM',
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n_1',
    title: 'Room Credentials Available!',
    message: 'Room ID & Password for Night Pro Duo Battle is now updated! Check My Tournaments tab.',
    timestamp: '10 Mins ago',
    isRead: false,
    type: 'room',
    tournamentId: 't_1',
  },
  {
    id: 'n_2',
    title: 'Deposit Received ₹200',
    message: 'Your wallet has been credited with ₹200 via PhonePe UPI transfer.',
    timestamp: 'Yesterday',
    isRead: true,
    type: 'wallet',
  },
  {
    id: 'n_3',
    title: '₹968 Winnings Credited!',
    message: 'Congratulations! You won 1st Place & 14 Kills in Purgatory Squad Rumble #104.',
    timestamp: 'Yesterday',
    isRead: true,
    type: 'wallet',
  }
];
