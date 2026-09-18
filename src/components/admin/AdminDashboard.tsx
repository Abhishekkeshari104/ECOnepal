import React, { useState, useEffect } from 'react';
import {
  Shield,
  Layers,
  MapPin,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  RefreshCw,
  Eye,
  Settings,
  Sliders,
  TrendingUp,
  Award,
} from 'lucide-react';
import { api } from '../../services/api';
import { WasteReport, AdminAnalyticsData, CollectorProfile, ReportStatus } from '../../types';
import { LeafletMap } from '../map/LeafletMap';
import { VerifyAssignModal } from './VerifyAssignModal';

interface AdminDashboardProps {
  onSelectReport: (report: WasteReport) => void;
}

const STATUS_BADGES: Record<ReportStatus, { bg: string; text: string; border: string; label: string }> = {
  SUBMITTED: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300', label: 'Submitted' },
  UNDER_REVIEW: { bg: 'bg-amber-50', text: 'text-amber-900', border: 'border-amber-300', label: 'Under Review' },
  VERIFIED: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-300', label: 'Verified' },
  ASSIGNED: { bg: 'bg-indigo-50', text: 'text-indigo-800', border: 'border-indigo-300', label: 'Assigned' },
  COLLECTOR_EN_ROUTE: { bg: 'bg-sky-50', text: 'text-sky-800', border: 'border-sky-300', label: 'En Route' },
  COLLECTED: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-300', label: 'Collected' },
  VERIFIED_COMPLETED: { bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-400', label: 'Completed' },
  REJECTED: { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-300', label: 'Rejected' },
  CANCELLED: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300', label: 'Cancelled' },
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onSelectReport }) => {
  const [analytics, setAnalytics] = useState<AdminAnalyticsData | null>(null);
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'REPORTS' | 'MAP' | 'COLLECTORS' | 'SETTINGS'>('REPORTS');

  // Filters & Search
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [wardFilter, setWardFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedReportForAction, setSelectedReportForAction] = useState<WasteReport | null>(null);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState({
    baseReportPoints: 10,
    recyclingBonusPoints: 10,
    municipalityName: '',
    contactEmail: '',
    hotlinePhone: '',
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [analyticsData, reportsData] = await Promise.all([
        api.getAdminAnalytics(),
        api.getReports({
          status: statusFilter !== 'ALL' ? statusFilter : undefined,
          wasteCategory: categoryFilter !== 'ALL' ? categoryFilter : undefined,
          wardNumber: wardFilter !== 'ALL' ? parseInt(wardFilter, 10) : undefined,
          search: searchQuery || undefined,
          limit: 50,
        }),
      ]);

      setAnalytics(analyticsData);
      setReports(reportsData.reports);
      setSettingsForm({
        baseReportPoints: analyticsData.settings.baseReportPoints,
        recyclingBonusPoints: analyticsData.settings.recyclingBonusPoints,
        municipalityName: analyticsData.settings.municipalityName,
        contactEmail: analyticsData.settings.contactEmail,
        hotlinePhone: analyticsData.settings.hotlinePhone,
      });
    } catch (e) {
      console.error('Failed to load admin data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [statusFilter, categoryFilter, wardFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAdminData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateSettings(settingsForm);
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 3000);
      fetchAdminData();
    } catch (err) {
      alert('Failed to update system settings.');
    }
  };

  const overview = analytics?.overview || {
    totalReports: 0,
    pendingReports: 0,
    verifiedReports: 0,
    assignedReports: 0,
    inProgressReports: 0,
    completedPickups: 0,
    rejectedReports: 0,
    activeCollectors: 0,
    totalCitizens: 0,
    collectionRatePercent: 0,
  };

  return (
    <div className="space-y-6">
      {/* Municipal Operations Console Header (Prompt Section 10) */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 text-white font-mono">
                Municipal Operations
              </span>
              <span className="text-xs px-2 py-0.5 rounded font-medium bg-slate-100 text-slate-700 border border-slate-300">
                Today • {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Solid Waste Dispatch & Municipal Command
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Kathmandu Metropolitan City • Solid Waste Management Department
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={fetchAdminData}
              className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-md border border-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Desk</span>
            </button>
          </div>
        </div>
      </div>

      {/* Municipal KPI Stats Grid (Prompt Section 10) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Total Reports</span>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-1">{overview.totalReports}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Logged valley-wide</span>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Pending Verification</span>
          <p className="text-2xl font-bold font-mono text-amber-700 mt-1">{overview.pendingReports}</p>
          <span className="text-[11px] text-amber-700 mt-0.5 block">Requires validation</span>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Assigned</span>
          <p className="text-2xl font-bold font-mono text-blue-700 mt-1">{overview.assignedReports}</p>
          <span className="text-[11px] text-blue-700 mt-0.5 block">Queued for pickup</span>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">In Progress</span>
          <p className="text-2xl font-bold font-mono text-indigo-700 mt-1">{overview.inProgressReports}</p>
          <span className="text-[11px] text-indigo-700 mt-0.5 block">Vehicles en route</span>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Completed</span>
          <p className="text-2xl font-bold font-mono text-emerald-800 mt-1">{overview.completedPickups}</p>
          <span className="text-[11px] text-emerald-800 mt-0.5 block">Verified photo proof</span>
        </div>
      </div>

      {/* Main Admin Navigation Tabs */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('REPORTS')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'REPORTS'
                  ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Incident Registry Table</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/15">
                {reports.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('MAP')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'MAP'
                  ? 'bg-slate-900 text-white border-slate-950 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Operations Map</span>
            </button>

            <button
              onClick={() => setActiveTab('COLLECTORS')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'COLLECTORS'
                  ? 'bg-blue-700 text-white border-blue-800 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Collector Fleet ({analytics?.collectors.length || 0})</span>
            </button>

            <button
              onClick={() => setActiveTab('SETTINGS')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'SETTINGS'
                  ? 'bg-amber-700 text-white border-amber-800 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>System & Rewards Config</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Reports Table */}
        {activeTab === 'REPORTS' && (
          <div className="p-4 space-y-4">
            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
              <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-sm">
                <input
                  type="text"
                  placeholder="Search code, citizen, address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-900"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </form>

              <div className="flex items-center gap-2 flex-wrap text-xs">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="SUBMITTED">Submitted (New)</option>
                  <option value="UNDER_REVIEW">Under Review</option>
                  <option value="VERIFIED">Verified</option>
                  <option value="ASSIGNED">Assigned</option>
                  <option value="COLLECTOR_EN_ROUTE">En Route</option>
                  <option value="VERIFIED_COMPLETED">Completed</option>
                  <option value="REJECTED">Rejected</option>
                </select>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                >
                  <option value="ALL">All Categories</option>
                  <option value="Plastic">Plastic</option>
                  <option value="Organic">Organic</option>
                  <option value="Paper">Paper</option>
                  <option value="Glass">Glass</option>
                  <option value="Metal">Metal</option>
                  <option value="Mixed Waste">Mixed Waste</option>
                </select>

                <select
                  value={wardFilter}
                  onChange={(e) => setWardFilter(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
                >
                  <option value="ALL">All Wards</option>
                  <option value="1">Ward 1 (Naxal)</option>
                  <option value="2">Ward 2 (Lazimpat)</option>
                  <option value="3">Ward 3 (Maharajgunj)</option>
                  <option value="4">Ward 4 (Baluwatar)</option>
                  <option value="16">Ward 16 (Balaju)</option>
                  <option value="32">Ward 32 (Koteshwor)</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-2.5 px-3">ID</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Ward</th>
                    <th className="py-2.5 px-3">Reported</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Collector</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reports.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500 font-medium">
                        No reports matching filters.
                      </td>
                    </tr>
                  ) : (
                    reports.map((rep) => {
                      const badge = STATUS_BADGES[rep.status] || STATUS_BADGES.SUBMITTED;
                      const canVerifyOrAssign = ['SUBMITTED', 'UNDER_REVIEW', 'VERIFIED'].includes(
                        rep.status
                      );

                      return (
                        <tr key={rep.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-emerald-800">
                            {rep.reportCode}
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-semibold text-slate-900">{rep.wasteCategory}</span>
                            <span
                              className={`ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                                rep.urgency === 'CRITICAL'
                                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                                  : rep.urgency === 'HIGH'
                                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                                  : 'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              {rep.urgency}
                            </span>
                          </td>
                          <td className="py-3 px-3 max-w-[200px]">
                            <p className="font-normal text-slate-800 truncate">{rep.location.address}</p>
                            <span className="text-[10px] text-slate-500 font-medium">
                              Ward {rep.location.wardNumber || '1'} • {rep.location.municipality.split(' ')[0]}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <p className="font-medium text-slate-800">{rep.citizenName}</p>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {new Date(rep.createdAt).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border shadow-2xs ${badge.bg} ${badge.text} ${badge.border}`}
                            >
                              {badge.label}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            {rep.assignedCollectorName ? (
                              <span className="font-semibold text-blue-800">
                                {rep.assignedCollectorName}
                              </span>
                            ) : (
                              <span className="text-slate-400">Unassigned</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => onSelectReport(rep)}
                                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors cursor-pointer border border-transparent hover:border-slate-300"
                                title="View Details & Photos"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              {canVerifyOrAssign && (
                                <button
                                  onClick={() => setSelectedReportForAction(rep)}
                                  className="px-2.5 py-1 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-[11px] rounded-md shadow-2xs transition-colors flex items-center gap-1 cursor-pointer border border-emerald-950"
                                >
                                  <Truck className="w-3 h-3" />
                                  <span>Dispatch</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Operations Map */}
        {activeTab === 'MAP' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Kathmandu Solid Waste Fleet & Incident Map
                </h4>
                <p className="text-xs text-slate-500">
                  Showing active waste incident pins (colored by status) and deployed municipal collection
                  vehicles (🚛)
                </p>
              </div>

              <div className="flex items-center gap-2 text-[11px]">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Submitted
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Verified
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Assigned
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Completed
                </span>
              </div>
            </div>

            <LeafletMap
              reports={reports}
              collectors={analytics?.collectors || []}
              onReportClick={(rep) => onSelectReport(rep)}
              height="500px"
              zoom={13}
            />
          </div>
        )}

        {/* Tab 3: Collector Fleet List */}
        {activeTab === 'COLLECTORS' && (
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(analytics?.collectors || []).map((col) => (
                <div
                  key={col.id}
                  className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{col.name}</h4>
                        <p className="text-[11px] text-slate-500">📞 {col.phone}</p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        col.status === 'AVAILABLE'
                          ? 'bg-emerald-100 text-emerald-800'
                          : col.status === 'ON_DUTY'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {col.status}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p>
                      Vehicle: <strong>{col.vehicleNumber}</strong> ({col.vehicleType})
                    </p>
                    <p>
                      Zone: <strong>{col.assignedZone}</strong> (Ward {col.wardNumber})
                    </p>
                    <p>
                      Resolved Cleanups: <strong>{col.completedPickupsCount}</strong>
                    </p>
                    <p>
                      Inspection Rating: <strong>⭐ {col.rating}/5.0</strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: System & Rewards Settings */}
        {activeTab === 'SETTINGS' && (
          <div className="p-6 max-w-2xl mx-auto space-y-6">
            <div>
              <h4 className="text-sm font-bold text-slate-900">Municipal Incentive & Contact Rules</h4>
              <p className="text-xs text-slate-500">
                Configure points awarded to citizens for garbage reporting and contact details displayed on
                the platform.
              </p>
            </div>

            {settingsSaved && (
              <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>System configuration successfully updated!</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Base Points Per Verified Report
                  </label>
                  <input
                    type="number"
                    value={settingsForm.baseReportPoints}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, baseReportPoints: parseInt(e.target.value, 10) })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Recyclable Waste Bonus Points
                  </label>
                  <input
                    type="number"
                    value={settingsForm.recyclingBonusPoints}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        recyclingBonusPoints: parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Responsible Municipality Name
                </label>
                <input
                  type="text"
                  value={settingsForm.municipalityName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, municipalityName: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Department Contact Email
                  </label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Civic Hotline / Helpline Phone
                  </label>
                  <input
                    type="text"
                    value={settingsForm.hotlinePhone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, hotlinePhone: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  Save Municipal Settings
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Verify & Assign Modal */}
      {selectedReportForAction && (
        <VerifyAssignModal
          report={selectedReportForAction}
          onClose={() => setSelectedReportForAction(null)}
          onSuccess={() => {
            setSelectedReportForAction(null);
            fetchAdminData();
          }}
        />
      )}
    </div>
  );
};
