import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { REWARDS } from '../../data/mockData';
import { X, Award, Sparkles, Check, Gift } from 'lucide-react';

export const LoyaltyModal: React.FC = () => {
  const { isLoyaltyOpen, setIsLoyaltyOpen, currentUser, showToast } = useRestaurant();

  if (!isLoyaltyOpen) return null;

  const points = currentUser?.points || 0;

  const handleRedeem = (reward: typeof REWARDS[0]) => {
    if (points >= reward.points) {
      showToast('Recompensa resgatada!', `Voucher gerado para: ${reward.title}`, 'success');
      setIsLoyaltyOpen(false);
    } else {
      showToast('Pontos insuficientes', `Você precisa de mais ${reward.points - points} pontos`, 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn text-left">
      <div className="relative w-full max-w-md max-h-[85vh] bg-white rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif-brand text-lg font-bold text-gray-900">
                Clube Hassan de Fidelidade
              </h2>
              <p className="text-[11px] text-gray-500">Cada R$ 1 gasto = 1 ponto acumulado</p>
            </div>
          </div>

          <button
            onClick={() => setIsLoyaltyOpen(false)}
            className="p-1 rounded-full text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto no-scrollbar py-4 space-y-4">
          {/* Card points balance */}
          <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0d4734] to-[#08261c] text-white shadow-md relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-emerald-500/20 rounded-full blur-xl pointer-events-none" />
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] font-semibold text-emerald-200 uppercase tracking-wider block">
                  Saldo de Pontos
                </span>
                <span className="font-serif-brand text-3xl font-black text-white">
                  {points} <span className="text-sm font-sans font-medium text-emerald-300">pts</span>
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-400 text-gray-950 text-xs font-extrabold flex items-center gap-1 shadow-xs">
                <Sparkles className="w-3 h-3 fill-current" />
                <span>Nível Ouro</span>
              </span>
            </div>

            <p className="text-xs text-emerald-100/80 mt-3">
              {currentUser ? `Titular: ${currentUser.name}` : 'Cadastre-se para resgatar benefícios exclusivos'}
            </p>
          </div>

          {/* Rewards List */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
              Recompensas Disponíveis
            </h3>

            <div className="space-y-2">
              {REWARDS.map((reward) => {
                const canRedeem = points >= reward.points;
                return (
                  <div
                    key={reward.id}
                    className="p-3.5 rounded-2xl border border-gray-200 hover:border-gray-300 bg-white flex items-center justify-between gap-3 shadow-2xs transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{reward.icon}</span>
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">{reward.title}</h4>
                        <span className="text-[11px] font-semibold text-amber-600">
                          {reward.points} pontos
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRedeem(reward)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition shadow-xs ${
                        canRedeem
                          ? 'bg-[#0d4734] hover:bg-[#093325] text-white active:scale-95'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {canRedeem ? 'Resgatar' : 'Faltam ' + (reward.points - points)}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-gray-100 text-center space-y-2">
          <button
            onClick={() => setIsLoyaltyOpen(false)}
            className="w-full py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 transition"
          >
            Fechar
          </button>
          <p className="text-[10px] text-gray-400">
            Hassan Cozinha Árabe • App preparado pela QR
          </p>
        </div>
      </div>
    </div>
  );
};
