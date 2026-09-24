import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Share2,
  Sparkles,
} from 'lucide-react';

export const CustomerRememberModal: React.FC = () => {
  const {
    isRememberStoriesOpen,
    setIsRememberStoriesOpen,
    currentUser,
    orders,
    products,
    setSelectedProduct,
    setActiveCategory,
    setIsLoyaltyOpen,
    setIsHistoryModalOpen,
    showToast,
  } = useRestaurant();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Client info
  const clientName = currentUser?.name?.split(' ')[0] || 'Cliente';
  const memberSince = currentUser?.memberSince || '4 meses';

  // Calculate statistics from customer orders
  const myOrders = orders.filter(
    (o) =>
      o.customerId === currentUser?.id ||
      (currentUser?.name && o.customerName === currentUser.name)
  );

  const itemCountMap: Record<
    string,
    { count: number; name: string; image: string; cat: string; productId: string }
  > = {};

  myOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (!itemCountMap[item.productId]) {
        itemCountMap[item.productId] = {
          count: 0,
          name: item.name,
          image: item.image,
          cat: 'COZINHA ÁRABE',
          productId: item.productId,
        };
      }
      itemCountMap[item.productId].count += item.quantity;
    });
  });

  const rankedItems = Object.values(itemCountMap).sort((a, b) => b.count - a.count);

  const favoriteDish = rankedItems[0] || {
    productId: 'prod-rodizio-1',
    name: 'RODÍZIO ÁRABE COMPLETO (INDIVIDUAL)',
    count: 7,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&auto=format&fit=crop&q=80',
    cat: 'RODÍZIO',
  };

  const favoriteDrink = rankedItems.find(
    (it) =>
      it.name.toLowerCase().includes('limonada') ||
      it.name.toLowerCase().includes('chopp') ||
      it.name.toLowerCase().includes('suco')
  ) || {
    productId: 'prod-limonada-1',
    name: 'LIMONADA SUÍÇA HASSAN 350ML',
    count: 7,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=900&auto=format&fit=crop&q=80',
    cat: 'BEBIDAS',
  };

  const visitsCount = Math.max(1, myOrders.length);
  const clientTitle = (currentUser?.points || 0) >= 500 ? '🍽️ Habitué' : '🌱 Calouro';

  // Share action
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Minha Jornada no Restaurante Hassan - ${clientName}`,
          text: `Confira minha retrospectiva no Restaurante Hassan! Meu prato favorito é ${favoriteDish.name} (${favoriteDish.count}x pedidos) e já acumulei ${currentUser?.points || 340} pontos!`,
          url: window.location.origin,
        });
        showToast('Retrospectiva compartilhada!', 'success');
      } catch {
        // user cancelled
      }
    } else {
      navigator.clipboard?.writeText(
        `Confira minha retrospectiva no Restaurante Hassan! Meu prato favorito é ${favoriteDish.name} (${favoriteDish.count}x pedidos) e já acumulei ${currentUser?.points || 340} pontos!`
      );
      showToast('Copiado para a área de transferência!', 'info');
    }
  };

  // Slides configuration using the exact same structure as Restaurant Stories
  const slides = [
    {
      id: 'slide-welcome',
      tag: 'SUA JORNADA NO HASSAN',
      badge: 'Retrospectiva',
      highlightBadge: `${memberSince} conosco`,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1000&auto=format&fit=crop&q=80',
      title: `Olá, ${clientName}!`,
      caption: `Você faz parte da família Hassan há ${memberSince}. Preparamos esta retrospectiva especial com seus momentos mais saborosos no restaurante!`,
      buttonText: 'Ver Minhas Lembranças',
      onAction: () => handleNext(),
    },
    {
      id: 'slide-dish',
      tag: 'SEU PRATO FAVORITO',
      badge: 'Campeão da Sua Mesa',
      highlightBadge: `${favoriteDish.count}x pedido`,
      image: favoriteDish.image,
      title: favoriteDish.name,
      caption: `Você já saboreou este prato ${favoriteDish.count} vezes! É a sua pedida número 1 em todas as suas visitas ao Hassan.`,
      buttonText: 'Pedir Novamente Este Prato',
      onAction: () => {
        setIsRememberStoriesOpen(false);
        const prod = products.find((p) => p.id === favoriteDish.productId || p.name === favoriteDish.name);
        if (prod) {
          setSelectedProduct(prod);
        } else {
          setActiveCategory('rodizios');
        }
      },
    },
    {
      id: 'slide-drink',
      tag: 'ACOMPANHAMENTO PERFEITO',
      badge: 'Seu Drink Favorito',
      highlightBadge: `${favoriteDrink.count}x pedidos`,
      image: favoriteDrink.image,
      title: favoriteDrink.name,
      caption: `Para acompanhar sua refeição, o drink refrescante que nunca falta na sua mesa. Já foram ${favoriteDrink.count} brindes inesquecíveis!`,
      buttonText: 'Ver Bebidas no Cardápio',
      onAction: () => {
        setIsRememberStoriesOpen(false);
        setActiveCategory('bebidas');
      },
    },
    {
      id: 'slide-visits',
      tag: 'HISTÓRICO NO SALÃO',
      badge: clientTitle,
      highlightBadge: `${visitsCount} visitas`,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80',
      title: `Você veio ao Hassan ${visitsCount} vezes!`,
      caption: `Com média de ${(visitsCount / 4).toFixed(1)} visitas ao mês, você é peça essencial do nosso salão. Título atual: ${clientTitle}.`,
      buttonText: 'Ver Minhas Comandas Anteriores',
      onAction: () => {
        setIsRememberStoriesOpen(false);
        setIsHistoryModalOpen(true);
      },
    },
    {
      id: 'slide-ranking',
      tag: 'SEU TOP PRATOS',
      badge: 'Paladar Seleto',
      highlightBadge: 'Top Favoritos',
      image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=1000&auto=format&fit=crop&q=80',
      title: 'O que você mais pediu no Hassan',
      caption: `1º ${favoriteDish.name} • 2º ${favoriteDrink.name} • 3º Esfihas & Pastas. Seu paladar tem uma sintonia perfeita com as delícias árabes!`,
      buttonText: 'Explorar Cardápio Completo',
      onAction: () => {
        setIsRememberStoriesOpen(false);
        setActiveCategory(null);
      },
    },
    {
      id: 'slide-points',
      tag: 'CLUBE DE VANTAGENS',
      badge: 'Fidelidade Hassan',
      highlightBadge: `${currentUser?.points || 340} pontos`,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop&q=80',
      title: `Você tem ${currentUser?.points || 340} Pontos Acumulados!`,
      caption: 'A cada visita você soma pontos para trocar por esfihas artesanais, sobremesas árabes e rodízios completos sem custo!',
      buttonText: 'Ver Prêmios do Clube de Fidelidade',
      onAction: () => {
        setIsRememberStoriesOpen(false);
        setIsLoyaltyOpen(true);
      },
    },
    {
      id: 'slide-share',
      tag: 'OBRIGADO PELA PREFERÊNCIA',
      badge: 'Família Hassan',
      highlightBadge: 'Gratidão 💚',
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1000&auto=format&fit=crop&q=80',
      title: `Sua história no Hassan nos enche de orgulho!`,
      caption: 'Compartilhe seus pratos e sua jornada no restaurante com seus amigos, ou continue aproveitando nosso cardápio.',
      buttonText: 'Compartilhar Minha Retrospectiva 📲',
      onAction: handleShare,
    },
  ];

  const currentSlideData = slides[currentSlide] || slides[0];

  // Timer & progress bar matching StoriesModal exactly
  useEffect(() => {
    if (!isRememberStoriesOpen || slides.length === 0) {
      setProgress(0);
      return;
    }

    setProgress(0);
    const durationMs = 6000;
    const intervalTime = 100;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += intervalTime;
      const currentPct = Math.min((elapsed / durationMs) * 100, 100);
      setProgress(currentPct);

      if (elapsed >= durationMs) {
        clearInterval(interval);
        if (currentSlide < slides.length - 1) {
          setCurrentSlide(currentSlide + 1);
        } else {
          setIsRememberStoriesOpen(false);
        }
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isRememberStoriesOpen, currentSlide, slides.length, setIsRememberStoriesOpen]);

  // Keep index within bounds
  useEffect(() => {
    if (slides.length > 0 && currentSlide >= slides.length) {
      setCurrentSlide(0);
    }
  }, [slides.length, currentSlide]);

  if (!isRememberStoriesOpen) return null;

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
      setProgress(0);
    } else {
      setIsRememberStoriesOpen(false);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      setProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-0 sm:p-4 backdrop-blur-md animate-fadeIn select-none">
      {/* Container - EXACT same layout and proportions as restaurant stories */}
      <div className="relative w-full max-w-md h-full sm:h-[88vh] sm:rounded-3xl overflow-hidden bg-gray-950 flex flex-col justify-between text-white shadow-2xl">
        {/* Progress bars on top */}
        <div className="absolute top-3 left-3 right-3 z-30 flex gap-1.5">
          {slides.map((s, idx) => (
            <div key={s.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-linear rounded-full"
                style={{
                  width:
                    idx < currentSlide
                      ? '100%'
                      : idx === currentSlide
                      ? `${progress}%`
                      : '0%',
                }}
              />
            </div>
          ))}
        </div>

        {/* Top bar inside story */}
        <div className="absolute top-6 left-4 right-4 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#0d4734] border border-amber-400/50 flex items-center justify-center text-xs font-bold text-white shadow-md">
              {currentUser?.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Sparkles className="w-4 h-4 text-amber-300" />
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-tight">
                {currentUser?.name || 'Cliente'} • Suas Lembranças
              </p>
              <p className="text-[10px] text-gray-300 font-medium">
                {currentSlideData.badge}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition"
              title="Compartilhar"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsRememberStoriesOpen(false)}
              className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition"
              title="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Media: Image with gradient overlay and tap zones */}
        <div className="relative w-full h-full overflow-hidden">
          <img
            src={currentSlideData.image}
            alt={currentSlideData.title}
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/40" />

          {/* Tap zones for fast navigation */}
          <div className="absolute inset-0 flex z-20">
            <div onClick={handlePrev} className="w-1/3 h-full cursor-pointer" />
            <div onClick={handleNext} className="w-2/3 h-full cursor-pointer" />
          </div>
        </div>

        {/* Navigation arrows for desktop */}
        <button
          onClick={handlePrev}
          className="hidden sm:flex absolute -left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="hidden sm:flex absolute -right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white items-center justify-center"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Bottom Content / Caption & Action - EXACT SAME LAYOUT as restaurant stories */}
        <div className="absolute bottom-6 left-4 right-4 z-30 text-left space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0d4734] border border-emerald-400 text-white text-[10px] font-bold uppercase tracking-wider">
              {currentSlideData.tag}
            </span>
            {currentSlideData.highlightBadge && (
              <span className="text-[10px] text-amber-300 font-bold bg-amber-400/20 border border-amber-300/30 px-2 py-0.5 rounded-full">
                {currentSlideData.highlightBadge}
              </span>
            )}
          </div>

          <h2 className="font-serif-brand text-2xl font-bold text-white leading-tight">
            {currentSlideData.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-200 leading-snug line-clamp-3">
            {currentSlideData.caption}
          </p>

          <button
            onClick={currentSlideData.onAction}
            className="w-full py-3 px-4 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition active:scale-98 border border-emerald-500/30"
          >
            <span>{currentSlideData.buttonText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
