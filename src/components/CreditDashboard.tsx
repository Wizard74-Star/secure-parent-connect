import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { Coins, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Gift, Calendar, Star, Users, Award } from 'lucide-react';

export default function CreditDashboard() {
  const { credits, transactions } = useApp();

  const totalEarned = transactions.filter(t => t.type === 'earned').reduce((sum, t) => sum + t.amount, 0);
  const totalSpent = transactions.filter(t => t.type === 'spent').reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const earningRules = [
    { icon: <Gift className="w-5 h-5" />, action: 'Welcome Bonus', credits: '+50', desc: 'One-time bonus for new members' },
    { icon: <Calendar className="w-5 h-5" />, action: 'Host a Playdate', credits: '+10', desc: 'Earn credits for hosting' },
    { icon: <Users className="w-5 h-5" />, action: 'Attend a Playdate', credits: '+15', desc: 'Earn credits for participating' },
    { icon: <Star className="w-5 h-5" />, action: 'Receive 5-Star Review', credits: '+25', desc: 'Get rewarded for great hosting' },
    { icon: <Award className="w-5 h-5" />, action: 'Monthly Active Bonus', credits: '+30', desc: 'Stay active each month' },
    { icon: <TrendingUp className="w-5 h-5" />, action: 'Refer a Friend', credits: '+20', desc: 'Invite parents to join' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 font-[Poppins]">Credit Dashboard</h1>
        <p className="text-gray-500 mt-1">Track your community credits and transaction history</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-blue-200 text-sm font-medium">Available Balance</span>
            <Coins className="w-5 h-5 text-blue-200" />
          </div>
          <p className="text-4xl font-bold font-[Poppins]">{credits}</p>
          <p className="text-blue-200 text-sm mt-1">credits</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm font-medium">Total Earned</span>
            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 font-[Poppins]">{totalEarned}</p>
          <p className="text-emerald-600 text-sm mt-1 font-medium">All time earnings</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-500 text-sm font-medium">Total Spent</span>
            <div className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center">
              <ArrowDownRight className="w-4 h-4 text-rose-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 font-[Poppins]">{totalSpent}</p>
          <p className="text-rose-600 text-sm mt-1 font-medium">All time spending</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transaction History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">Transaction History</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {transactions.map(tx => (
                <div key={tx.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      tx.type === 'earned' ? 'bg-emerald-100' : 'bg-rose-100'
                    }`}>
                      {tx.type === 'earned' ? (
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-rose-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{tx.description}</p>
                      <p className="text-xs text-gray-400">{formatDate(tx.created_at)}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-sm ${tx.type === 'earned' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {tx.type === 'earned' ? '+' : ''}{tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Earning Rules */}
        <div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">How to Earn Credits</h2>
            </div>
            <div className="p-4 space-y-3">
              {earningRules.map((rule, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                    {rule.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900 text-sm">{rule.action}</p>
                      <span className="text-emerald-600 font-bold text-sm">{rule.credits}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{rule.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spending Rules */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-6">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">Spending Credits</h2>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3 p-3 bg-rose-50 rounded-xl">
                <div className="w-9 h-9 bg-rose-100 rounded-lg flex items-center justify-center text-rose-600 flex-shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900 text-sm">RSVP to Playdate</p>
                    <span className="text-rose-600 font-bold text-sm">-5</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Reserve your spot</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-rose-50 rounded-xl">
                <div className="w-9 h-9 bg-rose-100 rounded-lg flex items-center justify-center text-rose-600 flex-shrink-0">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900 text-sm">Featured Listing</p>
                    <span className="text-rose-600 font-bold text-sm">-15</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Boost your playdate visibility</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
