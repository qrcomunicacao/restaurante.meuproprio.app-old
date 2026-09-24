import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { X, Trash2, Plus, Minus, ArrowRight, Utensils } from 'lucide-react';

export const CartModal: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartTotal,
    updateCartItemQty,
    removeFromCart,
    clearCart,
    setIsTableModalOpen,
    currentTable,
  } = useRestaurant();

  if (!isCartOpen) return null;

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleCheckoutClick = () => {
    // Open table verification modal
    setIsTableModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg max-h-[90vh] bg-white rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl overflow-hidden animate-slideUp text-left">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-[#0d4734]" />
            <h2 className="font-serif-brand text-lg font-bold text-gray-900">
              Seu Pedido • Mesa {currentTable}
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="overflow-y-auto no-scrollbar flex-1 p-4 divide-y divide-gray-100">
          {cart.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <p className="text-sm">Seu pedido está vazio.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.cartItemId} className="py-3.5 flex items-start gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-gray-100 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-tight truncate">
                    {item.name}
                  </h3>

                  {item.variations.length > 0 && (
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {item.variations.map((v) => `${v.groupTitle}: ${v.optionName}`).join(', ')}
                    </p>
                  )}

                  {item.notes && (
                    <p className="text-[10px] text-amber-700 italic bg-amber-50 px-2 py-0.5 rounded mt-1 inline-block">
                      Obs: {item.notes}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-black text-[#0d4734]">
                      {formatPrice(item.totalPrice)}
                    </span>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 bg-gray-50 rounded-full px-2 py-1 border border-gray-200">
                      <button
                        onClick={() => updateCartItemQty(item.cartItemId, -1)}
                        className="w-5 h-5 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-2xs hover:bg-gray-100 active:scale-90"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-gray-800 w-3 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartItemQty(item.cartItemId, 1)}
                        className="w-5 h-5 rounded-full bg-[#0d4734] text-white flex items-center justify-center shadow-2xs active:scale-90"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.cartItemId)}
                  className="text-gray-300 hover:text-red-500 p-1 transition"
                  title="Remover item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="font-bold text-gray-900">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span>Taxa de serviço (13%) incluída ao fechar</span>
              <span>+{formatPrice(cartTotal * 0.13)}</span>
            </div>

            <button
              onClick={handleCheckoutClick}
              className="w-full py-3.5 px-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-sm font-bold shadow-md transition active:scale-98 flex items-center justify-center gap-2"
            >
              <span>Fazer pedido</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
