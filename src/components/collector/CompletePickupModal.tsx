import React, { useState } from 'react';
import {
  X,
  Camera,
  CheckCircle2,
  Scale,
  FileText,
  AlertTriangle,
  UploadCloud,
} from 'lucide-react';
import { WasteReport } from '../../types';
import { api } from '../../services/api';

interface CompletePickupModalProps {
  report: WasteReport | null;
  onClose: () => void;
  onSuccess: (updatedReport: WasteReport) => void;
}

const SAMPLE_CLEANED_PROOFS = [
  {
    label: 'Cleaned Roadside Curb',
    url: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=800&auto=format&fit=crop&q=80',
  },
  {
    label: 'Cleared Market Sidewalk',
    url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80',
  },
  {
    label: 'Sorted Waste Bags in Truck',
    url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80',
  },
];

export const CompletePickupModal: React.FC<CompletePickupModalProps> = ({
  report,
  onClose,
  onSuccess,
}) => {
  if (!report) return null;

  const [proofImageUrl, setProofImageUrl] = useState<string>('');
  const [remarks, setRemarks] = useState<string>('Site fully sanitized and segregated into ward recycling truck.');
  const [collectedWeightKg, setCollectedWeightKg] = useState<string>('12.5');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProofImageUrl(reader.result as string);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!proofImageUrl) {
      setErrorMsg('A cleanup verification photograph is mandatory.');
      return;
    }
    if (!remarks.trim()) {
      setErrorMsg('Please enter collection notes/remarks.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const updated = await api.completeTask(report.id, {
        proofImageUrl,
        remarks,
        collectedWeightKg: collectedWeightKg ? parseFloat(collectedWeightKg) : undefined,
      });

      onSuccess(updated);
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to complete task.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div
        id="complete-pickup-modal"
        className="relative w-full max-w-xl bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold tracking-tight">Submit Solid Waste Collection Verification</h3>
            <p className="text-xs text-emerald-200 mt-0.5">
              Task Ref: <span className="font-mono">{report.reportCode}</span> • {report.location.address}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Photo upload */}
          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              1. Photographic Verification (Mandatory)
            </label>
            <p className="text-[11px] text-slate-500 mb-2">
              Photograph the cleared site or the collected bags loaded onto your municipal vehicle.
            </p>

            {proofImageUrl ? (
              <div className="relative aspect-video rounded-md overflow-hidden border border-slate-200 bg-slate-900">
                <img src={proofImageUrl} alt="Proof" className="w-full h-full object-cover" />
                <button
                  onClick={() => setProofImageUrl('')}
                  className="absolute top-2 right-2 bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-xs border border-rose-900"
                >
                  Change Photo
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="border-2 border-dashed border-slate-300 hover:border-emerald-700 rounded-md p-4 text-center bg-slate-50 transition-colors">
                  <input
                    type="file"
                    id="collector-proof-upload"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="collector-proof-upload"
                    className="flex flex-col items-center justify-center cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center mb-1 border border-emerald-200">
                      <Camera className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-slate-800">Upload site completion photo</span>
                    <span className="text-[10px] text-slate-500 mt-0.5">JPEG, PNG or WEBP from field device</span>
                  </label>
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Or select municipal sample verification photo:
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {SAMPLE_CLEANED_PROOFS.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setProofImageUrl(s.url)}
                        className="p-1 border border-slate-200 hover:border-emerald-700 rounded-md text-left group cursor-pointer bg-white"
                      >
                        <img
                          src={s.url}
                          alt={s.label}
                          className="w-full h-12 object-cover rounded-sm mb-1"
                        />
                        <p className="text-[10px] text-slate-700 truncate font-medium">{s.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Collected Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                2. Estimated / Measured Waste Weight (kg)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.5"
                  value={collectedWeightKg}
                  onChange={(e) => setCollectedWeightKg(e.target.value)}
                  placeholder="e.g. 15.0"
                  className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900 font-mono"
                />
                <Scale className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Material Classification
              </label>
              <div className="p-1.5 bg-slate-100 border border-slate-200 rounded-md text-slate-800 font-medium flex items-center justify-between">
                <span>{report.wasteCategory}</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 uppercase">
                  {report.urgency} Urgency
                </span>
              </div>
            </div>
          </div>

          {/* Remarks */}
          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              3. Operational Remarks / Segregation Disposition
            </label>
            <textarea
              rows={2}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Segregated recyclables dispatched to recovery facility, organic residue directed to ward composting line..."
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900"
            />
          </div>

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-emerald-950 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              Submitting this record will mark the report <strong className="font-mono">VERIFIED_COMPLETED</strong>, award civic incentive points to citizen <strong>{report.citizenName}</strong>, and notify the Ward Sanitation Supervisor.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-md transition-colors cursor-pointer border border-transparent"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="px-4 py-1.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-semibold text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-emerald-950"
          >
            {isSubmitting ? (
              <span>Submitting Verification...</span>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confirm Completed Collection</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
