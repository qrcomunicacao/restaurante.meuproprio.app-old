import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Armchair, Check, X, QrCode } from 'lucide-react';

export const TableConfirmModal: React.FC = () => {
  const {
    isTableModalOpen,
    setIsTableModalOpen,
    currentTable,
    setTableNumber,
    placeOrder,
    cart,
  } = useRestaurant();

  const [isChangingTable, setIsChangingTable] = useState(false);
  const [newTableInput, setNewTableInput] = useState(currentTable);

  if (!isTableModalOpen) return null;

  const handleConfirm = () => {
    if (cart.length > 0) {
      placeOrder();
    } else {
      setIsTableModalOpen(false);
    }
  };

  const handleSaveNewTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTableInput.trim()) {
      setTableNumber(newTableInput.trim());
      setIsChangingTable(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl text-center animate-slideUp">
        {/* Close */}
        <button
          onClick={() => {
            setIsTableModalOpen(false);
            setIsChangingTable(false);
          }}
          className="absolute top-4 right-4 p-1 rounded-full text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        {!isChangingTable ? (
          <div>
            {/* Soft green icon box matching Screenshot 9 */}
            <div className="w-16 h-16 rounded-2xl bg-[#e5eee9] text-[#0d4734] flex items-center justify-center mx-auto mb-4 shadow-2xs">
              <Armchair className="w-8 h-8" />
            </div>

            {/* Title matching Screenshot 9 */}
            <h2 className="font-serif-brand text-2xl font-bold text-gray-900 mb-2">
              Você está na <span className="text-[#0d4734]">mesa {currentTable}</span>?
            </h2>

            {/* Subtext */}
            <p className="text-sm text-gray-500 font-normal leading-relaxed mb-6">
              Enviaremos todos os seus pedidos para a mesa {currentTable}.
            </p>

            {/* Buttons matching Screenshot 9 */}
            <div className="space-y-3">
              <button
                onClick={handleConfirm}
                className="w-full py-3.5 px-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98"
              >
                Continuar
              </button>

              <button
                onClick={() => {
                  setNewTableInput(currentTable);
                  setIsChangingTable(true);
                }}
                className="w-full py-2.5 text-sm font-bold text-gray-900 hover:text-emerald-800 transition"
              >
                Trocar mesa
              </button>
            </div>
          </div>
        ) : (
          /* Change Table Flow */
          <form onSubmit={handleSaveNewTable} className="text-left">
            <h3 className="font-serif-brand text-xl font-bold text-gray-900 mb-2 text-center">
              Informe o número da sua mesa
            </h3>
            <p className="text-xs text-gray-500 mb-4 text-center">
              Consulte a plaquinha com QR Code sobre a mesa (ex: 01, 12, 39, 99)
            </p>

            <div className="space-y-3 mb-5">
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="99"
                  value={newTableInput}
                  onChange={(e) => setNewTableInput(e.target.value)}
                  placeholder="Número da mesa (ex: 39)"
                  className="w-full text-center text-2xl font-bold p-3 rounded-2xl border-2 border-[#0d4734] focus:outline-none bg-emerald-50/20 text-[#0d4734]"
                  autoFocus
                />
              </div>

              {/* Quick Table Presets */}
              <div className="flex justify-center gap-2">
                {['01', '05', '12', '39', '99'].map((preset) => (
                  <button
                    type="button"
                    key={preset}
                    onClick={() => setNewTableInput(preset)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg border ${
                      newTableInput === preset
                        ? 'bg-[#0d4734] text-white border-[#0d4734]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    Mesa {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-full bg-[#0d4734] text-white text-sm font-bold shadow hover:bg-[#093325] transition"
              >
                Confirmar Mesa
              </button>
              <button
                type="button"
                onClick={() => setIsChangingTable(false)}
                className="w-full py-2 text-xs font-bold text-gray-500 hover:text-gray-800 text-center block"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
