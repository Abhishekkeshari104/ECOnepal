import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Truck,
  AlertTriangle,
  MapPin,
  CheckCircle2,
  XCircle,
  Clock,
  User,
} from 'lucide-react';
import { WasteReport, CollectorProfile, UrgencyLevel } from '../../types';
import { api } from '../../services/api';

interface VerifyAssignModalProps {
  report: WasteReport | null;
  onClose: () => void;
  onSuccess: (updated: WasteReport) => void;
}

export const VerifyAssignModal: React.FC<VerifyAssignModalProps> = ({
  report,
  onClose,
  onSuccess,
}) => {
  if (!report) return null;

  const [collectors, setCollectors] = useState<CollectorProfile[]>([]);
  const [selectedCollectorId, setSelectedCollectorId] = useState<string>('');
  const [verifyNotes, setVerifyNotes] = useState<string>('Verified by Municipal Sanitation Desk. Priority dispatch.');
  const [rejectReason, setRejectReason] = useState<string>('');
  const [urgencyOverride, setUrgencyOverride] = useState<UrgencyLevel>(report.urgency);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<'VERIFY_ASSIGN' | 'REJECT'>('VERIFY_ASSIGN');

  useEffect(() => {
    api.getCollectors().then((cols) => {
      setCollectors(cols);
      if (cols.length > 0) {
        // Auto select collector in same ward or first available
        const matchingWard = cols.find((c) => c.wardNumber === report.location.wardNumber);
        setSelectedCollectorId(matchingWard ? matchingWard.id : cols[0].id);
      }
    });
  }, [report]);

  // Handle Verify & Assign in one smooth flow
  const handleVerifyAndAssign = async () => {
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      // 1. Verify first if not verified
      let currentReport = report;
      if (['SUBMITTED', 'UNDER_REVIEW'].includes(report.status)) {
        currentReport = await api.verifyReport(report.id, verifyNotes, urgencyOverride);
      }

      // 2. Assign collector
      if (selectedCollectorId) {
        currentReport = await api.assignCollector(
          report.id,
          selectedCollectorId,
          verifyNotes || 'Dispatched for collection'
        );
      }

      onSuccess(currentReport);
      onClose();
    } catch (e: any) {
      setErrorMsg(e.message || 'Action failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      setErrorMsg('Please specify a rejection reason.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const updated = await api.rejectReport(report.id, rejectReason);
      onSuccess(updated);
      onClose();
    } catch (e: any) {
      setErrorMsg(e.message || 'Rejection failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div
        id="verify-assign-modal"
        className="relative w-full max-w-xl bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold">Municipal Verification & Dispatch</h3>
            <p className="text-xs text-emerald-200 font-mono mt-0.5">
              Case Code: {report.reportCode} • Ward {report.location.wardNumber || '1'}, {report.location.municipality}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toggle */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveAction('VERIFY_ASSIGN')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer border ${
              activeAction === 'VERIFY_ASSIGN'
                ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Approve & Dispatch Collector
          </button>

          <button
            onClick={() => setActiveAction('REJECT')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer border ${
              activeAction === 'REJECT'
                ? 'bg-rose-700 text-white border-rose-800 shadow-xs'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Reject Incident
          </button>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-700" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Quick Incident Card */}
          <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
            <div className="aspect-video rounded overflow-hidden border border-slate-200 bg-slate-900">
              <img src={report.imageUrl} alt="Incident" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-900">{report.wasteCategory}</span>
                <span className="text-slate-400">•</span>
                <span className="font-semibold text-amber-800">{report.urgency} Urgency</span>
              </div>
              <p className="text-slate-700 line-clamp-2 leading-relaxed">{report.description}</p>
              <p className="text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{report.location.address}</span>
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                Reporter: {report.citizenName} ({report.citizenEmail})
              </p>
            </div>
          </div>

          {activeAction === 'VERIFY_ASSIGN' ? (
            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-800 mb-1">
                  1. Urgency Level Verification
                </label>
                <select
                  value={urgencyOverride}
                  onChange={(e) => setUrgencyOverride(e.target.value as UrgencyLevel)}
                  className="w-full p-2 text-xs bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                >
                  <option value="LOW">Low - Isolated minor litter</option>
                  <option value="MEDIUM">Medium - Normal public garbage pile</option>
                  <option value="HIGH">High - Road blocking / Heavy stench</option>
                  <option value="CRITICAL">Critical - Hazardous / River contamination</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-800 mb-1">
                  2. Select Field Waste Collector / Vehicle
                </label>
                <select
                  value={selectedCollectorId}
                  onChange={(e) => setSelectedCollectorId(e.target.value)}
                  className="w-full p-2 text-xs bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                >
                  {collectors.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — Vehicle: {c.vehicleNumber} ({c.vehicleType}) • Ward {c.wardNumber} ({c.status})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-800 mb-1">
                  3. Verification Notes & Dispatch Directive
                </label>
                <textarea
                  rows={2}
                  value={verifyNotes}
                  onChange={(e) => setVerifyNotes(e.target.value)}
                  className="w-full p-2 text-xs bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden text-slate-800"
                  placeholder="Instructions for the assigned vehicle driver..."
                />
              </div>

              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-emerald-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  Upon dispatch, the report status moves to <strong>ASSIGNED</strong>. The collector will receive an active waypoint on their route map.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-rose-900 mb-1">
                  Reason for Rejection (Visible to Citizen)
                </label>
                <textarea
                  rows={3}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="e.g. Duplicate report already being cleared, private property enclosure, or photo does not show municipal solid waste..."
                  className="w-full p-2 text-xs bg-white border border-rose-300 rounded-md focus:ring-1 focus:ring-rose-700 focus:outline-hidden text-slate-800"
                />
              </div>

              <div className="p-3 bg-rose-50 border border-rose-200 rounded-md text-rose-900 flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  Rejecting will close this report as <strong>REJECTED</strong> and notify the citizen with the official municipal justification.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
          >
            Cancel
          </button>

          {activeAction === 'VERIFY_ASSIGN' ? (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleVerifyAndAssign}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-semibold text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-emerald-950"
            >
              <Truck className="w-4 h-4" />
              <span>{isSubmitting ? 'Dispatching...' : 'Verify & Dispatch Collector'}</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleReject}
              className="px-4 py-2 bg-rose-700 hover:bg-rose-800 disabled:opacity-50 text-white font-semibold text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-rose-900"
            >
              <XCircle className="w-4 h-4" />
              <span>{isSubmitting ? 'Rejecting...' : 'Confirm Rejection'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
