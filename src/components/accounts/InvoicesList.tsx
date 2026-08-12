import React, { useState } from 'react';
import { FileText, Printer, Download, Eye, DollarSign } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Invoice } from '../../types';
import { GoldBadge } from '../common/GoldBadge';

export const InvoicesList: React.FC = () => {
  const { invoices } = useData();
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(invoices[0] || null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-400" />
            Luxury Invoices & Official Tax Receipts
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Printable & downloadable tax invoices featuring KMZ Gold Emblem, itemized breakdowns, and balance trackers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invoice List */}
        <div className="bg-zinc-900 p-4 rounded-2xl border border-amber-500/20 space-y-2">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              onClick={() => setSelectedInvoice(inv)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                selectedInvoice?.id === inv.id
                  ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-xs">{inv.invoiceNumber}</span>
                <GoldBadge variant={inv.status === 'Paid' ? 'emerald' : 'amber'} size="sm">
                  {inv.status}
                </GoldBadge>
              </div>
              <div className="font-bold text-white text-xs mt-1">{inv.customerName}</div>
              <div className="text-[11px] text-zinc-400 mt-1">
                Total: PKR {inv.totalAmount.toLocaleString()} • Bal: PKR {inv.balanceDue.toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Invoice Preview */}
        <div className="lg:col-span-2">
          {selectedInvoice ? (
            <div className="bg-zinc-900 rounded-2xl border border-amber-500/30 p-6 space-y-6 shadow-2xl">
              <div className="flex justify-end gap-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500"
                >
                  <Printer className="w-4 h-4" /> Print Tax Invoice / Download PDF
                </button>
              </div>

              <div id="printable-invoice" className="p-8 bg-zinc-950 border-2 border-amber-500/40 rounded-2xl space-y-6 text-zinc-100">
                {/* Header */}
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
                        Official Tax Invoice & Receipt
                      </p>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-mono font-bold text-amber-300">
                      INVOICE #{selectedInvoice.invoiceNumber}
                    </div>
                    <div className="text-[10px] text-zinc-400">Issue Date: {selectedInvoice.issueDate}</div>
                    <div className="text-[10px] text-zinc-400">Due Date: {selectedInvoice.dueDate}</div>
                    <div className="text-[10px] text-amber-400 font-bold mt-1">
                      WhatsApp: 03018647596 | Call: 03147861122
                    </div>
                  </div>
                </div>

                {/* Bill To */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
                  <div>
                    <span className="text-[10px] text-amber-400 font-bold uppercase">Billed To (Pilgrim)</span>
                    <div className="font-bold text-white text-sm mt-0.5">{selectedInvoice.customerName}</div>
                    <div className="text-zinc-400">{selectedInvoice.customerPhone}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-amber-400 font-bold uppercase">Booking Reference</span>
                    <div className="font-mono font-bold text-amber-300 text-sm mt-0.5">{selectedInvoice.bookingNumber}</div>
                  </div>
                </div>

                {/* Items Table */}
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900 text-amber-300 uppercase font-bold border-b border-zinc-800">
                    <tr>
                      <th className="p-3">Description</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Unit Price</th>
                      <th className="p-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {selectedInvoice.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-medium text-white">{item.description}</td>
                        <td className="p-3 text-center">{item.qty}</td>
                        <td className="p-3 text-right">PKR {item.unitPrice.toLocaleString()}</td>
                        <td className="p-3 text-right font-bold text-amber-300">
                          PKR {item.total.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Financial Totals */}
                <div className="flex justify-end pt-4 border-t border-zinc-800 text-xs space-y-1">
                  <div className="w-64 space-y-2">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal:</span>
                      <span className="text-white font-bold">PKR {selectedInvoice.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Tax / Aviation Fee:</span>
                      <span className="text-white">PKR {selectedInvoice.taxAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-emerald-400 font-bold pt-2 border-t border-zinc-800">
                      <span>Total Paid:</span>
                      <span>PKR {selectedInvoice.paidAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-rose-400 font-black text-sm pt-1 border-t border-amber-500/30">
                      <span>Balance Due:</span>
                      <span>PKR {selectedInvoice.balanceDue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Official Stamp */}
                <div className="pt-8 flex items-center justify-between text-[10px] text-zinc-400 border-t border-amber-500/20">
                  <div>
                    <p className="font-bold text-amber-300">Toheed Asghar Shahid (Owner)</p>
                    <p className="text-zinc-400 font-medium">Managing Director, KMZ Travels & Tours</p>
                    <p className="text-zinc-500 text-[9px] mt-0.5">P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad</p>
                  </div>
                  <div className="border border-amber-500/40 px-4 py-2 rounded-xl text-center font-mono text-amber-400 font-bold uppercase">
                    KMZ OFFICIAL PAID STAMP
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
