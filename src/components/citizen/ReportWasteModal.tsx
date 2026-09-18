import React, { useState } from 'react';
import {
  X,
  Camera,
  MapPin,
  FileText,
  CheckCircle2,
  AlertTriangle,
  UploadCloud,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { LeafletMap } from '../map/LeafletMap';
import { api } from '../../services/api';
import { WasteCategoryType, UrgencyLevel, WasteReport } from '../../types';

interface ReportWasteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newReport: WasteReport) => void;
}

const CATEGORIES: { name: WasteCategoryType; desc: string }[] = [
  { name: 'Plastic', desc: 'Bottles, packaging, single-use bags' },
  { name: 'Organic', desc: 'Kitchen & vegetable food waste' },
  { name: 'Paper', desc: 'Corrugated cartons, paper packaging' },
  { name: 'Glass', desc: 'Bottles, broken glass items' },
  { name: 'Metal', desc: 'Beverage cans, scrap metal, wiring' },
  { name: 'Mixed Waste', desc: 'Unsorted roadside accumulations' },
  { name: 'Construction Waste', desc: 'Rubble, debris, masonry remnants' },
  { name: 'Electronic Waste', desc: 'Batteries, cables, broken appliances' },
  { name: 'Other', desc: 'Miscellaneous or hazardous debris' },
];

const SAMPLE_WASTE_PHOTOS = [
  {
    label: 'Roadside Plastic Waste',
    url: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80',
  },
  {
    label: 'Market Organic Pile',
    url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80',
  },
  {
    label: 'Footpath Mixed Overflow',
    url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=80',
  },
  {
    label: 'Dumped Electronic Parts',
    url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&auto=format&fit=crop&q=80',
  },
];

export const ReportWasteModal: React.FC<ReportWasteModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedReport, setSubmittedReport] = useState<WasteReport | null>(null);

  // Form State
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    address: string;
    wardNumber: number;
    municipality: string;
    landmark?: string;
  }>({
    latitude: 27.7172,
    longitude: 85.324,
    address: 'Near Nagpokhari Lane, Naxal, Ward 1',
    wardNumber: 1,
    municipality: 'Kathmandu Metropolitan City',
    landmark: 'Behind North Gate',
  });
  const [wasteCategory, setWasteCategory] = useState<WasteCategoryType>('Plastic');
  const [urgency, setUrgency] = useState<UrgencyLevel>('MEDIUM');
  const [description, setDescription] = useState<string>('');

  if (!isOpen) return null;

  // Handle File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (PNG, JPG, JPEG).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Image file size must be less than 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhotoUrl(reader.result as string);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  // GPS Geolocation Detection
  const detectGPSLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setLocation((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          address: `GPS Location (${lat}, ${lng}), Ward ${prev.wardNumber}`,
        }));
        setErrorMsg(null);
      },
      (err) => {
        console.warn(err);
        // Fallback to Kathmandu Ward coordinate
        setLocation((prev) => ({
          ...prev,
          latitude: 27.7182,
          longitude: 85.3255,
          address: 'Kathmandu Metropolitan City, Ward 3',
        }));
      }
    );
  };

  // Submission handler
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const report = await api.createReport({
        wasteCategory,
        description,
        imageUrl: photoUrl || SAMPLE_WASTE_PHOTOS[0].url,
        urgency,
        location,
      });

      setSubmittedReport(report);
      setStep(5);
      onSuccess(report);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setPhotoUrl('');
    setDescription('');
    setSubmittedReport(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div
        id="report-waste-wizard"
        className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold tracking-tight">Citizen Waste Incident Report</h3>
            <p className="text-xs text-emerald-200 mt-0.5">
              Submit verified solid waste alerts directly to your Municipal Sanitation Office
            </p>
          </div>
          <button
            onClick={handleReset}
            className="text-emerald-200 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step < 5 && (
          <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 sm:gap-2">
              {[
                { s: 1, label: 'Photo Evidence' },
                { s: 2, label: 'Location Pin' },
                { s: 3, label: 'Category & Details' },
                { s: 4, label: 'Review & Submit' },
              ].map((item) => (
                <div key={item.s} className="flex items-center gap-1.5">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                      step === item.s
                        ? 'bg-emerald-800 text-white shadow-xs'
                        : step > item.s
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {step > item.s ? '✓' : item.s}
                  </span>
                  <span
                    className={`hidden sm:inline text-xs ${
                      step === item.s ? 'text-slate-900 font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.s < 4 && <span className="text-slate-300 mx-1">›</span>}
                </div>
              ))}
            </div>
            <span className="font-medium text-slate-500 text-[11px] hidden sm:inline">
              Step {step} of 4
            </span>
          </div>
        )}

        {/* Error Notification */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-700" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Modal Body / Steps */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* STEP 1: UPLOAD PHOTO */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Step 1: Upload Waste Photograph</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  A clear photograph is mandatory for municipal dispatch verification and location confirmation.
                </p>
              </div>

              {photoUrl ? (
                <div className="relative rounded-lg overflow-hidden border border-slate-200 aspect-video bg-slate-900 flex items-center justify-center">
                  <img src={photoUrl} alt="Waste evidence" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setPhotoUrl('')}
                    className="absolute top-3 right-3 bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-xs transition-colors cursor-pointer border border-white/20"
                  >
                    Retake / Change Photo
                  </button>
                </div>
              ) : (
                <div className="border border-dashed border-slate-300 hover:border-emerald-700 rounded-lg p-6 text-center bg-slate-50 transition-colors">
                  <input
                    type="file"
                    id="waste-photo-input"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="waste-photo-input"
                    className="flex flex-col items-center justify-center cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center mb-2.5">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800">
                      Click to take photo or choose file from device
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5">
                      JPEG, PNG, WebP up to 10MB accepted
                    </span>
                  </label>
                </div>
              )}

              {/* Sample Photo Presets */}
              {!photoUrl && (
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Or select sample civic evidence image:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SAMPLE_WASTE_PHOTOS.map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPhotoUrl(sample.url)}
                        className="p-1 border border-slate-200 rounded-md hover:border-emerald-700 text-left transition-all group cursor-pointer bg-white"
                      >
                        <img
                          src={sample.url}
                          alt={sample.label}
                          className="w-full h-16 object-cover rounded mb-1 group-hover:opacity-90"
                        />
                        <p className="text-[10px] font-medium text-slate-700 truncate">{sample.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: LOCATION */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Step 2: Pin Garbage Location</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click anywhere on the map or drag the marker to specify the exact collection spot.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={detectGPSLocation}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-md text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-emerald-800" />
                  <span>Detect GPS</span>
                </button>
              </div>

              {/* Interactive Leaflet Map Picker */}
              <div className="rounded-md overflow-hidden border border-slate-200">
                <LeafletMap
                  selectableLocation={{ latitude: location.latitude, longitude: location.longitude }}
                  onSelectLocation={(coords) => {
                    setLocation((prev) => ({
                      ...prev,
                      latitude: coords.latitude,
                      longitude: coords.longitude,
                    }));
                  }}
                  isPickerMode={true}
                  height="260px"
                  zoom={15}
                />
              </div>

              {/* Address and Ward Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Street Address / Area Description
                  </label>
                  <input
                    type="text"
                    value={location.address}
                    onChange={(e) => setLocation({ ...location, address: e.target.value })}
                    placeholder="e.g. Near Saraswati Temple, Lazimpat"
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ward Number & Municipality
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={location.wardNumber}
                      onChange={(e) =>
                        setLocation({ ...location, wardNumber: parseInt(e.target.value, 10) })
                      }
                      className="text-xs px-2 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 16, 22, 32].map((w) => (
                        <option key={w} value={w}>
                          Ward {w}
                        </option>
                      ))}
                    </select>
                    <select
                      value={location.municipality}
                      onChange={(e) => setLocation({ ...location, municipality: e.target.value })}
                      className="text-xs px-2 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800 truncate"
                    >
                      <option value="Kathmandu Metropolitan City">Kathmandu Metro</option>
                      <option value="Lalitpur Metropolitan City">Lalitpur Metro</option>
                      <option value="Bhaktapur Municipality">Bhaktapur</option>
                      <option value="Pokhara Metropolitan City">Pokhara</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nearby Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={location.landmark || ''}
                  onChange={(e) => setLocation({ ...location, landmark: e.target.value })}
                  placeholder="e.g. In front of Blue Star Dental / Beside Water Tank"
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden text-slate-800"
                />
              </div>
            </div>
          )}

          {/* STEP 3: WASTE DETAILS */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Step 3: Waste Category & Urgency</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Classify the predominant material to optimize vehicle dispatch and municipal sorting.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Waste Material Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setWasteCategory(cat.name)}
                      className={`p-2.5 rounded-md border text-left transition-all cursor-pointer ${
                        wasteCategory === cat.name
                          ? 'border-emerald-800 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-800 font-semibold shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold leading-tight text-slate-900">{cat.name}</span>
                        {wasteCategory === cat.name && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
                        )}
                      </div>
                      <p className="text-[10px] text-slate-500 line-clamp-1">{cat.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Severity / Urgency
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                  >
                    <option value="LOW">Low - Isolated litter</option>
                    <option value="MEDIUM">Medium - Noticeable public pile</option>
                    <option value="HIGH">High - Road blocking / Severe odor</option>
                    <option value="CRITICAL">Critical - Hazardous / Riverbank pollution</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Civic Incentive Scheme
                  </label>
                  <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-950 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-800 shrink-0" />
                    <span>
                      Earn <strong>10 to 25 Eco Points</strong> upon verified municipal collection.
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description of Waste Situation
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe pile volume, road blockage, or specific access instructions for the municipal driver..."
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden text-slate-800"
                />
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & CONFIRM */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Step 4: Review Your Report</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verify the information before transmitting to the municipal solid waste control desk.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-md border border-slate-200">
                <div className="aspect-video rounded overflow-hidden border border-slate-200 bg-slate-900">
                  <img
                    src={photoUrl || SAMPLE_WASTE_PHOTOS[0].url}
                    alt="Evidence Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-2 space-y-2 text-xs">
                  <div>
                    <span className="text-slate-500">Category:</span>
                    <span className="ml-2 font-semibold text-slate-900 bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200">
                      {wasteCategory}
                    </span>
                    <span className="ml-2 font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {urgency} Priority
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Location:</span>
                    <p className="font-semibold text-slate-800">
                      {location.address} (Ward {location.wardNumber}, {location.municipality})
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono">
                      GPS: {location.latitude}, {location.longitude}
                    </p>
                  </div>
                  {location.landmark && (
                    <div>
                      <span className="text-slate-500">Landmark:</span>
                      <span className="ml-2 font-medium text-slate-800">{location.landmark}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-slate-500">Description:</span>
                    <p className="font-normal text-slate-700 italic">
                      "{description || 'Roadside illegal waste pile reported for municipal clearance.'}"
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-md text-xs text-blue-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Civic Verification Notice</p>
                  <p className="text-[11px] text-blue-800 mt-0.5">
                    Municipal officers review reports for validation and dispatch collection units according to ward schedules.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS CONFIRMATION */}
          {step === 5 && submittedReport && (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Report Successfully Lodged</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
                  Your incident has been transmitted to the Kathmandu Metropolitan Waste Operations Desk.
                </p>
              </div>

              <div className="inline-block bg-slate-50 border border-slate-200 rounded-md px-5 py-3 text-left">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                  Official Tracking Code
                </p>
                <p className="text-base font-bold font-mono text-emerald-900 mt-0.5">{submittedReport.reportCode}</p>
                <span className="inline-block mt-1 text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                  Status: Submitted (Queued for Verification)
                </span>
              </div>

              <p className="text-xs text-slate-500">
                You will receive status updates and Eco Reward Points upon verified collection.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer / Navigation Buttons */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {step === 5 ? (
            <button
              onClick={handleReset}
              className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-md shadow-xs transition-colors cursor-pointer border border-emerald-950"
            >
              Return to Citizen Dashboard
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  if (step > 1) setStep(step - 1);
                  else handleReset();
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                {step === 1 ? 'Cancel' : 'Back'}
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  if (step === 1) {
                    if (!photoUrl) {
                      setErrorMsg('Please upload a photo or select a sample evidence image.');
                      return;
                    }
                    setErrorMsg(null);
                    setStep(2);
                  } else if (step === 2) {
                    setStep(3);
                  } else if (step === 3) {
                    if (!description || description.trim().length < 5) {
                      setErrorMsg('Please write a brief description (at least 5 characters).');
                      return;
                    }
                    setErrorMsg(null);
                    setStep(4);
                  } else if (step === 4) {
                    handleSubmit();
                  }
                }}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-semibold text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer border border-emerald-950"
              >
                {isSubmitting ? (
                  <span>Transmitting...</span>
                ) : step === 4 ? (
                  <>
                    <UploadCloud className="w-4 h-4" />
                    <span>Submit Waste Report</span>
                  </>
                ) : (
                  <span>Continue ›</span>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
