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
  ChevronRight,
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
  VERIFIED: { bg: 'bg-emerald-50', text: 'text-emerald-950', border: 'border-emerald-200', label: 'Verified' },
  ASSIGNED: { bg: 'bg-emerald-50', text: 'text-emerald-950', border: 'border-emerald-200', label: 'Assigned to Ward' },
  COLLECTOR_EN_ROUTE: { bg: 'bg-emerald-50', text: 'text-emerald-950', border: 'border-emerald-200', label: 'Collector En Route' },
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-2 mb-2 text-sm text-emerald-950">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="font-semibold">Ward {user?.wardNumber || 1} · Kalaiya, Bara</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-600">Sanitation operations</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">Clean Kalaiya starts here</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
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
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-950 hover:bg-emerald-900 active:bg-emerald-950 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Report Waste</span>
          </button>

          <button
            onClick={onOpenRewardsModal}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-white hover:bg-slate-50 text-emerald-950 border border-slate-300 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-amber-200" />
            <span>{user?.rewardPoints || 0} Eco Points</span>
          </button>
        </div>
      </div>

      {/* Realistic Operational Statistics (Prompt Section 6) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="civic-card-interactive bg-white p-4 rounded-2xl border border-slate-200">
          <span className="text-xs font-medium text-slate-500 block">My Reports</span>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-1">{stats.total}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Total submitted in Kalaiya</span>
        </div>

        <div className="civic-card-interactive bg-white p-4 rounded-2xl border border-slate-200">
          <span className="text-xs font-medium text-slate-500 block">In Progress</span>
          <p className="text-2xl font-bold font-mono text-amber-700 mt-1">{stats.active}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Under review or dispatched</span>
        </div>

        <div className="civic-card-interactive bg-white p-4 rounded-2xl border border-slate-200">
          <span className="text-xs font-medium text-slate-500 block">Completed</span>
          <p className="text-2xl font-bold font-mono text-emerald-800 mt-1">{stats.completed}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Cleaned & verified</span>
        </div>

        <div className="civic-card-interactive bg-white p-4 rounded-2xl border border-slate-200">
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
        <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Geospatial Waste Locations
              </h2>
              <p className="text-[11px] text-slate-500">
                Explore waste reports across Kalaiya, Bara
              </p>
            </div>
            <span className="text-xs text-slate-600">{reports.length} reports</span>
          </div>

          <LeafletMap
            reports={reports}
            onReportClick={(rep) => onSelectReport(rep)}
            height="260px"
            zoom={13}
            className="rounded-lg overflow-hidden"
          />
        </div>
      )}

      {/* Reports Section with Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {/* Section Filter Header */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reports List */}
        <div className="px-4">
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
            <div className="divide-y divide-slate-200">
              {reports.map((report) => {
                const badge = STATUS_BADGES[report.status] || STATUS_BADGES.SUBMITTED;

                return (
                  <button
                    type="button"
                    key={report.id}
                    onClick={() => onSelectReport(report)}
                    className="group w-full flex items-center gap-4 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg bg-slate-100 overflow-hidden">
                      <img
                        src={report.imageUrl}
                        alt={report.wasteCategory}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-semibold text-slate-900">{report.wasteCategory}</span>
                        <span className="text-xs font-mono text-slate-500">{report.reportCode}</span>
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${badge.bg} ${badge.text} ${badge.border}`}>
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 line-clamp-1 sm:line-clamp-2 leading-relaxed font-normal">
                        {report.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <MapPin className="w-4 h-4 text-emerald-950 shrink-0" />
                          {report.location.address}
                        </span>
                        <span>{report.urgency} priority</span>
                        <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="hidden sm:flex shrink-0 items-center gap-2 text-xs text-slate-600">
                      <span className="max-w-32 truncate">
                        {report.assignedCollectorName
                          ? `Collector: ${report.assignedCollectorName.split(' ')[0]}`
                          : 'Awaiting dispatch'}
                      </span>
                      <ChevronRight className="w-4 h-4 text-emerald-950" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
