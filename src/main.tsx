import { StrictMode, Component, ReactNode, useState, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      const err = this.state.error as Error;
      return (
        <div style={{
          minHeight: '100vh', background: '#0D0D0D', color: '#FFFFFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'monospace', padding: '2rem', textAlign: 'center',
        }}>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚠️</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              Something went wrong
            </div>
            <div style={{ fontSize: '0.85rem', color: '#666666', maxWidth: '480px', lineHeight: 1.6 }}>
              {err.message}
            </div>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: '1.5rem', padding: '0.6rem 1.5rem',
                background: '#FFFFFF', color: '#0D0D0D', border: 'none',
                borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem',
              }}
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function PwaUpdatePrompt() {
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setWaitingWorker(newWorker);
                setShowPrompt(true);
              }
            });
          }
        });
      });
    }
  }, []);

  const handleUpdate = useCallback(() => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  }, [waitingWorker]);

  if (!showPrompt) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '16px',
        right: '16px',
        zIndex: 9999,
        background: 'rgba(13,13,13,0.95)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '16px',
        padding: '14px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 8px 40px rgba(0,0,0,0.7)',
        animation: 'slideUp 0.35s cubic-bezier(0.16,1,0.3,1) both',
        boxSizing: 'border-box',
      }}
    >
      <span style={{ color: '#E6E6E6', fontSize: '0.875rem', fontWeight: 600 }}>
        New version available
      </span>
      <button
        onClick={handleUpdate}
        style={{
          background: '#FFFFFF',
          color: '#0D0D0D',
          border: 'none',
          borderRadius: '10px',
          padding: '8px 18px',
          fontWeight: 700,
          fontSize: '0.8125rem',
          cursor: 'pointer',
          transition: 'background 0.2s',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#E6E6E6'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#FFFFFF'}
      >
        Update
      </button>
      <button
        onClick={() => setShowPrompt(false)}
        style={{
          background: 'transparent',
          color: 'rgba(255,255,255,0.3)',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1.1rem',
          padding: '4px',
          lineHeight: 1,
        }}
      >
        ×
      </button>
    </div>
  );
}

function Root() {
  return (
    <StrictMode>
      <ErrorBoundary>
        <App />
        <PwaUpdatePrompt />
      </ErrorBoundary>
    </StrictMode>
  );
}

createRoot(document.getElementById('root')!).render(<Root />);
