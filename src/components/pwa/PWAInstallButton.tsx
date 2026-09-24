import React, { useState } from 'react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Download, Share2, X, Smartphone } from 'lucide-react';

export const PWAInstallButton: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // If already running as an installed standalone PWA, hide
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop flow
  if (isInstallable) {
    if (compact) {
      return (
        <button
          onClick={install}
          title="Instalar App no celular"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d4734] text-white text-xs font-semibold hover:bg-[#093325] transition active:scale-95 shadow-sm ${className}`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>Baixar App</span>
        </button>
      );
    }

    return (
      <button
        onClick={install}
        className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#0d4734] text-white text-sm font-bold shadow-md hover:bg-[#093325] transition active:scale-98 ${className}`}
      >
        <Smartphone className="w-4 h-4" />
        <span>Instalar App no Celular</span>
      </button>
    );
  }

  // iOS Safari flow
  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition active:scale-95 ${className}`}
        >
          <Download className="w-3.5 h-3.5 text-[#0d4734]" />
          <span>Salvar no iPhone</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fadeIn">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl relative text-left">
              <button
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-700 bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0d4734] flex items-center justify-center mb-4">
                <Share2 className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-bold text-gray-900 font-serif-brand">Como salvar no iPhone</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Você pode usar o cardápio como um aplicativo direto na sua tela de início sem precisar da App Store:
              </p>

              <ol className="mt-3 space-y-2.5 text-xs text-gray-700 font-medium bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#0d4734] text-white flex items-center justify-center text-[10px] shrink-0 font-bold">1</span>
                  <span>Toque no botão <strong>Compartilhar</strong> (ícone do quadrado com seta) na barra inferior do Safari.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#0d4734] text-white flex items-center justify-center text-[10px] shrink-0 font-bold">2</span>
                  <span>Role um pouco para baixo e toque em <strong>"Adicionar à Tela de Início"</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#0d4734] text-white flex items-center justify-center text-[10px] shrink-0 font-bold">3</span>
                  <span>Toque em <strong>"Adicionar"</strong> no canto superior direito. Pronto!</span>
                </li>
              </ol>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#0d4734] py-3 text-sm font-bold text-white shadow hover:bg-[#093325] transition"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Generic fallback if browser has not yet fired prompt
  return (
    <button
      onClick={() => {
        alert('Para salvar o app, toque nos três pontinhos do navegador ou no botão de compartilhar e selecione "Adicionar à tela inicial"');
      }}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition ${className}`}
    >
      <Download className="w-3.5 h-3.5 text-[#0d4734]" />
      <span>Salvar App</span>
    </button>
  );
};
