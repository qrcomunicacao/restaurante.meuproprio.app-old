import React, { useState, useMemo } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { CATEGORIES } from '../../data/mockData';
import { ArrowLeft, Heart, Star } from 'lucide-react';
import { Product } from '../../types/restaurant';

export const CategoryDetailView: React.FC = () => {
  const {
    activeCategory,
    setActiveCategory,
    products,
    setSelectedProduct,
    toggleLikeProduct,
    toggleFavoriteProduct,
    isProductLiked,
    isProductFavorite,
  } = useRestaurant();

  const category = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('todos');

  // Filter products belonging to this category
  const categoryProducts = useMemo(() => {
    return products.filter((p) => p.categoryId === category.id && p.isAvailable !== false);
  }, [products, category.id]);

  // Group by subcategory
  const subcategories = useMemo(() => {
    const subs = Array.from(new Set(categoryProducts.map((p) => p.subcategory || 'Geral')));
    return subs;
  }, [categoryProducts]);

  const displayedGroups = useMemo(() => {
    if (selectedSubcategory !== 'todos') {
      return [{
        title: selectedSubcategory,
        items: categoryProducts.filter((p) => p.subcategory === selectedSubcategory),
      }];
    }

    // Return all subcategories in defined order
    return subcategories.map((sub) => ({
      title: sub,
      items: categoryProducts.filter((p) => p.subcategory === sub),
    })).filter((g) => g.items.length > 0);
  }, [selectedSubcategory, categoryProducts, subcategories]);

  const formatPrice = (val: number) => {
    const fixed = val.toFixed(2);
    const [reais, centavos] = fixed.split('.');
    return (
      <span className="text-gray-900 font-bold">
        <span className="text-xs font-semibold mr-0.5">R$</span>
        <span className="text-base font-black">{reais}</span>
        <span className="text-xs font-semibold">,{centavos}</span>
      </span>
    );
  };

  return (
    <div className="w-full pb-24 text-left animate-fadeIn">
      {/* Category Sub-header bar */}
      <div className="flex items-center gap-3 py-3 border-b border-gray-100 mb-3">
        <button
          onClick={() => setActiveCategory(null)}
          className="p-1.5 -ml-1.5 rounded-full hover:bg-gray-100 text-gray-700 active:scale-95 transition"
          aria-label="Voltar para categorias"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xl">{category.logo}</span>
          <div>
            <h2 className="font-serif-brand text-lg font-bold text-gray-900 leading-tight">
              {category.name}
            </h2>
            <p className="text-xs text-gray-500 font-medium">{category.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Horizontal Subcategory Pill Slider matching Screenshot 7 & 8 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 -mx-4 px-4 sticky top-14 bg-white/95 backdrop-blur-xs z-30 border-b border-gray-100 shadow-2xs">
        <button
          onClick={() => setSelectedSubcategory('todos')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
            selectedSubcategory === 'todos'
              ? 'bg-[#0d4734] text-white shadow-xs'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Todos
        </button>
        {category.subcategories.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubcategory(sub)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              selectedSubcategory === sub
                ? 'bg-[#0d4734] text-white shadow-xs'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Other categories quick switcher slider */}
      <div className="mt-3 mb-4">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Outras Opções do Mercado:
        </p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.filter((c) => c.id !== category.id).map((other) => (
            <button
              key={other.id}
              onClick={() => {
                setActiveCategory(other.id);
                setSelectedSubcategory('todos');
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-700 hover:border-[#0d4734] transition shrink-0 shadow-2xs"
            >
              <span>{other.logo}</span>
              <span className="font-medium font-serif-brand">{other.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Product Groups */}
      <div className="space-y-6 mt-4">
        {displayedGroups.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-sm">Nenhum item cadastrado nesta subcategoria.</p>
          </div>
        ) : (
          displayedGroups.map((group) => (
            <div key={group.title} className="space-y-3">
              {/* Group Title matching Screenshot 7 & 8 */}
              <h3 className="font-serif-brand text-xl font-bold text-gray-900 pt-1">
                {group.title}
              </h3>

              <div className="divide-y divide-gray-100 bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
                {group.items.map((prod: Product) => (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod)}
                    className="w-full p-4 flex items-start justify-between gap-3 text-left hover:bg-gray-50/70 transition group"
                  >
                    {/* Left text column */}
                    <div className="flex-1 pr-2 flex flex-col justify-between self-stretch">
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-gray-900 uppercase tracking-tight group-hover:text-[#0d4734] transition">
                          {prod.name}
                        </h4>
                        <p className="text-xs text-gray-500 font-normal line-clamp-2 mt-1 leading-snug">
                          {prod.shortDescription}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          {prod.promoPrice && prod.promoPrice > 0 ? (
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                              <span className="text-rose-700 font-bold">
                                {formatPrice(prod.promoPrice)}
                              </span>
                              <span className="text-[11px] text-gray-400 line-through">
                                R$ {prod.price.toFixed(2).replace('.', ',')}
                              </span>
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-100 text-rose-800 uppercase">
                                Promo
                              </span>
                            </div>
                          ) : (
                            formatPrice(prod.price)
                          )}
                        </div>

                        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => toggleLikeProduct(prod.id)}
                            className={`p-1.5 rounded-full transition ${
                              isProductLiked(prod.id)
                                ? 'text-rose-600 bg-rose-50'
                                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                            }`}
                            title="Curtir"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isProductLiked(prod.id) ? 'fill-rose-500 text-rose-500' : ''
                              }`}
                            />
                          </button>
                          <button
                            onClick={() => toggleFavoriteProduct(prod.id)}
                            className={`p-1.5 rounded-full transition ${
                              isProductFavorite(prod.id)
                                ? 'text-amber-500 bg-amber-50'
                                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                            }`}
                            title="Favoritar"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                isProductFavorite(prod.id) ? 'fill-amber-400 text-amber-500' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right photo */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100 shadow-2xs">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
