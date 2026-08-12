import React, { useState } from 'react';
import { CreditCard, Plus, Search, DollarSign, FileText, Printer } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Modal } from '../common/Modal';
import { GoldBadge } from '../common/GoldBadge';
import { Payment } from '../../types';

export const PaymentsList: React.FC = () => {
  const { payments, bookings, addPayment, deletePayment } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingPayment, setViewingPayment] = useState<Payment | null>(null);

  const [formData, setFormData] = useState({
    bookingId: bookings[0]?.id || '',
    amount: 500000,
    paymentMethod: 'Bank Transfer' as const,
    referenceNumber: 'Meezan Bank Ref #991029',
    notes: 'Installment payment',
  });

  const handleOpenAdd = () => {
    setFormData({
      bookingId: bookings[0]?.id || '',
      amount: 500000,
      paymentMethod: 'Bank Transfer',
      referenceNumber: 'Bank Ref #',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedBooking = bookings.find((b) => b.id === formData.bookingId);
    if (selectedBooking) {
      addPayment({
        bookingId: selectedBooking.id,
        bookingNumber: selectedBooking.bookingNumber,
        customerId: selectedBooking.customerId,
        customerName: selectedBooking.customerName,
        amount: formData.amount,
        paymentMethod: formData.paymentMethod,
        referenceNumber: formData.referenceNumber,
        date: new Date().toISOString().split('T')[0],
        status: 'Completed',
        notes: formData.notes,
        recordedBy: 'KMZ Accountant',
      });
    }
    setIsModalOpen(false);
  };

  const filteredPayments = payments.filter(
    (p) =>
      p.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-amber-400" />
            Payments & Receivables Log
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Record customer installment payments, bank transfers, POS credit card entries, and cash receipts.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Record New Payment</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-zinc-900/90 rounded-2xl border border-amber-500/20 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-zinc-800">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search receipt #, pilgrim, booking ref..."
            className="w-full max-w-sm px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-100"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-zinc-400 uppercase tracking-wider font-semibold border-b border-zinc-800">
              <tr>
                <th className="p-4">Receipt #</th>
                <th className="p-4">Booking Ref</th>
                <th className="p-4">Pilgrim Name</th>
                <th className="p-4">Amount Paid</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Reference #</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-800/40">
                  <td className="p-4 font-mono font-bold text-amber-400">{p.receiptNumber}</td>
                  <td className="p-4 font-mono text-zinc-300">{p.bookingNumber}</td>
                  <td className="p-4 font-semibold text-white">{p.customerName}</td>
                  <td className="p-4 font-extrabold text-emerald-400">
                    PKR {p.amount.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <GoldBadge variant="slate">{p.paymentMethod}</GoldBadge>
                  </td>
                  <td className="p-4 font-mono text-[11px] text-zinc-400">{p.referenceNumber}</td>
                  <td className="p-4 text-zinc-400">{p.date}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setViewingPayment(p)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-500/30 transition-colors"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Receipt</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Payment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Payment Receipt"
        subtitle="Receipt automatically updates booking balance due."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Select Booking *
            </label>
            <select
              value={formData.bookingId}
              onChange={(e) => setFormData({ ...formData, bookingId: e.target.value })}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
            >
              {bookings.map((b) => (
                <option key={b.id} value={b.id}>
                  #{b.bookingNumber} - {b.customerName} (Bal Due: PKR {b.balanceAmount.toLocaleString()})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Amount Received (PKR) *
              </label>
              <input
                type="number"
                required
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: parseInt(e.target.value) || 0 })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">
                Payment Method
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) =>
                  setFormData({ ...formData, paymentMethod: e.target.value as any })
                }
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-zinc-100"
              >
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">
              Bank Transaction Reference / Deposit Slip #
            </label>
            <input
              type="text"
              value={formData.referenceNumber}
              onChange={(e) => setFormData({ ...formData, referenceNumber: e.target.value })}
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
              Generate Receipt
            </button>
          </div>
        </form>
      </Modal>

      {/* Printable Payment Receipt Modal */}
      {viewingPayment && (
        <Modal
          isOpen={!!viewingPayment}
          onClose={() => setViewingPayment(null)}
          title={`Official Payment Receipt #${viewingPayment.receiptNumber}`}
          subtitle="Print or save official payment voucher for pilgrim"
        >
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Receipt</span>
              </button>
            </div>

            <div
              id="printable-payment-receipt"
              className="p-8 bg-zinc-950 border-2 border-amber-500/40 rounded-2xl space-y-6 text-zinc-100"
            >
              {/* Receipt Header */}
              <div className="flex items-center justify-between pb-6 border-b border-amber-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-200 p-0.5">
                    <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center font-serif font-black text-amber-400 text-xl">
                      KMZ
                    </div>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold font-serif text-white">KMZ TRAVELS & TOURS</h1>
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">
                      Official Payment Voucher & Receipt
                    </p>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                      P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-mono font-bold text-amber-300">
                    RECEIPT #{viewingPayment.receiptNumber}
                  </div>
                  <div className="text-[10px] text-zinc-400">Date: {viewingPayment.date}</div>
                  <div className="text-[10px] text-amber-400 font-bold mt-1">
                    WhatsApp: 03018647596 | Call: 03147861122
                  </div>
                </div>
              </div>

              {/* Receipt Body */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
                <div>
                  <span className="text-[10px] text-amber-400 font-bold uppercase">Received From Pilgrim</span>
                  <div className="font-bold text-white text-sm mt-0.5">{viewingPayment.customerName}</div>
                  <div className="text-zinc-400">Booking Ref: <span className="font-mono text-amber-300">{viewingPayment.bookingNumber}</span></div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-amber-400 font-bold uppercase">Amount Received</span>
                  <div className="text-xl font-black text-emerald-400 mt-0.5">
                    PKR {viewingPayment.amount.toLocaleString()}
                  </div>
                  <div className="text-zinc-400 text-[10px]">Method: {viewingPayment.paymentMethod}</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                <div className="flex justify-between text-zinc-300">
                  <span>Transaction Reference #:</span>
                  <span className="font-mono font-bold text-amber-300">{viewingPayment.referenceNumber}</span>
                </div>
                {viewingPayment.notes && (
                  <div className="flex justify-between text-zinc-400 pt-2 border-t border-zinc-800">
                    <span>Payment Notes:</span>
                    <span>{viewingPayment.notes}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400 pt-2 border-t border-zinc-800">
                  <span>Recorded By:</span>
                  <span className="text-white font-semibold">{viewingPayment.recordedBy || 'Toheed Asghar Shahid'}</span>
                </div>
              </div>

              {/* Signatures */}
              <div className="pt-6 flex items-center justify-between text-[10px] text-zinc-400 border-t border-amber-500/20">
                <div>
                  <p className="font-bold text-amber-300">Toheed Asghar Shahid (Owner)</p>
                  <p className="text-zinc-400 font-medium">KMZ Travels & Tours, Faisalabad</p>
                </div>
                <div className="border border-amber-500/40 px-4 py-2 rounded-xl text-center font-mono text-amber-400 font-bold uppercase">
                  KMZ OFFICIAL PAYMENT RECEIVED STAMP
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
