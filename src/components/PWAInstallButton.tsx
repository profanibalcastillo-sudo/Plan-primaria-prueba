import { useEffect, useState } from 'react';
import { Download, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showIOSGuide]);

  if (isInstalled || (!canInstall && !isIOS)) {
    return null;
  }

  const handleClick = () => {
    if (canInstall) {
      void promptInstall();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="no-print inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-petrol bg-aqua border border-petrol/20 rounded-lg hover:bg-aqua-hover transition-colors whitespace-nowrap shrink-0"
        title="Instalar aplicación para usarla sin conexión"
      >
        <Download className="w-3.5 h-3.5 text-petrol shrink-0" />
        <span>Instalar app</span>
      </button>

      {showIOSGuide && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-petrol/50 p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="w-full max-w-sm rounded-xl bg-paper p-5 shadow-xl border border-petrol/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h2 id="ios-install-title" className="text-sm font-bold text-petrol">
                  Instalar en iPhone / iPad
                </h2>
                <p className="text-xs text-petrol-subtle mt-0.5">
                  Úsala como aplicación incluso sin conexión a internet.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Cerrar instrucciones"
                className="p-1 rounded-md text-petrol-subtle hover:text-petrol hover:bg-aqua-soft transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-3 text-xs text-petrol-muted">
              <li className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua font-bold text-petrol">
                  1
                </span>
                <span className="inline-flex items-center gap-1 flex-wrap">
                  Toca el botón <Share className="w-3.5 h-3.5 text-petrol inline" />{' '}
                  <strong>Compartir</strong> en la barra de Safari.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua font-bold text-petrol">
                  2
                </span>
                <span className="inline-flex items-center gap-1 flex-wrap">
                  Desplaza y selecciona{' '}
                  <PlusSquare className="w-3.5 h-3.5 text-petrol inline" />{' '}
                  <strong>Añadir a pantalla de inicio</strong>.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua font-bold text-petrol">
                  3
                </span>
                <span>Confirma tocando <strong>Añadir</strong> en la esquina superior derecha.</span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full rounded-lg bg-petrol px-3 py-2 text-xs font-semibold text-cream hover:bg-petrol-hover transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}
