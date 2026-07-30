import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UPIProvider } from '../types';
import { X, Wallet, ArrowDownRight, ArrowUpRight, CheckCircle2, QrCode, AlertCircle, Copy, Check, Clock, Sparkles } from 'lucide-react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose }) => {
  const { user, transactions, submitDepositRequest, submitWithdrawRequest } = useApp();

  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'history'>('deposit');
  
  // Deposit state
  const [depositAmount, setDepositAmount] = useState<number>(200);
  const [selectedMethod, setSelectedMethod] = useState<UPIProvider>('PhonePe');
  const [utrNumber, setUtrNumber] = useState<string>('');
  const [proofNote, setProofNote] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [depositMsg, setDepositMsg] = useState<{ success?: boolean; text?: string } | null>(null);

  // Withdraw state
  const [withdrawAmount, setWithdrawAmount] = useState<number>(200);
  const [upiId, setUpiId] = useState<string>(user.phone ? `${user.phone.replace(/\D/g, '')}@ybl` : '');
  const [bankAccount, setBankAccount] = useState<string>('');
  const [ifscCode, setIfscCode] = useState<string>('');
  const [withdrawMsg, setWithdrawMsg] = useState<{ success?: boolean; text?: string } | null>(null);

  // Filter history
  const [historyFilter, setHistoryFilter] = useState<string>('all');

  if (!isOpen) return null;

  const totalBalance = user.depositBalance + user.winningBalance + user.bonusBalance;
  const adminUPI = 'fireplayesports@ybl';

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(adminUPI);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDepositMsg(null);
    const res = submitDepositRequest(depositAmount, selectedMethod, utrNumber, proofNote);
    setDepositMsg({ success: res.success, text: res.message });
    if (res.success) {
      setUtrNumber('');
      setProofNote('');
    }
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawMsg(null);
    const res = submitWithdrawRequest(withdrawAmount, upiId, bankAccount, ifscCode);
    setWithdrawMsg({ success: res.success, text: res.message });
  };

  const filteredTxns = transactions.filter(t => {
    if (historyFilter === 'deposit') return t.type === 'Deposit';
    if (historyFilter === 'withdraw') return t.type === 'Withdraw';
    if (historyFilter === 'tournament') return t.type === 'Tournament Entry' || t.type === 'Tournament Winning';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0F0F12] border border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl text-white max-h-[92vh] flex flex-col">
        {/* Top Header */}
        <div className="p-4 bg-gradient-to-r from-zinc-900 via-[#18181B] to-zinc-900 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-[#0F0F12] rounded-[10px] flex items-center justify-center">
                <Wallet className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white tracking-tight uppercase">FirePlay Wallet (₹)</h3>
              <p className="text-[10px] text-zinc-400">Instant UPI Deposits & Fast Payouts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Balance Breakdown Cards */}
        <div className="p-4 bg-zinc-900/80 border-b border-zinc-800 shrink-0 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-semibold text-zinc-400">Total Balance</span>
              <div className="text-2xl font-black text-amber-400 tracking-tight">₹{totalBalance}</div>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold border border-emerald-500/30">
              <Sparkles className="w-3 h-3" />
              Instant UPI Verified
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-[#0F0F12] p-2 rounded-xl border border-zinc-800">
              <span className="text-[9px] uppercase font-medium text-zinc-400">Deposit</span>
              <span className="block font-bold text-white mt-0.5">₹{user.depositBalance}</span>
            </div>
            <div className="bg-[#0F0F12] p-2 rounded-xl border border-amber-500/30">
              <span className="text-[9px] uppercase font-medium text-amber-400">Winnings</span>
              <span className="block font-extrabold text-amber-400 mt-0.5">₹{user.winningBalance}</span>
            </div>
            <div className="bg-[#0F0F12] p-2 rounded-xl border border-zinc-800">
              <span className="text-[9px] uppercase font-medium text-zinc-400">Bonus</span>
              <span className="block font-bold text-zinc-300 mt-0.5">₹{user.bonusBalance}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 border-b border-zinc-800 bg-zinc-950 text-xs font-bold shrink-0">
          <button
            onClick={() => setActiveTab('deposit')}
            className={`py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'deposit' ? 'border-amber-500 text-amber-400 bg-amber-500/10' : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <ArrowDownRight className="w-4 h-4 text-emerald-400" />
            Deposit ₹
          </button>
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'withdraw' ? 'border-amber-500 text-amber-400 bg-amber-500/10' : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4 text-orange-400" />
            Withdraw ₹
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 text-center border-b-2 transition-colors ${
              activeTab === 'history' ? 'border-amber-500 text-amber-400 bg-amber-500/10' : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            History
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {/* DEPOSIT TAB */}
          {activeTab === 'deposit' && (
            <form onSubmit={handleDepositSubmit} className="space-y-4">
              {depositMsg && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                    depositMsg.success
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-red-500/20 text-red-300 border border-red-500/40'
                  }`}
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{depositMsg.text}</span>
                </div>
              )}

              {/* Step 1: Select Deposit Amount */}
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold uppercase text-amber-400">Step 1: Select Deposit Amount (₹)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[100, 200, 500, 1000].map(amt => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setDepositAmount(amt)}
                      className={`py-2 rounded-xl text-xs font-extrabold transition-all ${
                        depositAmount === amt
                          ? 'bg-amber-500 text-black shadow-md shadow-amber-500/30'
                          : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="10"
                  value={depositAmount}
                  onChange={e => setDepositAmount(Number(e.target.value))}
                  placeholder="Custom Amount ₹"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-amber-500 mt-2"
                />
              </div>

              {/* Step 2: Choose Payment Method / UPI App */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase text-amber-400">Step 2: Choose Payment App</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: 'PhonePe', color: 'border-purple-500/40 bg-purple-950/20 text-purple-300' },
                    { name: 'Google Pay', color: 'border-blue-500/40 bg-blue-950/20 text-blue-300' },
                    { name: 'Paytm', color: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300' },
                    { name: 'BHIM UPI', color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300' },
                    { name: 'Cred', color: 'border-amber-500/40 bg-amber-950/20 text-amber-300' },
                    { name: 'Direct QR', color: 'border-orange-500/40 bg-orange-950/20 text-orange-300' },
                  ].map(method => (
                    <button
                      key={method.name}
                      type="button"
                      onClick={() => setSelectedMethod(method.name as UPIProvider)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center text-center ${
                        selectedMethod === method.name
                          ? `${method.color} border-2 shadow-lg scale-102`
                          : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span>{method.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* UPI ID / QR Box */}
              <div className="bg-zinc-900/90 p-3 rounded-xl border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 font-medium">Merchant UPI ID:</span>
                  <div className="flex items-center gap-1.5 font-mono font-bold text-amber-400">
                    <span>{adminUPI}</span>
                    <button
                      type="button"
                      onClick={handleCopyUPI}
                      className="p-1 hover:bg-zinc-800 rounded text-zinc-300 hover:text-white"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="p-2 bg-black/60 rounded-lg text-[11px] text-zinc-400 flex items-center gap-2 border border-zinc-800">
                  <QrCode className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Open your {selectedMethod} app, send ₹{depositAmount} to <strong>{adminUPI}</strong> and enter the 12-digit UTR/Ref No. below!</span>
                </div>
              </div>

              {/* Step 3: Enter 12-Digit UTR */}
              <div className="space-y-1">
                <label className="text-xs font-extrabold uppercase text-amber-400">Step 3: Enter 12-Digit UPI UTR / Transaction Ref No.</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 420918237102"
                  value={utrNumber}
                  onChange={e => setUtrNumber(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
                />
                <p className="text-[10px] text-zinc-500">Find UTR in your PhonePe / GPay transaction history details screen.</p>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-amber-500/20"
              >
                SUBMIT DEPOSIT REQUEST (₹{depositAmount})
              </button>
            </form>
          )}

          {/* WITHDRAW TAB */}
          {activeTab === 'withdraw' && (
            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              {withdrawMsg && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                    withdrawMsg.success
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-red-500/20 text-red-300 border border-red-500/40'
                  }`}
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{withdrawMsg.text}</span>
                </div>
              )}

              <div className="bg-amber-950/20 border border-amber-500/30 p-3 rounded-xl text-xs text-amber-300 space-y-1">
                <div className="font-extrabold flex items-center justify-between">
                  <span>Available Winnings Balance:</span>
                  <span className="text-base text-amber-400">₹{user.winningBalance}</span>
                </div>
                <p className="text-[10px] text-zinc-400">
                  Minimum withdrawal amount is ₹50. Payouts processed directly to your UPI ID or Bank Account within 15 minutes!
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold uppercase text-amber-400">Withdrawal Amount (₹)</label>
                <input
                  type="number"
                  min="50"
                  max={user.winningBalance}
                  value={withdrawAmount}
                  onChange={e => setWithdrawAmount(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-extrabold uppercase text-amber-400">Your UPI ID (PhonePe / GPay / Paytm)</label>
                <input
                  type="text"
                  placeholder="e.g., 9876543210@ybl or username@upi"
                  value={upiId}
                  onChange={e => setUpiId(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-zinc-800"></div>
                <span className="flex-shrink mx-2 text-[10px] font-bold text-zinc-500 uppercase">OR Bank Transfer</span>
                <div className="flex-grow border-t border-zinc-800"></div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400">Bank Account No.</label>
                  <input
                    type="text"
                    placeholder="Account Number"
                    value={bankAccount}
                    onChange={e => setBankAccount(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-400">IFSC Code</label>
                  <input
                    type="text"
                    placeholder="e.g., SBIN0001234"
                    value={ifscCode}
                    onChange={e => setIfscCode(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white uppercase focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={user.winningBalance < withdrawAmount || withdrawAmount < 50}
                className={`w-full py-3 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg ${
                  user.winningBalance >= withdrawAmount && withdrawAmount >= 50
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-black shadow-orange-500/20'
                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                }`}
              >
                REQUEST WITHDRAWAL (₹{withdrawAmount})
              </button>
            </form>
          )}

          {/* HISTORY TAB */}
          {activeTab === 'history' && (
            <div className="space-y-3">
              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-bold">
                {[
                  { id: 'all', label: 'All Txns' },
                  { id: 'deposit', label: 'Deposits' },
                  { id: 'withdraw', label: 'Withdrawals' },
                  { id: 'tournament', label: 'Matches' },
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setHistoryFilter(f.id)}
                    className={`px-2.5 py-1 rounded-full border transition-all shrink-0 ${
                      historyFilter === f.id
                        ? 'bg-amber-500 text-black border-amber-400 font-extrabold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {filteredTxns.length === 0 ? (
                <div className="text-center py-8 text-zinc-500 text-xs">
                  No transactions found.
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredTxns.map(t => {
                    const isCredit = t.type === 'Deposit' || t.type === 'Tournament Winning' || t.type === 'Referral Bonus';
                    return (
                      <div
                        key={t.id}
                        className="p-3 bg-zinc-900/90 rounded-xl border border-zinc-800/80 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isCredit ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {isCredit ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </div>
                          <div>
                            <span className="font-extrabold text-white block">{t.description}</span>
                            <span className="text-[10px] text-zinc-500 flex items-center gap-1 mt-0.5">
                              <Clock className="w-3 h-3" />
                              {t.date}
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className={`font-black text-sm block ${isCredit ? 'text-emerald-400' : 'text-zinc-200'}`}>
                            {isCredit ? '+' : '-'}₹{t.amount}
                          </span>
                          <span
                            className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                              t.status === 'Completed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : t.status === 'Pending'
                                ? 'bg-amber-500/20 text-amber-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {t.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
