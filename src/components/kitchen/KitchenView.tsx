import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { ChefHat, Clock, Flame, CheckCircle, Bell, ArrowRight, Check } from 'lucide-react';
import { Order } from '../../types/restaurant';

export const KitchenView: React.FC = () => {
  const { orders, updateOrderStatus, showToast } = useRestaurant();

  const [activeFilter, setActiveFilter] = useState<'todos' | 'recebido' | 'preparando' | 'pronto'>('todos');

  // Filter orders by kitchen lifecycle
  const pendingOrders = orders.filter((o) => o.status !== 'pago' && o.status !== 'entregue');

  const filteredOrders = pendingOrders.filter((o) => {
    if (activeFilter === 'todos') return true;
    return o.status === activeFilter;
  });

  const handleStartPrep = (order: Order) => {
    updateOrderStatus(order.id, 'preparando');
    showToast(`Iniciado preparo da Mesa ${order.tableNumber}`, undefined, 'info');
  };

  const handleFinishPrep = (order: Order) => {
    updateOrderStatus(order.id, 'pronto');
    showToast(`Pedido da Mesa ${order.tableNumber} está PRONTO!`, 'Garçom notificado para entrega', 'success');
  };

  const handleDelivered = (order: Order) => {
    updateOrderStatus(order.id, 'entregue');
    showToast(`Pedido entregue na Mesa ${order.tableNumber}`, undefined, 'success');
  };

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 pb-24 text-left space-y-4 animate-fadeIn">
      {/* Top Header */}
      <div className="bg-[#1e293b] text-white p-4 rounded-2xl shadow-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif-brand text-lg font-bold">KDS • Painel da Cozinha</h1>
            <p className="text-xs text-slate-300">
              Gerenciamento em tempo real dos pedidos das mesas
            </p>
          </div>
        </div>

        {/* Live count badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold">
          <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{pendingOrders.length} na fila</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'todos', label: 'Todos os Pedidos', count: pendingOrders.length },
          { id: 'recebido', label: 'Novos (Aguardando)', count: orders.filter((o) => o.status === 'recebido').length },
          { id: 'preparando', label: 'Em Preparo', count: orders.filter((o) => o.status === 'preparando').length },
          { id: 'pronto', label: 'Prontos para Servir', count: orders.filter((o) => o.status === 'pronto').length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeFilter === tab.id
                ? 'bg-[#0d4734] text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                activeFilter === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Kanban Order Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-gray-200 text-gray-400">
            <CheckCircle className="w-12 h-12 mx-auto mb-2 text-emerald-500/60" />
            <p className="text-sm font-semibold text-gray-700">Tudo limpo na cozinha!</p>
            <p className="text-xs text-gray-400">Nenhum pedido pendente nesta etapa.</p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const isRecebido = order.status === 'recebido';
            const isPreparando = order.status === 'preparando';
            const isPronto = order.status === 'pronto';

            return (
              <div
                key={order.id}
                className={`bg-white rounded-2xl border shadow-xs overflow-hidden flex flex-col justify-between transition ${
                  isRecebido
                    ? 'border-red-300 ring-1 ring-red-200'
                    : isPreparando
                    ? 'border-amber-300 ring-1 ring-amber-200'
                    : 'border-emerald-300 ring-1 ring-emerald-200'
                }`}
              >
                {/* Card Header */}
                <div
                  className={`p-3.5 flex items-center justify-between text-white ${
                    isRecebido ? 'bg-red-600' : isPreparando ? 'bg-amber-600' : 'bg-emerald-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-black text-base tracking-wider uppercase">
                      MESA {order.tableNumber}
                    </span>
                    <span className="text-[11px] bg-black/20 px-2 py-0.5 rounded-md font-mono">
                      #{order.id.slice(-4)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] font-medium bg-black/20 px-2 py-0.5 rounded-md">
                    <Clock className="w-3 h-3" />
                    <span>{order.createdAt}</span>
                  </div>
                </div>

                {/* Card Customer & Items */}
                <div className="p-4 flex-1 space-y-3">
                  <div className="text-[11px] text-gray-500 font-medium pb-2 border-b border-gray-100 flex items-center justify-between">
                    <span>Cliente: <strong className="text-gray-800">{order.customerName}</strong></span>
                    {order.customerCpf && (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                        CPF Pontuado
                      </span>
                    )}
                  </div>

                  {/* Items list */}
                  <div className="space-y-2.5">
                    {order.items.map((it) => (
                      <div key={it.id} className="text-left bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-black text-gray-900 leading-tight">
                            <span className="text-emerald-800 text-sm mr-1">{it.quantity}x</span>
                            {it.name}
                          </span>
                        </div>

                        {it.variationsSummary && (
                          <p className="text-[11px] font-bold text-amber-800 bg-amber-50/80 px-2 py-0.5 rounded-md mt-1 inline-block">
                            🔥 {it.variationsSummary}
                          </p>
                        )}

                        {it.notes && (
                          <p className="text-[11px] font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded-md mt-1 block">
                            ⚠️ Obs: {it.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons matching User Prompt requirement */}
                <div className="p-3 bg-gray-50/80 border-t border-gray-100">
                  {isRecebido && (
                    <button
                      onClick={() => handleStartPrep(order)}
                      className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black uppercase tracking-wider shadow-sm transition active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Flame className="w-4 h-4" />
                      <span>Iniciar Preparo</span>
                    </button>
                  )}

                  {isPreparando && (
                    <button
                      onClick={() => handleFinishPrep(order)}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow-sm transition active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Pedido Pronto</span>
                    </button>
                  )}

                  {isPronto && (
                    <button
                      onClick={() => handleDelivered(order)}
                      className="w-full py-3 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-black uppercase tracking-wider shadow-sm transition active:scale-95 flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Entregar na Mesa</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
