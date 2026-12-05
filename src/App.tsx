import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { Navbar } from './components/common/Navbar';
import { CitizenDashboard } from './components/citizen/CitizenDashboard';
import { CollectorDashboard } from './components/collector/CollectorDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ReportWasteModal } from './components/citizen/ReportWasteModal';
import { ReportDetailsModal } from './components/citizen/ReportDetailsModal';
import { RewardsModal } from './components/citizen/RewardsModal';
import { AuthModal } from './components/auth/AuthModal';
import { WasteReport } from './types';
import { api } from './services/api';
import { Leaf } from 'lucide-react';

const AppContent: React.FC = () => {
  const { role, isLoading } = useAuth();

  // Modal states
  const [showReportModal, setShowReportModal] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [inspectedReport, setInspectedReport] = useState<WasteReport | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(Date.now());

  const handleReportCreated = (newReport: WasteReport) => {
    setRefreshTrigger(Date.now());
  };

  const handleCancelReport = async (reportId: string) => {
    try {
      await api.cancelReport(reportId, 'Cancelled by citizen');
      setInspectedReport(null);
      setRefreshTrigger(Date.now());
    } catch (e: any) {
      alert(e.message || 'Failed to cancel report');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f4f5f8] flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-lg bg-emerald-950 text-white flex items-center justify-center mx-auto">
            <Leaf className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold text-slate-700">Connecting to Eco Nepal Civic System...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f5f8] text-slate-900 flex flex-col font-sans antialiased">
      {/* Platform Navigation */}
      <Navbar
        onOpenReportModal={() => setShowReportModal(true)}
        onOpenRewardsModal={() => setShowRewardsModal(true)}
        onOpenAuthModal={() => setShowAuthModal(true)}
      />

      {/* Main View Portals */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        {role === 'CITIZEN' && (
          <CitizenDashboard
            onOpenReportModal={() => setShowReportModal(true)}
            onOpenRewardsModal={() => setShowRewardsModal(true)}
            onSelectReport={(rep) => setInspectedReport(rep)}
            lastRefreshTrigger={refreshTrigger}
          />
        )}

        {role === 'COLLECTOR' && (
          <CollectorDashboard onSelectReport={(rep) => setInspectedReport(rep)} />
        )}

        {role === 'ADMIN' && (
          <AdminDashboard onSelectReport={(rep) => setInspectedReport(rep)} />
        )}
      </main>

      {/* Civic Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">ECO NEPAL</span>
            <span>•</span>
            <span>Kalaiya Solid Waste Management & Sanitation Initiative</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Bara District • Madhesh Province</span>
            <span>•</span>
            <span>Clean City Citizen Charter</span>
            <span>•</span>
            <span>Kalaiya Sub-Metropolitan City</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <ReportWasteModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onSuccess={handleReportCreated}
      />

      <ReportDetailsModal
        report={inspectedReport}
        onClose={() => setInspectedReport(null)}
        onCancelReport={handleCancelReport}
      />

      <RewardsModal
        isOpen={showRewardsModal}
        onClose={() => setShowRewardsModal(false)}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
}
