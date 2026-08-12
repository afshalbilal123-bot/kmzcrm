import React, { useState } from 'react';
import {
  Search,
  Bell,
  UserCheck,
  Calendar,
  Sparkles,
  ChevronDown,
  CheckCheck,
  ShieldAlert,
  LogOut,
  Building2,
  ExternalLink,
  Info,
  Phone,
  MapPin,
  User as UserIcon,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Modal } from '../common/Modal';
import { UserAvatar } from '../common/UserAvatar';

export const Header: React.FC = () => {
  const { currentUser, users, switchUserRole, isCustomer, resetUsers } = useAuth();
  const {
    searchTerm,
    setSearchTerm,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setActiveTab,
    resetDemoData,
  } = useData();

  const handleResetData = () => {
    if (window.confirm('Reload complete demo dataset? Any temporary changes will be replaced with fresh realistic CRM records.')) {
      resetDemoData();
      resetUsers();
    }
  };

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showCompanyModal, setShowCompanyModal] = useState(false);

  // Filter notifications based on role/customer
  const filteredNotifications = notifications.filter((n) => {
    if (isCustomer) {
      return n.targetCustomerId === currentUser.customerId || !n.targetCustomerId;
    }
    return true;
  });

  const unreadCount = filteredNotifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-amber-500/20 px-4 sm:px-6 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 p-0.5 shadow-lg shadow-amber-500/20">
            <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center font-serif font-black text-amber-400 text-lg tracking-widest">
              KMZ
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold font-serif tracking-wide text-white">
                KMZ Travels & Tours
              </h1>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-amber-500/10 text-amber-300 border border-amber-500/30">
                LUXURY CRM
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-medium">
              Umrah & Hajj Pilgrimage Operations Portal
            </p>
          </div>
        </div>

        {/* Center Search Input */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Pilgrim name, Passport #, Booking Ref or Phone..."
              className="w-full pl-10 pr-4 py-2 bg-zinc-900/90 border border-amber-500/20 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/40 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Reload Demo Data Button */}
          <button
            onClick={handleResetData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-amber-400 hover:border-amber-500/40 text-xs font-semibold transition-all"
            title="Reload Complete Demo Dataset"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">Reload Demo Data</span>
          </button>

          {/* Company Profile Info Button */}
          <button
            onClick={() => setShowCompanyModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 text-xs font-bold transition-all"
            title="KMZ Company Profile & Contacts"
          >
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">KMZ Info</span>
          </button>

          {/* Quick Customer Portal Button if in Admin/Staff */}
          {!isCustomer && (
            <button
              onClick={() => setActiveTab('customer-portal')}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-semibold transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Customer Portal Preview</span>
            </button>
          )}

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 rounded-xl bg-zinc-900 border border-amber-500/20 text-zinc-300 hover:text-amber-400 hover:border-amber-500/50 transition-all"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-zinc-950 font-black text-[10px] flex items-center justify-center animate-bounce shadow-md shadow-amber-500/50">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-zinc-950 border border-amber-500/30 rounded-2xl shadow-2xl shadow-black/80 z-50 overflow-hidden">
                <div className="p-4 border-b border-amber-500/20 bg-zinc-900 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase">
                      Notifications ({unreadCount} new)
                    </span>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsAsRead}
                      className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 font-medium"
                    >
                      <CheckCheck className="w-3 h-3" /> Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-zinc-900">
                  {filteredNotifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-zinc-500">
                      No notifications found.
                    </div>
                  ) : (
                    filteredNotifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationAsRead(n.id);
                          if (n.linkTab) setActiveTab(n.linkTab);
                          setShowNotifications(false);
                        }}
                        className={`p-3.5 hover:bg-zinc-900/80 cursor-pointer transition-colors ${
                          !n.read ? 'bg-amber-500/5' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                            {!n.read && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                            {n.title}
                          </h4>
                          <span className="text-[10px] text-zinc-500">{n.date}</span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Role / User Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-950 border border-amber-500/30 hover:border-amber-400 transition-all text-left group"
            >
              <UserAvatar user={currentUser} className="w-8 h-8 rounded-lg" showStatus={true} />
              <div className="hidden sm:block">
                <div className="text-xs font-bold text-zinc-100 flex items-center gap-1">
                  <span>{currentUser.name}</span>
                  <ChevronDown className="w-3 h-3 text-amber-400 group-hover:translate-y-0.5 transition-transform" />
                </div>
                <div className="text-[10px] font-medium text-amber-400 uppercase tracking-wider">
                  {currentUser.role.replace('_', ' ')}
                </div>
              </div>
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-72 bg-zinc-950 border border-amber-500/30 rounded-2xl shadow-2xl shadow-black z-50 p-3 space-y-2">
                <div className="px-2 py-1.5 border-b border-zinc-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-amber-300">Logged in as {currentUser.name}</div>
                    <div className="text-[10px] text-zinc-400">{currentUser.email}</div>
                  </div>
                </div>

                {/* Edit Profile Quick Action */}
                <button
                  onClick={() => {
                    setActiveTab('settings');
                    setShowUserDropdown(false);
                  }}
                  className="w-full flex items-center gap-2 p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 text-xs font-bold transition-all"
                >
                  <UserIcon className="w-4 h-4 text-amber-400" />
                  <span>Edit Profile & Upload Avatar</span>
                </button>

                <div className="px-2 pt-1 border-t border-zinc-800">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    Switch User Account
                  </div>
                </div>

                <div className="space-y-1 max-h-56 overflow-y-auto custom-scrollbar">
                  {users.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => {
                        switchUserRole(u.id);
                        if (u.role === 'customer') setActiveTab('customer-portal');
                        setShowUserDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-medium text-left transition-colors ${
                        u.id === currentUser.id
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'text-zinc-300 hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <UserAvatar user={u} className="w-6 h-6 rounded-md" />
                        <div>
                          <div className="font-semibold text-zinc-100 line-clamp-1">{u.name}</div>
                          <div className="text-[10px] text-zinc-400 line-clamp-1">{u.designation || u.role}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-amber-400/80 shrink-0">
                        {u.role === 'super_admin' ? 'ADMIN' : u.role.toUpperCase()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Company Profile Modal */}
      <Modal
        isOpen={showCompanyModal}
        onClose={() => setShowCompanyModal(false)}
        title="KMZ Travels & Tours — Corporate Profile"
        subtitle="Licensed Hajj & Umrah Tour Operator Information"
      >
        <div className="space-y-6 text-xs text-zinc-300">
          <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/30 space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-200 p-0.5">
                <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center font-serif font-black text-amber-400 text-xl">
                  KMZ
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-white">KMZ Travels & Tours</h3>
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">
                  Premier Hajj & Umrah Operations
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <UserIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase font-bold block">Company Owner & Director</span>
                  <span className="text-white font-bold text-sm">Toheed Asghar Shahid</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase font-bold block">Head Office Address</span>
                  <span className="text-zinc-200 font-medium">P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-400 text-[10px] uppercase font-bold block">WhatsApp & Official Phone</span>
                  <div className="flex flex-wrap gap-3 mt-1">
                    <span className="font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      WhatsApp: 03018647596
                    </span>
                    <span className="font-mono font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      Contact: 03147861122
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] text-zinc-400 space-y-1">
            <div className="font-bold text-amber-300">Official Certification Note:</div>
            <p>
              All official receipts, salary slips, hotel vouchers, and pilgrim travel manifests generated through this CRM carry the legal authorization of Toheed Asghar Shahid, KMZ Travels & Tours Faisalabad.
            </p>
          </div>
        </div>
      </Modal>
    </header>
  );
};
