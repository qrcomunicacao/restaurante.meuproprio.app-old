import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { CheckCircle2, X } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toast, hideToast } = useRestaurant();

  if (!toast) return null;

  return (
    <div className="fixed top-14 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none animate-slideDown">
      <div className="pointer-events-auto w-full max-w-sm rounded-2xl bg-[#eaf7ee] border border-emerald-200/80 px-4 py-3 shadow-lg flex items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-900 leading-tight">
              {toast.message}
            </p>
            {toast.submessage && (
              <p className="text-[11px] font-medium text-emerald-800/80 mt-0.5">
                {toast.submessage}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={hideToast}
          className="p-1 rounded-full text-emerald-800/60 hover:text-emerald-900 hover:bg-emerald-100 transition shrink-0"
          aria-label="Fechar notificação"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
