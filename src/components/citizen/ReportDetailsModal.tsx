import React from 'react';
import {
  X,
  MapPin,
  Clock,
  Truck,
  CheckCircle2,
  AlertTriangle,
  User,
  Phone,
  ShieldCheck,
  Scale,
} from 'lucide-react';
import { WasteReport, ReportStatus } from '../../types';
import { LeafletMap } from '../map/LeafletMap';

interface ReportDetailsModalProps {
  report: WasteReport | null;
  onClose: () => void;
  onCancelReport?: (reportId: string) => void;
}

const STAGES: { status: ReportStatus; label: string; desc: string }[] = [
  { status: 'SUBMITTED', label: 'Submitted', desc: 'Report logged by citizen' },
  { status: 'UNDER_REVIEW', label: 'Under Review', desc: 'Municipal desk checking report' },
  { status: 'VERIFIED', label: 'Verified', desc: 'Report approved for dispatch' },
  { status: 'ASSIGNED', label: 'Assigned', desc: 'Collector assigned to ward area' },
  { status: 'COLLECTOR_EN_ROUTE', label: 'En Route', desc: 'Vehicle heading to site' },
  { status: 'COLLECTED', label: 'Collected', desc: 'Pickup proof submitted' },
  { status: 'VERIFIED_COMPLETED', label: 'Completed', desc: 'Verified & points awarded' },
];

export const ReportDetailsModal: React.FC<ReportDetailsModalProps> = ({
  report,
  onClose,
  onCancelReport,
}) => {
  if (!report) return null;

  const currentStageIndex = STAGES.findIndex((s) => s.status === report.status);
  const isRejected = report.status === 'REJECTED';
  const isCancelled = report.status === 'CANCELLED';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div
        id="report-details-modal"
        className="relative w-full max-w-3xl bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]"
      >
        {/* Case Management Header (Prompt Section 9) */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Waste Report</span>
                <span className="text-base font-bold font-mono tracking-tight text-white">{report.reportCode}</span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Kathmandu Metropolitan City • Sanitation Case Management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded text-xs font-bold font-mono bg-emerald-900/90 text-emerald-200 border border-emerald-700 uppercase tracking-wide">
              {report.status.replace(/_/g, ' ')}
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Structured Case Metadata Bar */}
        <div className="px-6 py-2.5 bg-slate-100 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          <div>
            <span className="text-slate-500 text-[10px] uppercase font-semibold block">Reported By</span>
            <span className="font-semibold text-slate-800 truncate block">{report.citizenName}</span>
          </div>
          <div>
            <span className="text-slate-500 text-[10px] uppercase font-semibold block">Reported Date</span>
            <span className="font-medium text-slate-800 block font-mono text-[11px]">
              {new Date(report.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div>
            <span className="text-slate-500 text-[10px] uppercase font-semibold block">Ward / Metro</span>
            <span className="font-semibold text-slate-800 block">Ward {report.location.wardNumber || 1}</span>
          </div>
          <div>
            <span className="text-slate-500 text-[10px] uppercase font-semibold block">Category</span>
            <span className="font-semibold text-slate-800 block">{report.wasteCategory}</span>
          </div>
          <div>
            <span className="text-slate-500 text-[10px] uppercase font-semibold block">Priority</span>
            <span className="font-semibold text-slate-800 block">{report.urgency}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Status Alert Banner */}
          {isRejected && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>
                <strong>Report Rejected:</strong> Flagged by municipal inspectors as invalid or out of jurisdiction.
              </span>
            </div>
          )}

          {isCancelled && (
            <div className="p-3 bg-slate-100 border border-slate-200 text-slate-700 rounded-md text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-slate-500 shrink-0" />
              <span>This report was cancelled by the citizen reporter.</span>
            </div>
          )}

          {/* 7-Stage Progress Timeline */}
          {!isRejected && !isCancelled && (
            <div className="bg-slate-50 p-3.5 rounded-md border border-slate-200">
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Sanitation Workflow Progression</p>
              <div className="relative flex items-center justify-between">
                {/* Connecting background line */}
                <div className="absolute top-3 left-3 right-3 h-0.5 bg-slate-200 -z-0" />

                {STAGES.map((stg, idx) => {
                  const isDone = currentStageIndex >= idx;
                  const isCurrent = currentStageIndex === idx;

                  return (
                    <div key={stg.status} className="relative z-10 flex flex-col items-center">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] transition-colors ${
                          isCurrent
                            ? 'bg-emerald-800 text-white ring-2 ring-emerald-200 shadow-xs'
                            : isDone
                            ? 'bg-emerald-700 text-white'
                            : 'bg-white border border-slate-300 text-slate-400'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </div>
                      <span
                        className={`text-[10px] mt-1 text-center whitespace-nowrap ${
                          isCurrent
                            ? 'text-emerald-900 font-bold'
                            : isDone
                            ? 'text-slate-800 font-semibold'
                            : 'text-slate-400'
                        }`}
                      >
                        {stg.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Photos Comparison: Before & After */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Citizen Reported Photo */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Initial Citizen Photographic Evidence</span>
                <span className="text-slate-500 font-mono text-[10px]">
                  {new Date(report.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="aspect-video rounded-md overflow-hidden border border-slate-200 bg-slate-900">
                <img
                  src={report.imageUrl}
                  alt="Waste Report Evidence"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Collection Proof (After) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Field Collection Proof</span>
                {report.collectionProof && (
                  <span className="text-emerald-800 font-semibold text-[10px] flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified by Driver
                  </span>
                )}
              </div>
              {report.collectionProof ? (
                <div className="aspect-video rounded-md overflow-hidden border border-emerald-300 bg-slate-900 relative">
                  <img
                    src={report.collectionProof.proofImageUrl}
                    alt="Collection Proof"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-slate-900/85 backdrop-blur-xs text-white p-2 rounded text-[11px] border border-white/10">
                    <p className="font-medium truncate">{report.collectionProof.remarks}</p>
                    {report.collectionProof.collectedWeightKg && (
                      <p className="text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
                        <Scale className="w-3 h-3" /> Net Collected Weight:{' '}
                        {report.collectionProof.collectedWeightKg} kg
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="aspect-video rounded-md border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-center p-4">
                  <Truck className="w-7 h-7 text-slate-300 mb-1.5" />
                  <p className="text-xs font-semibold text-slate-600">Pending Field Collection</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Field driver will document cleared site photograph.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Description & Location Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-md border border-slate-200 text-xs">
              <h5 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Incident Information</h5>
              <div>
                <span className="text-slate-500 font-medium">Description:</span>
                <p className="font-normal text-slate-800 mt-0.5 leading-relaxed">
                  {report.description || 'No description provided.'}
                </p>
              </div>

              {report.verificationNotes && (
                <div className="p-2 bg-emerald-50 border border-emerald-200 rounded text-emerald-950">
                  <span className="font-semibold">Municipal Verification Note:</span>
                  <p className="mt-0.5">{report.verificationNotes}</p>
                </div>
              )}

              {report.rewardEarned ? (
                <div className="p-2 bg-amber-50 border border-amber-200 rounded text-amber-950 flex items-center justify-between">
                  <span className="font-semibold">Civic Points Awarded:</span>
                  <span className="font-bold font-mono text-sm text-amber-800">+{report.rewardEarned} pts</span>
                </div>
              ) : null}
            </div>

            {/* Assigned Collector Details */}
            <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-md border border-slate-200 text-xs">
              <h5 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Assigned Ward Vehicle</h5>
              {report.assignedCollectorName ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-blue-50 border border-blue-200 text-blue-800 flex items-center justify-center font-bold">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{report.assignedCollectorName}</p>
                      <p className="text-[11px] text-slate-500">
                        Ward Sanitation Dispatch Team
                      </p>
                    </div>
                  </div>
                  {report.assignedCollectorPhone && (
                    <div className="flex items-center gap-2 text-slate-700 pt-1 font-mono text-xs">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{report.assignedCollectorPhone}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-slate-500">Vehicle Status:</span>
                    <span className="font-semibold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 text-[11px]">
                      {report.status === 'COLLECTOR_EN_ROUTE' ? 'En Route to Location' : 'Assigned to Shift'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="py-4 text-center text-slate-400">
                  <p>Awaiting municipal dispatcher to assign a ward vehicle.</p>
                </div>
              )}
            </div>
          </div>

          {/* Location on Map */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-emerald-800" />
                <span>Geographic Site Location</span>
              </h5>
              <span className="text-xs text-slate-600 font-medium">
                {report.location.address} (Ward {report.location.wardNumber || 'N/A'})
              </span>
            </div>
            <LeafletMap
              targetReport={report}
              height="180px"
              zoom={15}
              className="rounded-md border border-slate-200"
            />
          </div>

          {/* Audit History Log */}
          <div>
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">Municipal Audit Trail</h5>
            <div className="space-y-1.5 max-h-36 overflow-y-auto">
              {report.statusHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-2 bg-slate-50 border border-slate-200 rounded text-xs flex items-center justify-between"
                >
                  <div>
                    <span className="font-semibold text-slate-900">{item.status.replace(/_/g, ' ')}</span>
                    <span className="text-slate-500 text-[11px] ml-2">by {item.changedByName} ({item.changedByRole})</span>
                    {item.note && <p className="text-[11px] text-slate-600 mt-0.5 italic">"{item.note}"</p>}
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {report.status === 'SUBMITTED' && onCancelReport && (
            <button
              onClick={() => onCancelReport(report.id)}
              className="px-3 py-1.5 text-xs text-rose-700 hover:text-rose-800 hover:bg-rose-50 rounded-md font-semibold transition-colors cursor-pointer border border-rose-200"
            >
              Cancel My Report
            </button>
          )}
          <div className="ml-auto">
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-md transition-colors cursor-pointer border border-slate-950"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
