import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  Gift,
  Award,
  CheckCircle2,
  AlertTriangle,
  History,
  Tag,
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { AvailableRewardItem, RewardTransaction } from '../../types';

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RewardsModal: React.FC<RewardsModalProps> = ({ isOpen, onClose }) => {
  const { user, refreshUser } = useAuth();
  const [catalog, setCatalog] = useState<AvailableRewardItem[]>([]);
  const [history, setHistory] = useState<RewardTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [redeemingId, setRedeemingId] = useState<string | null>(null);
  const [redeemedCode, setRedeemedCode] = useState<{ title: string; code: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'catalog' | 'ledger'>('catalog');

  const loadData = async () => {
    setLoading(true);
    try {
      const summary = await api.getRewardSummary();
      setCatalog(summary.availableCatalog);
      setHistory(summary.history);
    } catch (e: any) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
      setRedeemedCode(null);
      setErrorMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleRedeem = async (item: AvailableRewardItem) => {
    if (!user || user.rewardPoints < item.pointsRequired) {
      setErrorMsg(`You need at least ${item.pointsRequired} Eco Points to redeem this item.`);
      return;
    }

    setRedeemingId(item.id);
    setErrorMsg(null);

    try {
      const result = await api.redeemReward(item.id);
      setRedeemedCode({ title: item.title, code: result.voucherCode });
      await refreshUser();
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to redeem reward.');
    } finally {
      setRedeemingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50">
      <div
        id="citizen-rewards-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">Eco Rewards & Municipal Incentives</h3>
              <p className="text-xs text-emerald-200 mt-0.5">
                Civic incentives for responsible solid waste reporting and verified segregation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Points Card */}
        <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Citizen Balance
            </span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-2xl font-bold font-mono text-emerald-950">{user?.rewardPoints || 0}</span>
              <span className="text-xs font-semibold text-emerald-800">Eco Points</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-slate-600">10 base points · 10 recyclable bonus</p>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="px-6 border-b border-slate-200 flex gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`py-3 border-b-2 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'catalog'
                ? 'border-emerald-800 text-emerald-900 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700 font-medium'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span>Redeemable Incentives</span>
          </button>
          <button
            onClick={() => setActiveTab('ledger')}
            className={`py-3 border-b-2 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'ledger'
                ? 'border-emerald-800 text-emerald-900 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700 font-medium'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Ledger History</span>
          </button>
        </div>

        {/* Alert Notifications */}
        {redeemedCode && (
          <div className="mx-6 mt-4 pb-4 border-b border-slate-200 text-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-950 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Voucher Successfully Issued: {redeemedCode.title}</span>
            </div>
            <p className="text-slate-600 text-[11px]">
              Present this official digital redemption token at your Ward Sanitation Office or partner desk:
            </p>
            <div className="font-mono font-bold text-sm text-emerald-950 tracking-wider">
              {redeemedCode.code}
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {loading ? (
            <div className="text-center py-8 text-slate-500 text-xs font-mono">Loading civic catalog...</div>
          ) : activeTab === 'catalog' ? (
            <div className="divide-y divide-slate-200">
              {catalog.map((item) => {
                const canAfford = (user?.rewardPoints || 0) >= item.pointsRequired;
                return (
                  <div
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                        <span className="shrink-0 text-xs font-semibold text-emerald-950">{item.pointsRequired} pts</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                      <p className="text-xs text-slate-500">Issued by {item.partnerName}</p>
                    </div>
                    <button
                      onClick={() => handleRedeem(item)}
                      disabled={!canAfford || redeemingId === item.id}
                      className={`sm:min-w-44 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        canAfford
                          ? 'bg-emerald-950 hover:bg-emerald-900 text-white'
                          : 'bg-slate-100 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {redeemingId === item.id
                        ? 'Generating voucher…'
                        : canAfford
                        ? 'Redeem incentive'
                        : `Requires ${item.pointsRequired - (user?.rewardPoints || 0)} more pts`}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Points Transaction History */
            <div className="divide-y divide-slate-200">
              {history.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">No points ledger activity recorded yet.</div>
              ) : (
                history.map((tx) => (
                  <div
                    key={tx.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{tx.title}</p>
                      <p className="text-[11px] text-slate-500">{tx.description}</p>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(tx.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <span
                      className={`font-bold font-mono text-sm ${
                        tx.points > 0 ? 'text-emerald-800' : 'text-rose-700'
                      }`}
                    >
                      {tx.points > 0 ? `+${tx.points}` : tx.points} pts
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 bg-emerald-950 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
