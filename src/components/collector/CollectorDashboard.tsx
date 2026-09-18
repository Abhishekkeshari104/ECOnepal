import React, { useState, useEffect } from 'react';
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  Navigation,
  Camera,
  Play,
  Check,
  AlertTriangle,
  RefreshCw,
  Phone,
  Shield,
  Layers,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { WasteReport, CollectorProfile } from '../../types';
import { LeafletMap } from '../map/LeafletMap';
import { CompletePickupModal } from './CompletePickupModal';

interface CollectorDashboardProps {
  onSelectReport: (report: WasteReport) => void;
}

export const CollectorDashboard: React.FC<CollectorDashboardProps> = ({ onSelectReport }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<CollectorProfile | null>(null);
  const [tasks, setTasks] = useState<WasteReport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'MAP'>('PENDING');
  const [selectedTaskForComplete, setSelectedTaskForComplete] = useState<WasteReport | null>(null);
  const [activeNavTask, setActiveNavTask] = useState<WasteReport | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // Simulated collector vehicle location: Kathmandu Ward 1/3 corridor
  const [currentCoords, setCurrentCoords] = useState<{ latitude: number; longitude: number }>({
    latitude: 27.719,
    longitude: 85.321,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [profData, allTasks] = await Promise.all([
        api.getCollectorProfile().catch(() => null),
        api.getCollectorTasks(),
      ]);
      if (profData) setProfile(profData);
      setTasks(allTasks);

      // Set active navigation task if one is currently en route
      const enRoute = allTasks.find((t) => t.status === 'COLLECTOR_EN_ROUTE');
      if (enRoute) setActiveNavTask(enRoute);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update simulated vehicle location
  const handleSimulateGPSMove = async () => {
    const newCoords = {
      latitude: Number((currentCoords.latitude + (Math.random() - 0.5) * 0.003).toFixed(5)),
      longitude: Number((currentCoords.longitude + (Math.random() - 0.5) * 0.003).toFixed(5)),
    };
    setCurrentCoords(newCoords);
    try {
      await api.updateCollectorLocation(newCoords.latitude, newCoords.longitude);
    } catch (e) {
      console.warn(e);
    }
  };

  // Collector actions
  const handleAcceptTask = async (taskId: string) => {
    setActionLoadingId(taskId);
    try {
      await api.acceptTask(taskId);
      await fetchData();
    } catch (e: any) {
      alert(e.message || 'Failed to accept task');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleStartRoute = async (task: WasteReport) => {
    setActionLoadingId(task.id);
    try {
      await api.startRoute(task.id);
      setActiveNavTask(task);
      setActiveTab('MAP');
      await fetchData();
    } catch (e: any) {
      alert(e.message || 'Failed to start route');
    } finally {
      setActionLoadingId(null);
    }
  };

  // Categorize tasks
  const pendingTasks = tasks.filter((t) => t.status === 'ASSIGNED');
  const inProgressTasks = tasks.filter((t) => t.status === 'COLLECTOR_EN_ROUTE');
  const completedTasks = tasks.filter((t) => ['COLLECTED', 'VERIFIED_COMPLETED'].includes(t.status));

  return (
    <div className="space-y-6">
      {/* Collector Duty Header */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-800 font-bold shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
                  Field Dispatch Console
                </span>
                <span className="text-xs text-emerald-800 font-semibold flex items-center gap-1.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" /> Live Fleet Link Active
                </span>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 mt-1">
                {profile?.name || user?.name || 'Collector Unit #1'}
              </h1>
              <p className="text-xs text-slate-600 mt-0.5 font-medium">
                Sanitation Vehicle: <span className="text-slate-900 font-mono font-bold">{profile?.vehicleNumber || 'BA 2 CHA 4491'}</span> ({profile?.vehicleType || 'Compactor Truck'}) • Assigned Zone:{' '}
                <span className="text-slate-900 font-semibold">{profile?.assignedZone || 'Ward 1 Naxal & Ward 3 Lazimpat'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSimulateGPSMove}
              className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-md border border-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Broadcast Live GPS Ping"
            >
              <Navigation className="w-3.5 h-3.5 text-blue-700" />
              <span>Simulate GPS Ping</span>
            </button>

            <button
              onClick={fetchData}
              className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-md border border-slate-300 transition-colors cursor-pointer shadow-xs"
              title="Refresh Task Queue"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Pending Queue</span>
          <p className="text-2xl font-bold font-mono text-amber-700 mt-1">{pendingTasks.length}</p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Assigned by Ward Desk</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">En Route (Active)</span>
          <p className="text-2xl font-bold font-mono text-blue-700 mt-1">{inProgressTasks.length}</p>
          <span className="text-[11px] text-blue-700 mt-0.5 block">Navigating to site</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Pickups Completed</span>
          <p className="text-2xl font-bold font-mono text-emerald-800 mt-1">
            {profile?.completedPickupsCount || completedTasks.length}
          </p>
          <span className="text-[11px] text-emerald-800 mt-0.5 block">Verified photo logged</span>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs">
          <span className="text-xs font-medium text-slate-500 block">Municipal Rating</span>
          <p className="text-2xl font-bold font-mono text-slate-900 mt-1">
            {profile?.rating || '4.9'}<span className="text-sm font-sans font-normal text-slate-500"> / 5.0</span>
          </p>
          <span className="text-[11px] text-slate-500 mt-0.5 block">Citizen satisfaction index</span>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('PENDING')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'PENDING'
                  ? 'bg-amber-700 text-white border-amber-800 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <span>Pending Tasks</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/15">
                {pendingTasks.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('IN_PROGRESS')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'IN_PROGRESS'
                  ? 'bg-blue-700 text-white border-blue-800 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <span>In Progress (En Route)</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/15">
                {inProgressTasks.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('COMPLETED')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'COMPLETED'
                  ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <span>Completed Pickups</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/15">
                {completedTasks.length}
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
              <Navigation className="w-3.5 h-3.5" />
              <span>Route & Nav Map</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-4">
          {activeTab === 'MAP' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Live Dispatch & Navigation Route
                  </h2>
                  <p className="text-xs text-slate-500">
                    Vehicle location (🚛) and active collection waypoint in Kathmandu Valley
                  </p>
                </div>

                {activeNavTask && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded border border-blue-200 font-mono">
                      Navigating: {activeNavTask.reportCode}
                    </span>
                    <button
                      onClick={() => setSelectedTaskForComplete(activeNavTask)}
                      className="px-3 py-1 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer border border-emerald-950"
                    >
                      Complete Pickup
                    </button>
                  </div>
                )}
              </div>

              <LeafletMap
                collectorLocation={currentCoords}
                targetReport={activeNavTask || inProgressTasks[0] || pendingTasks[0]}
                reports={tasks}
                height="450px"
                zoom={14}
                className="rounded-md border border-slate-200 overflow-hidden"
              />
            </div>
          ) : (
            <div>
              {/* Task Cards Grid */}
              {(() => {
                const currentList =
                  activeTab === 'PENDING'
                    ? pendingTasks
                    : activeTab === 'IN_PROGRESS'
                    ? inProgressTasks
                    : completedTasks;

                if (currentList.length === 0) {
                  return (
                    <div className="py-12 text-center text-slate-500 text-xs">
                      No tasks in this category. Check other tabs or wait for municipal dispatch assignments.
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentList.map((task) => (
                      <div
                        key={task.id}
                        className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs hover:border-slate-400 transition-all flex flex-col justify-between"
                      >
                        {/* Task Header & Image */}
                        <div>
                          <div className="aspect-video w-full bg-slate-900 relative">
                            <img
                              src={
                                task.collectionProof?.proofImageUrl || task.imageUrl
                              }
                              alt={task.wasteCategory}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 left-2 flex items-center gap-1.5">
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900/90 text-white border border-slate-700">
                                {task.wasteCategory}
                              </span>
                              <span
                                className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                                  task.urgency === 'CRITICAL'
                                    ? 'bg-red-700 text-white'
                                    : task.urgency === 'HIGH'
                                    ? 'bg-amber-600 text-white'
                                    : 'bg-blue-700 text-white'
                                }`}
                              >
                                {task.urgency} Priority
                              </span>
                            </div>

                            <div className="absolute bottom-2 right-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/95 text-slate-900 border border-slate-200 shadow-xs">
                                Ward {task.location.wardNumber || '1'}
                              </span>
                            </div>
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono font-bold text-slate-900">
                                {task.reportCode}
                              </span>
                              <span className="text-[11px] text-slate-500 font-mono">
                                {new Date(task.createdAt).toLocaleDateString()}
                              </span>
                            </div>

                            <p className="text-xs text-slate-700 font-normal line-clamp-2 leading-relaxed">
                              {task.description}
                            </p>

                            <div className="flex items-start gap-1 text-[11px] text-slate-600 pt-1">
                              <MapPin className="w-3.5 h-3.5 text-emerald-800 shrink-0 mt-0.5" />
                              <span className="font-medium truncate">{task.location.address}</span>
                            </div>

                            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                              <span>Reporter: <strong className="text-slate-700">{task.citizenName}</strong></span>
                              {task.citizenPhone && <span className="font-mono">📞 {task.citizenPhone}</span>}
                            </div>
                          </div>
                        </div>

                        {/* Task Action Buttons */}
                        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            onClick={() => onSelectReport(task)}
                            className="px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                          >
                            View Details
                          </button>

                          <div className="flex items-center gap-1.5">
                            {task.status === 'ASSIGNED' && (
                              <button
                                onClick={() => handleStartRoute(task)}
                                disabled={actionLoadingId === task.id}
                                className="px-3 py-1.5 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold text-xs rounded-md transition-colors flex items-center gap-1 shadow-xs cursor-pointer border border-blue-900"
                              >
                                <Play className="w-3.5 h-3.5" />
                                <span>Start En Route</span>
                              </button>
                            )}

                            {task.status === 'COLLECTOR_EN_ROUTE' && (
                              <button
                                onClick={() => setSelectedTaskForComplete(task)}
                                className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white font-semibold text-xs rounded-md transition-colors flex items-center gap-1 shadow-xs cursor-pointer border border-emerald-950"
                              >
                                <Camera className="w-3.5 h-3.5" />
                                <span>Complete Pickup</span>
                              </button>
                            )}

                            {['COLLECTED', 'VERIFIED_COMPLETED'].includes(task.status) && (
                              <span className="text-emerald-800 font-semibold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> Finished
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>

      {/* Complete Pickup Modal */}
      {selectedTaskForComplete && (
        <CompletePickupModal
          report={selectedTaskForComplete}
          onClose={() => setSelectedTaskForComplete(null)}
          onSuccess={() => {
            setSelectedTaskForComplete(null);
            fetchData();
          }}
        />
      )}
    </div>
  );
};
