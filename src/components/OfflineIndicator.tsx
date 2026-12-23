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
      className="no-print fixed bottom-20 lg:bottom-5 left-4 lg:left-5 max-w-[calc(100vw-2rem)] z-50 inline-flex items-center gap-2 bg-petrol/95 backdrop-blur-md text-cream border border-aqua/35 text-xs font-medium px-4 py-2.5 rounded-full shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-aqua shrink-0" />
      <span className="truncate">Modo sin conexión · Datos guardados localmente</span>
    </div>
  );
}
