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
      className="no-print fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 bg-petrol text-cream border border-aqua/40 text-xs font-medium px-3.5 py-2 rounded-lg shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-aqua shrink-0" />
      <span>Modo sin conexión · Datos guardados localmente</span>
    </div>
  );
}
