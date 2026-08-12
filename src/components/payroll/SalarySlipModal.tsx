import React, { useState } from 'react';
import { Banknote, Calculator } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SalarySlip } from '../../types';
import { Modal } from '../common/Modal';

interface SalarySlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingSlip?: SalarySlip | null;
}

export const SalarySlipModal: React.FC<SalarySlipModalProps> = ({
  isOpen,
  onClose,
  editingSlip,
}) => {
  const { addSalarySlip, updateSalarySlip } = useData();

  const [employeeName, setEmployeeName] = useState(editingSlip?.employeeName || 'Tariq Mehmood');
  const [designation, setDesignation] = useState(
    editingSlip?.designation || 'Senior Tour Consultant & Visa Manager'
  );
  const [department, setDepartment] = useState(
    editingSlip?.department || 'Tour Operations & Visa Dept'
  );
  const [month, setMonth] = useState(editingSlip?.month || 'August');
  const [year, setYear] = useState(editingSlip?.year || 2026);

  const [basicSalary, setBasicSalary] = useState(editingSlip?.basicSalary || 120000);

  // Allowances
  const [medical, setMedical] = useState(editingSlip?.allowances.medical || 10000);
  const [conveyance, setConveyance] = useState(editingSlip?.allowances.conveyance || 15000);
  const [mobile, setMobile] = useState(editingSlip?.allowances.mobile || 5000);
  const [hajjUmrahDuty, setHajjUmrahDuty] = useState(
    editingSlip?.allowances.hajjUmrahDuty || 25000
  );
  const [otherAllowances, setOtherAllowances] = useState(editingSlip?.allowances.other || 0);

  // Deductions
  const [tax, setTax] = useState(editingSlip?.deductions.tax || 8000);
  const [advanceSalary, setAdvanceSalary] = useState(editingSlip?.deductions.advanceSalary || 0);
  const [providentFund, setProvidentFund] = useState(editingSlip?.deductions.providentFund || 5000);
  const [otherDeductions, setOtherDeductions] = useState(editingSlip?.deductions.other || 0);

  const [paymentStatus, setPaymentStatus] = useState<'Paid' | 'Pending'>(
    editingSlip?.paymentStatus || 'Paid'
  );
  const [paymentMethod, setPaymentMethod] = useState(
    editingSlip?.paymentMethod || 'Direct Bank Deposit (Meezan Bank)'
  );
  const [bankAccountDetails, setBankAccountDetails] = useState(
    editingSlip?.bankAccountDetails || 'Meezan Bank - PK36MEZN000102938102'
  );

  // Calculated totals
  const totalAllowances = medical + conveyance + mobile + hajjUmrahDuty + otherAllowances;
  const totalDeductions = tax + advanceSalary + providentFund + otherDeductions;
  const autoNetSalary = Math.max(0, basicSalary + totalAllowances - totalDeductions);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const slipData = {
      employeeId: editingSlip?.employeeId || `emp-${Date.now()}`,
      employeeName,
      designation,
      department,
      month,
      year,
      basicSalary,
      allowances: {
        medical,
        conveyance,
        mobile,
        hajjUmrahDuty,
        other: otherAllowances,
      },
      deductions: {
        tax,
        advanceSalary,
        providentFund,
        other: otherDeductions,
      },
      paymentStatus,
      paymentMethod,
      bankAccountDetails,
    };

    if (editingSlip) {
      updateSalarySlip({
        ...editingSlip,
        ...slipData,
      });
    } else {
      addSalarySlip(slipData);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingSlip ? `Edit Salary Slip #${editingSlip.slipNumber}` : 'Generate Staff Salary Slip'}
      subtitle="Automatic calculation of allowances, tax deductions, and net salary payout."
      maxWidth="4xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Employee & Period Information */}
        <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/20 space-y-3">
          <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1">
            <Banknote className="w-4 h-4" /> 1. Employee & Pay Period
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase">Employee Name *</label>
              <input
                type="text"
                required
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-xs text-zinc-100 font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-400 uppercase">Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-xs text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-400 uppercase">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-xs text-zinc-100"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-400 uppercase">Month & Year</label>
              <div className="flex gap-1">
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="w-2/3 px-2 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-xs text-zinc-100"
                >
                  {[
                    'January',
                    'February',
                    'March',
                    'April',
                    'May',
                    'June',
                    'July',
                    'August',
                    'September',
                    'October',
                    'November',
                    'December',
                  ].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(parseInt(e.target.value) || 2026)}
                  className="w-1/3 px-2 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg text-xs text-zinc-100 text-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Salary & Allowances vs Deductions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Allowances */}
          <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/20 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                Basic Salary & Allowances (+)
              </h4>
              <span className="text-xs font-bold text-emerald-400">
                Total: PKR {(basicSalary + totalAllowances).toLocaleString()}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <label className="block text-[10px] text-zinc-400">Basic Salary (PKR)</label>
                <input
                  type="number"
                  value={basicSalary}
                  onChange={(e) => setBasicSalary(parseInt(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg font-bold text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-zinc-400">Medical Allowance</label>
                  <input
                    type="number"
                    value={medical}
                    onChange={(e) => setMedical(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400">Conveyance Allowance</label>
                  <input
                    type="number"
                    value={conveyance}
                    onChange={(e) => setConveyance(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400">Mobile / Internet</label>
                  <input
                    type="number"
                    value={mobile}
                    onChange={(e) => setMobile(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400">Hajj/Umrah Duty Bonus</label>
                  <input
                    type="number"
                    value={hajjUmrahDuty}
                    onChange={(e) => setHajjUmrahDuty(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/20 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wide">
                Salary Deductions (-)
              </h4>
              <span className="text-xs font-bold text-rose-400">
                Total: PKR {totalDeductions.toLocaleString()}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-zinc-400">Income Tax (Income Tax Dept)</label>
                  <input
                    type="number"
                    value={tax}
                    onChange={(e) => setTax(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400">Advance Salary Return</label>
                  <input
                    type="number"
                    value={advanceSalary}
                    onChange={(e) => setAdvanceSalary(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400">Provident Fund (PF)</label>
                  <input
                    type="number"
                    value={providentFund}
                    onChange={(e) => setProvidentFund(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400">Other Deductions</label>
                  <input
                    type="number"
                    value={otherDeductions}
                    onChange={(e) => setOtherDeductions(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-zinc-950 border border-zinc-700 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Automatic Net Salary Summary Box */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-zinc-950 to-amber-500/10 border-2 border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">
                AUTOMATIC NET SALARY CALCULATION
              </span>
              <div className="text-2xl font-black text-white">
                PKR {autoNetSalary.toLocaleString()}
              </div>
              <div className="text-[10px] text-zinc-400">
                Formula: Basic ({basicSalary.toLocaleString()}) + Allowances ({totalAllowances.toLocaleString()}) - Deductions ({totalDeductions.toLocaleString()})
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value as any)}
              className="px-3 py-2 bg-zinc-900 border border-amber-500/30 rounded-xl text-xs font-bold text-amber-300"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-xl text-xs font-bold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-extrabold text-xs rounded-xl shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500"
          >
            {editingSlip ? 'Update Salary Slip' : 'Issue Salary Slip'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
