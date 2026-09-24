import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Menu, Sparkles, ChefHat, Users, ShieldCheck, QrCode } from 'lucide-react';
import { UserRole } from '../../types/restaurant';

export const Header: React.FC = () => {
  const {
    currentTable,
    setIsTableModalOpen,
    setIsDrawerOpen,
    setIsAuthModalOpen,
    currentUser,
    currentRole,
    quickSwitchToUser,
    activeCategory,
    setActiveCategory,
  } = useRestaurant();

  const getInitials = (name?: string) => {
    if (!name) return 'RS';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const roleLabels: Record<UserRole, { label: string; icon: React.ReactNode; color: string }> = {
    cliente: { label: 'Cliente', icon: <Sparkles className="w-3 h-3" />, color: 'bg-emerald-100 text-emerald-800' },
    garcom: { label: 'Garçom', icon: <Users className="w-3 h-3" />, color: 'bg-blue-100 text-blue-800' },
    cozinha: { label: 'Cozinha', icon: <ChefHat className="w-3 h-3" />, color: 'bg-amber-100 text-amber-800' },
    gestor: { label: 'Gestor', icon: <ShieldCheck className="w-3 h-3" />, color: 'bg-purple-100 text-purple-800' },
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      {/* Top micro role bar for easy testing & demo */}
      <div className="bg-gray-900 text-white px-3 py-1 text-[11px] flex items-center justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-gray-400 font-medium whitespace-nowrap">Perfil de Acesso:</span>
          {(['cliente', 'garcom', 'cozinha', 'gestor'] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => quickSwitchToUser(r)}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                currentRole === r
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="text-[10px] text-emerald-400 font-medium hidden sm:flex items-center gap-1">
          <span>App preparado pela QR</span>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
        {/* Left: Drawer button & Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="p-1 -ml-1 text-gray-700 hover:text-gray-900 active:scale-95 transition"
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <button
            onClick={() => {
              setActiveCategory(null);
            }}
            className="flex items-center gap-2 group text-left"
          >
            {/* Hassan Medallion Logo */}
            <div className="w-10 h-10 rounded-full bg-[#0d4734] border border-[#d4af37]/50 flex flex-col items-center justify-center text-white shadow-xs shrink-0 transform group-hover:scale-105 transition">
              <span className="font-serif-brand text-[12px] font-bold tracking-tight text-[#e5c267] leading-none">has</span>
              <span className="font-serif-brand text-[12px] font-bold tracking-tight text-white leading-none -mt-0.5">san</span>
            </div>
            <div className="hidden xs:block">
              <h1 className="font-serif-brand text-lg font-bold text-gray-900 leading-none lowercase tracking-wide">hassan</h1>
              <span className="text-[9px] text-[#0d4734] font-extrabold uppercase tracking-widest block mt-0.5">Cozinha Árabe</span>
            </div>
          </button>
        </div>

        {/* Right side: Table badge & Profile */}
        <div className="flex items-center gap-2">
          {/* Table selector pill */}
          <button
            onClick={() => setIsTableModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 transition active:scale-95 text-xs font-semibold text-gray-800"
            title="Clique para trocar ou ver a mesa"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Mesa {currentTable}</span>
            <QrCode className="w-3 h-3 text-gray-400 ml-0.5" />
          </button>

          {/* User profile / Initials circle button */}
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="w-9 h-9 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white flex items-center justify-center text-xs font-bold shadow-xs transition active:scale-95"
            title={currentUser ? `Logado como ${currentUser.name}` : 'Entrar / Criar Conta'}
          >
            {getInitials(currentUser?.name)}
          </button>
        </div>
      </div>
    </header>
  );
};
