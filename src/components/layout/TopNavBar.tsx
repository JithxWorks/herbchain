import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { useLanguageStore } from '../../stores/languageStore';
import { LOCALES } from '../../i18n/config';
import { LanguageCode } from '../../types';
import { QrCode, Sparkles, Globe, UserCheck, ShieldCheck, Activity, Menu, X, Settings, LogIn, Store, User, Leaf, Search, GitBranch } from 'lucide-react';
import { QRScannerModal } from '../qr/QRScannerModal';

export const TopNavBar: React.FC = () => {
  const { role, setRole, user, isAuthenticated } = useAuthStore();
  const { language, setLanguage, t } = useLanguageStore();
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isLandingPage = location.pathname === '/';

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#fef9f2]/90 backdrop-blur-md border-b border-[#e6e2db] px-4 md:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform shrink-0">
              <Leaf className="w-5 h-5 text-[#c0edd3]" />
            </div>
            <div>
              <span className="font-display-lg font-bold text-xl text-[#002d1c] tracking-tight flex items-center gap-1">
                HerbChain
                <span className="text-[10px] bg-[#c0edd3] text-[#002114] font-data-mono px-1.5 py-0.5 rounded font-semibold uppercase">
                  V2.4
                </span>
              </span>
              <span className="text-[11px] text-[#414944] hidden md:block font-body-sm">
                Evidence-Backed Botanical Passport
              </span>
            </div>
          </Link>

          {/* Navigation links for Public Landing */}
          {isLandingPage && (
            <nav className="hidden lg:flex items-center gap-8 font-body-md text-sm font-medium text-[#414944]">
              <Link to="/trace" className="hover:text-[#002d1c] transition-colors flex items-center gap-1.5">
                <Search className="w-4 h-4 text-[#002d1c]" />
                {t('traceBatch')}
              </Link>
              <Link to="/how-it-works" className="hover:text-[#002d1c] transition-colors flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-[#002d1c]" />
                {t('provenance')}
              </Link>
              <Link to="/receiver/recommendations" className="hover:text-[#002d1c] transition-colors flex items-center gap-1.5">
                <Store className="w-4 h-4 text-[#002d1c]" />
                {t('marketplace')}
              </Link>
              <Link to="/audit" className="hover:text-[#002d1c] transition-colors flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#002d1c]" />
                {t('ourWisdom')}
              </Link>
            </nav>
          )}

          {/* Desktop Controls: Scan, Language, Role, Auth, Settings */}
          <div className="hidden sm:flex items-center gap-2.5 sm:gap-3">
            {/* Quick QR Scanner Button */}
            <button
              onClick={() => setIsScannerOpen(true)}
              className="px-3 py-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] font-body-sm text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Scan QR Code"
            >
              <QrCode className="w-4 h-4 text-[#002d1c]" />
              <span>Scan QR</span>
            </button>

            {/* Language Selector */}
            <div className="relative group">
              <button className="p-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#1d1c18] flex items-center gap-1 text-xs font-semibold transition-colors">
                <Globe className="w-4 h-4 text-[#717973]" />
                <span className="font-data-mono uppercase">{language}</span>
              </button>
              <div className="absolute right-0 top-full mt-1 w-36 bg-[#ffffff] rounded-xl shadow-lg border border-[#e6e2db] py-1 hidden group-hover:block z-50">
                {(Object.keys(LOCALES) as LanguageCode[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => setLanguage(code)}
                    className={`w-full text-left px-3 py-1.5 text-xs font-body-sm flex items-center justify-between hover:bg-[#f2ede6] transition-colors ${
                      language === code ? 'font-bold text-[#002d1c] bg-[#c0edd3]/30' : 'text-[#414944]'
                    }`}
                  >
                    <span>{LOCALES[code].nativeName}</span>
                    <span className="font-data-mono text-[10px] text-[#717973] uppercase">{code}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Role Switcher Toggle */}
            <div className="bg-[#f2ede6] p-1 rounded-xl flex items-center text-xs font-semibold border border-[#e6e2db]">
              <button
                onClick={() => {
                  setRole('SELLER');
                  navigate('/seller');
                }}
                className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
                  role === 'SELLER'
                    ? 'bg-[#002d1c] text-[#fef9f2] shadow-sm'
                    : 'text-[#414944] hover:text-[#002d1c]'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Seller</span>
              </button>
              <button
                onClick={() => {
                  setRole('RECEIVER');
                  navigate('/receiver');
                }}
                className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 ${
                  role === 'RECEIVER'
                    ? 'bg-[#002d1c] text-[#fef9f2] shadow-sm'
                    : 'text-[#414944] hover:text-[#002d1c]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Buyer</span>
              </button>
            </div>

            {/* Sign In / Sign Up Button */}
            <Link
              to="/login"
              className="px-3.5 py-2 rounded-xl bg-[#002d1c] hover:bg-[#1a4331] text-[#fef9f2] font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm hover:shadow-md"
            >
              <LogIn className="w-4 h-4 text-[#c0edd3]" />
              <span>{isAuthenticated ? user?.name?.split(' ')[0] || 'My Account' : 'Sign In / Sign Up'}</span>
            </Link>

            {/* Settings Link */}
            <Link
              to="/settings"
              className="p-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] transition-colors"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setIsScannerOpen(true)}
              className="p-2 rounded-xl bg-[#f2ede6] text-[#002d1c]"
              aria-label="Scan QR Code"
            >
              <QrCode className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-[#002d1c] text-[#c0edd3]"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="sm:hidden mt-3 pt-3 border-t border-[#e6e2db] space-y-3 pb-2 animate-fadeIn font-body-sm">
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl bg-[#002d1c] text-[#fef9f2] font-bold text-xs text-center flex items-center justify-center gap-1.5"
              >
                <LogIn className="w-4 h-4 text-[#c0edd3]" />
                <span>{isAuthenticated ? user?.name?.split(' ')[0] || 'Account' : 'Sign In / Sign Up'}</span>
              </Link>
              <Link
                to="/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-xl bg-[#f2ede6] text-[#002d1c] font-bold text-xs text-center flex items-center justify-center gap-1.5"
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </Link>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#f2ede6] text-xs font-bold">
              <span className="text-[#414944]">Portal Mode:</span>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setRole('SELLER');
                    navigate('/seller');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${role === 'SELLER' ? 'bg-[#002d1c] text-[#c0edd3]' : 'bg-[#ffffff] text-[#1d1c18]'}`}
                >
                  Seller
                </button>
                <button
                  onClick={() => {
                    setRole('RECEIVER');
                    navigate('/receiver');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${role === 'RECEIVER' ? 'bg-[#002d1c] text-[#c0edd3]' : 'bg-[#ffffff] text-[#1d1c18]'}`}
                >
                  Buyer
                </button>
              </div>
            </div>

            {/* Language Selector on Mobile */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#f2ede6] text-xs font-bold">
              <span className="text-[#414944] flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#717973]" />
                Language
              </span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-[#ffffff] text-[#002d1c] px-2 py-1 rounded-lg text-xs font-bold border border-[#e6e2db] focus:outline-none"
              >
                {(Object.keys(LOCALES) as LanguageCode[]).map((code) => (
                  <option key={code} value={code}>
                    {LOCALES[code].nativeName} ({code.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Links with Proper Vector Icons */}
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#1d1c18]">
              <Link
                to="/trace"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-[#ffffff] border border-[#e6e2db] flex items-center gap-2 hover:bg-[#f8f3ec]"
              >
                <Search className="w-4 h-4 text-[#002d1c] shrink-0" />
                <span className="truncate">Trace Batch</span>
              </Link>
              <Link
                to="/how-it-works"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-[#ffffff] border border-[#e6e2db] flex items-center gap-2 hover:bg-[#f8f3ec]"
              >
                <GitBranch className="w-4 h-4 text-[#002d1c] shrink-0" />
                <span className="truncate">How It Works</span>
              </Link>
              <Link
                to="/receiver/recommendations"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-[#ffffff] border border-[#e6e2db] flex items-center gap-2 hover:bg-[#f8f3ec]"
              >
                <Store className="w-4 h-4 text-[#002d1c] shrink-0" />
                <span className="truncate">Marketplace</span>
              </Link>
              <Link
                to="/audit"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-[#ffffff] border border-[#e6e2db] flex items-center gap-2 hover:bg-[#f8f3ec]"
              >
                <ShieldCheck className="w-4 h-4 text-[#002d1c] shrink-0" />
                <span className="truncate">Audit Logs</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* QR Scanner Modal */}
      {isScannerOpen && <QRScannerModal onClose={() => setIsScannerOpen(false)} />}
    </>
  );
};

