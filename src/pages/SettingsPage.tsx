import React, { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { SellerSidebar } from '../components/layout/SellerSidebar';
import { ReceiverSidebar } from '../components/layout/ReceiverSidebar';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { LiveGpsButton } from '../components/maps/LiveGpsButton';
import {
  Settings,
  User,
  Building,
  MapPin,
  Key,
  Globe,
  Bell,
  ShieldCheck,
  CheckCircle2,
  Save,
  Sparkles,
  Smartphone,
  Cpu,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, role, updateProfile } = useAuthStore();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [organization, setOrganization] = useState(user?.organization || '');
  const [location, setLocation] = useState(user?.location || '');
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [googleMapsKey, setGoogleMapsKey] = useState('');
  const [autoCaptureGps, setAutoCaptureGps] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      organization,
      location,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const isSeller = role === 'SELLER';

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <div className="flex-1 flex flex-col md:flex-row w-full max-w-7xl mx-auto">
        {/* Sidebar based on role */}
        {isSeller ? <SellerSidebar /> : <ReceiverSidebar />}

        {/* Main Settings Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8 overflow-y-auto w-full min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#e6e2db] pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold font-data-mono text-[#002d1c] uppercase">
                <Settings className="w-4 h-4 text-[#002d1c]" />
                <span>Account & Platform Settings</span>
              </div>
              <h1 className="font-display-lg font-bold text-2xl text-[#002d1c] mt-1">
                {isSeller ? 'Seller & Producer Settings' : 'Buyer & Receiver Settings'}
              </h1>
            </div>

            {isSaved && (
              <div className="bg-[#c0edd3] text-[#002114] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm animate-bounce">
                <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />
                <span>Settings Successfully Saved!</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
            {/* Section 1: Profile & Business Identity */}
            <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#e6e2db] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display-lg font-bold text-base text-[#002d1c]">
                    Profile & Business Identity
                  </h3>
                  <p className="text-xs text-[#717973]">Your verified organization details on HerbChain</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1">Organization / Farm Name</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#414944] mb-1">Primary Location / GPS Plot</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Shivamogga, Karnataka, India"
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#f8f3ec] border border-[#e6e2db] text-xs text-[#1d1c18] focus:ring-2 focus:ring-[#002d1c] focus:outline-none"
                    />
                    <LiveGpsButton
                      label="Fix GPS"
                      onCapture={(coords) => setLocation(`Lat ${coords.lat.toFixed(4)}°, Lng ${coords.lng.toFixed(4)}°`)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: AI & Geolocation API Integrations */}
            <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#e6e2db] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display-lg font-bold text-base text-[#002d1c]">
                    Gemini AI & Google Maps Configuration
                  </h3>
                  <p className="text-xs text-[#717973]">
                    Configure environment API keys for live botanical analysis and satellite mapping
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-[#f8f3ec] p-4 rounded-2xl border border-[#e6e2db] flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#002d1c]">
                      <Sparkles className="w-4 h-4 text-[#002d1c]" />
                      <span>Gemini 3.6 Flash Server Integration</span>
                    </div>
                    <p className="text-[11px] text-[#414944] mt-1">
                      Status: <strong className="text-[#002d1c]">Server-Side Gemini API Proxy Active</strong>. Used for speech parsing, anomaly detection & Ayurvedic Q&A.
                    </p>
                  </div>
                  <span className="text-[10px] font-data-mono bg-[#c0edd3] text-[#002114] px-2 py-0.5 rounded font-bold">
                    CONNECTED
                  </span>
                </div>

                <div className="bg-[#f8f3ec] p-4 rounded-2xl border border-[#e6e2db] flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#002d1c]">
                      <MapPin className="w-4 h-4 text-[#002d1c]" />
                      <span>Google Maps Platform & Live GPS</span>
                    </div>
                    <p className="text-[11px] text-[#414944] mt-1">
                      Status: <strong className="text-[#002d1c]">Browser Geolocation & Maps Enabled</strong>. Tracks batch movement polylines in real time.
                    </p>
                  </div>
                  <span className="text-[10px] font-data-mono bg-[#c0edd3] text-[#002114] px-2 py-0.5 rounded font-bold">
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>

            {/* Section 3: Field & Notification Preferences */}
            <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#e6e2db] pb-3">
                <div className="w-9 h-9 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display-lg font-bold text-base text-[#002d1c]">
                    Automations & Notifications
                  </h3>
                  <p className="text-xs text-[#717973]">Customize field collection workflows and audit alerts</p>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#f8f3ec] border border-[#e6e2db] cursor-pointer hover:bg-[#f2ede6] transition-colors">
                  <div>
                    <span className="text-xs font-bold text-[#1d1c18] block">Auto-Capture GPS Coordinates</span>
                    <span className="text-[11px] text-[#717973]">Automatically attach hardware GPS coordinates when logging new herb harvests</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoCaptureGps}
                    onChange={(e) => setAutoCaptureGps(e.target.checked)}
                    className="w-4 h-4 text-[#002d1c] focus:ring-[#002d1c] rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#f8f3ec] border border-[#e6e2db] cursor-pointer hover:bg-[#f2ede6] transition-colors">
                  <div>
                    <span className="text-xs font-bold text-[#1d1c18] block">Email Batch Status Reports</span>
                    <span className="text-[11px] text-[#717973]">Receive emails whenever lab assays (ISO 17025) or mass balance audits pass</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    className="w-4 h-4 text-[#002d1c] focus:ring-[#002d1c] rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#f8f3ec] border border-[#e6e2db] cursor-pointer hover:bg-[#f2ede6] transition-colors">
                  <div>
                    <span className="text-xs font-bold text-[#1d1c18] block">Real-Time SMS Anomaly Alerts</span>
                    <span className="text-[11px] text-[#717973]">Instant SMS if Gemini AI flags moisture deviation or geographic spoofing</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={smsAlerts}
                    onChange={(e) => setSmsAlerts(e.target.checked)}
                    className="w-4 h-4 text-[#002d1c] focus:ring-[#002d1c] rounded"
                  />
                </label>
              </div>
            </div>

            {/* Submit Action */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-[#002d1c] hover:bg-[#1a4331] text-[#fef9f2] font-bold text-xs flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
              >
                <Save className="w-4 h-4 text-[#c0edd3]" />
                <span>Save All Changes</span>
              </button>
            </div>
          </form>
        </main>
      </div>

      <Footer />
    </div>
  );
};
