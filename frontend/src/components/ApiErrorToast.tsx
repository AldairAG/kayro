import { useEffect, useRef, useState } from 'react';
import {
  API_ERROR_EVENT,
  type ApiErrorNotification,
} from '../app/api/apiBase';

interface ToastMessage extends ApiErrorNotification {
  id: number;
}

function ApiErrorToast() {
  const [notification, setNotification] = useState<ToastMessage | null>(null);
  const nextId = useRef(0);

  useEffect(() => {
    const handleApiError = (event: Event) => {
      const { detail } = event as CustomEvent<ApiErrorNotification>;
      if (!detail?.message) return;

      nextId.current += 1;
      setNotification({ ...detail, id: nextId.current });
    };

    window.addEventListener(API_ERROR_EVENT, handleApiError);
    return () => window.removeEventListener(API_ERROR_EVENT, handleApiError);
  }, []);

  useEffect(() => {
    if (!notification) return;

    const timeoutId = window.setTimeout(() => setNotification(null), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [notification]);

  if (!notification) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed right-4 top-4 z-[100] flex max-w-sm items-start gap-3 rounded-lg border border-red-200 bg-white p-4 text-red-900 shadow-lg"
    >
      <span aria-hidden="true" className="mt-0.5 font-bold text-red-600">!</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium">{notification.message}</p>
        {notification.code && (
          <p className="mt-1 text-xs text-red-700">Código: {notification.code}</p>
        )}
      </div>
      <button
        type="button"
        aria-label="Cerrar notificación"
        onClick={() => setNotification(null)}
        className="rounded px-1 text-lg leading-none text-red-700 hover:bg-red-50"
      >
        ×
      </button>
    </div>
  );
}

export default ApiErrorToast;
