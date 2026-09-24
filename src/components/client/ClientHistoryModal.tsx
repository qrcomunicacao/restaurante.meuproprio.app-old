import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { X, Clock, Receipt, CheckCircle, ChevronRight, Utensils } from 'lucide-react';

export const ClientHistoryModal: React.FC = () => {
  const { isHistoryModalOpen, setIsHistoryModalOpen, orders, currentUser } = useRestaurant();

  if (!isHistoryModalOpen) return null;

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const myOrders = orders.filter(
    (o) =>
      o.customerId === currentUser?.id ||
      (currentUser?.name && o.customerName === currentUser.name)
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp text-left max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0d4734] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-700/80 text-white font-bold flex items-center justify-center text-sm border border-emerald-400/30">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-brand text-lg font-bold">Meu Histórico no Hassan</h3>
              <p className="text-xs text-emerald-200">
                {myOrders.length} {myOrders.length === 1 ? 'visita registrada' : 'pedidos registrados'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsHistoryModalOpen(false)}
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-gray-100 no-scrollbar">
          {myOrders.length === 0 ? (
            <div className="p-8 text-center text-gray-400 space-y-2">
              <Utensils className="w-8 h-8 mx-auto text-gray-300" />
              <p className="text-sm font-semibold">Nenhum pedido registrado ainda.</p>
              <p className="text-xs text-gray-400">
                Seus pedidos feitos na mesa aparecerão salvos aqui no seu histórico!
              </p>
            </div>
          ) : (
            myOrders.map((ord) => (
              <div key={ord.id} className="pt-3 first:pt-0 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg">
                      Mesa {ord.tableNumber}
                    </span>
                    <span className="text-gray-400 font-mono text-[11px]">{ord.createdAt}</span>
                  </div>
                  <span
                    className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wide ${
                      ord.status === 'pago'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : ord.status === 'entregue'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {ord.status === 'pago'
                      ? 'Conta Paga'
                      : ord.status === 'entregue'
                      ? 'Servido'
                      : ord.status.toUpperCase()}
                  </span>
                </div>

                {/* Items */}
                <div className="bg-gray-50/80 rounded-2xl p-3 space-y-2 border border-gray-100">
                  {ord.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-xs text-gray-700"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-7 h-7 rounded-lg object-cover"
                        />
                        <span className="font-semibold text-gray-900 truncate">
                          {item.quantity}x {item.name}
                        </span>
                      </div>
                      <span className="font-bold text-gray-800 shrink-0">
                        {formatPrice(item.totalPrice)}
                      </span>
                    </div>
                  ))}

                  <div className="pt-2 border-t border-gray-200 flex justify-between items-center text-xs">
                    <span className="text-gray-500 font-medium">Total da comanda:</span>
                    <span className="font-black text-[#0d4734] text-sm">
                      {formatPrice(ord.total)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
          <button
            onClick={() => setIsHistoryModalOpen(false)}
            className="w-full py-2.5 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold transition"
          >
            Fechar Histórico
          </button>
        </div>
      </div>
    </div>
  );
};
