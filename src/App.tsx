import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/dashboard/Dashboard';
import { CustomerList } from './components/customers/CustomerList';
import { BookingList } from './components/bookings/BookingList';
import { PackageList } from './components/packages/PackageList';
import { HotelList } from './components/hotels/HotelList';
import { VisaList } from './components/visas/VisaList';
import { VoucherList } from './components/vouchers/VoucherList';
import { GroupLeaderReports } from './components/reports/GroupLeaderReports';
import { PaymentsList } from './components/accounts/PaymentsList';
import { ReceivablesView } from './components/accounts/ReceivablesView';
import { InvoicesList } from './components/accounts/InvoicesList';
import { ExpensesList } from './components/accounts/ExpensesList';
import { SalarySlipsList } from './components/payroll/SalarySlipsList';
import { DailyStaffReports } from './components/reports/DailyStaffReports';
import { NotificationsList } from './components/notifications/NotificationsList';
import { CustomerPortalView } from './components/portal/CustomerPortalView';
import { SettingsView } from './components/settings/SettingsView';
import { FloatingWhatsAppWidget } from './components/common/FloatingWhatsAppWidget';
import { AiTravelAssistantWidget } from './components/common/AiTravelAssistantWidget';

const MainContent: React.FC = () => {
  const { activeTab } = useData();
  const { user } = useAuth();

  // If role is strictly customer, render the customer portal view directly
  if (user?.role === 'customer') {
    return <CustomerPortalView />;
  }

  switch (activeTab) {
    case 'dashboard':
      return <Dashboard />;
    case 'customers':
      return <CustomerList />;
    case 'bookings':
      return <BookingList />;
    case 'packages':
      return <PackageList />;
    case 'hotels':
      return <HotelList />;
    case 'visas':
      return <VisaList />;
    case 'vouchers':
      return <VoucherList />;
    case 'group-leaders':
    case 'group-reports':
      return <GroupLeaderReports />;
    case 'customer-portal':
      return <CustomerPortalView />;
    case 'payments':
      return <PaymentsList />;
    case 'receivables':
      return <ReceivablesView />;
    case 'invoices':
      return <InvoicesList />;
    case 'expenses':
      return <ExpensesList />;
    case 'salaries':
    case 'salary-slips':
      return <SalarySlipsList />;
    case 'staff-reports':
      return <DailyStaffReports />;
    case 'settings':
      return <SettingsView />;
    case 'notifications':
      return <NotificationsList />;
    default:
      return <Dashboard />;
  }
};

const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col selection:bg-amber-500 selection:text-zinc-950 relative">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Section */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar">
          <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto space-y-6">
            <MainContent />
          </main>
        </div>
      </div>

      {/* Floating Widgets */}
      <AiTravelAssistantWidget />
      <FloatingWhatsAppWidget />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppLayout />
      </DataProvider>
    </AuthProvider>
  );
}
