import React, { useState, useRef } from 'react';
import {
  Settings,
  Building2,
  CreditCard,
  Users,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
  Camera,
  Trash2,
  Upload,
  User as UserIcon,
  AlertCircle,
  Mail,
  Phone as PhoneIcon,
  Briefcase,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { UserAvatar } from '../common/UserAvatar';

export const SettingsView: React.FC = () => {
  const { currentUser, users, updateUser, resetUsers } = useAuth();
  const { resetDemoData } = useData();

  const [activeTab, setActiveTab] = useState<'profile' | 'company' | 'gateways' | 'users'>('profile');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Current User Profile Fields
  const [userName, setUserName] = useState(currentUser.name);
  const [userEmail, setUserEmail] = useState(currentUser.email);
  const [userPhone, setUserPhone] = useState(currentUser.phone || '');
  const [userDesignation, setUserDesignation] = useState(currentUser.designation || '');

  // File Input Ref for Avatar Upload
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const staffFileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedStaffForAvatar, setSelectedStaffForAvatar] = useState<string | null>(null);

  // Company Settings
  const [companyName, setCompanyName] = useState('KMZ Travels & Tours (Pvt) Ltd');
  const [ownerName, setOwnerName] = useState('Toheed Asghar Shahid');
  const [address, setAddress] = useState('P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad');
  const [whatsapp, setWhatsapp] = useState('03018647596');
  const [phone, setPhone] = useState('03147861122');
  const [ntnNumber, setNtnNumber] = useState('NTN-7492018-9');
  const [dtsLicense, setDtsLicense] = useState('DTS/FSD/2024/9912');

  // Payment Gateways
  const [meezanMerchantId, setMeezanMerchantId] = useState('MEEZAN-KMZ-88912');
  const [meezanApiKey, setMeezanApiKey] = useState('mzn_live_sk_991823719238129312');
  const [hblMerchantId, setHblMerchantId] = useState('HBL-PAY-FSD-4410');
  const [jazzcashMerchantId, setJazzcashMerchantId] = useState('MC-JAZZ-KMZ-03018647596');
  const [easypaisaMerchantId, setEasypaisaMerchantId] = useState('EP-KMZ-77182');

  // Image Upload Validation & Processing
  const processImageFile = (file: File, onSuccess: (dataUrl: string) => void) => {
    setErrorMessage(null);

    // Validate type: JPG, JPEG, PNG, WebP
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setErrorMessage('Invalid file format. Please select a JPG, JPEG, PNG, or WebP image.');
      return;
    }

    // Validate size: 5MB limit
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setErrorMessage('File size exceeds 5MB limit. Please select a smaller photo.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (reader.result) {
        onSuccess(reader.result as string);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read image file. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file, (dataUrl) => {
        updateUser({
          ...currentUser,
          avatar: dataUrl,
        });
      });
    }
    // reset input
    e.target.value = '';
  };

  const handleRemoveAvatar = () => {
    updateUser({
      ...currentUser,
      avatar: undefined,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleStaffAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedStaffForAvatar) {
      const targetUser = users.find((u) => u.id === selectedStaffForAvatar);
      if (targetUser) {
        processImageFile(file, (dataUrl) => {
          updateUser({
            ...targetUser,
            avatar: dataUrl,
          });
        });
      }
    }
    e.target.value = '';
    setSelectedStaffForAvatar(null);
  };

  const handleRemoveStaffAvatar = (staffId: string) => {
    const targetUser = users.find((u) => u.id === staffId);
    if (targetUser) {
      updateUser({
        ...targetUser,
        avatar: undefined,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      ...currentUser,
      name: userName,
      email: userEmail,
      phone: userPhone,
      designation: userDesignation,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveSystemSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reload entire demo dataset? This will reset all sample records.')) {
      resetDemoData();
      resetUsers();
      alert('CRM Data successfully reset to fresh demo dataset!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-amber-400" />
            CRM System Settings & Admin Profile
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Manage your Admin profile photo, company details, payment gateway integrations, and staff permissions.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-4 py-2 bg-zinc-950 border border-amber-500/30 text-amber-300 hover:text-amber-400 hover:bg-amber-500/10 rounded-xl text-xs font-bold transition-all"
        >
          <RotateCcw className="w-4 h-4 text-amber-400" />
          <span>Reload Demo Dataset</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-800 gap-2 overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all shrink-0 ${
            activeTab === 'profile'
              ? 'border-amber-400 text-amber-300 bg-zinc-900/60'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <UserIcon className="w-4 h-4" /> Admin Profile & Avatar
        </button>
        <button
          onClick={() => setActiveTab('company')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all shrink-0 ${
            activeTab === 'company'
              ? 'border-amber-400 text-amber-300 bg-zinc-900/60'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Building2 className="w-4 h-4" /> Company Profile
        </button>
        <button
          onClick={() => setActiveTab('gateways')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all shrink-0 ${
            activeTab === 'gateways'
              ? 'border-amber-400 text-amber-300 bg-zinc-900/60'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <CreditCard className="w-4 h-4" /> Payment Gateways
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all shrink-0 ${
            activeTab === 'users'
              ? 'border-amber-400 text-amber-300 bg-zinc-900/60'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Users className="w-4 h-4" /> Staff & Permissions
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Profile settings and avatar updated successfully!
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400" />
          {errorMessage}
        </div>
      )}

      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleAvatarFileChange}
        accept="image/jpeg,image/png,image/jpg,image/webp"
        className="hidden"
      />
      <input
        type="file"
        ref={staffFileInputRef}
        onChange={handleStaffAvatarChange}
        accept="image/jpeg,image/png,image/jpg,image/webp"
        className="hidden"
      />

      {/* Profile & Avatar Tab */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Avatar Upload Card */}
          <div className="p-6 bg-zinc-900/90 rounded-2xl border border-amber-500/20 flex flex-col items-center text-center space-y-4">
            <h3 className="text-sm font-bold text-amber-400 font-serif uppercase tracking-wider">
              Profile Photo
            </h3>

            <div className="relative group">
              <UserAvatar user={currentUser} className="w-32 h-32 rounded-2xl ring-4 ring-amber-400/50 shadow-2xl" />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity flex flex-col items-center justify-center text-white text-xs font-bold gap-1"
              >
                <Camera className="w-6 h-6 text-amber-400" />
                <span>Change Photo</span>
              </button>
            </div>

            <div className="space-y-1">
              <div className="font-extrabold text-white text-base">{currentUser.name}</div>
              <div className="text-xs text-amber-400 font-mono uppercase">{currentUser.role.replace('_', ' ')}</div>
              <div className="text-[11px] text-zinc-400">{currentUser.designation || 'KMZ Executive'}</div>
            </div>

            <div className="flex flex-col w-full gap-2 pt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-black text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" /> Upload New Photo
              </button>

              {currentUser.avatar && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  className="w-full py-2 bg-zinc-950 border border-rose-500/30 hover:border-rose-500 text-rose-400 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove Photo
                </button>
              )}
            </div>

            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-[10px] text-zinc-400 text-left space-y-1 w-full">
              <div className="font-bold text-amber-300">File Validation Rules:</div>
              <div>• Formats: JPG, JPEG, PNG, WebP</div>
              <div>• Maximum File Size: 5 MB</div>
              <div>• Auto-displays in Header, Sidebar, and Dashboard</div>
            </div>
          </div>

          {/* Edit Profile Info Form */}
          <div className="lg:col-span-2 p-6 bg-zinc-900/90 rounded-2xl border border-amber-500/20 space-y-5">
            <h3 className="text-sm font-bold text-amber-400 font-serif flex items-center gap-2">
              <UserIcon className="w-4 h-4" /> Edit Account Details
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      className="w-full pl-9 pr-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      required
                      className="w-full pl-9 pr-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                    Phone / Contact
                  </label>
                  <div className="relative">
                    <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <input
                      type="text"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                    Designation / Title
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <input
                      type="text"
                      value={userDesignation}
                      onChange={(e) => setUserDesignation(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">System Access Role</div>
                  <div className="text-[10px] text-zinc-400 uppercase font-mono">
                    {currentUser.role}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] uppercase border border-emerald-500/30">
                  Full Authorization
                </span>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-extrabold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> Save Profile Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Company Profile Tab */}
      {activeTab === 'company' && (
        <form onSubmit={handleSaveSystemSettings} className="space-y-6">
          <div className="p-6 bg-zinc-900/90 rounded-2xl border border-amber-500/20 space-y-4">
            <h3 className="text-sm font-bold text-amber-400 font-serif flex items-center gap-2">
              <Building2 className="w-4 h-4" /> KMZ Travels Official Business Profile
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white font-semibold"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  Owner & Managing Director
                </label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-amber-300 font-bold"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  Official WhatsApp Number
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-emerald-400 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  Landline / Direct Contact
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  Faisalabad Office Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  Tax Registration NTN
                </label>
                <input
                  type="text"
                  value={ntnNumber}
                  onChange={(e) => setNtnNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-zinc-300 font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[10px] font-bold mb-1">
                  DTS License Registration
                </label>
                <input
                  type="text"
                  value={dtsLicense}
                  onChange={(e) => setDtsLicense(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-zinc-300 font-mono"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-extrabold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Business Profile
            </button>
          </div>
        </form>
      )}

      {/* Payment Gateways Tab */}
      {activeTab === 'gateways' && (
        <form onSubmit={handleSaveSystemSettings} className="space-y-6">
          <div className="p-6 bg-zinc-900/90 rounded-2xl border border-amber-500/20 space-y-5">
            <h3 className="text-sm font-bold text-amber-400 font-serif flex items-center gap-2">
              <CreditCard className="w-4 h-4" /> Payment Gateways & Merchant Accounts
            </h3>

            {/* Meezan Bank Gateway */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-400 text-xs">Meezan Bank Digital Gateway</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  ACTIVE
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-zinc-500 text-[10px]">Merchant ID</label>
                  <input
                    type="text"
                    value={meezanMerchantId}
                    onChange={(e) => setMeezanMerchantId(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-lg text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-[10px]">API Secret Key</label>
                  <input
                    type="password"
                    value={meezanApiKey}
                    onChange={(e) => setMeezanApiKey(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* JazzCash & EasyPaisa */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
                <span className="font-bold text-amber-300 text-xs">JazzCash Merchant Wallet</span>
                <div>
                  <label className="block text-zinc-500 text-[10px]">Merchant Code</label>
                  <input
                    type="text"
                    value={jazzcashMerchantId}
                    onChange={(e) => setJazzcashMerchantId(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs">
                <span className="font-bold text-emerald-400 text-xs">EasyPaisa Merchant Account</span>
                <div>
                  <label className="block text-zinc-500 text-[10px]">Store ID</label>
                  <input
                    type="text"
                    value={easypaisaMerchantId}
                    onChange={(e) => setEasypaisaMerchantId(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 rounded-lg text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-extrabold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Payment Gateways
            </button>
          </div>
        </form>
      )}

      {/* Staff & Permissions Tab */}
      {activeTab === 'users' && (
        <div className="p-6 bg-zinc-900/90 rounded-2xl border border-amber-500/20 space-y-4">
          <h3 className="text-sm font-bold text-amber-400 font-serif flex items-center gap-2">
            <Users className="w-4 h-4" /> System Users & Staff Profile Photos
          </h3>

          <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl overflow-hidden">
            {users.map((u) => (
              <div key={u.id} className="p-4 bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <UserAvatar user={u} className="w-10 h-10 rounded-xl" />
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      {u.name}
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 uppercase">
                        {u.role}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-400">{u.email} • {u.designation || 'Staff'}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStaffForAvatar(u.id);
                      staffFileInputRef.current?.click();
                    }}
                    className="px-3 py-1.5 bg-zinc-900 border border-amber-500/30 hover:border-amber-400 text-amber-300 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Change Photo</span>
                  </button>

                  {u.avatar && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStaffAvatar(u.id)}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 transition-colors"
                      title="Remove User Avatar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold pl-2">
                    <ShieldCheck className="w-3.5 h-3.5" /> Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
