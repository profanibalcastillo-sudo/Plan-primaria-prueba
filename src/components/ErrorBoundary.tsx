import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Ocurrió un error inesperado al renderizar la aplicación.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error de renderizado capturado:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetCache = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
      if ('caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((key) => window.caches.delete(key)));
      }
    } catch {
      // Ignorar restricciones del navegador en iframe
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-cream text-petrol flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-paper border border-petrol/15 rounded-2xl p-6 shadow-sm space-y-4">
            <h1 className="font-display text-xl font-bold text-petrol">
              No se pudo cargar la vista
            </h1>
            <p className="text-sm text-petrol-muted leading-relaxed">
              Ocurrió un problema temporal al iniciar la aplicación. Puedes recargar la página o
              limpiar la caché local sin perder tus planificaciones guardadas.
            </p>
            {this.state.message && (
              <p className="text-xs font-mono bg-cream border border-petrol/10 rounded-xl p-3 text-petrol-subtle break-words">
                {this.state.message}
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={this.handleReload}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-petrol text-cream text-xs font-semibold hover:bg-petrol-hover transition-colors"
              >
                Recargar aplicación
              </button>
              <button
                type="button"
                onClick={this.handleResetCache}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-aqua text-petrol border border-petrol/15 text-xs font-semibold hover:bg-aqua-hover transition-colors"
              >
                Limpiar caché y recargar
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
