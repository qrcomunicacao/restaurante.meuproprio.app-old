import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { CATEGORIES } from '../../data/mockData';
import {
  Users,
  BellRing,
  CheckCircle,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  QrCode,
  Search,
  Receipt,
  CreditCard,
  Banknote,
  Check,
  X,
  Clock,
  ChevronRight,
  UtensilsCrossed,
  Flame,
  ChefHat,
  Filter,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';
import { Product } from '../../types/restaurant';

export const WaiterView: React.FC = () => {
  const {
    currentTable,
    setTableNumber,
    tables,
    products,
    addToCart,
    cart,
    cartTotal,
    cartItemCount,
    updateCartItemQty,
    placeOrder,
    showToast,
    readyOrders,
    markOrderDelivered,
    getTableOrders,
    getTableTotal,
    payBill,
    setSelectedProduct,
  } = useRestaurant();

  // Navigation tabs: Mesas, Cardápio/Lançar Itens, Prontos para Servir
  const [activeTab, setActiveTab] = useState<'mesas' | 'cardapio' | 'prontos'>('mesas');

  // Customer loyalty info for order
  const [customerCpf, setCustomerCpf] = useState('');
  const [customerName, setCustomerName] = useState('');

  // Item catalog filters
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('todos');
  const [waiterSearch, setWaiterSearch] = useState('');

  // Waiter Bill / Checkout Modal State
  const [isWaiterBillOpen, setIsWaiterBillOpen] = useState(false);
  const [billTableNumber, setBillTableNumber] = useState(currentTable);
  const [includeServiceFee, setIncludeServiceFee] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'cartao_credito' | 'cartao_debito' | 'pix' | 'dinheiro'>('cartao_credito');
  const [cashGiven, setCashGiven] = useState('');

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Switch selected table
  const handleSelectTable = (num: string) => {
    setTableNumber(num);
    setBillTableNumber(num);
    showToast(`Mesa ${num} selecionada para atendimento`, undefined, 'info');
  };

  // Open bill for specific table
  const handleOpenTableBill = (tableNum: string) => {
    setTableNumber(tableNum);
    setBillTableNumber(tableNum);
    setIsWaiterBillOpen(true);
  };

  // Submit order for table
  const handleWaiterSubmitOrder = () => {
    if (cart.length === 0) return;
    placeOrder(
      currentTable,
      customerCpf.trim() || undefined,
      customerName.trim() || `Cliente da Mesa ${currentTable}`
    );
    showToast(`Pedido lançado com sucesso para a Mesa ${currentTable}!`, undefined, 'success');
  };

  // Deliver ready order
  const handleDeliverOrder = (orderId: string) => {
    markOrderDelivered(orderId);
  };

  // Finalize table payment
  const handleFinalizeBillPayment = () => {
    const methodNames: Record<string, string> = {
      cartao_credito: 'Cartão de Crédito',
      cartao_debito: 'Cartão de Débito',
      pix: 'PIX',
      dinheiro: 'Dinheiro',
    };

    payBill(billTableNumber, methodNames[paymentMethod]);
    setIsWaiterBillOpen(false);
    showToast(
      `Conta da Mesa ${billTableNumber} Concluída!`,
      `Pago via ${methodNames[paymentMethod]}. Mesa liberada.`,
      'success'
    );
  };

  // Tables calling waiter
  const tablesCalling = Object.values(tables).filter((t) => t.status === 'chamando_garcom');

  // Tables requesting bill
  const tablesRequestingBill = Object.values(tables).filter((t) => t.status === 'pedindo_conta');

  // Filtered products based on category, subcategory and search
  const filteredProducts = products.filter((p) => {
    if (!p.isAvailable) return false;

    // Category filter
    if (selectedCategory !== 'todos' && p.categoryId !== selectedCategory) {
      return false;
    }

    // Subcategory filter
    if (selectedSubcategory !== 'todos' && p.subcategory !== selectedSubcategory) {
      return false;
    }

    // Search query
    if (waiterSearch.trim()) {
      const q = waiterSearch.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.shortDescription.toLowerCase().includes(q);
      const matchSub = p.subcategory.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchSub) return false;
    }

    return true;
  });

  // Current category object for subcategories
  const currentCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  // Bill calculations for selected table
  const activeBillOrders = getTableOrders(billTableNumber);
  const billSubtotal = activeBillOrders.reduce((acc, o) => acc + o.subtotal, 0);
  const billServiceFee = includeServiceFee ? Number((billSubtotal * 0.13).toFixed(2)) : 0;
  const billGrandTotal = Number((billSubtotal + billServiceFee).toFixed(2));
  const cashNum = parseFloat(cashGiven.replace(',', '.')) || 0;
  const cashChange = Math.max(0, cashNum - billGrandTotal);

  // Information about current active table
  const currentTableTotalInfo = getTableTotal(currentTable);
  const currentTableState = tables[currentTable];
  const currentTableReadyOrders = readyOrders.filter((o) => o.tableNumber === currentTable);

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 pb-32 text-left space-y-4 animate-fadeIn">
      {/* 1. TOP NOTIFICATION BAR - ORDERS READY FROM KITCHEN (Requirement 3) */}
      {readyOrders.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-[#0d4734] text-white p-4 rounded-3xl shadow-lg border border-emerald-400/40 animate-pulse">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white text-[#0d4734] flex items-center justify-center font-black animate-bounce shadow-xs">
                🔔
              </div>
              <div>
                <h3 className="text-sm font-black tracking-wide uppercase">
                  Cozinha: {readyOrders.length} {readyOrders.length === 1 ? 'Pedido Pronto para Servir!' : 'Pedidos Prontos para Servir!'}
                </h3>
                <p className="text-[11px] text-emerald-100">
                  Retire os pratos quentes na copa e sirva nas mesas
                </p>
              </div>
            </div>

            {activeTab !== 'prontos' && (
              <button
                onClick={() => setActiveTab('prontos')}
                className="px-3 py-1.5 rounded-full bg-white text-[#0d4734] text-xs font-bold shadow-xs hover:bg-emerald-50 transition"
              >
                Ver Prontos ({readyOrders.length})
              </button>
            )}
          </div>

          {/* Quick list of ready orders preview */}
          <div className="space-y-2 pt-1">
            {readyOrders.slice(0, 2).map((order) => (
              <div
                key={order.id}
                className="bg-black/25 backdrop-blur-xs p-2.5 rounded-xl flex items-center justify-between gap-3 border border-white/10"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-amber-400 text-gray-950 text-[10px] font-black uppercase">
                      Mesa {order.tableNumber}
                    </span>
                    <span className="text-xs font-bold text-white truncate">
                      {order.customerName}
                    </span>
                    <span className="text-[10px] text-emerald-200">
                      • {order.createdAt}
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-100 line-clamp-1 mt-0.5">
                    {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                  </p>
                </div>

                <button
                  onClick={() => handleDeliverOrder(order.id)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-gray-950 text-xs font-black shrink-0 transition flex items-center gap-1 shadow-xs active:scale-95"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Servir Mesa</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. TOP BANNER & TAB SWITCHER */}
      <div className="bg-[#0d4734] text-white p-4 rounded-3xl shadow-md space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <Users className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif-brand text-base font-bold">Painel do Garçom</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold">
                  Hassan Árabe
                </span>
              </div>
              <p className="text-xs text-emerald-200">
                Atendendo: <strong className="text-white underline">Mesa {currentTable}</strong>
                {currentTableTotalInfo.count > 0 && (
                  <span className="ml-2 font-bold text-amber-300">
                    • Conta atual: {formatPrice(currentTableTotalInfo.total)}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Quick Table Bill Button (Requirement 2) */}
          {currentTableTotalInfo.count > 0 && (
            <button
              onClick={() => handleOpenTableBill(currentTable)}
              className="px-3.5 py-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs shadow-md transition flex items-center gap-1.5 shrink-0 active:scale-95"
              title="Abrir conta da mesa selecionada"
            >
              <Receipt className="w-4 h-4" />
              <span>Conta Mesa {currentTable}</span>
            </button>
          )}
        </div>

        {/* 3 Main Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-emerald-950/70 p-1 rounded-2xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('mesas')}
            className={`py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'mesas' ? 'bg-white text-gray-950 shadow-xs' : 'text-emerald-200 hover:text-white'
            }`}
          >
            <span>Mapa de Mesas</span>
            {tablesCalling.length + tablesRequestingBill.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('cardapio')}
            className={`py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 ${
              activeTab === 'cardapio' ? 'bg-white text-gray-950 shadow-xs' : 'text-emerald-200 hover:text-white'
            }`}
          >
            <span>Lançar Pedido</span>
            {cartItemCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-500 text-white text-[10px] font-black">
                {cartItemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('prontos')}
            className={`py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 relative ${
              activeTab === 'prontos' ? 'bg-white text-gray-950 shadow-xs' : 'text-emerald-200 hover:text-white'
            }`}
          >
            <span>Prontos p/ Servir</span>
            {readyOrders.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-gray-950 text-[10px] font-black animate-pulse">
                {readyOrders.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Calling or Requesting Bill Alerts */}
      {(tablesCalling.length > 0 || tablesRequestingBill.length > 0) && (
        <div className="space-y-2">
          {tablesRequestingBill.length > 0 && (
            <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-sm flex items-center justify-between gap-3 animate-pulse">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4" />
                <span className="text-xs font-bold">
                  {tablesRequestingBill.length} {tablesRequestingBill.length === 1 ? 'mesa pediu' : 'mesas pediram'} a conta:
                </span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto">
                {tablesRequestingBill.map((t) => (
                  <button
                    key={t.number}
                    onClick={() => handleOpenTableBill(t.number)}
                    className="px-2.5 py-1 rounded-lg bg-white text-blue-900 font-black text-xs hover:bg-blue-50 transition shadow-xs flex items-center gap-1"
                  >
                    <span>Mesa {t.number}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {tablesCalling.length > 0 && (
            <div className="bg-amber-500 text-white p-3 rounded-2xl shadow-sm flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BellRing className="w-4 h-4 animate-bounce" />
                <span className="text-xs font-bold">
                  {tablesCalling.length} {tablesCalling.length === 1 ? 'mesa chamando' : 'mesas chamando'} atendimento:
                </span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto">
                {tablesCalling.map((t) => (
                  <button
                    key={t.number}
                    onClick={() => handleSelectTable(t.number)}
                    className="px-2.5 py-1 rounded-lg bg-white text-gray-900 font-bold text-xs hover:bg-gray-100 transition shadow-xs"
                  >
                    Mesa {t.number}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: MAPA DE MESAS COM OPÇÃO FÁCIL DE VER CONTA E FECHAR (Requirement 2) */}
      {/* ========================================================================= */}
      {activeTab === 'mesas' && (
        <div className="space-y-4">
          {/* Active Table Details Quick Action Card */}
          <div className="bg-white rounded-3xl p-5 border border-gray-200/80 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0d4734] text-white flex flex-col items-center justify-center font-black">
                  <span className="text-[9px] uppercase tracking-wider text-emerald-200">Mesa</span>
                  <span className="text-xl leading-none">{currentTable}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif-brand text-base font-bold text-gray-900">
                      Mesa {currentTable} em Atendimento
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        currentTableState?.status === 'ocupada'
                          ? 'bg-emerald-100 text-emerald-800'
                          : currentTableState?.status === 'pedindo_conta'
                          ? 'bg-blue-100 text-blue-800 animate-pulse'
                          : currentTableState?.status === 'chamando_garcom'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {currentTableState?.status === 'pedindo_conta'
                        ? 'Pedindo Conta'
                        : currentTableState?.status === 'chamando_garcom'
                        ? 'Chamando Garçom'
                        : currentTableState?.status === 'ocupada'
                        ? 'Ocupada'
                        : 'Livre'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {currentTableTotalInfo.count > 0
                      ? `${currentTableTotalInfo.count} pedido(s) lançados • Subtotal: ${formatPrice(currentTableTotalInfo.subtotal)}`
                      : 'Nenhum pedido lançado nesta mesa'}
                  </p>
                </div>
              </div>

              {/* Total Price Display */}
              <div className="text-left sm:text-right">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
                  Total com 13% serviço
                </span>
                <span className="font-serif-brand text-2xl font-black text-[#0d4734]">
                  {formatPrice(currentTableTotalInfo.total)}
                </span>
              </div>
            </div>

            {/* Quick Actions Row for Selected Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Button 1: Ver Conta e Fechar Pagamento */}
              <button
                onClick={() => handleOpenTableBill(currentTable)}
                disabled={currentTableTotalInfo.count === 0}
                className={`py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition shadow-sm ${
                  currentTableTotalInfo.count > 0
                    ? 'bg-[#0d4734] hover:bg-[#093325] text-white active:scale-98'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Receipt className="w-4 h-4" />
                <span>Ver Conta & Fechar Pagamento</span>
              </button>

              {/* Button 2: Lançar Itens nesta Mesa */}
              <button
                onClick={() => setActiveTab('cardapio')}
                className="py-3.5 px-4 rounded-2xl font-bold text-sm bg-emerald-50 hover:bg-emerald-100 text-[#0d4734] border border-emerald-200 flex items-center justify-center gap-2 transition active:scale-98"
              >
                <Plus className="w-4 h-4" />
                <span>Lançar Novos Itens no Cardápio</span>
              </button>
            </div>

            {/* Ready items waiting for this table */}
            {currentTableReadyOrders.length > 0 && (
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between gap-3 text-amber-950">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-600 animate-pulse" />
                  <span className="text-xs font-bold">
                    {currentTableReadyOrders.length} pedido(s) pronto(s) na cozinha para esta mesa!
                  </span>
                </div>
                <button
                  onClick={() => setActiveTab('prontos')}
                  className="px-3 py-1 rounded-xl bg-amber-500 text-white font-bold text-xs hover:bg-amber-600 transition"
                >
                  Ver Pratos
                </button>
              </div>
            )}
          </div>

          {/* Table Grid Legend & Title */}
          <div className="flex items-center justify-between pt-1">
            <h3 className="font-serif-brand text-lg font-bold text-gray-900">
              Todas as Mesas do Salão
            </h3>
            <div className="flex gap-2 text-[10px] font-semibold text-gray-600 flex-wrap">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Ocupada
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Pedindo Conta
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Chamando
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-gray-300" /> Livre
              </span>
            </div>
          </div>

          {/* Interactive Table Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {Object.values(tables).slice(0, 24).map((t) => {
              const isSelected = currentTable === t.number;
              const tableTotal = getTableTotal(t.number);
              const hasReadyDishes = readyOrders.some((o) => o.tableNumber === t.number);

              let statusBg = 'bg-white border-gray-200 text-gray-700 hover:border-gray-300';
              let statusDot = 'bg-gray-300';

              if (t.status === 'pedindo_conta') {
                statusBg = 'bg-blue-50 border-blue-400 text-blue-950 font-bold ring-2 ring-blue-400/40';
                statusDot = 'bg-blue-600';
              } else if (t.status === 'chamando_garcom') {
                statusBg = 'bg-amber-50 border-amber-400 text-amber-950 font-bold ring-2 ring-amber-400/40 animate-pulse';
                statusDot = 'bg-amber-500';
              } else if (t.status === 'ocupada') {
                statusBg = 'bg-emerald-50/70 border-emerald-300 text-emerald-950 font-bold';
                statusDot = 'bg-emerald-500';
              }

              return (
                <div
                  key={t.number}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col justify-between relative cursor-pointer ${statusBg} ${
                    isSelected ? 'ring-3 ring-[#0d4734] shadow-md scale-102' : 'hover:shadow-xs'
                  }`}
                  onClick={() => handleSelectTable(t.number)}
                >
                  {/* Status Indicator */}
                  <span className={`w-2.5 h-2.5 rounded-full ${statusDot} absolute top-2.5 right-2.5`} />

                  {/* Ready food badge */}
                  {hasReadyDishes && (
                    <span className="absolute -top-1.5 -left-1.5 px-1.5 py-0.5 rounded-full bg-amber-400 text-gray-950 text-[9px] font-black shadow-xs animate-bounce">
                      🍽️ Pronto!
                    </span>
                  )}

                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">
                      Mesa
                    </span>
                    <span className="text-xl font-black">{t.number}</span>
                  </div>

                  {/* Table Total or status text */}
                  <div className="mt-2 pt-1 border-t border-gray-200/50">
                    {tableTotal.count > 0 ? (
                      <div>
                        <span className="text-[11px] font-extrabold text-[#0d4734] block">
                          {formatPrice(tableTotal.total)}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenTableBill(t.number);
                          }}
                          className="mt-1 w-full py-1 rounded-lg bg-[#0d4734] text-white text-[10px] font-bold hover:bg-[#093325] transition flex items-center justify-center gap-1"
                        >
                          <Receipt className="w-2.5 h-2.5" />
                          <span>Conta</span>
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-gray-400 font-medium">
                        Livre
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: LANÇAR ITENS COM CATEGORIAS E BUSCA RÁPIDA (Requirement 1)          */}
      {/* ========================================================================= */}
      {activeTab === 'cardapio' && (
        <div className="space-y-4">
          {/* Target table bar */}
          <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-emerald-900">Lançando pedidos para:</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#0d4734] text-white font-black">
                Mesa {currentTable}
              </span>
            </div>

            <button
              onClick={() => setActiveTab('mesas')}
              className="text-xs font-bold text-[#0d4734] hover:underline"
            >
              Trocar mesa
            </button>
          </div>

          {/* Quick search input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={waiterSearch}
              onChange={(e) => setWaiterSearch(e.target.value)}
              placeholder="Buscar prato, esfiha, bebida ou kibe..."
              className="w-full pl-10 pr-10 py-3 bg-white rounded-2xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#0d4734] shadow-xs"
            />
            {waiterSearch && (
              <button
                onClick={() => setWaiterSearch('')}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* CATEGORIES HORIZONTAL PILLS (Requirement 1) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Categorias do Cardápio
              </span>
              <span className="text-[11px] text-gray-400">
                {filteredProducts.length} itens encontrados
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                onClick={() => {
                  setSelectedCategory('todos');
                  setSelectedSubcategory('todos');
                }}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                  selectedCategory === 'todos'
                    ? 'bg-[#0d4734] text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>✨ Todos os Itens</span>
              </button>

              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedSubcategory('todos');
                    }}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#0d4734] text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span>{cat.logo}</span>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* SUBCATEGORY PILLS IF CATEGORY SELECTED */}
            {currentCategoryObj && currentCategoryObj.subcategories.length > 0 && (
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-1">
                <button
                  onClick={() => setSelectedSubcategory('todos')}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition ${
                    selectedSubcategory === 'todos'
                      ? 'bg-emerald-800 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Todos em {currentCategoryObj.name}
                </button>
                {currentCategoryObj.subcategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubcategory(sub)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition whitespace-nowrap ${
                      selectedSubcategory === sub
                        ? 'bg-emerald-800 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PRODUCTS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {filteredProducts.length === 0 ? (
              <div className="col-span-full p-8 text-center bg-white rounded-3xl border border-gray-100 text-gray-400 text-xs">
                Nenhum prato encontrado com os filtros selecionados.
              </div>
            ) : (
              filteredProducts.map((prod) => {
                // Check if this product is already in cart for current order
                const inCartItems = cart.filter((c) => c.productId === prod.id);
                const cartQty = inCartItems.reduce((acc, c) => acc + c.quantity, 0);

                return (
                  <div
                    key={prod.id}
                    className="bg-white p-3 rounded-2xl border border-gray-100 hover:border-gray-200 shadow-2xs flex items-center justify-between gap-3 transition"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 cursor-pointer"
                      onClick={() => setSelectedProduct(prod)}
                    />
                    <div className="flex-1 min-w-0" onClick={() => setSelectedProduct(prod)}>
                      <h4 className="text-xs font-bold text-gray-900 uppercase truncate cursor-pointer">
                        {prod.name}
                      </h4>
                      <p className="text-[11px] text-gray-500 line-clamp-1">
                        {prod.shortDescription}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-black text-[#0d4734]">
                          {formatPrice(prod.price)}
                        </span>
                        {prod.variations && prod.variations.length > 0 && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 font-semibold">
                            Opções
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quick Add or Quantity Modifier */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {cartQty > 0 ? (
                        <div className="flex items-center gap-1 bg-emerald-50 rounded-xl p-1 border border-emerald-200">
                          <button
                            onClick={() => {
                              const target = inCartItems[0];
                              if (target) updateCartItemQty(target.cartItemId, -1);
                            }}
                            className="w-6 h-6 rounded-lg bg-white text-gray-800 flex items-center justify-center hover:bg-gray-100 active:scale-90"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-black text-[#0d4734]">
                            {cartQty}
                          </span>
                          <button
                            onClick={() => addToCart(prod, 1, [])}
                            className="w-6 h-6 rounded-lg bg-[#0d4734] text-white flex items-center justify-center hover:bg-[#093325] active:scale-90"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(prod, 1, [])}
                          className="w-9 h-9 rounded-xl bg-[#0d4734] text-white flex items-center justify-center hover:bg-[#093325] active:scale-90 transition shadow-xs"
                          title="Adicionar ao pedido"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: PEDIDOS PRONTOS PARA RETIRAR E SERVIR (Requirement 3)               */}
      {/* ========================================================================= */}
      {activeTab === 'prontos' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                Pratos Prontos na Cozinha
              </h3>
              <p className="text-xs text-gray-500">
                Retire na copa e leve imediatamente para a mesa do cliente
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
              {readyOrders.length} prontos
            </span>
          </div>

          {readyOrders.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-200 text-gray-400 space-y-3">
              <ChefHat className="w-12 h-12 mx-auto text-gray-300" />
              <p className="text-sm font-bold text-gray-600">
                Tudo em ordem! Nenhum pedido aguardando retirada no momento.
              </p>
              <p className="text-xs text-gray-400">
                Assim que a cozinha finalizar o preparo de um prato, o alerta sonoro tocará e ele aparecerá aqui com destaque.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {readyOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white p-5 rounded-3xl border-2 border-emerald-500 shadow-md space-y-3 text-left"
                >
                  <div className="flex items-center justify-between gap-3 pb-2 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-400 text-gray-950 flex flex-col items-center justify-center font-black shadow-xs">
                        <span className="text-[9px] uppercase tracking-wider">Mesa</span>
                        <span className="text-xl leading-none">{order.tableNumber}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-gray-900">
                          {order.customerName}
                        </h4>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-gray-400" />
                          Pronto às {order.createdAt}
                        </span>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-[#0d4734] font-black text-xs uppercase tracking-wider animate-pulse">
                      Pronto para Servir
                    </span>
                  </div>

                  {/* Items list */}
                  <div className="space-y-1.5 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {item.quantity}x {item.name}
                        </span>
                        {item.variationsSummary && (
                          <span className="text-[11px] text-gray-500 italic">
                            ({item.variationsSummary})
                          </span>
                        )}
                      </div>
                    ))}
                    {order.items.some((i) => i.notes) && (
                      <p className="text-[11px] text-amber-800 font-medium pt-1 border-t border-gray-200">
                        Obs: {order.items.map((i) => i.notes).filter(Boolean).join(' | ')}
                      </p>
                    )}
                  </div>

                  {/* Serve Button */}
                  <button
                    onClick={() => handleDeliverOrder(order.id)}
                    className="w-full py-3.5 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white font-black text-sm shadow-md transition flex items-center justify-center gap-2 active:scale-98"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-300" />
                    <span>Retirei e Servi na Mesa {order.tableNumber}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. MODAL DE FECHAMENTO DE CONTA DO GARÇOM (Requirement 2)                   */}
      {/* ========================================================================= */}
      {isWaiterBillOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn text-left">
          <div className="relative w-full max-w-lg max-h-[90vh] bg-white rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden animate-slideUp">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#0d4734] text-white flex items-center justify-center">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                    Conta da Mesa {billTableNumber}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Conferência de consumo e recebimento
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsWaiterBillOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Items & Calculations */}
            <div className="overflow-y-auto no-scrollbar py-4 space-y-4">
              {activeBillOrders.length === 0 ? (
                <div className="p-8 text-center text-gray-400 text-xs">
                  Nenhum pedido pendente nesta mesa.
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Detailed items list */}
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 divide-y divide-gray-200/70 space-y-2">
                    {activeBillOrders.map((ord) => (
                      <div key={ord.id} className="pt-2 first:pt-0">
                        <div className="flex justify-between text-[11px] text-gray-400 font-semibold mb-1">
                          <span>Pedido {ord.id} • {ord.customerName}</span>
                          <span>{ord.createdAt}</span>
                        </div>
                        {ord.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-xs py-1">
                            <span className="font-medium text-gray-800">
                              {item.quantity}x {item.name}
                            </span>
                            <span className="font-bold text-gray-900">
                              {formatPrice(item.totalPrice)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Subtotal & Service fee */}
                  <div className="bg-white rounded-2xl p-4 border border-gray-200 space-y-2 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal dos Produtos</span>
                      <span className="font-bold text-gray-900">{formatPrice(billSubtotal)}</span>
                    </div>

                    <label className="flex items-center justify-between text-gray-700 cursor-pointer pt-1">
                      <span className="flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={includeServiceFee}
                          onChange={(e) => setIncludeServiceFee(e.target.checked)}
                          className="rounded text-[#0d4734] focus:ring-[#0d4734]"
                        />
                        <span>Taxa de Serviço Sugerida (13%)</span>
                      </span>
                      <span className="font-bold text-gray-900">
                        {includeServiceFee ? formatPrice(billServiceFee) : 'R$ 0,00'}
                      </span>
                    </label>

                    <div className="flex justify-between items-baseline pt-2 border-t border-gray-200">
                      <span className="font-bold text-sm text-gray-900">Total a Pagar</span>
                      <span className="font-serif-brand text-2xl font-black text-[#0d4734]">
                        {formatPrice(billGrandTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                      Forma de Recebimento
                    </span>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'cartao_credito', label: 'Cartão Crédito', icon: CreditCard },
                        { id: 'cartao_debito', label: 'Cartão Débito', icon: CreditCard },
                        { id: 'pix', label: 'PIX Instantâneo', icon: QrCode },
                        { id: 'dinheiro', label: 'Dinheiro', icon: Banknote },
                      ].map(({ id, label, icon: Icon }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPaymentMethod(id as any)}
                          className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition ${
                            paymentMethod === id
                              ? 'border-[#0d4734] bg-emerald-50 text-[#0d4734] font-bold shadow-xs'
                              : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="text-xs">{label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Cash Change Calculator */}
                    {paymentMethod === 'dinheiro' && (
                      <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs space-y-2">
                        <label className="block text-amber-900 font-bold">
                          Valor recebido em dinheiro (para troco):
                        </label>
                        <input
                          type="text"
                          value={cashGiven}
                          onChange={(e) => setCashGiven(e.target.value)}
                          placeholder="Ex: 100,00"
                          className="w-full p-2.5 rounded-xl border border-amber-300 bg-white font-mono text-xs focus:outline-none"
                        />
                        {cashNum > 0 && (
                          <div className="flex justify-between font-bold text-amber-950 pt-1">
                            <span>Troco a devolver:</span>
                            <span className="text-sm text-emerald-800">{formatPrice(cashChange)}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-3 border-t border-gray-100 flex gap-2">
              <button
                onClick={() => setIsWaiterBillOpen(false)}
                className="flex-1 py-3.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition"
              >
                Cancelar
              </button>

              <button
                onClick={handleFinalizeBillPayment}
                disabled={activeBillOrders.length === 0}
                className="flex-2 py-3.5 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>Confirmar Pagamento & Liberar Mesa</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. BARRA FIXA DE ENVIO DO PEDIDO (QUANDO HOUVER ITENS NO CARRINHO)          */}
      {/* ========================================================================= */}
      {cart.length > 0 && activeTab === 'cardapio' && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 p-4 shadow-xl animate-slideUp">
          <div className="max-w-md mx-auto flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-gray-500 block font-semibold">
                Lançando para Mesa {currentTable}
              </span>
              <span className="font-serif-brand text-xl font-bold text-gray-900">
                {formatPrice(cartTotal)} <span className="text-xs font-sans text-gray-500">({cartItemCount} itens)</span>
              </span>
            </div>

            <button
              onClick={handleWaiterSubmitOrder}
              className="py-3 px-6 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold shadow-md transition active:scale-95 flex items-center gap-1.5"
            >
              <span>Enviar p/ Cozinha</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
