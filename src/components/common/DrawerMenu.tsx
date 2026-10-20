import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import {
  X,
  LogIn,
  LogOut,
  Send,
  Award,
  Receipt,
  ChevronRight,
  Clock,
  Store,
  Star,
  UserCheck,
  Building2,
  BookOpen,
  TrendingUp,
  LayoutGrid,
  QrCode,
  Film,
  ConciergeBell,
  ChefHat,
  Sparkles,
  Users,
  ShieldCheck,
  Database,
} from 'lucide-react';
import { UserRole } from '../../types/restaurant';

export const DrawerMenu: React.FC = () => {
  const {
    isDrawerOpen,
    setIsDrawerOpen,
    currentUser,
    currentRole,
    setRole,
    quickSwitchToUser,
    logout,
    setIsAuthModalOpen,
    setIsBillOpen,
    setIsLoyaltyOpen,
    setIsProfileEditModalOpen,
    setIsHistoryModalOpen,
    setIsRestaurantInfoModalOpen,
    setManagerTab,
    hasActiveOrdersForTable,
    currentTable,
    restaurantInfo,
    isSupabaseConfigured,
  } = useRestaurant();

  if (!isDrawerOpen) return null;

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Restaurante Hassan - Cardápio & Pedidos Digitais',
          text: `Acesse o cardápio do Restaurante Hassan! Mesa ${currentTable}.`,
          url,
        });
      } catch {
        // dismissed
      }
    } else {
      await navigator.clipboard.writeText(url);
      alert('Link do cardápio copiado!');
    }
  };

  const handleManagerNav = (tab: any) => {
    setManagerTab(tab);
    setRole('gestor');
    setIsDrawerOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={() => setIsDrawerOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer panel */}
      <div className="relative w-[320px] max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-slideRight">
        <div>
          {/* Header */}
          <div className="bg-[#0d4734] text-white p-5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-brand text-base font-bold tracking-wide uppercase leading-tight">
                  RESTAURANTE HASSAN
                </span>
              </div>
              <p className="text-[11px] text-emerald-200 mt-0.5">
                {currentRole === 'gestor'
                  ? 'Painel Administrativo'
                  : currentRole === 'garcom'
                  ? 'Painel do Atendimento'
                  : `Mesa ${currentTable} • Vila Olímpia, SP`}
              </p>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-1 rounded-full text-emerald-100 hover:text-white hover:bg-white/10 transition"
              aria-label="Fechar menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User profile card */}
          <div className="p-4 border-b border-gray-100">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 truncate pr-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0d4734] font-bold flex items-center justify-center text-sm shrink-0 border border-emerald-300">
                    {currentUser.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-gray-900 truncate">{currentUser.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        ⭐ {currentUser.points} pts
                      </span>
                      <span className="text-[10px] text-gray-400 capitalize">{currentUser.role}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg transition shrink-0"
                  title="Sair da conta"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-800 transition"
              >
                <div className="flex items-center gap-3 font-semibold text-sm">
                  <LogIn className="w-5 h-5 text-[#0d4734]" />
                  <span>Entrar / Cadastrar</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          {/* GESTOR: Lateral Menu (APENAS 8 itens especificados pelo usuário) */}
          {currentRole === 'gestor' && (
            <div className="p-2 space-y-1">
              <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider px-3 py-1 bg-emerald-50 rounded-lg mb-1.5">
                Menu do Gestor
              </p>

              {/* 1. Cadastro */}
              <button
                onClick={() => handleManagerNav('cadastro')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <UserCheck className="w-4 h-4 text-[#0d4734]" />
                  <span>1. Cadastro</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 2. Dados do restaurante */}
              <button
                onClick={() => handleManagerNav('dados_restaurante')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-[#0d4734]" />
                  <span>2. Dados do Restaurante</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 3. Itens do cardápio */}
              <button
                onClick={() => handleManagerNav('cardapio')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-[#0d4734]" />
                  <span>3. Itens do Cardápio</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 4. Indicadores */}
              <button
                onClick={() => handleManagerNav('indicadores')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-4 h-4 text-[#0d4734]" />
                  <span>4. Indicadores</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 5. Mesas do salão */}
              <button
                onClick={() => handleManagerNav('mesas')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <LayoutGrid className="w-4 h-4 text-[#0d4734]" />
                  <span>5. Mesas do Salão</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 6. Gerador de QR Code */}
              <button
                onClick={() => handleManagerNav('qrcodes')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <QrCode className="w-4 h-4 text-[#0d4734]" />
                  <span>6. Gerador de QR Code</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 7. Gerenciar Stories */}
              <button
                onClick={() => handleManagerNav('stories')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 text-emerald-900 bg-emerald-50/50 transition text-sm font-bold"
              >
                <div className="flex items-center gap-3">
                  <Film className="w-4 h-4 text-emerald-700" />
                  <span>7. Gerenciar Stories</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-700 text-white px-2 py-0.5 rounded-full">
                  24h
                </span>
              </button>

              {/* 8. Fazer atendimento */}
              <button
                onClick={() => handleManagerNav('atendimento')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-amber-50 text-amber-900 bg-amber-50/60 transition text-sm font-bold border border-amber-200"
              >
                <div className="flex items-center gap-3">
                  <ConciergeBell className="w-4 h-4 text-amber-600" />
                  <span>8. Fazer Atendimento</span>
                </div>
                <span className="text-[10px] font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full">
                  Mesas
                </span>
              </button>

              {/* 9. Banco Supabase */}
              <button
                onClick={() => handleManagerNav('supabase')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-emerald-50 text-emerald-950 bg-emerald-50/40 transition text-sm font-semibold border border-emerald-100"
              >
                <div className="flex items-center gap-3">
                  <Database className="w-4 h-4 text-emerald-700" />
                  <span>9. Banco Supabase</span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isSupabaseConfigured
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {isSupabaseConfigured ? 'Ativo' : 'Secrets'}
                </span>
              </button>
            </div>
          )}

          {/* CLIENTE: Lateral Menu (APENAS 7 itens especificados pelo usuário) */}
          {currentRole === 'cliente' && (
            <div className="p-2 space-y-1">
              {/* 1. Os dados de cadastro dele para ver e editar */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsProfileEditModalOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <UserCheck className="w-4 h-4 text-[#0d4734]" />
                  <span>Meus Dados Cadastrais</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 2. Ver o histórico dele no restaurante */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsHistoryModalOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#0d4734]" />
                  <span>Meu Histórico no Hassan</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 3. Ver conta da mesa se estiver com uma conta aberta */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsBillOpen(true);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition text-sm font-medium ${
                  hasActiveOrdersForTable
                    ? 'bg-emerald-50 text-[#0d4734] font-bold hover:bg-emerald-100'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Receipt className="w-4 h-4 text-[#0d4734]" />
                  <span>Ver Conta da Mesa</span>
                </div>
                {hasActiveOrdersForTable ? (
                  <span className="text-[10px] bg-[#0d4734] text-white px-2 py-0.5 rounded-full font-bold">
                    Aberta
                  </span>
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                )}
              </button>

              {/* 4. Ver o programa de pontos */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsLoyaltyOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Programa de Pontos</span>
                </div>
                <span className="text-xs font-bold text-amber-600">
                  {currentUser?.points || 0} pts
                </span>
              </button>

              {/* 5. Compartilhar o cardápio */}
              <button
                onClick={handleShare}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <Send className="w-4 h-4 text-[#0d4734]" />
                  <span>Compartilhar o Cardápio</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 6. Ver os dados do restaurante e redes sociais */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsRestaurantInfoModalOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 text-gray-700 transition text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <Store className="w-4 h-4 text-[#0d4734]" />
                  <span>Dados do Restaurante & Redes</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              {/* 7. Avaliar no google */}
              <a
                href={restaurantInfo.googleReviewUrl || 'https://g.page/r/restaurantehassan/review'}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-amber-50 text-amber-900 bg-amber-50/50 transition text-sm font-bold border border-amber-200"
              >
                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>Avaliar no Google</span>
                </div>
                <span className="text-xs font-extrabold text-amber-600">5.0 ★</span>
              </a>
            </div>
          )}

          {/* Garçom / Cozinha quick switch (para navegação entre os papéis) */}
          <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/70 mt-2">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
              Alternar Modo de Acesso
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { r: 'cliente' as UserRole, label: 'Cliente', icon: Sparkles },
                { r: 'gestor' as UserRole, label: 'Gestor', icon: ShieldCheck },
                { r: 'garcom' as UserRole, label: 'Garçom', icon: Users },
                { r: 'cozinha' as UserRole, label: 'Cozinha', icon: ChefHat },
              ].map(({ r, label, icon: Icon }) => (
                <button
                  key={r}
                  onClick={() => {
                    quickSwitchToUser(r);
                    setIsDrawerOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    currentRole === r
                      ? 'bg-[#0d4734] text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 text-center">
          <div className="text-[11px] text-gray-500 font-medium flex flex-col items-center justify-center gap-0.5">
            <div className="flex items-center gap-1.5 text-gray-700">
              <ChefHat className="w-3.5 h-3.5 text-[#0d4734]" />
              <span>
                App preparado pela{' '}
                <strong className="font-extrabold text-[#0d4734] tracking-wider">QR</strong>
              </span>
            </div>
            <span className="text-[10px] text-gray-400">
              Hassan Cozinha Árabe • Tecnologia gastronômica
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
