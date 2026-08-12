export type Role = 'super_admin' | 'staff' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  designation?: string;
  customerId?: string; // Linked customer ID if role is customer
}

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  passportNumber: string;
  passportExpiry: string;
  cnic: string;
  city: string;
  country: string;
  emergencyContact: string;
  customerType: 'Umrah' | 'Hajj' | 'Corporate' | 'VIP' | 'Repeat';
  totalSpent: number;
  totalBookings: number;
  passportCopyUrl?: string;
  notes?: string;
  createdAt: string;
}

export interface HotelBookingItem {
  id: string;
  city: 'Makkah' | 'Madina' | 'Jeddah';
  hotelName: string;
  roomType: 'Single' | 'Double' | 'Triple' | 'Quad' | 'Sharing' | 'Suite' | 'VIP Clock Tower Suite';
  nights: number;
  ratePerNight: number;
  checkIn: string;
  checkOut: string;
  totalRate: number;
  distanceFromHaram?: string;
}

export interface FlightDetail {
  airline: string;
  flightNumber: string;
  pnr: string;
  departureAirport: string;
  arrivalAirport: string;
  departureDatetime: string;
  returnDatetime: string;
  ticketPrice: number;
  status: 'Confirmed' | 'Reserved' | 'Ticketed' | 'Cancelled';
}

export interface VisaDetail {
  visaType: 'Umrah Visa' | 'Tourist E-Visa' | 'Hajj Visa' | 'Business Visa';
  visaNumber?: string;
  nusukId?: string;
  status: 'Submitted' | 'Processing' | 'Approved' | 'Issued' | 'Rejected';
  applicationDate: string;
  issueDate?: string;
  expiryDate?: string;
  fee: number;
  documentUrl?: string;
}

export interface TransportDetail {
  transportType: 'Private GMC' | 'Luxury Coaster' | 'VIP Bus' | 'High-Speed Haramain Train' | 'Standard Sharing';
  route: string;
  vehicleNumber?: string;
  driverName?: string;
  driverContact?: string;
}

export interface Booking {
  id: string;
  bookingNumber: string; // e.g., KMZ-2026-8801
  customerId: string;
  customerName: string;
  customerPhone: string;
  packageId?: string;
  packageName: string;
  packageType: 'Umrah' | 'Hajj' | 'Custom';
  paxAdults: number;
  paxChildren: number;
  paxInfants: number;
  departureDate: string;
  returnDate: string;
  
  // Multi-hotel bookings
  hotels: HotelBookingItem[];
  
  // Flight info
  flight: FlightDetail;
  
  // Visa info
  visa: VisaDetail;
  
  // Transport info
  transport: TransportDetail;
  
  // Financials
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  paymentStatus: 'Paid' | 'Partial' | 'Overdue' | 'Unpaid';
  bookingStatus: 'Confirmed' | 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  
  groupLeaderId?: string;
  groupLeaderName?: string;
  
  specialRequests?: string;
  createdAt: string;
}

export interface Package {
  id: string;
  title: string;
  type: 'Umrah' | 'Hajj';
  durationDays: number;
  makkahNights: number;
  madinaNights: number;
  makkahHotel: string;
  madinaHotel: string;
  quadPrice: number;
  triplePrice: number;
  doublePrice: number;
  singlePrice: number;
  images: string[];
  inclusions: string[];
  description: string;
  featured?: boolean;
  coverImage?: string;
  makkahImage?: string;
  madinaImage?: string;
  hotelImages?: string[];
  galleryImages?: string[];
}

export interface Hotel {
  id: string;
  name: string;
  city: 'Makkah' | 'Madina' | 'Jeddah';
  starRating: 3 | 4 | 5;
  distanceFromHaramMeters: number;
  distanceFromLadiesGateMeters?: number;
  contactPerson: string;
  contactPhone: string;
  baseQuadRate: number;
  baseDoubleRate: number;
  imageUrl: string;
}

export interface Payment {
  id: string;
  receiptNumber: string; // e.g. REC-9921
  bookingId: string;
  bookingNumber: string;
  customerId: string;
  customerName: string;
  amount: number;
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Credit Card' | 'Cheque' | 'Online Nusuk';
  referenceNumber: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
  notes?: string;
  recordedBy: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string; // e.g. INV-2026-104
  bookingId: string;
  bookingNumber: string;
  customerId: string;
  customerName: string;
  customerAddress?: string;
  customerPhone: string;
  issueDate: string;
  dueDate: string;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  status: 'Paid' | 'Partial' | 'Unpaid' | 'Overdue';
  items: {
    description: string;
    qty: number;
    unitPrice: number;
    total: number;
  }[];
}

export interface Expense {
  id: string;
  expenseNumber: string;
  category: 'Hotel Supplier' | 'Airline Tickets' | 'MOFA Visa Fee' | 'Transport Vendor' | 'Office Rent & Utilities' | 'Marketing' | 'Staff Salary' | 'Other';
  title: string;
  amount: number;
  paymentMethod: 'Bank Transfer' | 'Cash' | 'Company Card';
  vendorName?: string;
  date: string;
  status: 'Paid' | 'Pending';
  notes?: string;
  recordedBy: string;
}

export interface SalarySlip {
  id: string;
  slipNumber: string; // e.g. SAL-2026-0801
  employeeId: string;
  employeeName: string;
  designation: string;
  department: string;
  month: string; // e.g. "August"
  year: number; // e.g. 2026
  basicSalary: number;
  allowances: {
    medical: number;
    conveyance: number;
    mobile: number;
    hajjUmrahDuty: number;
    other: number;
  };
  deductions: {
    tax: number;
    advanceSalary: number;
    providentFund: number;
    other: number;
  };
  totalAllowances: number;
  totalDeductions: number;
  netSalary: number; // Auto-calculated
  paymentStatus: 'Paid' | 'Pending';
  paymentDate?: string;
  paymentMethod?: string;
  bankAccountDetails?: string;
  notes?: string;
}

export interface StaffReport {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  callsMade: number;
  bookingsCreated: number;
  paymentsCollected: number;
  visasProcessed: number;
  tasksCompleted: string;
  challengesOrIssues?: string;
  adminFeedback?: string;
  status: 'Submitted' | 'Reviewed';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'payment' | 'visa' | 'salary' | 'reminder' | 'system';
  date: string;
  read: boolean;
  linkTab?: string;
  targetRole?: Role;
  targetCustomerId?: string;
}
