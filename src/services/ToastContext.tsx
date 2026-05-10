import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'emergency';
}

interface ToastContextType {
  showToast: (toast: Omit<Toast, 'id'>) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-[200] flex flex-col gap-3 pointer-events-none w-full max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto"
            >
              <div className={cn(
                "flex items-start gap-4 p-4 rounded-2xl shadow-2xl border backdrop-blur-md",
                toast.type === 'emergency' ? "bg-red-600/95 text-white border-red-500" :
                toast.type === 'success' ? "bg-white text-zinc-900 border-emerald-100" :
                "bg-white text-zinc-900 border-zinc-100"
              )}>
                <div className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                  toast.type === 'emergency' ? "bg-white/20" : "bg-zinc-50"
                )}>
                  {toast.type === 'emergency' ? <Bell size={20} /> :
                   toast.type === 'success' ? <CheckCircle2 size={20} className="text-emerald-500" /> :
                   <AlertCircle size={20} className="text-zinc-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-black uppercase tracking-tight text-sm">{toast.title}</h4>
                  <p className="text-xs font-medium opacity-90 line-clamp-2">{toast.message}</p>
                </div>
                <button 
                  onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                  className="p-1 hover:bg-black/5 rounded-lg transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToasts = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToasts must be used within ToastProvider');
  return context;
};
