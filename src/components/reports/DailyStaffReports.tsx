import React, { useState } from 'react';
import { FileSpreadsheet, Plus, Send, CheckCircle2, User, Clock, AlertCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { StaffReport } from '../../types';
import { Modal } from '../common/Modal';
import { GoldBadge } from '../common/GoldBadge';

export const DailyStaffReports: React.FC = () => {
  const { dailyStaffReports, addDailyStaffReport } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    staffName: 'Tariq Mehmood',
    newInquiriesCount: 14,
    bookingsCreatedCount: 3,
    passportsCollectedCount: 8,
    visasSubmittedCount: 6,
    paymentsCollectedTotal: 1250000,
    summaryNotes: 'Completed 3 Umrah bookings for August. Sent 8 passports for MOFA e-visa processing.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDailyStaffReport({
      ...formData,
      date: new Date().toISOString().split('T')[0],
      status: 'Reviewed',
    });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-amber-400" />
            Daily Staff Activity & Operational Progress Reports
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            End-of-day staff submissions tracking customer inquiries, passport collections, visa submissions, and daily revenue.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Submit Daily Report</span>
        </button>
      </div>

      {/* Reports Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dailyStaffReports.map((r) => (
          <div
            key={r.id}
            className="p-6 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-serif font-bold text-amber-300">
                  {r.staffName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{r.staffName}</h3>
                  <div className="text-[10px] text-zinc-400 font-mono">Date: {r.date}</div>
                </div>
              </div>

              <GoldBadge variant={r.status === 'Reviewed' ? 'emerald' : 'amber'}>
                {r.status}
              </GoldBadge>
            </div>

            {/* KPI Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400">Inquiries</div>
                <div className="font-bold text-amber-300 text-sm">{r.newInquiriesCount}</div>
              </div>
              <div className="p-2 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400">Bookings</div>
                <div className="font-bold text-emerald-400 text-sm">{r.bookingsCreatedCount}</div>
              </div>
              <div className="p-2 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400">Passports</div>
                <div className="font-bold text-amber-300 text-sm">{r.passportsCollectedCount}</div>
              </div>
            </div>

            <div className="p-3 bg-zinc-950/80 rounded-xl border border-zinc-800 text-xs space-y-1">
              <div className="text-[10px] text-amber-400 font-bold uppercase">Work Summary Notes</div>
              <p className="text-zinc-300 italic">{r.summaryNotes}</p>
            </div>

            <div className="text-right text-[11px] font-bold text-emerald-400">
              Total Payments Collected Today: PKR {r.paymentsCollectedTotal.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Submit Report Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Submit End-of-Day Progress Report"
        subtitle="Mandatory for all sales & visa operations staff."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Staff Name *</label>
            <input
              type="text"
              required
              value={formData.staffName}
              onChange={(e) => setFormData({ ...formData, staffName: e.target.value })}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-zinc-400">Inquiries Handled</label>
              <input
                type="number"
                value={formData.newInquiriesCount}
                onChange={(e) =>
                  setFormData({ ...formData, newInquiriesCount: parseInt(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-[10px] text-zinc-400">Bookings Created</label>
              <input
                type="number"
                value={formData.bookingsCreatedCount}
                onChange={(e) =>
                  setFormData({ ...formData, bookingsCreatedCount: parseInt(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Summary Notes *</label>
            <textarea
              rows={3}
              required
              value={formData.summaryNotes}
              onChange={(e) => setFormData({ ...formData, summaryNotes: e.target.value })}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
            />
          </div>

          <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-xl text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-amber-500 text-zinc-950 font-extrabold rounded-xl text-xs hover:bg-amber-400"
            >
              Submit Report
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
