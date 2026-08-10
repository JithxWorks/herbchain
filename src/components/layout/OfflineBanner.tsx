import React, { useEffect } from 'react';
import { useOfflineStore } from '../../stores/offlineStore';
import { WifiOff, RefreshCw, CheckCircle2 } from 'lucide-react';

export const OfflineBanner: React.FC = () => {
  const { isOnline, setIsOnline, pendingEvents, syncPendingEvents } = useOfflineStore();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setIsOnline]);

  if (isOnline && pendingEvents.length === 0) return null;

  return (
    <div
      className={`px-4 py-2 text-xs font-semibold flex items-center justify-between border-b transition-colors ${
        !isOnline
          ? 'bg-[#ba1a1a] text-[#ffffff] border-[#ba1a1a]'
          : 'bg-[#ffca98] text-[#7a532a] border-[#ffca98]'
      }`}
    >
      <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
        <div className="flex items-center gap-2">
          {!isOnline ? (
            <>
              <WifiOff className="w-4 h-4 animate-pulse" />
              <span>Offline Mode Active. Field logs will save locally and sync automatically when network connects.</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />
              <span>Network restored. You have {pendingEvents.length} local event(s) waiting to sync.</span>
            </>
          )}
        </div>

        {pendingEvents.length > 0 && isOnline && (
          <button
            onClick={() => syncPendingEvents()}
            className="px-3 py-1 rounded-lg bg-[#002d1c] text-[#fef9f2] text-[11px] font-bold flex items-center gap-1 hover:bg-[#1a4331] transition-colors"
          >
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Sync Now ({pendingEvents.length})</span>
          </button>
        )}
      </div>
    </div>
  );
};
