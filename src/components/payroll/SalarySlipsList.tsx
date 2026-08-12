import React, { useState } from 'react';
import { Banknote, Plus, Search, Edit2, Trash2, Printer, Eye, Download, Sparkles, Building2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SalarySlip } from '../../types';
import { GoldBadge } from '../common/GoldBadge';
import { SalarySlipModal } from './SalarySlipModal';
import { Modal } from '../common/Modal';

export const SalarySlipsList: React.FC = () => {
  const { salarySlips, deleteSalarySlip } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [monthFilter, setMonthFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlip, setEditingSlip] = useState<SalarySlip | null>(null);
  const [viewingSlip, setViewingSlip] = useState<SalarySlip | null>(null);

  const handleOpenAdd = () => {
    setEditingSlip(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (s: SalarySlip) => {
    setEditingSlip(s);
    setIsModalOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredSlips = salarySlips.filter((s) => {
    const matchSearch =
      s.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.slipNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.designation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchMonth = monthFilter === 'all' || s.month === monthFilter;
    return matchSearch && matchMonth;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <Banknote className="w-6 h-6 text-amber-400" />
            Staff Salary Slips & Payroll Records
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Complete HR payroll management: automatic net salary calculation, allowances, tax deductions, history & printable luxury gold pay slips.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Generate Salary Slip</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/80" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search employee, designation, slip #..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-amber-500/20 rounded-xl text-xs text-zinc-100 placeholder-zinc-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {['all', 'August', 'July', 'June'].map((m) => (
            <button
              key={m}
              onClick={() => setMonthFilter(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                monthFilter === m
                  ? 'bg-amber-500 text-zinc-950 font-bold'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {m === 'all' ? 'All Months' : m}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-zinc-900/90 rounded-2xl border border-amber-500/20 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-zinc-400 uppercase tracking-wider font-semibold border-b border-zinc-800">
              <tr>
                <th className="p-4">Slip #</th>
                <th className="p-4">Employee Details</th>
                <th className="p-4">Period</th>
                <th className="p-4">Basic Salary</th>
                <th className="p-4">Allowances (+)</th>
                <th className="p-4">Deductions (-)</th>
                <th className="p-4">Automatic Net Salary</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredSlips.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-zinc-500">
                    No salary slips found.
                  </td>
                </tr>
              ) : (
                filteredSlips.map((s) => (
                  <tr key={s.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-amber-300">{s.slipNumber}</td>
                    <td className="p-4">
                      <div className="font-bold text-white text-sm">{s.employeeName}</div>
                      <div className="text-[10px] text-zinc-400">{s.designation}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-semibold text-zinc-200">{s.month} {s.year}</div>
                      <div className="text-[10px] text-zinc-500">{s.department}</div>
                    </td>
                    <td className="p-4 font-semibold text-zinc-200">
                      PKR {s.basicSalary.toLocaleString()}
                    </td>
                    <td className="p-4 font-semibold text-emerald-400">
                      +PKR {s.totalAllowances.toLocaleString()}
                    </td>
                    <td className="p-4 font-semibold text-rose-400">
                      -PKR {s.totalDeductions.toLocaleString()}
                    </td>
                    <td className="p-4 font-extrabold text-amber-300 text-sm">
                      PKR {s.netSalary.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <GoldBadge variant={s.paymentStatus === 'Paid' ? 'emerald' : 'amber'}>
                        {s.paymentStatus}
                      </GoldBadge>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setViewingSlip(s)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-amber-400 hover:bg-zinc-700"
                          title="Preview Professional Salary Slip"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(s)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-amber-400 hover:bg-zinc-700"
                          title="Edit Salary Slip"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteSalarySlip(s.id)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-rose-400 hover:bg-rose-500/20"
                          title="Delete Slip"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Slip Form Modal */}
      {isModalOpen && (
        <SalarySlipModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          editingSlip={editingSlip}
        />
      )}

      {/* Professional Gold Salary Slip Preview Modal */}
      {viewingSlip && (
        <Modal
          isOpen={true}
          onClose={() => setViewingSlip(null)}
          title={`Salary Pay Slip: ${viewingSlip.employeeName} (${viewingSlip.month} ${viewingSlip.year})`}
          subtitle={`Slip Ref #${viewingSlip.slipNumber}`}
          maxWidth="4xl"
        >
          <div className="space-y-6">
            <div className="flex justify-end gap-2">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500"
              >
                <Printer className="w-4 h-4" /> Print / Save PDF
              </button>
            </div>

            {/* Printable Gold-Bordered Salary Slip */}
            <div
              id="printable-salary-slip"
              className="p-8 bg-zinc-950 border-2 border-amber-500/50 rounded-2xl space-y-6 text-zinc-100 shadow-2xl relative"
            >
              {/* Slip Header */}
              <div className="flex items-center justify-between pb-6 border-b border-amber-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-200 p-0.5">
                    <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center font-serif font-black text-amber-400 text-xl">
                      KMZ
                    </div>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold font-serif text-white tracking-wide">
                      KMZ TRAVELS & TOURS (PVT) LTD
                    </h1>
                    <p className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">
                      CONFIDENTIAL EMPLOYEE SALARY SLIP
                    </p>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                      P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-amber-300">
                    SLIP #{viewingSlip.slipNumber}
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    Pay Period: {viewingSlip.month} {viewingSlip.year}
                  </div>
                  <div className="text-[10px] text-amber-400 font-bold mt-1">
                    WhatsApp: 03018647596 | Call: 03147861122
                  </div>
                </div>
              </div>

              {/* Employee Bio Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
                <div>
                  <span className="text-[10px] text-amber-400 uppercase font-bold">Employee Name</span>
                  <div className="font-bold text-white text-sm mt-0.5">{viewingSlip.employeeName}</div>
                </div>
                <div>
                  <span className="text-[10px] text-amber-400 uppercase font-bold">Designation</span>
                  <div className="font-semibold text-zinc-200 mt-0.5">{viewingSlip.designation}</div>
                </div>
                <div>
                  <span className="text-[10px] text-amber-400 uppercase font-bold">Department</span>
                  <div className="font-semibold text-zinc-200 mt-0.5">{viewingSlip.department}</div>
                </div>
                <div>
                  <span className="text-[10px] text-amber-400 uppercase font-bold">Payment Status</span>
                  <div className="font-extrabold text-emerald-400 mt-0.5">{viewingSlip.paymentStatus}</div>
                </div>
              </div>

              {/* Earnings vs Deductions Breakdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {/* Earnings */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <h4 className="font-bold text-emerald-400 uppercase text-[11px] pb-2 border-b border-zinc-800 flex justify-between">
                    <span>Earnings & Allowances</span>
                    <span>Amount (PKR)</span>
                  </h4>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-300">Basic Salary</span>
                    <span className="font-bold text-white">PKR {viewingSlip.basicSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-400">Medical Allowance</span>
                    <span>PKR {(viewingSlip.allowances.medical || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-400">Conveyance Allowance</span>
                    <span>PKR {(viewingSlip.allowances.conveyance || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-400">Hajj/Umrah Duty Bonus</span>
                    <span>PKR {(viewingSlip.allowances.hajjUmrahDuty || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 font-bold text-emerald-400 pt-2 border-t border-zinc-700">
                    <span>Total Gross Earnings</span>
                    <span>PKR {(viewingSlip.basicSalary + viewingSlip.totalAllowances).toLocaleString()}</span>
                  </div>
                </div>

                {/* Deductions */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <h4 className="font-bold text-rose-400 uppercase text-[11px] pb-2 border-b border-zinc-800 flex justify-between">
                    <span>Deductions</span>
                    <span>Amount (PKR)</span>
                  </h4>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-400">Income Tax</span>
                    <span>PKR {(viewingSlip.deductions.tax || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-400">Advance Salary</span>
                    <span>PKR {(viewingSlip.deductions.advanceSalary || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-800/40">
                    <span className="text-zinc-400">Provident Fund</span>
                    <span>PKR {(viewingSlip.deductions.providentFund || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 font-bold text-rose-400 pt-2 border-t border-zinc-700">
                    <span>Total Deductions</span>
                    <span>PKR {viewingSlip.totalDeductions.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Automatic Net Salary Summary */}
              <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">
                    NET PAYABLE AMOUNT
                  </span>
                  <div className="text-2xl font-black text-white">
                    PKR {viewingSlip.netSalary.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">
                    Mode: {viewingSlip.paymentMethod || 'Bank Transfer'}
                  </div>
                </div>
                <div className="text-right text-[10px] text-zinc-400 font-mono">
                  Account: {viewingSlip.bankAccountDetails || 'Meezan Bank'}
                </div>
              </div>

              {/* Signatures */}
              <div className="pt-8 grid grid-cols-2 gap-8 text-[11px] text-zinc-400 border-t border-amber-500/30">
                <div>
                  <p className="border-b border-zinc-700 pb-1 font-bold text-zinc-300">
                    Employee Acknowledgment Signature
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-1">
                    Received in good order without dispute.
                  </p>
                </div>
                <div className="text-right">
                  <p className="border-b border-zinc-700 pb-1 font-bold text-amber-300">
                    Toheed Asghar Shahid (Owner & Managing Director)
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-1">KMZ Travels & Tours Seal • Verified & Approved</p>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
