import { createContext, useCallback, useContext, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const afficherToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ afficherToast }}>
      {children}
      <div className="toast toast-end z-50">
        {toasts.map((t) => (
          <div key={t.id} className={`alert alert-${t.type}`}>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const contexte = useContext(ToastContext);
  if (!contexte) throw new Error("useToast doit être utilisé à l'intérieur d'un <ToastProvider>");
  return contexte;
}