import React, { useState } from 'react';
import {
  User,
  CalendarDays,
  Building,
  Plane,
  FileCheck2,
  CreditCard,
  Ticket,
  Bell,
  FileText,
  Lock,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { GoldBadge } from '../common/GoldBadge';

export const CustomerPortalView: React.FC = () => {
  const { user } = useAuth();
  const { bookings, customers, payments, invoices, packages } = useData();

  const [activePortalTab, setActivePortalTab] = useState<
    'bookings' | 'hotels' | 'visa' | 'payments' | 'vouchers' | 'profile'
  >('bookings');

  // Find customer record matching the logged in customer or default to first customer
  const currentCustomer =
    customers.find((c) => c.email === user?.email || c.id === user?.id) || customers[0];

  // Filter ONLY customer's own data
  const myBookings = bookings.filter(
    (b) => b.customerId === currentCustomer?.id || b.customerName === currentCustomer?.name
  );

  const myPayments = payments.filter(
    (p) => p.customerId === currentCustomer?.id || p.customerName === currentCustomer?.name
  );

  const myInvoices = invoices.filter(
    (i) => i.customerId === currentCustomer?.id || i.customerName === currentCustomer?.name
  );

  return (
    <div className="space-y-6">
      {/* Welcome Pilgrim Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-2 border-amber-500/30 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-200 p-0.5 shadow-xl">
              <img
                src={currentCustomer?.passportPhotoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'}
                alt={currentCustomer?.name}
                className="w-full h-full object-cover rounded-[14px]"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                  Verified Pilgrim Portal
                </span>
                <span className="text-xs text-zinc-400 font-mono">Passport: {currentCustomer?.passportNumber}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-serif text-white mt-1">
                Labbaik, {currentCustomer?.name}
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Welcome to your personal KMZ Travels pilgrimage dashboard. Track your Umrah & Hajj itineraries safely.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <div className="p-3 bg-zinc-950/80 rounded-2xl border border-amber-500/20 text-center">
              <div className="text-[10px] text-zinc-400 uppercase">My Active Bookings</div>
              <div className="text-lg text-amber-300 font-mono">{myBookings.length}</div>
            </div>
            <div className="p-3 bg-zinc-950/80 rounded-2xl border border-amber-500/20 text-center">
              <div className="text-[10px] text-zinc-400 uppercase">Visa Status</div>
              <div className="text-xs text-emerald-400 font-bold mt-1">
                {myBookings[0]?.visa.status || 'Issued'}
              </div>
            </div>
          </div>
        </div>

        {/* Portal Sub-Navigation Tabs */}
        <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center gap-2 overflow-x-auto custom-scrollbar">
          {[
            { id: 'bookings', label: 'My Bookings', icon: CalendarDays },
            { id: 'hotels', label: 'Hotel Stays', icon: Building },
            { id: 'visa', label: 'Flight & Visa', icon: Plane },
            { id: 'payments', label: 'Payments & Receipts', icon: CreditCard },
            { id: 'vouchers', label: 'Service Vouchers', icon: Ticket },
            { id: 'profile', label: 'My Profile & Documents', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activePortalTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActivePortalTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20'
                    : 'bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Sections */}
      {activePortalTab === 'bookings' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold font-serif text-white">My Active Pilgrimage Bookings</h3>
          {myBookings.map((b) => {
            const matchedPkg = packages.find(
              (p) => p.id === b.packageId || p.title.toLowerCase().includes(b.packageName.toLowerCase())
            );
            const coverImg = matchedPkg?.coverImage || matchedPkg?.images[0] || 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?w=800';

            return (
              <div
                key={b.id}
                className="p-6 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-4 shadow-xl"
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <img
                    src={coverImg}
                    alt={b.packageName}
                    className="w-full md:w-48 h-32 object-cover rounded-xl border border-amber-500/20 shrink-0"
                  />

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                      <div>
                        <span className="text-xs font-mono font-bold text-amber-300">
                          BOOKING #{b.bookingNumber}
                        </span>
                        <h4 className="text-base font-bold text-white mt-0.5">{b.packageName}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <GoldBadge variant={b.bookingStatus === 'Confirmed' ? 'emerald' : 'amber'}>
                          {b.bookingStatus}
                        </GoldBadge>
                        <span className="text-xs font-bold text-amber-400 font-mono">
                          Departure: {b.departureDate}
                        </span>
                      </div>
                    </div>

                    {/* Makkah / Madina Hotel Previews if available */}
                    {matchedPkg && (
                      <div className="flex items-center gap-3 text-xs text-zinc-300 pt-1">
                        {matchedPkg.makkahImage && (
                          <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800">
                            <img src={matchedPkg.makkahImage} alt="Makkah" className="w-6 h-6 rounded object-cover" />
                            <span className="text-[11px] font-medium truncate max-w-[140px]">Makkah: {matchedPkg.makkahHotel}</span>
                          </div>
                        )}
                        {matchedPkg.madinaImage && (
                          <div className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800">
                            <img src={matchedPkg.madinaImage} alt="Madina" className="w-6 h-6 rounded object-cover" />
                            <span className="text-[11px] font-medium truncate max-w-[140px]">Madina: {matchedPkg.madinaHotel}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Package Summary Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                    <div className="text-[10px] text-amber-400 uppercase font-bold">Total Price</div>
                    <div className="font-extrabold text-white text-sm">
                      PKR {b.totalAmount.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-emerald-400">
                      Paid: PKR {b.paidAmount.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                    <div className="text-[10px] text-amber-400 uppercase font-bold">
                      Group Leader / Mutawwif
                    </div>
                    <div className="font-bold text-zinc-200">{b.groupLeaderName}</div>
                    <div className="text-[10px] text-zinc-400">Assigned Guide</div>
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                    <div className="text-[10px] text-amber-400 uppercase font-bold">
                      Passengers (Pax)
                    </div>
                    <div className="font-bold text-zinc-200">{b.paxAdults} Adults</div>
                    <div className="text-[10px] text-zinc-400">Single Family Ticket</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activePortalTab === 'hotels' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold font-serif text-white">Reserved Hotel Accommodations</h3>
          {myBookings.map((b) => {
            const matchedPkg = packages.find(
              (p) => p.id === b.packageId || p.title.toLowerCase().includes(b.packageName.toLowerCase())
            );

            return (
              <div key={b.id} className="space-y-3">
                <div className="text-xs font-mono font-bold text-amber-300">
                  Booking #{b.bookingNumber} Hotels:
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {b.hotels.map((h, i) => {
                    const hotelImg =
                      h.city === 'Makkah'
                        ? matchedPkg?.makkahImage
                        : h.city === 'Madina'
                        ? matchedPkg?.madinaImage
                        : null;

                    return (
                      <div
                        key={i}
                        className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 text-xs space-y-3 shadow-xl overflow-hidden"
                      >
                        {hotelImg && (
                          <div className="h-32 -mx-5 -mt-5 mb-2 overflow-hidden bg-zinc-950 relative">
                            <img src={hotelImg} alt={h.hotelName} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <GoldBadge variant={h.city === 'Makkah' ? 'gold' : 'emerald'}>
                            {h.city} Holy City Stay
                          </GoldBadge>
                          <span className="text-amber-300 font-bold">{h.nights} Nights</span>
                        </div>
                        <div className="text-base font-bold text-white font-serif">{h.hotelName}</div>
                        <div className="text-zinc-300">
                          Room Sharing Type: <span className="font-bold text-amber-300">{h.roomType}</span>
                        </div>
                        <div className="text-zinc-400 text-[11px]">
                          Check-in: {h.checkIn} • Check-out: {h.checkOut}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activePortalTab === 'visa' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold font-serif text-white">Flight & Saudi E-Visa Details</h3>
          {myBookings.map((b) => (
            <div key={b.id} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 text-xs space-y-2">
                <h4 className="font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                  <Plane className="w-4 h-4" /> Flight Ticket Reservation
                </h4>
                <div>Airline: <span className="font-bold text-white">{b.flight.airline}</span></div>
                <div>PNR Number: <span className="font-mono font-bold text-amber-300 text-sm">{b.flight.pnr}</span></div>
                <div>Route: {b.flight.departureAirport} to {b.flight.arrivalAirport}</div>
                <div>Schedule: {b.flight.departureDatetime}</div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 text-xs space-y-2">
                <h4 className="font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4" /> Saudi MOFA E-Visa Status
                </h4>
                <div>Visa Type: <span className="font-bold text-white">{b.visa.visaType}</span></div>
                <div>Status: <span className="font-bold text-emerald-400">{b.visa.status}</span></div>
                <div>Nusuk ID: <span className="font-mono text-amber-300">{b.visa.nusukId}</span></div>
                <div>Expiry Date: {b.visa.expiryDate || 'N/A'}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activePortalTab === 'payments' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold font-serif text-white">Payment Receipts & Account Ledger</h3>
          <div className="bg-zinc-900 rounded-2xl border border-amber-500/20 overflow-hidden">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="bg-zinc-950 text-zinc-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">Receipt #</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Amount Paid</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4">Ref #</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {myPayments.map((p) => (
                  <tr key={p.id}>
                    <td className="p-4 font-mono font-bold text-amber-300">{p.receiptNumber}</td>
                    <td className="p-4">{p.date}</td>
                    <td className="p-4 font-extrabold text-emerald-400">
                      PKR {p.amount.toLocaleString()}
                    </td>
                    <td className="p-4">{p.paymentMethod}</td>
                    <td className="p-4 font-mono text-[11px] text-zinc-400">{p.referenceNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activePortalTab === 'profile' && (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-amber-500/20 space-y-6 text-xs">
          <h3 className="text-lg font-bold font-serif text-white">Personal Information & Documents</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-zinc-300">
            <div>Full Name: <span className="font-bold text-white">{currentCustomer?.name}</span></div>
            <div>CNIC #: <span className="font-mono text-amber-300">{currentCustomer?.cnic}</span></div>
            <div>Passport #: <span className="font-mono text-amber-300">{currentCustomer?.passportNumber}</span></div>
            <div>Phone: <span className="text-white">{currentCustomer?.phone}</span></div>
            <div>Email: <span className="text-white">{currentCustomer?.email}</span></div>
            <div>City: <span className="text-white">{currentCustomer?.city}</span></div>
          </div>
        </div>
      )}

      {/* Official KMZ Travels & Tours Support Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-zinc-300">
        <div className="space-y-1">
          <div className="text-sm font-bold font-serif text-amber-400">KMZ TRAVELS & TOURS • OFFICIAL SUPPORT</div>
          <div className="text-zinc-200">Owner & Director: <span className="font-bold text-white">Toheed Asghar Shahid</span></div>
          <div className="text-zinc-400 text-[11px] flex items-center gap-1.5 mt-1">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>P-41 First Floor, Street 6/8, Jhung Bazar, Faisalabad</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://wa.me/923018647596"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>WhatsApp: 03018647596</span>
          </a>
          <a
            href="tel:03147861122"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs shadow-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call: 03147861122</span>
          </a>
        </div>
      </div>
    </div>
  );
};
