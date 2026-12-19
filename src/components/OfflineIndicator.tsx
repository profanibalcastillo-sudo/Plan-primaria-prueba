import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 bg-amber-950 text-amber-50 border border-amber-700/60 text-xs font-medium px-3.5 py-2 rounded-lg shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
      <span>Modo sin conexión · Datos guardados localmente</span>
    </div>
  );
}
