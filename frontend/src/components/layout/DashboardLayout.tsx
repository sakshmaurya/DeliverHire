import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Logo } from '../common/Logo';
import {
  LayoutDashboard,
  PlusCircle,
  Briefcase,
  Users,
  CreditCard,
  FileText,
  Building,
  Settings,
  LogOut,
  Menu,
  X,
  Truck,
  Bookmark,
  Shield,
  Layers,
  HelpCircle,
  MessageSquare,
  Bell
} from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: any;
  highlight?: boolean;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    api.getNotifications()
      .then((res) => {
        if (res?.notifications) setNotifications(res.notifications);
        if (typeof res?.unread_count === 'number') setUnreadCount(res.unread_count);
      })
      .catch(() => {});
  }, [location.pathname]);

  const handleMarkRead = async (id: number) => {
    try {
      await api.markNotificationRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read_at: new Date().toISOString() } : n)));
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch {}
  };

  const handleMarkAllRead = async () => {
    try {
      await api.markAllNotificationsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read_at: n.read_at || new Date().toISOString() })));
      setUnreadCount(0);
    } catch {}
  };

  const employerLinks: NavItem[] = [
    { label: 'Overview', path: '/employer/dashboard', icon: LayoutDashboard },
    { label: 'Post a Job', path: '/employer/jobs/create', icon: PlusCircle, highlight: true },
    { label: 'Manage Jobs', path: '/employer/jobs', icon: Briefcase },
    { label: 'Candidate Pool', path: '/employer/candidates', icon: Users },
    { label: 'Interviews', path: '/employer/interviews', icon: Shield },
    { label: 'Analytics & Reports', path: '/employer/dashboard?tab=analytics', icon: Layers },
    { label: 'Notifications', path: '/employer/dashboard?tab=notifications', icon: Bell },
    { label: 'Pricing & Plans', path: '/employer/pricing', icon: CreditCard },
    { label: 'Order History', path: '/employer/orders', icon: FileText },
    { label: 'Company Profile', path: '/employer/company', icon: Building },
  ];

  const adminLinks: NavItem[] = [
    { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Candidates', path: '/admin/candidates', icon: Users },
    { label: 'Employers', path: '/admin/employers', icon: Building },
    { label: 'Jobs', path: '/admin/jobs', icon: Briefcase, highlight: true },
    { label: 'Job Verification', path: '/admin/jobs?status=pending', icon: Shield },
    { label: 'Applications', path: '/admin/applications', icon: FileText },
    { label: 'Categories & Roles', path: '/admin/categories', icon: Layers },
    { label: 'Locations', path: '/admin/locations', icon: Truck },
    { label: 'Pricing & Plans', path: '/admin/pricing', icon: CreditCard },
    { label: 'Subscriptions', path: '/admin/subscriptions', icon: Bookmark },
    { label: 'Payments & Orders', path: '/admin/orders', icon: FileText },
    { label: 'Notifications', path: '/admin/notifications', icon: Bell },
    { label: 'Support & Enquiries', path: '/admin/enquiries', icon: MessageSquare },
    { label: 'Reports & Analytics', path: '/admin/reports', icon: Layers },
    { label: 'Admin Settings', path: '/admin/settings', icon: Settings },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: Shield },
  ];

  const navLinks = role === 'admin' ? adminLinks : employerLinks;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 z-50 flex flex-col justify-between transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
      >
        <div>
          {/* Brand header */}
          <div className="h-16 px-6 border-b border-slate-200 flex items-center justify-between">
            <Logo variant="dark" className="h-8 w-auto" />
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User badge */}
          <div className="p-3.5 mx-3 my-3 bg-orange-50/80 border border-orange-200/80 rounded-xl">
            <p className="text-xs font-black text-slate-900 truncate">{user?.company?.company_name || user?.name || 'User'}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-[11px] font-bold text-orange-900 capitalize">
                {role} Console
              </span>
            </div>
          </div>

          {/* Nav list */}
          <nav className="px-3 space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const currentFull = location.pathname + location.search;
              const isActive = item.path.includes('?')
                ? currentFull === item.path
                : location.pathname === item.path && !location.search;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? 'bg-[#F97316] text-white font-bold shadow-md shadow-orange-500/20'
                      : item.highlight
                      ? 'text-orange-600 bg-orange-50 hover:bg-orange-100/70 border border-orange-200/60 font-bold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-orange-500' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom logout */}
        <div className="p-4 border-t border-slate-200">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-bold text-slate-800 hidden sm:block">
              {role === 'employer' ? 'Employer Recruitment Desk' : role === 'admin' ? 'Master Administration Console' : 'Rider Job Portal'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-orange-600 text-white text-[10px] font-black flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="text-[11px] font-bold text-orange-600 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-slate-500 text-center">No notifications yet.</p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => !n.read_at && handleMarkRead(n.id)}
                          className={`p-3 text-xs cursor-pointer hover:bg-slate-50 ${!n.read_at ? 'bg-orange-50/40' : ''}`}
                        >
                          <p className="font-bold text-slate-900">{n.title}</p>
                          <p className="text-slate-600 mt-0.5">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/jobs"
              className="text-xs font-semibold text-slate-600 hover:text-orange-500 px-2 py-1"
            >
              Public Job Board
            </Link>

            {role === 'employer' && (
              <Link
                to="/employer/jobs/create"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F97316] hover:bg-[#F97316] text-white text-xs font-bold shadow-sm"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Post Job</span>
              </Link>
            )}
          </div>
        </header>

        {/* Dynamic page children */}
        <main className="p-4 sm:p-8 flex-1 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
