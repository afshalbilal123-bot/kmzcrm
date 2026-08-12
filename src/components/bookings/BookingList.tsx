import React, { useState } from 'react';
import {
  CalendarDays,
  Plus,
  Search,
  Filter,
  Building,
  Plane,
  FileCheck2,
  Trash2,
  Edit2,
  Eye,
  FileText,
  DollarSign,
  Download,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Booking } from '../../types';
import { GoldBadge } from '../common/GoldBadge';
import { BookingFormModal } from './BookingFormModal';
import { Modal } from '../common/Modal';

export const BookingList: React.FC = () => {
  const { bookings, deleteBooking, setActiveTab } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [viewingBooking, setViewingBooking] = useState<Booking | null>(null);

  const handleOpenAdd = () => {
    setEditingBooking(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (b: Booking) => {
    setEditingBooking(b);
    setIsFormOpen(true);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchSearch =
      b.bookingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.packageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.flight.pnr.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatus = statusFilter === 'all' || b.bookingStatus === statusFilter;
    const matchType = typeFilter === 'all' || b.packageType === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-zinc-900/90 border border-amber-500/20">
        <div>
          <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-amber-400" />
            Umrah & Hajj Bookings Directory
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Complete management of pilgrimage reservations, multi-hotel accommodations, flights, and Saudi E-Visas.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Booking</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/80" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search booking #, pilgrim, PNR..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-amber-500/20 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded-xl border border-zinc-800 text-xs">
            <span className="text-zinc-400 font-semibold uppercase text-[10px]">Type:</span>
            {['all', 'Umrah', 'Hajj'].map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                  typeFilter === type
                    ? 'bg-amber-500 text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded-xl border border-zinc-800 text-xs">
            <span className="text-zinc-400 font-semibold uppercase text-[10px]">Status:</span>
            {['all', 'Confirmed', 'In Progress', 'Completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                  statusFilter === status
                    ? 'bg-amber-500 text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-zinc-900/90 rounded-2xl border border-amber-500/20 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-zinc-400 uppercase tracking-wider font-semibold border-b border-zinc-800">
              <tr>
                <th className="p-4">Booking Ref</th>
                <th className="p-4">Pilgrim Name</th>
                <th className="p-4">Package</th>
                <th className="p-4">Hotels Booked</th>
                <th className="p-4">Flight & PNR</th>
                <th className="p-4">Finances</th>
                <th className="p-4">Visa Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-zinc-500">
                    No bookings found matching filters.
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
                      <div className="font-bold text-zinc-200">{b.packageName}</div>
                      <div className="text-[10px] text-amber-400">
                        {b.paxAdults} Pax • {b.departureDate}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        {b.hotels.map((h, idx) => (
                          <div
                            key={idx}
                            className="text-[10px] bg-zinc-950 p-1.5 rounded border border-zinc-800"
                          >
                            <span className="font-bold text-amber-400">{h.city}:</span>{' '}
                            {h.hotelName} ({h.roomType}, {h.nights}N @ PKR {h.ratePerNight.toLocaleString()})
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-zinc-200">{b.flight.airline}</div>
                      <div className="font-mono text-[10px] text-amber-300 font-bold">
                        PNR: {b.flight.pnr}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-white">
                        PKR {b.totalAmount.toLocaleString()}
                      </div>
                      <div
                        className={`text-[10px] font-semibold ${
                          b.balanceAmount === 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        Paid: {b.paidAmount.toLocaleString()}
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
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setViewingBooking(b)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-amber-400 hover:bg-zinc-700"
                          title="View Full Booking Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(b)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-amber-400 hover:bg-zinc-700"
                          title="Edit Booking"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteBooking(b.id)}
                          className="p-1.5 rounded-lg bg-zinc-800 text-rose-400 hover:bg-rose-500/20"
                          title="Delete Booking"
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

      {/* Booking Form Modal */}
      {isFormOpen && (
        <BookingFormModal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          editingBooking={editingBooking}
        />
      )}

      {/* Detailed Booking View Modal */}
      {viewingBooking && (
        <Modal
          isOpen={true}
          onClose={() => setViewingBooking(null)}
          title={`Booking Details #${viewingBooking.bookingNumber}`}
          subtitle={`Pilgrim: ${viewingBooking.customerName} • Package: ${viewingBooking.packageName}`}
          maxWidth="4xl"
        >
          <div className="space-y-6 text-xs text-zinc-200">
            {/* Multi-Hotel Summary Box */}
            <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/30 space-y-3">
              <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wide flex items-center gap-1.5">
                <Building className="w-4 h-4" /> Reserved Hotel Accommodations
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {viewingBooking.hotels.map((h, i) => (
                  <div key={i} className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                    <div className="font-bold text-amber-400">
                      {h.city}: {h.hotelName}
                    </div>
                    <div>Room Type: <span className="font-semibold text-white">{h.roomType}</span></div>
                    <div>Duration: <span className="text-zinc-300">{h.nights} Nights</span></div>
                    <div>Nightly Rate: PKR {h.ratePerNight.toLocaleString()}</div>
                    <div className="font-extrabold text-amber-300 pt-1 border-t border-zinc-800">
                      Hotel Total: PKR {h.totalRate.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flight & Visa */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-amber-400 uppercase text-[11px]">Flight Info</h4>
                <div>Airline: {viewingBooking.flight.airline}</div>
                <div>PNR: <span className="font-mono font-bold text-amber-300">{viewingBooking.flight.pnr}</span></div>
                <div>Route: {viewingBooking.flight.departureAirport} to {viewingBooking.flight.arrivalAirport}</div>
                <div>Schedule: {viewingBooking.flight.departureDatetime}</div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-amber-400 uppercase text-[11px]">Saudi E-Visa Info</h4>
                <div>Visa Type: {viewingBooking.visa.visaType}</div>
                <div>Status: <span className="font-bold text-emerald-400">{viewingBooking.visa.status}</span></div>
                <div>Nusuk ID: <span className="font-mono text-zinc-300">{viewingBooking.visa.nusukId}</span></div>
                <div>Expiry: {viewingBooking.visa.expiryDate || 'N/A'}</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
              <button
                onClick={() => {
                  setViewingBooking(null);
                  setActiveTab('vouchers');
                }}
                className="px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/30"
              >
                Generate Service Voucher
              </button>
              <button
                onClick={() => {
                  setViewingBooking(null);
                  setActiveTab('invoices');
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 text-xs font-bold hover:bg-amber-400"
              >
                View Invoice & Receipt
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
