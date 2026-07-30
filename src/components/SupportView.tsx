import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, MessageCircle, Send, CheckCircle2, ChevronDown, ChevronUp, ShieldQuestion } from 'lucide-react';

export const SupportView: React.FC = () => {
  const { submitSupportTicket } = useApp();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<'Wallet/Deposit' | 'Match Issue' | 'Room Password' | 'Other'>('Wallet/Deposit');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How do I get Room ID and Password for my registered tournament?',
      a: 'Room ID & Password will be published under the "My Matches" tab exactly 15 minutes before the scheduled match start time. You will also receive a push notification!'
    },
    {
      q: 'How fast are UPI Deposits credited to my FirePlay Wallet?',
      a: 'Most UPI deposits via PhonePe, Google Pay, Paytm, or QR scan are approved automatically within 2 to 5 minutes after submitting your 12-digit UTR reference number.'
    },
    {
      q: 'What is the minimum withdrawal limit and payout processing time?',
      a: 'The minimum withdrawal is ₹50 from your Winnings balance. Payouts are transferred directly to your UPI ID within 15 minutes.'
    },
    {
      q: 'What happens if a custom room match is cancelled by referees?',
      a: 'If a match is cancelled due to server issues or updates, 100% of your entry fee is automatically refunded back to your wallet balance instantly.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;
    submitSupportTicket(subject, category, message);
    setSubmitted(true);
    setSubject('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Title Header */}
      <div className="bg-gradient-to-r from-blue-600/30 via-indigo-600/20 to-purple-600/30 border border-blue-500/30 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center shadow-lg shadow-blue-600/30">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black uppercase text-white tracking-tight">Help & Support Desk</h2>
            <p className="text-xs text-zinc-300">24/7 Dedicated Support for Players</p>
          </div>
        </div>
      </div>

      {/* WhatsApp Direct Support Button */}
      <a
        href="https://wa.me/919876543210?text=Hi%20FirePlay%20Support,%20I%20need%20help%20with%20my%20tournament"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full p-4 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold rounded-2xl flex items-center justify-between transition-all shadow-lg shadow-emerald-600/20 group"
      >
        <div className="flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-black fill-current group-hover:scale-110 transition-transform" />
          <div className="text-left">
            <span className="text-sm font-black uppercase block">Chat on WhatsApp (Instant)</span>
            <span className="text-[10px] font-semibold text-emerald-950">Average response time: &lt; 2 mins</span>
          </div>
        </div>
        <span className="px-3 py-1 bg-black text-emerald-400 text-xs font-black rounded-xl uppercase">
          OPEN CHAT
        </span>
      </a>

      {/* FAQs Section */}
      <div className="space-y-2">
        <h3 className="text-xs font-extrabold uppercase text-zinc-400 px-1 flex items-center gap-1.5">
          <ShieldQuestion className="w-4 h-4 text-orange-400" /> Frequently Asked Questions
        </h3>

        <div className="space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-zinc-900/90 border border-zinc-800 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-3 text-left font-bold text-xs text-white flex items-center justify-between gap-2"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-orange-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="p-3 pt-0 text-xs text-zinc-400 border-t border-zinc-800/60 leading-relaxed bg-black/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Ticket Submission Form */}
      <div className="bg-[#0F0F12] border border-zinc-800 p-4 rounded-2xl space-y-3">
        <h3 className="text-xs font-extrabold uppercase text-white">Report an Issue / Submit Ticket</h3>

        {submitted && (
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            Support ticket submitted! Referees will review your request shortly.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Issue Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as any)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white font-medium focus:outline-none focus:border-orange-500"
            >
              <option value="Wallet/Deposit">Wallet / UPI Deposit Issue</option>
              <option value="Match Issue">Custom Room Match Issue</option>
              <option value="Room Password">Room Password Missing</option>
              <option value="Other">Other Query</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Subject</label>
            <input
              type="text"
              required
              placeholder="e.g. Deposit UTR not verified"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Detailed Description</label>
            <textarea
              rows={3}
              required
              placeholder="Provide match title, UTR number, or player UID..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs uppercase rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md"
          >
            <Send className="w-3.5 h-3.5" />
            SUBMIT SUPPORT TICKET
          </button>
        </form>
      </div>
    </div>
  );
};
