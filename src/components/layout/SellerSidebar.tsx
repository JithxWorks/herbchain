import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import {
  LayoutDashboard,
  Boxes,
  GitBranch,
  BarChart3,
  Sparkles,
  Settings,
  HelpCircle,
  LogOut,
  PlusCircle,
  ShieldCheck,
  Menu,
  X,
  Leaf,
} from 'lucide-react';

interface SellerSidebarProps {
  onNewBatchClick?: () => void;
}

export const SellerSidebar: React.FC<SellerSidebarProps> = ({ onNewBatchClick }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Dashboard', path: '/seller', icon: LayoutDashboard },
    { label: 'Inventory', path: '/seller/inventory', icon: Boxes },
    { label: 'Traceability', path: '/seller/traceability', icon: GitBranch },
    { label: 'Analytics', path: '/seller/analytics', icon: BarChart3 },
    { label: 'AI Insights', path: '/seller/ai-insights', icon: Sparkles },
    { label: 'Settings', path: '/seller/settings', icon: Settings },
  ];

  return (
    <>
      {/* MOBILE SUB-NAVBAR (Visible on < md screens) */}
      <div className="md:hidden w-full bg-[#f8f3ec] border-b border-[#e6e2db] sticky top-[57px] z-30 font-body-sm shadow-xs">
        <div className="p-3 flex items-center justify-between gap-2 border-b border-[#e6e2db]/60">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold shrink-0 text-xs">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'SC'}
            </div>
            <div className="truncate">
              <span className="font-bold text-xs text-[#002d1c] block truncate">
                {user?.name || 'Producer Portal'}
              </span>
              <span className="text-[10px] text-[#717973] font-data-mono block">Verified Seller</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onNewBatchClick || (() => navigate('/seller/inventory?action=new'))}
              className="bg-[#002d1c] text-[#fef9f2] text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#c0edd3]" />
              <span>New Batch</span>
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-1.5 rounded-lg bg-[#e6e2db] text-[#002d1c]"
              aria-label="Toggle Navigation"
            >
              {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Tabs on Mobile */}
        <div className="flex items-center gap-1.5 px-3 py-2 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/seller'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors shrink-0 ${
                  isActive
                    ? 'bg-[#002d1c] text-[#c0edd3]'
                    : 'bg-[#ffffff] text-[#414944] border border-[#e6e2db]'
                }`
              }
            >
              <item.icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Mobile Dropdown Panel when Menu Toggled */}
        {isMobileOpen && (
          <div className="p-4 bg-[#ffffff] border-t border-[#e6e2db] space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between text-xs font-bold text-[#717973] pb-2 border-b border-[#e6e2db]">
              <span>Producer Account</span>
              <span className="font-data-mono text-[#002d1c]">{user?.email || 'seller@herbchain.org'}</span>
            </div>
            <div className="space-y-1">
              <NavLink
                to="/seller/help"
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#1d1c18] hover:bg-[#f8f3ec]"
              >
                <HelpCircle className="w-4 h-4 text-[#002d1c]" />
                <span>Help Center & Documentation</span>
              </NavLink>
              <button
                onClick={() => {
                  setIsMobileOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#ba1a1a] hover:bg-[#ffdad6]/40"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out of Seller Portal</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP SIDEBAR (Visible on md+ screens) */}
      <aside className="hidden md:flex w-64 bg-[#f8f3ec] border-r border-[#e6e2db] min-h-screen flex-col justify-between p-4 shrink-0 font-body-sm sticky top-[65px] h-[calc(100vh-65px)]">
        <div className="space-y-6 overflow-y-auto">
          {/* Brand Header */}
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="w-10 h-10 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display-lg font-bold text-lg text-[#002d1c] leading-tight">HerbChain</h1>
              <p className="text-[11px] text-[#414944] font-data-mono">SUPPLY CHAIN HUB</p>
            </div>
          </div>

          {/* Profile Card */}
          <div className="bg-[#f2ede6] p-3 rounded-2xl border border-[#e6e2db] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#002d1c] text-[#c0edd3] font-bold flex items-center justify-center font-data-mono text-sm shrink-0">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'SC'}
            </div>
            <div className="overflow-hidden">
              <h3 className="font-display-lg text-xs font-bold text-[#1d1c18] truncate">
                {user?.name || 'Supply Chain Manager'}
              </h3>
              <div className="flex items-center gap-1 text-[10px] text-[#002d1c] font-semibold mt-0.5">
                <ShieldCheck className="w-3 h-3 text-[#1a4331]" />
                <span>Verified Producer</span>
              </div>
            </div>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={onNewBatchClick || (() => navigate('/seller/inventory?action=new'))}
            className="w-full bg-[#002d1c] hover:bg-[#1a4331] text-[#fef9f2] font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow text-xs"
          >
            <PlusCircle className="w-4 h-4 text-[#c0edd3]" />
            <span>+ New Batch Entry</span>
          </button>

          {/* Navigation List */}
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/seller'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-colors ${
                    isActive
                      ? 'bg-[#c0edd3] text-[#002114] font-bold shadow-xs'
                      : 'text-[#414944] hover:bg-[#e6e2db]/60 hover:text-[#002d1c]'
                  }`
                }
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer controls */}
        <div className="pt-4 border-t border-[#e6e2db] space-y-1">
          <NavLink
            to="/seller/help"
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#414944] hover:bg-[#e6e2db]/60 hover:text-[#002d1c] transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </NavLink>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#ba1a1a] hover:bg-[#ffdad6]/50 transition-colors text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};
