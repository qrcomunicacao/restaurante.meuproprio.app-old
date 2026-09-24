import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Receipt,
  QrCode,
  CreditCard,
  Sparkles,
  CheckCircle2,
  X,
  Copy,
  Check,
} from 'lucide-react';
import { OrderItem } from '../../types/restaurant';

export const BillModal: React.FC = () => {
  const {
    isBillOpen,
    setIsBillOpen,
    currentTable,
    tableOrders,
    allTableItemsTotal,
    allTableServiceFee,
    allTableGrandTotal,
    myItemsTotal,
    myServiceFee,
    myGrandTotal,
    currentUser,
    payBill,
  } = useRestaurant();

  const [activeTab, setActiveTab] = useState<'meus' | 'toda'>('meus');
  const [isExtratoOpen, setIsExtratoOpen] = useState(true);
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'pix' | 'cartao' | 'pontos'>('pix');
  const [copiedPix, setCopiedPix] = useState(false);
  const [useLoyaltyDiscount, setUseLoyaltyDiscount] = useState(false);

  if (!isBillOpen) return null;

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Extract all items for "Toda a mesa" or "Meus itens"
  const relevantOrders = activeTab === 'meus' && currentUser
    ? tableOrders.filter((o) => o.customerId === currentUser.id || o.customerName === currentUser.name)
    : tableOrders;

  // Flatten items for card display
  const displayedItems: OrderItem[] = relevantOrders.flatMap((o) => o.items);

  const subtotalToShow = activeTab === 'meus' ? myItemsTotal : allTableItemsTotal;
  const serviceFeeToShow = activeTab === 'meus' ? myServiceFee : allTableServiceFee;
  const totalToShow = activeTab === 'meus' ? myGrandTotal : allTableGrandTotal;

  // Points discount calculation
  const pointsAvailable = currentUser?.points || 0;
  const canUsePoints = pointsAvailable >= 100;
  const pointsDiscountValue = useLoyaltyDiscount && canUsePoints ? Math.min(20, totalToShow * 0.3) : 0;
  const finalToPay = Math.max(0, totalToShow - pointsDiscountValue);

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00020126580014br.gov.bcb.pix0136hassan-cozinha-arabe-pix5204000053039865802BR5920HASSAN COZINHA ARABE6009SAO PAULO62070503***6304E1D2');
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleFinalizePayment = () => {
    payBill(currentTable, selectedMethod.toUpperCase(), useLoyaltyDiscount ? 150 : 0);
    setShowPaymentSheet(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#f7f8f9] flex flex-col justify-between overflow-y-auto no-scrollbar animate-fadeIn text-left">
      {/* Top Header matching Screenshot 11 & 12 */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-20 border-b border-gray-100 px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsBillOpen(false)}
            className="p-1 -ml-1 text-gray-700 hover:text-gray-950 transition"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-serif-brand text-lg font-bold text-gray-900">
            Mesa {currentTable}
          </h1>
        </div>

        <span className="px-3 py-1 rounded-full bg-[#e3efe7] text-[#0d4734] text-xs font-semibold">
          Em aberto
        </span>
      </div>

      <div className="max-w-md mx-auto w-full p-4 flex-1 space-y-4 pb-32">
        {/* Toggle tabs: "Meus itens" | "Toda a mesa" matching Screenshot 11 */}
        <div className="bg-[#f0f2f4] p-1 rounded-full flex gap-1">
          <button
            onClick={() => setActiveTab('meus')}
            className={`flex-1 py-2 rounded-full text-xs font-bold transition ${
              activeTab === 'meus'
                ? 'bg-white text-gray-900 shadow-xs'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Meus itens
          </button>
          <button
            onClick={() => setActiveTab('toda')}
            className={`flex-1 py-2 rounded-full text-xs font-bold transition ${
              activeTab === 'toda'
                ? 'bg-white text-gray-900 shadow-xs'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Toda a mesa
          </button>
        </div>

        {/* Item preview card matching Screenshot 11 */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
          {displayedItems.length === 0 ? (
            <div className="py-6 text-center text-gray-400">
              <p className="text-xs">Nenhum item lançado nesta visualização.</p>
            </div>
          ) : (
            displayedItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-1">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-gray-900 uppercase truncate">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    {item.quantity}x · {formatPrice(item.unitPrice)}
                  </p>
                  {item.variationsSummary && (
                    <p className="text-[10px] text-gray-400 truncate">
                      {item.variationsSummary}
                    </p>
                  )}
                </div>
                <span className="text-xs font-black text-gray-900">
                  {formatPrice(item.totalPrice)}
                </span>
              </div>
            ))
          )}

          {/* Subtotal section inside card matching Screenshot 11 */}
          <div className="border-t border-gray-100 pt-3 space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Seu subtotal</span>
              <span className="font-semibold text-gray-900">{formatPrice(subtotalToShow)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Seu serviço (13%)</span>
              <span className="font-semibold text-gray-900">{formatPrice(serviceFeeToShow)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-gray-50">
              <span>Total da sua conta</span>
              <span className="text-[#0d4734] font-black">{formatPrice(totalToShow)}</span>
            </div>
          </div>
        </div>

        {/* Entire Table Totals breakdown matching Screenshot 11 & 12 */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-1.5 text-xs">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal da mesa</span>
            <span className="font-semibold text-gray-900">{formatPrice(allTableItemsTotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Serviço da mesa</span>
            <span className="font-semibold text-gray-900">{formatPrice(allTableServiceFee)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-gray-100">
            <span>Total da mesa</span>
            <span className="font-black text-[#0d4734]">{formatPrice(allTableGrandTotal)}</span>
          </div>
        </div>

        {/* Accordion: Extrato da mesa matching Screenshot 12 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
          <button
            onClick={() => setIsExtratoOpen(!isExtratoOpen)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-2.5 text-xs font-bold text-gray-900">
              <Receipt className="w-4 h-4 text-[#0d4734]" />
              <span>Extrato da mesa</span>
            </div>
            {isExtratoOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          {isExtratoOpen && (
            <div className="p-4 pt-0 border-t border-gray-50 divide-y divide-gray-100">
              {tableOrders.length === 0 ? (
                <p className="text-xs text-gray-400 py-2">Nenhum pedido registrado nesta mesa ainda.</p>
              ) : (
                tableOrders.map((ord) => (
                  <div key={ord.id} className="py-2.5 space-y-1 text-left">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
                      <span>
                        <strong className="text-gray-800">{ord.createdAt}</strong> · {ord.customerName} fez um pedido
                      </span>
                      <span className="font-bold text-[#0d4734]">
                        {formatPrice(ord.total)}
                      </span>
                    </div>
                    {ord.items.map((it) => (
                      <div key={it.id} className="text-xs text-gray-700 flex justify-between pl-2">
                        <span>{it.quantity}x {it.name}</span>
                        <span className="text-gray-500 font-medium">{formatPrice(it.totalPrice)}</span>
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sticky Payment Bar matching Screenshot 11 & 12 */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-200 p-4 shadow-xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setShowPaymentSheet(true)}
            disabled={totalToShow <= 0}
            className="w-full py-4 px-6 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98 disabled:opacity-50 disabled:pointer-events-none"
          >
            Pagar {formatPrice(totalToShow)}
          </button>
        </div>
      </div>

      {/* Interactive Payment Sheet */}
      {showPaymentSheet && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-t-3xl p-6 shadow-2xl space-y-4 animate-slideUp text-left">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="font-serif-brand text-xl font-bold text-gray-900">
                Forma de Pagamento
              </h2>
              <button
                onClick={() => setShowPaymentSheet(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Total to pay */}
            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-emerald-800 font-semibold block">Valor a Pagar (Mesa {currentTable})</span>
                <span className="font-serif-brand text-2xl font-bold text-[#0d4734]">
                  {formatPrice(finalToPay)}
                </span>
              </div>
              {pointsDiscountValue > 0 && (
                <span className="text-xs bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-full">
                  -{formatPrice(pointsDiscountValue)} com Pontos
                </span>
              )}
            </div>

            {/* Loyalty points toggle */}
            {canUsePoints && (
              <label className="flex items-center justify-between p-3 rounded-xl border border-amber-200 bg-amber-50/50 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <div>
                    <p className="text-xs font-bold text-gray-900">Usar 150 pontos Clube Hassan</p>
                    <p className="text-[11px] text-gray-500">Economize R$ 20,00 nesta conta</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={useLoyaltyDiscount}
                  onChange={(e) => setUseLoyaltyDiscount(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0d4734] focus:ring-[#0d4734]"
                />
              </label>
            )}

            {/* Methods */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setSelectedMethod('pix')}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition ${
                  selectedMethod === 'pix'
                    ? 'border-[#0d4734] bg-emerald-50/40 text-[#0d4734]'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <QrCode className="w-6 h-6" />
                <span className="text-xs font-bold">PIX (Instantâneo)</span>
              </button>

              <button
                onClick={() => setSelectedMethod('cartao')}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition ${
                  selectedMethod === 'cartao'
                    ? 'border-[#0d4734] bg-emerald-50/40 text-[#0d4734]'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-xs font-bold">Cartão (Débito/Crédito)</span>
              </button>
            </div>

            {/* PIX Details */}
            {selectedMethod === 'pix' && (
              <div className="bg-gray-50 p-3 rounded-xl text-center space-y-2 border border-gray-200">
                <div className="w-32 h-32 mx-auto bg-white p-2 rounded-xl border border-gray-200 flex items-center justify-center">
                  {/* Simulated QR Code box */}
                  <div className="w-full h-full bg-gradient-to-br from-[#0d4734] to-gray-900 rounded-lg p-2 flex flex-col items-center justify-center text-white text-[9px] font-mono">
                    <QrCode className="w-12 h-12 text-white mb-1" />
                    <span>PIX MESA {currentTable}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyPix}
                  className="w-full py-2 px-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-xs font-semibold text-gray-800 flex items-center justify-center gap-1.5 transition"
                >
                  {copiedPix ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-500" />}
                  <span>{copiedPix ? 'Chave Copiada!' : 'Copiar Chave PIX'}</span>
                </button>
              </div>
            )}

            {/* Confirm Payment Button */}
            <button
              onClick={handleFinalizePayment}
              className="w-full py-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98"
            >
              Confirmar Pagamento de {formatPrice(finalToPay)}
            </button>

            <p className="text-[10px] text-gray-400 text-center pt-1 font-medium">
              Hassan Cozinha Árabe • App preparado pela QR
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
