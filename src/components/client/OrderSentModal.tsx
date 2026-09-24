import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Check } from 'lucide-react';

export const OrderSentModal: React.FC = () => {
  const {
    orderSentModalOrder,
    setOrderSentModalOrder,
    setIsBillOpen,
  } = useRestaurant();

  if (!orderSentModalOrder) return null;

  const firstItem = orderSentModalOrder.items[0];

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#f7f8f9] flex flex-col justify-between p-6 sm:max-w-md sm:mx-auto sm:my-auto sm:h-[90vh] sm:rounded-3xl sm:shadow-2xl animate-fadeIn text-center">
      <div className="flex-1 flex flex-col items-center justify-center -mt-8">
        {/* Soft green circle with checkmark matching Screenshot 10 */}
        <div className="w-16 h-16 rounded-full bg-[#e3f4e8] text-[#168a48] flex items-center justify-center mb-6 shadow-xs animate-bounce">
          <Check className="w-8 h-8 stroke-[3]" />
        </div>

        {/* Title matching Screenshot 10 */}
        <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Pedido enviado!
        </h1>

        {/* Item preview card matching Screenshot 10 */}
        {firstItem && (
          <div className="w-full bg-white rounded-2xl p-4 border border-gray-100 shadow-xs flex items-center gap-4 text-left mb-3">
            <img
              src={firstItem.image}
              alt={firstItem.name}
              className="w-14 h-14 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-tight truncate">
                {firstItem.name}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {firstItem.quantity}x · {formatPrice(firstItem.unitPrice)}
              </p>
              {orderSentModalOrder.items.length > 1 && (
                <p className="text-[10px] text-emerald-700 font-semibold mt-1">
                  + {orderSentModalOrder.items.length - 1} outros itens inclusos
                </p>
              )}
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 font-medium max-w-xs">
          Seu pedido já chegou na cozinha e começou a ser preparado para a Mesa {orderSentModalOrder.tableNumber}.
        </p>
      </div>

      {/* Action buttons matching Screenshot 10 */}
      <div className="space-y-4 w-full">
        <button
          onClick={() => setOrderSentModalOrder(null)}
          className="w-full py-4 px-6 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98"
        >
          Ver cardápio
        </button>

        <button
          onClick={() => {
            setOrderSentModalOrder(null);
            setIsBillOpen(true);
          }}
          className="w-full py-2.5 text-base font-bold text-gray-900 hover:text-emerald-800 transition"
        >
          Ver conta
        </button>
      </div>
    </div>
  );
};
