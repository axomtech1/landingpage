import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ToastProps {
  isOpen: boolean;
  message: string;
  type?: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  isOpen,
  message,
  type = 'success',
  onClose,
  duration = 4500,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="alert"
      className={cn(
        'fixed bottom-6 right-6 z-50 max-w-md glass-panel bg-surface-container-high/95 p-4 rounded-xl shadow-2xl border flex items-center gap-3 transition-all duration-300 animate-in fade-in slide-in-from-bottom-5',
        type === 'success' ? 'border-tertiary/40 text-white' : 'border-red-500/40 text-white'
      )}
    >
      {type === 'success' ? (
        <CheckCircle2 className="w-5 h-5 text-tertiary flex-shrink-0" />
      ) : (
        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
      )}
      <p className="font-body text-sm text-on-surface leading-snug flex-1">{message}</p>
      <button
        onClick={onClose}
        className="text-on-surface-variant hover:text-white p-1 rounded hover:bg-surface-variant transition-colors"
        aria-label="Dismiss toast"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
