import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Product } from '../../types/restaurant';
import { Heart, Star } from 'lucide-react';

export const DailySuggestions: React.FC = () => {
  const {
    products,
    setSelectedProduct,
    toggleLikeProduct,
    toggleFavoriteProduct,
    isProductLiked,
    isProductFavorite,
  } = useRestaurant();

  // Filter items flagged as suggestions / highlights
  const suggestions = products.filter(
    (p) =>
      p.id === 'rodizio-arabe-individual' ||
      p.id === 'trio-de-pastas' ||
      p.id === 'kibe-frito-unidade' ||
      p.id === 'shawarma-frango' ||
      p.id === 'beirute-rosbife' ||
      p.id === 'limonada-hassan' ||
      p.badge
  );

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
    <section className="w-full text-left">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <h2 className="font-serif-brand text-xl font-bold text-[#0d4734]">
          Sugestões do dia
        </h2>
        <span className="px-2.5 py-0.5 rounded-full bg-[#0d4734] text-white text-[10px] font-bold uppercase tracking-wider">
          Destaque
        </span>
      </div>

      {/* Horizontal Slider */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4 scroll-smooth">
        {suggestions.map((product) => {
          const liked = isProductLiked(product.id);
          const favorited = isProductFavorite(product.id);

          return (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="flex-shrink-0 w-44 sm:w-48 bg-white rounded-2xl p-2.5 border border-gray-100 shadow-xs hover:shadow-md transition text-left group flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Product Image */}
                <div className="w-full h-40 sm:h-44 rounded-xl overflow-hidden bg-gray-50 mb-2.5 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                  {product.badge && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#0d4734]/90 backdrop-blur-xs text-white text-[9px] font-bold uppercase">
                      {product.badge}
                    </span>
                  )}

                  {/* Like & Favorite mini overlay buttons */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1.5 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLikeProduct(product.id);
                      }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md shadow-xs transition active:scale-90 ${
                        liked
                          ? 'bg-rose-50 text-rose-600'
                          : 'bg-white/80 text-gray-700 hover:bg-white'
                      }`}
                      title="Curtir"
                    >
                      <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavoriteProduct(product.id);
                      }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md shadow-xs transition active:scale-90 ${
                        favorited
                          ? 'bg-amber-50 text-amber-600'
                          : 'bg-white/80 text-gray-700 hover:bg-white'
                      }`}
                      title="Favoritar"
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          favorited ? 'fill-amber-400 text-amber-500' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xs font-bold text-gray-900 line-clamp-2 uppercase tracking-tight leading-tight group-hover:text-[#0d4734] transition">
                  {product.name}
                </h3>
              </div>

              {/* Price */}
              <div className="mt-2 pt-1 flex items-center justify-between">
                <div>{formatPrice(product.price)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
