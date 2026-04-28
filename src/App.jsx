import { useState, useEffect, createContext, useContext } from "react";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import Campaigns from "./pages/Campaigns";
import Analytics from "./pages/Analytics";
import Billing from "./pages/Billing";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import NotificationPanel from "./components/NotificationPanel";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { SettingsProvider, useSettings } from "./context/SettingsContext";
import { CampaignProvider } from "./context/CampaignContext";
import "./styles/globals.css";

const AppContent = () => {
  const { user } = useAuth();
  const { settings } = useSettings();
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);

  if (!user) return <Login />;

  const pages = {
    dashboard: <Dashboard />,
    contacts: <Contacts />,
    campaigns: <Campaigns />,
    analytics: <Analytics />,
    billing: <Billing />,
    settings: <Settings />,
  };

  return (
    <div className={`app-shell theme-${settings.theme} font-${settings.fontSize} font-family-${settings.fontFamily.replace(/\s+/g, '-').toLowerCase()}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className={`main-content ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        <TopBar
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          onNotifToggle={() => setNotifOpen(!notifOpen)}
        />
        <div className="page-content">
          {pages[activePage] || <Dashboard />}
        </div>
      </div>
      {notifOpen && <NotificationPanel onClose={() => setNotifOpen(false)} />}
    </div>
  );
};

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <NotificationProvider>
          <CampaignProvider>
            <AppContent />
          </CampaignProvider>
        </NotificationProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
