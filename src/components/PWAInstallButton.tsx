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
        className="no-print inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold text-petrol bg-aqua border border-petrol/15 rounded-xl hover:bg-aqua-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        title="Instalar aplicación para usarla sin conexión"
      >
        <Download className="w-3.5 h-3.5 text-petrol shrink-0" />
        <span>Instalar app</span>
      </button>

      {showIOSGuide && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-petrol/45 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="w-full max-w-sm rounded-t-3xl sm:rounded-2xl bg-paper p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl border border-petrol/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-petrol/20 sm:hidden" aria-hidden="true" />
            <div className="flex items-start justify-between gap-3 mb-4">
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
                className="h-10 w-10 -mr-1.5 -mt-1 flex items-center justify-center rounded-xl text-petrol-subtle hover:text-petrol hover:bg-aqua-soft transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-3 text-xs text-petrol-muted">
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-aqua font-bold text-petrol">
                  1
                </span>
                <span className="inline-flex items-center gap-1 flex-wrap">
                  Toca el botón <Share className="w-3.5 h-3.5 text-petrol inline" />{' '}
                  <strong>Compartir</strong> en la barra de Safari.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-aqua font-bold text-petrol">
                  2
                </span>
                <span className="inline-flex items-center gap-1 flex-wrap">
                  Desplaza y selecciona{' '}
                  <PlusSquare className="w-3.5 h-3.5 text-petrol inline" />{' '}
                  <strong>Añadir a pantalla de inicio</strong>.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-aqua font-bold text-petrol">
                  3
                </span>
                <span>Confirma tocando <strong>Añadir</strong> en la esquina superior derecha.</span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-petrol px-4 py-2.5 text-xs font-semibold text-cream hover:bg-petrol-hover active:scale-[0.99] transition-all"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}
