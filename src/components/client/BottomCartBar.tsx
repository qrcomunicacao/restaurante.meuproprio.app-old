import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { ShoppingBag, Receipt, ArrowRight } from 'lucide-react';

export const BottomCartBar: React.FC = () => {
  const {
    cart,
    cartTotal,
    cartItemCount,
    setIsCartOpen,
    hasActiveOrdersForTable,
    allTableGrandTotal,
    setIsBillOpen,
    currentTable,
  } = useRestaurant();

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Case 1: Cart has items to be ordered
  if (cart.length > 0) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-xl px-4 py-3 animate-slideUp">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="text-left">
            <span className="text-[11px] font-medium text-gray-500 block leading-tight">Total</span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif-brand text-xl font-bold text-gray-900 leading-tight">
                {formatPrice(cartTotal)}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                / {cartItemCount} {cartItemCount === 1 ? 'item' : 'itens'}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="py-3 px-6 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-sm font-bold shadow-md transition active:scale-95 flex items-center gap-2"
          >
            <span>Ver pedido</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Case 2: Cart is empty, but table has orders already placed in kitchen
  if (hasActiveOrdersForTable) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-emerald-100 shadow-lg px-4 py-2.5 animate-slideUp">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-left">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#0d4734] flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-emerald-800 font-bold block">
                Conta Mesa {currentTable}
              </span>
              <span className="font-bold text-sm text-gray-900">
                {formatPrice(allTableGrandTotal)}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsBillOpen(true)}
            className="py-2.5 px-5 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold shadow-sm transition active:scale-95 flex items-center gap-1.5"
          >
            <span>Ver conta</span>
          </button>
        </div>
      </div>
    );
  }

  return null;
};
