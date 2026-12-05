import React, { useState, useRef, useEffect } from 'react';
import {
  Bell,
  Award,
  Shield,
  Truck,
  User as UserIcon,
  ChevronDown,
  LogOut,
  CheckCheck,
  MapPin,
  FileText,
  Plus,
  Settings as SettingsIcon,
  Layers,
  CheckCircle2,
  Leaf,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { UserRole } from '../../types';

interface NavbarProps {
  onOpenReportModal?: () => void;
  onOpenRewardsModal?: () => void;
  onOpenAuthModal?: () => void;
  activeTab?: string;
  onSelectTab?: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReportModal,
  onOpenRewardsModal,
  onOpenAuthModal,
  activeTab,
  onSelectTab,
}) => {
  const { user, role, switchDemoRole, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllRead } = useNotifications();

  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  const roleMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target as Node)) {
        setShowRoleMenu(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getRoleLabel = (r: UserRole) => {
    switch (r) {
      case 'ADMIN':
        return 'Municipal Admin';
      case 'COLLECTOR':
        return 'Field Collector';
      default:
        return 'Citizen';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 sm:gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-emerald-950 text-white flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap text-base font-bold tracking-tight text-slate-900">
                    ECO <span className="text-emerald-800">NEPAL</span>
                  </span>
                  <span className="hidden sm:inline-block whitespace-nowrap px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 rounded">
                    Ward {user?.wardNumber || 1} · Kalaiya
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-normal leading-none hidden sm:block mt-0.5">
                  Smart Waste Management
                </p>
              </div>
            </div>

            {/* Center/Left Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 border-l border-slate-200 pl-4">
              {role === 'CITIZEN' && (
                <>
                  <button
                    onClick={() => onSelectTab && onSelectTab('DASHBOARD')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'DASHBOARD' || !activeTab
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('REPORTS')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'REPORTS'
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    My Reports
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('MAP')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'MAP'
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Local Map
                  </button>
                  <button
                    onClick={() => onOpenRewardsModal && onOpenRewardsModal()}
                    className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md transition-colors"
                  >
                    Rewards
                  </button>
                </>
              )}

              {role === 'COLLECTOR' && (
                <>
                  <button
                    onClick={() => onSelectTab && onSelectTab('PENDING')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'PENDING' || !activeTab
                        ? 'text-emerald-950 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Task Queue
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('IN_PROGRESS')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'IN_PROGRESS'
                        ? 'text-emerald-950 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Active Route
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('COMPLETED')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'COMPLETED'
                        ? 'text-emerald-950 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Completed
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('MAP')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'MAP'
                        ? 'text-emerald-950 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Navigation Map
                  </button>
                </>
              )}

              {role === 'ADMIN' && (
                <>
                  <button
                    onClick={() => onSelectTab && onSelectTab('REPORTS')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'REPORTS' || !activeTab
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Incident Registry
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('MAP')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'MAP'
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Operations Map
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('COLLECTORS')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'COLLECTORS'
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Collector Fleet
                  </button>
                  <button
                    onClick={() => onSelectTab && onSelectTab('SETTINGS')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      activeTab === 'SETTINGS'
                        ? 'text-emerald-900 font-semibold bg-emerald-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Settings
                  </button>
                </>
              )}
            </nav>
          </div>

          {/* Right: Actions, Notifications, Role, Profile */}
          <div className="flex items-center gap-2.5">
            {/* Primary Action Button (Citizen Report Waste) */}
            {role === 'CITIZEN' && onOpenReportModal && (
              <button
                id="navbar-report-waste-btn"
                onClick={onOpenReportModal}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950 hover:bg-emerald-900 text-white text-xs font-semibold rounded-md transition-colors border border-emerald-950 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Report Waste</span>
              </button>
            )}

            {/* Notifications Menu */}
            <div className="relative" ref={notifMenuRef}>
              <button
                id="navbar-notifications-btn"
                onClick={() => setShowNotifs(!showNotifs)}
                className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                title="Notifications"
                aria-label="View notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-950 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifs && (
                <div
                  id="notifications-popover"
                  className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg py-2 z-50"
                >
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">Notifications</p>
                      <p className="text-[11px] text-slate-500">{unreadCount} unread alerts</p>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-[11px] text-emerald-800 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCheck className="w-3 h-3" /> Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-500">No notifications yet.</div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markAsRead(notif.id)}
                          className={`p-3 text-xs hover:bg-slate-50 cursor-pointer transition-colors ${
                            !notif.read ? 'bg-emerald-50/40 font-medium' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1 mb-1">
                            <span className="font-semibold text-slate-900">{notif.title}</span>
                            {!notif.read && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-slate-600 text-[11px] leading-relaxed">{notif.message}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block font-mono">
                            {new Date(notif.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Role Indicator / Switcher */}
            <div className="relative" ref={roleMenuRef}>
              <button
                id="navbar-role-switcher-btn"
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md text-xs text-slate-700 transition-colors cursor-pointer"
              >
                {role === 'CITIZEN' ? (
                  <UserIcon className="w-4 h-4 text-slate-600 sm:hidden" />
                ) : role === 'COLLECTOR' ? (
                  <Truck className="w-4 h-4 text-slate-600 sm:hidden" />
                ) : (
                  <Shield className="w-4 h-4 text-slate-600 sm:hidden" />
                )}
                <span className="text-[11px] text-slate-500 hidden sm:inline">Role:</span>
                <span className="hidden sm:inline font-semibold text-slate-800">{getRoleLabel(role)}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {showRoleMenu && (
                <div
                  id="navbar-role-dropdown"
                  className="absolute right-0 mt-2 w-60 bg-white border border-slate-200 rounded-lg py-1.5 z-50 text-xs"
                >
                  <div className="px-3 py-1.5 border-b border-slate-100">
                    <p className="font-semibold text-slate-800">Switch Role</p>
                    <p className="text-[10px] text-slate-500">Preview multi-role workflow</p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        switchDemoRole('CITIZEN');
                        setShowRoleMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                        role === 'CITIZEN' ? 'bg-emerald-50 text-emerald-950 font-semibold' : 'text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <UserIcon className="w-3.5 h-3.5 text-slate-500" />
                        <div>
                          <p>Citizen</p>
                          <p className="text-[10px] text-slate-500">Report & track waste</p>
                        </div>
                      </div>
                      {role === 'CITIZEN' && <span className="text-emerald-800 text-xs">✓</span>}
                    </button>

                    <button
                      onClick={() => {
                        switchDemoRole('COLLECTOR');
                        setShowRoleMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                        role === 'COLLECTOR' ? 'bg-emerald-50 text-emerald-950 font-semibold' : 'text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-emerald-950" />
                        <div>
                          <p>Field Collector</p>
                          <p className="text-[10px] text-slate-500">Pickup task queue</p>
                        </div>
                      </div>
                      {role === 'COLLECTOR' && <CheckCircle2 className="w-4 h-4 text-emerald-950" />}
                    </button>

                    <button
                      onClick={() => {
                        switchDemoRole('ADMIN');
                        setShowRoleMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                        role === 'ADMIN' ? 'bg-emerald-50 text-emerald-950 font-semibold' : 'text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-emerald-700" />
                        <div>
                          <p>Municipal Admin</p>
                          <p className="text-[10px] text-slate-500">Dispatch & verification</p>
                        </div>
                      </div>
                      {role === 'ADMIN' && <span className="text-emerald-800 text-xs">✓</span>}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Clean User Profile Dropdown (Prompt Section 25) */}
            <div className="relative" ref={profileMenuRef}>
              <button
                id="navbar-profile-btn"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="User menu"
              >
                <img
                  src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={user?.name || 'User'}
                  className="w-7 h-7 rounded-full border border-slate-300 object-cover"
                />
                <span className="hidden lg:inline text-xs font-medium text-slate-800 max-w-[100px] truncate">
                  {user?.name || 'User'}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-500 hidden lg:inline" />
              </button>

              {showProfileMenu && (
                <div
                  id="navbar-profile-dropdown"
                  className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-lg py-2 z-50 text-xs"
                >
                  {/* Profile Header */}
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="font-semibold text-slate-900 leading-tight">{user?.name || 'User'}</p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{user?.email || 'citizen@econepal.org'}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {getRoleLabel(role)}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Ward {user?.wardNumber || 1}, {user?.municipality?.split(' ')[0] || 'Kalaiya'}
                      </span>
                    </div>
                  </div>

                  {/* Profile Actions */}
                  <div className="py-1">
                    {role === 'CITIZEN' && onOpenRewardsModal && (
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onOpenRewardsModal();
                        }}
                        className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <Award className="w-3.5 h-3.5 text-amber-600" />
                          <span>Eco Points</span>
                        </span>
                        <span className="font-mono font-semibold text-emerald-800">
                          {user?.rewardPoints || 0} pts
                        </span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        if (onOpenAuthModal) onOpenAuthModal();
                      }}
                      className="w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                    >
                      <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                      <span>Account Credentials</span>
                    </button>
                  </div>

                  <div className="border-t border-slate-100 pt-1">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-rose-700 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
