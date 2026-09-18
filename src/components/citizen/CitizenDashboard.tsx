import React, { useState, useEffect } from 'react';
import {
  Plus,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Filter,
  RefreshCw,
  Trash2,
  Award,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { WasteReport, ReportStatus } from '../../types';
import { LeafletMap } from '../map/LeafletMap';

interface CitizenDashboardProps {
  onOpenReportModal: () => void;
  onOpenRewardsModal: () => void;
  onSelectReport: (report: WasteReport) => void;
  lastRefreshTrigger?: number;
}

const STATUS_BADGES: Record<ReportStatus, { bg: string; text: string; border: string; label: string }> = {
  SUBMITTED: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-300', label: 'Submitted' },
  UNDER_REVIEW: { bg: 'bg-amber-50', text: 'text-amber-900', border: 'border-amber-300', label: 'Under Review' },
  VERIFIED: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-300', label: 'Verified' },
  ASSIGNED: { bg: 'bg-indigo-50', text: 'text-indigo-800', border: 'border-indigo-300', label: 'Assigned to Ward' },
  COLLECTOR_EN_ROUTE: { bg: 'bg-sky-50', text: 'text-sky-800', border: 'border-sky-300', label: 'Collector En Route' },
  COLLECTED: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-300', label: 'Collected' },
  VERIFIED_COMPLETED: { bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-400', label: 'Verified & Cleaned' },
  REJECTED: { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-300', label: 'Rejected' },
  CANCELLED: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300', label: 'Cancelled' },
};

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({
  onOpenReportModal,
  onOpenRewardsModal,
  onSelectReport,
  lastRefreshTrigger,
}) => {
  const { user } = useAuth();
  const [reports, setReports] = useState<WasteReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const fetchCitizenReports = async () => {
    setLoading(true);
    try {
      const data = await api.getReports({
        status: statusFilter !== 'ALL' ? statusFilter : undefined,
        wasteCategory: selectedCategory !== 'ALL' ? selectedCategory : undefined,
      });
      setReports(data.reports);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCitizenReports();
  }, [statusFilter, selectedCategory, lastRefreshTrigger]);

  const stats = {
    total: reports.length,
    active: reports.filter((r) =>
      ['SUBMITTED', 'UNDER_REVIEW', 'VERIFIED', 'ASSIGNED', 'COLLECTOR_EN_ROUTE'].includes(r.status)
    ).length,
    completed: reports.filter((r) => ['COLLECTED', 'VERIFIED_COMPLETED'].includes(r.status)).length,
  };

  return (
    <div className="space-y-6">
      {/* Compact Operational Dashboard Header (Prompt Section 5 & 7) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
              Ward {user?.wardNumber || 1} • Kathmandu
            </span>
            <span className="text-xs text-slate-500 font-medium">Sanitation Operations</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {(() => {
              const hour = new Date().getHours();
              const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
              const name = user?.name?.split(' ')[0] || '';
              return name ? `${greeting}, ${name}. Track your waste reports and collection requests.` : 'Welcome back. Track your waste reports and collection requests.';
            })()}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            id="citizen-report-cta"
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white text-xs font-semibold rounded-md shadow-xs transition-colors cursor-pointer border border-emerald-900"
          >
            <Plus className="w-4 h-4 text-emerald-100" />
            <span>Report Waste</span>
          </button>

          <button
            onClick={onOpenRewardsModal}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-medium rounded-md shadow-xs transition-colors cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>{user?.rewardPoints || 0} Eco Points</span>
          </button>
        </div>
      </div>

      {/* Realistic Operational Statistics (Prompt Section 6) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">My Reports</span>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-1">{stats.total}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Total submitted</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">In Progress</span>
          <p className="text-2xl font-bold font-mono text-amber-700 mt-1">{stats.active}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Under review or dispatched</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Completed</span>
          <p className="text-2xl font-bold font-mono text-emerald-800 mt-1">{stats.completed}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Cleaned & verified</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Eco Points</span>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-1">{user?.rewardPoints || 0}</p>
          <button
            onClick={onOpenRewardsModal}
            className="text-[11px] text-emerald-800 font-semibold hover:underline mt-0.5 block"
          >
            Redeem municipal credits ›
          </button>
        </div>
      </div>

      {/* Reports Overview Map */}
      {reports.length > 0 && (
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Geospatial Waste Locations
              </h2>
              <p className="text-[11px] text-slate-500">
                Interactive mapping of all submitted coordinates in the Kathmandu Valley
              </p>
            </div>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {reports.length} Location Pins
            </span>
          </div>

          <LeafletMap
            reports={reports}
            onReportClick={(rep) => onSelectReport(rep)}
            height="260px"
            zoom={13}
            className="rounded-md border border-slate-200 overflow-hidden"
          />
        </div>
      )}

      {/* Reports Section with Filter Bar */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
        {/* Section Filter Header */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Incident Reports & Tracking</h2>
            <p className="text-xs text-slate-500">
              Select any report to inspect collector dispatch status, location, and resolution proof
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs px-2.5 py-1.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
            >
              <option value="ALL">All Statuses</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="VERIFIED">Verified</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="COLLECTOR_EN_ROUTE">Collector En Route</option>
              <option value="VERIFIED_COMPLETED">Completed</option>
            </select>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs px-2.5 py-1.5 bg-white border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-700 focus:outline-hidden font-medium text-slate-800"
            >
              <option value="ALL">All Categories</option>
              <option value="Plastic">Plastic</option>
              <option value="Organic">Organic</option>
              <option value="Paper">Paper</option>
              <option value="Glass">Glass</option>
              <option value="Metal">Metal</option>
              <option value="Mixed Waste">Mixed Waste</option>
            </select>

            <button
              onClick={fetchCitizenReports}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-md transition-colors cursor-pointer border border-transparent hover:border-slate-300"
              title="Refresh reports"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Reports List */}
        <div className="p-4">
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-500 font-medium">Loading reports...</div>
          ) : reports.length === 0 ? (
            <div className="py-12 text-center max-w-sm mx-auto space-y-3">
              <div className="w-10 h-10 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center mx-auto border border-slate-200">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No reports found</h3>
              <p className="text-xs text-slate-500">
                You have not submitted any waste reports yet, or no reports match the selected filters.
              </p>
              <button
                onClick={onOpenReportModal}
                className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
              >
                Submit First Waste Report
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reports.map((report) => {
                const badge = STATUS_BADGES[report.status] || STATUS_BADGES.SUBMITTED;

                return (
                  <div
                    key={report.id}
                    onClick={() => onSelectReport(report)}
                    className="group bg-white border border-slate-200 hover:border-emerald-700 rounded-lg overflow-hidden shadow-xs hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between"
                  >
                    {/* Image Thumbnail */}
                    <div className="aspect-video w-full bg-slate-900 relative overflow-hidden">
                      <img
                        src={report.imageUrl}
                        alt={report.wasteCategory}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900/90 text-white border border-slate-700">
                          {report.wasteCategory}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-600 text-white">
                          {report.urgency}
                        </span>
                      </div>

                      <div className="absolute bottom-2 right-2">
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded border shadow-xs ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                    </div>

                    {/* Report Information */}
                    <div className="p-4 space-y-2 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-emerald-800">
                          {report.reportCode}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {new Date(report.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed font-normal">
                        {report.description}
                      </p>

                      <div className="flex items-start gap-1 text-[11px] text-slate-600 pt-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="truncate">{report.location.address}</span>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                      {report.assignedCollectorName ? (
                        <span className="text-[11px] text-blue-800 font-semibold truncate">
                          Collector: {report.assignedCollectorName.split(' ')[0]}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500">Awaiting municipal dispatch</span>
                      )}

                      <span className="text-emerald-800 font-semibold inline-flex items-center gap-1">
                        Inspect Details ›
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
