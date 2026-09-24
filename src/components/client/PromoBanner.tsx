import React from 'react';
import { Smartphone, Zap, Sparkles } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const PromoBanner: React.FC = () => {
  const { currentTable, setIsTableModalOpen } = useRestaurant();

  return (
    <div className="w-full rounded-2xl overflow-hidden bg-gradient-to-r from-[#f7a829] via-[#f59e0b] to-[#f49303] text-gray-950 p-4 relative shadow-sm">
      {/* Decorative background sunburst */}
      <div className="absolute -right-6 -top-6 w-36 h-36 rounded-full bg-white/15 blur-xl pointer-events-none" />
      <div className="absolute right-12 bottom-0 w-24 h-24 rounded-full bg-red-500/10 blur-lg pointer-events-none" />

      <div className="flex items-center justify-between gap-3 relative z-10">
        {/* Left copy */}
        <div className="flex-1 pr-1 text-left">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0d4734] leading-tight drop-shadow-2xs">
            Agora você pede e paga direto pelo seu celular
          </h2>

          <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0d4734] text-white text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-xs">
            <Zap className="w-3 h-3 fill-[#e5c267] text-[#e5c267]" />
            <span>Cozinha Árabe Autêntica • Vila Olímpia</span>
          </div>

          <p className="text-[11px] text-emerald-950/80 mt-2 font-medium">
            Seus pedidos são preparados na hora e enviados para a <strong className="underline decoration-emerald-800 cursor-pointer" onClick={() => setIsTableModalOpen(true)}>Mesa {currentTable}</strong>.
          </p>
        </div>

        {/* Right side illustration / phone mockup */}
        <div className="shrink-0 relative">
          <div className="w-20 h-28 sm:w-24 sm:h-32 bg-gray-900 rounded-xl p-1 shadow-xl border-2 border-white/40 transform rotate-3 hover:rotate-0 transition duration-300 flex flex-col justify-between">
            <div className="w-6 h-1 bg-gray-700 rounded-full mx-auto my-0.5" />
            <div className="bg-[#0d4734] rounded-lg h-full p-1.5 text-white flex flex-col items-center justify-center text-center">
              <span className="w-5 h-5 rounded-full bg-[#1b5e47] border border-[#d4af37]/60 text-[8px] font-bold text-[#e5c267] flex items-center justify-center mb-1">HA</span>
              <span className="text-[8px] font-bold leading-tight">Mesa {currentTable}</span>
              <span className="text-[7px] text-emerald-200 mt-1">100% Digital</span>
            </div>
            <div className="w-3 h-3 rounded-full border border-gray-600 mx-auto my-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
