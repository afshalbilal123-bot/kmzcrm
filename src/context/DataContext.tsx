import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Customer,
  Package,
  Hotel,
  Booking,
  Payment,
  Invoice,
  Expense,
  SalarySlip,
  StaffReport,
  NotificationItem,
} from '../types';
import {
  INITIAL_CUSTOMERS,
  INITIAL_PACKAGES,
  INITIAL_HOTELS,
  INITIAL_BOOKINGS,
  INITIAL_PAYMENTS,
  INITIAL_INVOICES,
  INITIAL_EXPENSES,
  INITIAL_SALARY_SLIPS,
  INITIAL_STAFF_REPORTS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

interface DataContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  dateRange: { start: string; end: string };
  setDateRange: (range: { start: string; end: string }) => void;
  
  // Entities
  customers: Customer[];
  packages: Package[];
  hotels: Hotel[];
  bookings: Booking[];
  payments: Payment[];
  invoices: Invoice[];
  expenses: Expense[];
  salarySlips: SalarySlip[];
  staffReports: StaffReport[];
  notifications: NotificationItem[];
  
  // Actions
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'totalSpent' | 'totalBookings'>) => Customer;
  updateCustomer: (customer: Customer) => void;
  deleteCustomer: (id: string) => void;

  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'bookingNumber'>) => Booking;
  updateBooking: (booking: Booking) => void;
  deleteBooking: (id: string) => void;

  addPackage: (pkg: Omit<Package, 'id'>) => Package;
  updatePackage: (pkg: Package) => void;
  deletePackage: (id: string) => void;

  addHotel: (hotel: Omit<Hotel, 'id'>) => Hotel;
  updateHotel: (hotel: Hotel) => void;
  deleteHotel: (id: string) => void;

  addPayment: (payment: Omit<Payment, 'id' | 'receiptNumber'>) => Payment;
  deletePayment: (id: string) => void;

  addInvoice: (invoice: Omit<Invoice, 'id' | 'invoiceNumber'>) => Invoice;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;

  addExpense: (expense: Omit<Expense, 'id' | 'expenseNumber'>) => Expense;
  deleteExpense: (id: string) => void;

  addSalarySlip: (slip: Omit<SalarySlip, 'id' | 'slipNumber' | 'totalAllowances' | 'totalDeductions' | 'netSalary'>) => SalarySlip;
  updateSalarySlip: (slip: SalarySlip) => void;
  deleteSalarySlip: (id: string) => void;

  addStaffReport: (report: Omit<StaffReport, 'id'>) => StaffReport;
  updateStaffReport: (report: StaffReport) => void;

  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  addNotification: (notif: Omit<NotificationItem, 'id' | 'date' | 'read'>) => void;
  resetDemoData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: '', end: '' });

  // Auto-migrate if version mismatch
  const checkStoredData = <T,>(key: string, initialData: T[]): T[] => {
    const isV4 = localStorage.getItem('kmz_demo_version_v4');
    if (!isV4) {
      localStorage.setItem('kmz_demo_version_v4', 'true');
      localStorage.setItem(key, JSON.stringify(initialData));
      return initialData;
    }
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialData;
  };

  // Persistent storage wrappers
  const [customers, setCustomers] = useState<Customer[]>(() => checkStoredData('kmz_customers', INITIAL_CUSTOMERS));
  const [packages, setPackages] = useState<Package[]>(() => checkStoredData('kmz_packages', INITIAL_PACKAGES));
  const [hotels, setHotels] = useState<Hotel[]>(() => checkStoredData('kmz_hotels', INITIAL_HOTELS));
  const [bookings, setBookings] = useState<Booking[]>(() => checkStoredData('kmz_bookings', INITIAL_BOOKINGS));
  const [payments, setPayments] = useState<Payment[]>(() => checkStoredData('kmz_payments', INITIAL_PAYMENTS));
  const [invoices, setInvoices] = useState<Invoice[]>(() => checkStoredData('kmz_invoices', INITIAL_INVOICES));
  const [expenses, setExpenses] = useState<Expense[]>(() => checkStoredData('kmz_expenses', INITIAL_EXPENSES));
  const [salarySlips, setSalarySlips] = useState<SalarySlip[]>(() => checkStoredData('kmz_salary_slips', INITIAL_SALARY_SLIPS));
  const [staffReports, setStaffReports] = useState<StaffReport[]>(() => checkStoredData('kmz_staff_reports', INITIAL_STAFF_REPORTS));
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => checkStoredData('kmz_notifications', INITIAL_NOTIFICATIONS));

  const resetDemoData = () => {
    setCustomers(INITIAL_CUSTOMERS);
    setPackages(INITIAL_PACKAGES);
    setHotels(INITIAL_HOTELS);
    setBookings(INITIAL_BOOKINGS);
    setPayments(INITIAL_PAYMENTS);
    setInvoices(INITIAL_INVOICES);
    setExpenses(INITIAL_EXPENSES);
    setSalarySlips(INITIAL_SALARY_SLIPS);
    setStaffReports(INITIAL_STAFF_REPORTS);
    setNotifications(INITIAL_NOTIFICATIONS);

    localStorage.setItem('kmz_demo_version_v4', 'true');
    localStorage.setItem('kmz_customers', JSON.stringify(INITIAL_CUSTOMERS));
    localStorage.setItem('kmz_packages', JSON.stringify(INITIAL_PACKAGES));
    localStorage.setItem('kmz_hotels', JSON.stringify(INITIAL_HOTELS));
    localStorage.setItem('kmz_bookings', JSON.stringify(INITIAL_BOOKINGS));
    localStorage.setItem('kmz_payments', JSON.stringify(INITIAL_PAYMENTS));
    localStorage.setItem('kmz_invoices', JSON.stringify(INITIAL_INVOICES));
    localStorage.setItem('kmz_expenses', JSON.stringify(INITIAL_EXPENSES));
    localStorage.setItem('kmz_salary_slips', JSON.stringify(INITIAL_SALARY_SLIPS));
    localStorage.setItem('kmz_staff_reports', JSON.stringify(INITIAL_STAFF_REPORTS));
    localStorage.setItem('kmz_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
  };

  // LocalStorage sync
  useEffect(() => { localStorage.setItem('kmz_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('kmz_packages', JSON.stringify(packages)); }, [packages]);
  useEffect(() => { localStorage.setItem('kmz_hotels', JSON.stringify(hotels)); }, [hotels]);
  useEffect(() => { localStorage.setItem('kmz_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('kmz_payments', JSON.stringify(payments)); }, [payments]);
  useEffect(() => { localStorage.setItem('kmz_invoices', JSON.stringify(invoices)); }, [invoices]);
  useEffect(() => { localStorage.setItem('kmz_expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('kmz_salary_slips', JSON.stringify(salarySlips)); }, [salarySlips]);
  useEffect(() => { localStorage.setItem('kmz_staff_reports', JSON.stringify(staffReports)); }, [staffReports]);
  useEffect(() => { localStorage.setItem('kmz_notifications', JSON.stringify(notifications)); }, [notifications]);

  // Actions
  const addCustomer = (customerData: Omit<Customer, 'id' | 'createdAt' | 'totalSpent' | 'totalBookings'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: `c-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString().split('T')[0],
      totalSpent: 0,
      totalBookings: 0,
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    addNotification({
      title: 'New Customer Added',
      message: `Customer ${newCustomer.fullName} registered successfully.`,
      type: 'system',
      linkTab: 'customers',
    });
    return newCustomer;
  };

  const updateCustomer = (updated: Customer) => {
    setCustomers((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const deleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'bookingNumber'>) => {
    const bookingNumber = `KMZ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      ...bookingData,
      id: `b-${Date.now()}`,
      bookingNumber,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setBookings((prev) => [newBooking, ...prev]);

    // Update customer stats
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === newBooking.customerId) {
          return {
            ...c,
            totalBookings: c.totalBookings + 1,
            totalSpent: c.totalSpent + newBooking.totalAmount,
          };
        }
        return c;
      })
    );

    // Auto-create initial invoice
    const newInvoiceItems = [
      {
        description: `${newBooking.packageName} (${newBooking.paxAdults} Adult${newBooking.paxAdults > 1 ? 's' : ''})`,
        qty: 1,
        unitPrice: newBooking.totalAmount,
        total: newBooking.totalAmount,
      },
    ];

    addInvoice({
      bookingId: newBooking.id,
      bookingNumber: newBooking.bookingNumber,
      customerId: newBooking.customerId,
      customerName: newBooking.customerName,
      customerPhone: newBooking.customerPhone,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: newBooking.departureDate,
      subtotal: newBooking.totalAmount,
      taxAmount: 0,
      discountAmount: 0,
      totalAmount: newBooking.totalAmount,
      paidAmount: newBooking.paidAmount,
      balanceDue: newBooking.balanceAmount,
      status: newBooking.paidAmount >= newBooking.totalAmount ? 'Paid' : newBooking.paidAmount > 0 ? 'Partial' : 'Unpaid',
      items: newInvoiceItems,
    });

    addNotification({
      title: 'New Booking Created',
      message: `Booking #${bookingNumber} for ${newBooking.customerName} added.`,
      type: 'booking',
      linkTab: 'bookings',
      targetCustomerId: newBooking.customerId,
    });

    return newBooking;
  };

  const updateBooking = (updated: Booking) => {
    setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  };

  const deleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const addPackage = (pkgData: Omit<Package, 'id'>) => {
    const newPkg: Package = { ...pkgData, id: `pkg-${Date.now()}` };
    setPackages((prev) => [newPkg, ...prev]);
    return newPkg;
  };

  const updatePackage = (pkg: Package) => {
    setPackages((prev) => prev.map((p) => (p.id === pkg.id ? pkg : p)));
  };

  const deletePackage = (id: string) => {
    setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  const addHotel = (hotelData: Omit<Hotel, 'id'>) => {
    const newHotel: Hotel = { ...hotelData, id: `h-${Date.now()}` };
    setHotels((prev) => [newHotel, ...prev]);
    return newHotel;
  };

  const updateHotel = (hotel: Hotel) => {
    setHotels((prev) => prev.map((h) => (h.id === hotel.id ? hotel : h)));
  };

  const deleteHotel = (id: string) => {
    setHotels((prev) => prev.filter((h) => h.id !== id));
  };

  const addPayment = (paymentData: Omit<Payment, 'id' | 'receiptNumber'>) => {
    const receiptNumber = `REC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newPayment: Payment = {
      ...paymentData,
      id: `pay-${Date.now()}`,
      receiptNumber,
    };

    setPayments((prev) => [newPayment, ...prev]);

    // Update corresponding booking balance
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === newPayment.bookingId) {
          const newPaid = b.paidAmount + newPayment.amount;
          const newBalance = Math.max(0, b.totalAmount - newPaid);
          const paymentStatus = newBalance === 0 ? 'Paid' : newPaid > 0 ? 'Partial' : 'Unpaid';
          return {
            ...b,
            paidAmount: newPaid,
            balanceAmount: newBalance,
            paymentStatus,
          };
        }
        return b;
      })
    );

    // Update corresponding invoice
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.bookingId === newPayment.bookingId) {
          const newPaid = inv.paidAmount + newPayment.amount;
          const newBalance = Math.max(0, inv.totalAmount - newPaid);
          const status = newBalance === 0 ? 'Paid' : newPaid > 0 ? 'Partial' : 'Unpaid';
          return {
            ...inv,
            paidAmount: newPaid,
            balanceDue: newBalance,
            status,
          };
        }
        return inv;
      })
    );

    addNotification({
      title: 'Payment Received',
      message: `Receipt #${receiptNumber} - PKR ${newPayment.amount.toLocaleString()} received for ${newPayment.customerName}.`,
      type: 'payment',
      linkTab: 'payments',
      targetCustomerId: newPayment.customerId,
    });

    return newPayment;
  };

  const deletePayment = (id: string) => {
    setPayments((prev) => prev.filter((p) => p.id !== id));
  };

  const addInvoice = (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber'>) => {
    const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newInv: Invoice = {
      ...invoiceData,
      id: `inv-${Date.now()}`,
      invoiceNumber,
    };
    setInvoices((prev) => [newInv, ...prev]);
    return newInv;
  };

  const updateInvoice = (invoice: Invoice) => {
    setInvoices((prev) => prev.map((i) => (i.id === invoice.id ? invoice : i)));
  };

  const deleteInvoice = (id: string) => {
    setInvoices((prev) => prev.filter((i) => i.id !== id));
  };

  const addExpense = (expenseData: Omit<Expense, 'id' | 'expenseNumber'>) => {
    const expenseNumber = `EXP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newExp: Expense = {
      ...expenseData,
      id: `exp-${Date.now()}`,
      expenseNumber,
    };
    setExpenses((prev) => [newExp, ...prev]);
    return newExp;
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const calculateSalaryTotals = (slip: Omit<SalarySlip, 'id' | 'slipNumber' | 'totalAllowances' | 'totalDeductions' | 'netSalary'>) => {
    const totalAllowances =
      (slip.allowances.medical || 0) +
      (slip.allowances.conveyance || 0) +
      (slip.allowances.mobile || 0) +
      (slip.allowances.hajjUmrahDuty || 0) +
      (slip.allowances.other || 0);

    const totalDeductions =
      (slip.deductions.tax || 0) +
      (slip.deductions.advanceSalary || 0) +
      (slip.deductions.providentFund || 0) +
      (slip.deductions.other || 0);

    const netSalary = Math.max(0, slip.basicSalary + totalAllowances - totalDeductions);

    return { totalAllowances, totalDeductions, netSalary };
  };

  const addSalarySlip = (slipData: Omit<SalarySlip, 'id' | 'slipNumber' | 'totalAllowances' | 'totalDeductions' | 'netSalary'>) => {
    const totals = calculateSalaryTotals(slipData);
    const slipNumber = `SAL-${slipData.year}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newSlip: SalarySlip = {
      ...slipData,
      id: `sal-${Date.now()}`,
      slipNumber,
      totalAllowances: totals.totalAllowances,
      totalDeductions: totals.totalDeductions,
      netSalary: totals.netSalary,
    };

    setSalarySlips((prev) => [newSlip, ...prev]);

    // Also record an expense if marked paid
    if (newSlip.paymentStatus === 'Paid') {
      addExpense({
        category: 'Staff Salary',
        title: `Salary Payment: ${newSlip.employeeName} (${newSlip.month} ${newSlip.year})`,
        amount: newSlip.netSalary,
        paymentMethod: 'Bank Transfer',
        vendorName: newSlip.employeeName,
        date: newSlip.paymentDate || new Date().toISOString().split('T')[0],
        status: 'Paid',
        recordedBy: 'Finance / HR System',
      });
    }

    addNotification({
      title: 'Salary Slip Generated',
      message: `Salary slip ${slipNumber} issued for ${newSlip.employeeName} (${newSlip.month} ${newSlip.year}).`,
      type: 'salary',
      linkTab: 'salary-slips',
    });

    return newSlip;
  };

  const updateSalarySlip = (updatedSlip: SalarySlip) => {
    const totals = calculateSalaryTotals(updatedSlip);
    const slipWithTotals: SalarySlip = {
      ...updatedSlip,
      totalAllowances: totals.totalAllowances,
      totalDeductions: totals.totalDeductions,
      netSalary: totals.netSalary,
    };
    setSalarySlips((prev) => prev.map((s) => (s.id === updatedSlip.id ? slipWithTotals : s)));
  };

  const deleteSalarySlip = (id: string) => {
    setSalarySlips((prev) => prev.filter((s) => s.id !== id));
  };

  const addStaffReport = (reportData: Omit<StaffReport, 'id'>) => {
    const newRep: StaffReport = { ...reportData, id: `rep-${Date.now()}` };
    setStaffReports((prev) => [newRep, ...prev]);
    return newRep;
  };

  const updateStaffReport = (report: StaffReport) => {
    setStaffReports((prev) => prev.map((r) => (r.id === report.id ? report : r)));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'date' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  return (
    <DataContext.Provider
      value={{
        activeTab,
        setActiveTab,
        searchTerm,
        setSearchTerm,
        dateRange,
        setDateRange,
        customers,
        packages,
        hotels,
        bookings,
        payments,
        invoices,
        expenses,
        salarySlips,
        staffReports,
        notifications,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addBooking,
        updateBooking,
        deleteBooking,
        addPackage,
        updatePackage,
        deletePackage,
        addHotel,
        updateHotel,
        deleteHotel,
        addPayment,
        deletePayment,
        addInvoice,
        updateInvoice,
        deleteInvoice,
        addExpense,
        deleteExpense,
        addSalarySlip,
        updateSalarySlip,
        deleteSalarySlip,
        addStaffReport,
        updateStaffReport,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        addNotification,
        resetDemoData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
