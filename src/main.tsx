// Safety shim to prevent "Cannot set property fetch of #<Window> which has only a getter"
try {
  if (typeof window !== 'undefined' && window.fetch) {
    const originalFetch = window.fetch;
    let activeFetch = originalFetch;
    try {
      // Try defining directly on window first
      Object.defineProperty(window, 'fetch', {
        get() {
          return activeFetch;
        },
        set(value) {
          activeFetch = value;
        },
        configurable: true,
        enumerable: true,
      });
    } catch (err) {
      // If direct definition on window fails (due to non-configurable property),
      // we can define on Window.prototype
      try {
        const proto = Object.getPrototypeOf(window);
        if (proto) {
          Object.defineProperty(proto, 'fetch', {
            get() {
              return (window as any)._customFetch || originalFetch;
            },
            set(value) {
              (window as any)._customFetch = value;
            },
            configurable: true,
            enumerable: true,
          });
        }
      } catch (err2) {
        // Fallback to Object.prototype which is the ultimate root prototype of window
        try {
          Object.defineProperty(Object.prototype, 'fetch', {
            get() {
              return this === window ? ((window as any)._customFetch || originalFetch) : undefined;
            },
            set(value) {
              if (this === window) {
                (window as any)._customFetch = value;
              }
            },
            configurable: true,
            enumerable: true,
          });
        } catch (err3) {
          console.warn('Unable to apply window.fetch safety shim:', err3);
        }
      }
    }
  }
} catch (errGlobal) {
  console.warn('Global window.fetch safety shim error:', errGlobal);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

