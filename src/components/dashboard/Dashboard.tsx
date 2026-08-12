import React, { useState } from 'react';
import {
  DollarSign,
  CalendarDays,
  Users,
  FileCheck2,
  TrendingUp,
  Plus,
  ArrowRight,
  Filter,
  CreditCard,
  Building,
  Plane,
  Sparkles,
  Banknote,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../common/StatCard';
import { GoldBadge } from '../common/GoldBadge';
import { UserAvatar } from '../common/UserAvatar';

export const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const {
    bookings,
    customers,
    payments,
    invoices,
    expenses,
    salarySlips,
    setActiveTab,
    searchTerm,
  } = useData();

  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');

  // Filter calculations based on dateFilter
  const now = new Date();
  const filteredBookings = bookings.filter((b) => {
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const match =
        b.customerName.toLowerCase().includes(term) ||
        b.bookingNumber.toLowerCase().includes(term) ||
        b.customerPhone.includes(term) ||
        b.packageName.toLowerCase().includes(term);
      if (!match) return false;
    }

    if (dateFilter === 'all') return true;
    const bDate = new Date(b.createdAt);
    if (dateFilter === 'today') {
      return bDate.toDateString() === now.toDateString();
    }
    if (dateFilter === 'week') {
      const diff = (now.getTime() - bDate.getTime()) / (1000 * 3600 * 24);
      return diff <= 7;
    }
    if (dateFilter === 'month') {
      return bDate.getMonth() === now.getMonth() && bDate.getFullYear() === now.getFullYear();
    }
    return true;
  });

  // Key KPI metrics
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalPaid = bookings.reduce((sum, b) => sum + b.paidAmount, 0);
  const totalReceivables = bookings.reduce((sum, b) => sum + b.balanceAmount, 0);
  const totalPilgrims = bookings.reduce((sum, b) => sum + (b.paxAdults + b.paxChildren + b.paxInfants), 0);
  const visasIssued = bookings.filter((b) => b.visa.status === 'Issued' || b.visa.status === 'Approved').length;
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalPaid - totalExpenses;

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-amber-500/30 relative overflow-hidden shadow-2xl">
        <div className="flex items-center gap-4 relative z-10">
          <UserAvatar user={currentUser} className="w-14 h-14 rounded-2xl ring-2 ring-amber-400/60 shadow-xl" showStatus={true} />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                Welcome back, {currentUser.name}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 uppercase">
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-white">
              Umrah & Hajj Executive Operations
            </h2>
            <p className="text-xs text-zinc-400 max-w-xl">
              Real-time financial status, pilgrim bookings, multi-hotel reservations, visa processing, and staff performance.
            </p>
          </div>
        </div>

        {/* Date Filter Pills & Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 relative z-10">
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1 text-xs">
            {(['all', 'today', 'week', 'month'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setDateFilter(filter)}
                className={`px-3 py-1.5 rounded-lg capitalize font-medium transition-all ${
                  dateFilter === filter
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {filter === 'all' ? 'All Time' : filter}
              </button>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('bookings')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Booking</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Booking Volume"
          value={`PKR ${(totalRevenue / 1000000).toFixed(2)}M`}
          change="+18.4% vs last mo"
          isPositive={true}
          icon={DollarSign}
          subtitle={`Paid: PKR ${(totalPaid / 1000000).toFixed(2)}M`}
          badge="REVENUE"
        />
        <StatCard
          title="Pending Receivables"
          value={`PKR ${(totalReceivables / 100000).toFixed(1)} Lac`}
          change="Due across bookings"
          isPositive={false}
          icon={CreditCard}
          subtitle={`${bookings.filter((b) => b.balanceAmount > 0).length} Bookings Pending`}
          badge="RECEIVABLES"
        />
        <StatCard
          title="Total Pilgrims (Pax)"
          value={totalPilgrims}
          change="+12 this week"
          isPositive={true}
          icon={Users}
          subtitle={`${filteredBookings.length} Active Group Bookings`}
          badge="PILGRIMS"
        />
        <StatCard
          title="Visas Approved / Issued"
          value={`${visasIssued} / ${bookings.length}`}
          change="High Nusuk Success Rate"
          isPositive={true}
          icon={FileCheck2}
          subtitle="Saudi MOFA E-Visas"
          badge="NUSUK"
        />
      </div>

      {/* Secondary Highlights Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-amber-500/20 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Net Operational Profit</span>
            <div className="text-xl font-bold text-emerald-400">
              PKR {netProfit > 0 ? netProfit.toLocaleString() : '0'}
            </div>
            <div className="text-[11px] text-zinc-500">
              After deducting PKR {totalExpenses.toLocaleString()} expenses
            </div>
          </div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-amber-500/20 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Payroll / Salary Slips</span>
            <div className="text-xl font-bold text-amber-300">
              {salarySlips.length} Slips Issued
            </div>
            <div className="text-[11px] text-zinc-500">
              Total Net Payroll: PKR{' '}
              {salarySlips.reduce((sum, s) => sum + s.netSalary, 0).toLocaleString()}
            </div>
          </div>
          <button
            onClick={() => setActiveTab('salary-slips')}
            className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-xl hover:bg-amber-500/20 transition-colors"
            title="View Salary Slips"
          >
            <Banknote className="w-6 h-6" />
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-amber-500/20 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Quick Shortcuts</span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                onClick={() => setActiveTab('customers')}
                className="px-2.5 py-1 rounded-lg bg-zinc-800 text-[11px] font-medium text-amber-300 hover:bg-zinc-700"
              >
                + Customer
              </button>
              <button
                onClick={() => setActiveTab('payments')}
                className="px-2.5 py-1 rounded-lg bg-zinc-800 text-[11px] font-medium text-amber-300 hover:bg-zinc-700"
              >
                + Payment
              </button>
              <button
                onClick={() => setActiveTab('invoices')}
                className="px-2.5 py-1 rounded-lg bg-zinc-800 text-[11px] font-medium text-amber-300 hover:bg-zinc-700"
              >
                + Invoice
              </button>
            </div>
          </div>
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Recent Bookings & Multi-Hotel Breakdown */}
      <div className="bg-zinc-900/90 rounded-2xl border border-amber-500/20 overflow-hidden shadow-2xl">
        <div className="p-5 border-b border-amber-500/15 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-amber-400" />
              Recent Umrah & Hajj Bookings
            </h3>
            <p className="text-xs text-zinc-400">
              Showing active bookings with multi-hotel reservations, flights, visas & balance due.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('bookings')}
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            View All Bookings <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-zinc-400 uppercase tracking-wider font-semibold border-b border-zinc-800">
              <tr>
                <th className="p-4">Booking Ref</th>
                <th className="p-4">Pilgrim Name</th>
                <th className="p-4">Package</th>
                <th className="p-4">Hotels Booked</th>
                <th className="p-4">Dates</th>
                <th className="p-4">Total / Paid</th>
                <th className="p-4">Visa Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-zinc-500">
                    No bookings found matching your search/filters.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-amber-300">
                      {b.bookingNumber}
                    </td>
                    <td className="p-4 font-semibold text-white">
                      <div>{b.customerName}</div>
                      <div className="text-[10px] text-zinc-400">{b.customerPhone}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-zinc-200 line-clamp-1">{b.packageName}</div>
                      <span className="text-[10px] text-amber-400 font-semibold uppercase">
                        {b.paxAdults} Adults • {b.packageType}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        {b.hotels.map((h, idx) => (
                          <div
                            key={idx}
                            className="text-[11px] bg-zinc-950/80 px-2 py-1 rounded border border-zinc-800 text-zinc-300"
                          >
                            <span className="font-bold text-amber-400">{h.city}:</span>{' '}
                            {h.hotelName} ({h.roomType}, {h.nights}N)
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-[11px]">
                      <div>{b.departureDate}</div>
                      <div className="text-zinc-500">to {b.returnDate}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-white">
                        PKR {b.totalAmount.toLocaleString()}
                      </div>
                      <div
                        className={`text-[10px] font-semibold ${
                          b.balanceAmount === 0 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        Paid: PKR {b.paidAmount.toLocaleString()}
                        {b.balanceAmount > 0 && ` (Bal: ${b.balanceAmount.toLocaleString()})`}
                      </div>
                    </td>
                    <td className="p-4">
                      <GoldBadge
                        variant={
                          b.visa.status === 'Issued' || b.visa.status === 'Approved'
                            ? 'emerald'
                            : 'amber'
                        }
                      >
                        {b.visa.status}
                      </GoldBadge>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setActiveTab('bookings')}
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-500/30 transition-colors"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
