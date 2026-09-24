import React from 'react';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import { Header } from './components/common/Header';
import { DrawerMenu } from './components/common/DrawerMenu';
import { ToastNotification } from './components/client/ToastNotification';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { SearchBar } from './components/client/SearchBar';
import { StoriesBar } from './components/client/StoriesBar';
import { StoriesModal } from './components/client/StoriesModal';
import { PromoBanner } from './components/client/PromoBanner';
import { DailySuggestions } from './components/client/DailySuggestions';
import { CategoriesGrid } from './components/client/CategoriesGrid';
import { CategoryDetailView } from './components/client/CategoryDetailView';
import { ProductModal } from './components/client/ProductModal';
import { CartModal } from './components/client/CartModal';
import { TableConfirmModal } from './components/client/TableConfirmModal';
import { OrderSentModal } from './components/client/OrderSentModal';
import { BillModal } from './components/client/BillModal';
import { LoyaltyModal } from './components/client/LoyaltyModal';
import { AuthModal } from './components/auth/AuthModal';
import { CustomerRememberModal } from './components/client/CustomerRememberModal';
import { ClientProfileModal } from './components/client/ClientProfileModal';
import { ClientHistoryModal } from './components/client/ClientHistoryModal';
import { RestaurantInfoModal } from './components/client/RestaurantInfoModal';
import { BottomCartBar } from './components/client/BottomCartBar';
import { WaiterView } from './components/waiter/WaiterView';
import { KitchenView } from './components/kitchen/KitchenView';
import { ManagerView } from './components/manager/ManagerView';
import { ChefHat, Heart, Star } from 'lucide-react';

const MainContent: React.FC = () => {
  const {
    currentRole,
    activeCategory,
    searchQuery,
    products,
    setSelectedProduct,
    toggleLikeProduct,
    toggleFavoriteProduct,
    isProductLiked,
    isProductFavorite,
  } = useRestaurant();

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Search results view when user types in search bar
  const searchResults = searchQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subcategory.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-gray-900 flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900">
      <Header />
      <OfflineIndicator />
      <ToastNotification />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-3">
        {/* CLIENT ROLE */}
        {currentRole === 'cliente' && (
          <div>
            {searchQuery ? (
              <div className="space-y-4 pt-2 text-left">
                <SearchBar />
                <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                  Resultados para "{searchQuery}" ({searchResults.length})
                </h2>

                <div className="divide-y divide-gray-100 bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
                  {searchResults.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 text-sm">
                      Nenhum prato ou bebida encontrado com esse nome.
                    </div>
                  ) : (
                    searchResults.map((prod) => {
                      const liked = isProductLiked(prod.id);
                      const favorited = isProductFavorite(prod.id);

                      return (
                        <div
                          key={prod.id}
                          onClick={() => setSelectedProduct(prod)}
                          className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-gray-50 transition cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="w-14 h-14 rounded-xl object-cover"
                            />
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 uppercase">
                                {prod.name}
                              </h4>
                              <p className="text-xs text-gray-500 line-clamp-1">
                                {prod.shortDescription}
                              </p>
                              <span className="text-xs font-black text-[#0d4734] mt-1 block">
                                {formatPrice(prod.price)}
                              </span>
                            </div>
                          </div>

                          <div
                            className="flex items-center gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => toggleLikeProduct(prod.id)}
                              className={`p-2 rounded-full transition ${
                                liked
                                  ? 'text-rose-600 bg-rose-50'
                                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                              }`}
                              title="Curtir"
                            >
                              <Heart
                                className={`w-4 h-4 ${liked ? 'fill-rose-500 text-rose-500' : ''}`}
                              />
                            </button>
                            <button
                              onClick={() => toggleFavoriteProduct(prod.id)}
                              className={`p-2 rounded-full transition ${
                                favorited
                                  ? 'text-amber-500 bg-amber-50'
                                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                              }`}
                              title="Favoritar"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  favorited ? 'fill-amber-400 text-amber-500' : ''
                                }`}
                              />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ) : activeCategory ? (
              <CategoryDetailView />
            ) : (
              <div className="space-y-5 pb-24 text-left">
                <StoriesBar />
                <SearchBar />
                <PromoBanner />
                <DailySuggestions />
                <CategoriesGrid />
              </div>
            )}
          </div>
        )}

        {/* WAITER ROLE */}
        {currentRole === 'garcom' && <WaiterView />}

        {/* KITCHEN ROLE */}
        {currentRole === 'cozinha' && <KitchenView />}

        {/* MANAGER ROLE */}
        {currentRole === 'gestor' && <ManagerView />}
      </main>

      {/* Culinary Tech Footer - Preparado pela QR */}
      <footer className="w-full max-w-2xl mx-auto px-4 pt-4 pb-28 text-center text-xs text-gray-400 space-y-1">
        <div className="flex items-center justify-center gap-1.5 text-gray-600 font-medium">
          <ChefHat className="w-4 h-4 text-[#0d4734]" />
          <span>
            App preparado pela{' '}
            <strong className="font-extrabold text-[#0d4734] tracking-wide">QR</strong>
          </span>
        </div>
        <p className="text-[10px] text-gray-400">
          Hassan Cozinha Árabe • Tecnologia gastronômica & pedidos na mesa
        </p>
      </footer>

      {/* Persistent Bottom Bar (only in client mode or when cart active) */}
      {currentRole === 'cliente' && <BottomCartBar />}

      {/* Global Modals */}
      <DrawerMenu />
      <ProductModal />
      <CartModal />
      <TableConfirmModal />
      <OrderSentModal />
      <BillModal />
      <StoriesModal />
      <LoyaltyModal />
      <AuthModal />
      <CustomerRememberModal />
      <ClientProfileModal />
      <ClientHistoryModal />
      <RestaurantInfoModal />
    </div>
  );
};

export default function App() {
  return (
    <RestaurantProvider>
      <MainContent />
    </RestaurantProvider>
  );
}
