import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { ArrowLeft, Plus, Minus, Check, Heart, Star, Share2 } from 'lucide-react';
import { CartItemVariation, Product } from '../../types/restaurant';

export const ProductModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    products,
    toggleLikeProduct,
    toggleFavoriteProduct,
    isProductLiked,
    isProductFavorite,
    getProductLikes,
  } = useRestaurant();

  const [quantity, setQuantity] = useState(1);
  const [selectedSingleOptions, setSelectedSingleOptions] = useState<Record<string, string>>({});
  const [selectedMultiOptions, setSelectedMultiOptions] = useState<Record<string, string[]>>({});
  const [notes, setNotes] = useState('');

  // Initialize default options for required groups
  useEffect(() => {
    if (selectedProduct) {
      setQuantity(1);
      setNotes('');
      const initialSingle: Record<string, string> = {};
      const initialMulti: Record<string, string[]> = {};

      selectedProduct.variations?.forEach((group) => {
        const isMulti = Boolean(group.max && group.max > 1);
        if (isMulti) {
          // Pre-select first up to 1 option if required
          if (group.required && group.options.length > 0) {
            initialMulti[group.id] = [group.options[0].id];
          } else {
            initialMulti[group.id] = [];
          }
        } else {
          if (group.options.length > 0) {
            initialSingle[group.id] = group.options[0].id;
          }
        }
      });
      setSelectedSingleOptions(initialSingle);
      setSelectedMultiOptions(initialMulti);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  // Toggle multi-option
  const handleToggleMulti = (groupId: string, optId: string, maxLimit: number = 3) => {
    setSelectedMultiOptions((prev) => {
      const current = prev[groupId] || [];
      if (current.includes(optId)) {
        return { ...prev, [groupId]: current.filter((id) => id !== optId) };
      }
      if (current.length < maxLimit) {
        return { ...prev, [groupId]: [...current, optId] };
      }
      return prev;
    });
  };

  // Calculate price with options
  const calculateTotal = () => {
    const effectiveBase =
      selectedProduct.promoPrice && selectedProduct.promoPrice > 0
        ? selectedProduct.promoPrice
        : selectedProduct.price;
    let base = effectiveBase;
    selectedProduct.variations?.forEach((group) => {
      const isMulti = Boolean(group.max && group.max > 1);
      if (isMulti) {
        const selectedIds = selectedMultiOptions[group.id] || [];
        selectedIds.forEach((optId) => {
          const opt = group.options.find((o) => o.id === optId);
          if (opt?.priceDelta) {
            base += opt.priceDelta;
          }
        });
      } else {
        const chosenOptId = selectedSingleOptions[group.id];
        if (chosenOptId) {
          const opt = group.options.find((o) => o.id === chosenOptId);
          if (opt?.priceDelta) {
            base += opt.priceDelta;
          }
        }
      }
    });
    return base * quantity;
  };

  const handleAddToCart = () => {
    const variations: CartItemVariation[] = [];
    selectedProduct.variations?.forEach((group) => {
      const isMulti = Boolean(group.max && group.max > 1);
      if (isMulti) {
        const selectedIds = selectedMultiOptions[group.id] || [];
        selectedIds.forEach((optId) => {
          const opt = group.options.find((o) => o.id === optId);
          if (opt) {
            variations.push({
              groupId: group.id,
              groupTitle: group.title,
              optionId: opt.id,
              optionName: opt.name,
              priceDelta: opt.priceDelta || 0,
            });
          }
        });
      } else {
        const chosenOptId = selectedSingleOptions[group.id];
        if (chosenOptId) {
          const opt = group.options.find((o) => o.id === chosenOptId);
          if (opt) {
            variations.push({
              groupId: group.id,
              groupTitle: group.title,
              optionId: opt.id,
              optionName: opt.name,
              priceDelta: opt.priceDelta || 0,
            });
          }
        }
      }
    });

    addToCart(selectedProduct, quantity, variations, notes);
    setSelectedProduct(null);
  };

  // Find suggested products
  const suggestedProducts = selectedProduct.suggestedIds
    ? products.filter((p) => selectedProduct.suggestedIds?.includes(p.id))
    : products.filter(
        (p) => p.categoryId === selectedProduct.categoryId && p.id !== selectedProduct.id
      ).slice(0, 2);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center backdrop-blur-xs animate-fadeIn">
      {/* Container */}
      <div className="relative w-full max-w-lg max-h-[92vh] sm:max-h-[85vh] bg-white rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl overflow-hidden animate-slideUp text-left">
        {/* Floating Back Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center text-gray-800 hover:bg-white active:scale-95 transition"
          aria-label="Voltar"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto no-scrollbar flex-1 pb-28">
          {/* Hero Image */}
          <div className="w-full h-64 sm:h-72 bg-gray-100 relative">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
            />

            {/* Quick action buttons on top right */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLikeProduct(selectedProduct.id);
                }}
                className={`w-10 h-10 rounded-full backdrop-blur-md shadow-md flex items-center justify-center transition active:scale-95 ${
                  isProductLiked(selectedProduct.id)
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
                title="Curtir prato"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isProductLiked(selectedProduct.id) ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavoriteProduct(selectedProduct.id);
                }}
                className={`w-10 h-10 rounded-full backdrop-blur-md shadow-md flex items-center justify-center transition active:scale-95 ${
                  isProductFavorite(selectedProduct.id)
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
                title="Favoritar prato"
              >
                <Star
                  className={`w-5 h-5 ${
                    isProductFavorite(selectedProduct.id) ? 'fill-amber-400 text-amber-500' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Product Header Info */}
          <div className="p-5 space-y-3">
            {/* Tag & Interactive Badges */}
            <div className="flex items-center justify-between">
              {selectedProduct.tag ? (
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold">
                  {selectedProduct.tag}
                </span>
              ) : (
                <div />
              )}

              {/* Likes counter badge */}
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>{getProductLikes(selectedProduct.id)} curtidas</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="font-serif-brand text-2xl font-bold text-gray-900 uppercase tracking-tight leading-tight">
              {selectedProduct.name}
            </h1>

            {/* Full description */}
            <p className="text-sm text-gray-600 leading-relaxed font-normal">
              {selectedProduct.fullDescription || selectedProduct.shortDescription}
            </p>

            {/* Starting price & Action Pills */}
            <div className="pt-1 flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 mr-1.5">A partir de</span>
                {selectedProduct.promoPrice && selectedProduct.promoPrice > 0 ? (
                  <div className="inline-flex items-baseline gap-2">
                    <span className="font-serif-brand text-2xl font-bold text-rose-700">
                      {formatPrice(selectedProduct.promoPrice)}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(selectedProduct.price)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 uppercase tracking-wider">
                      Promoção
                    </span>
                  </div>
                ) : (
                  <span className="font-serif-brand text-2xl font-bold text-[#0d4734]">
                    {formatPrice(selectedProduct.price)}
                  </span>
                )}
              </div>

              {/* Favorite toggle pill */}
              <button
                onClick={() => toggleFavoriteProduct(selectedProduct.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition border ${
                  isProductFavorite(selectedProduct.id)
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    isProductFavorite(selectedProduct.id)
                      ? 'fill-amber-400 text-amber-500'
                      : 'text-gray-400'
                  }`}
                />
                <span>
                  {isProductFavorite(selectedProduct.id) ? 'Favoritado' : 'Favoritar'}
                </span>
              </button>
            </div>
          </div>

          {/* Variations Sections matching Screenshot 5 */}
          {selectedProduct.variations && selectedProduct.variations.length > 0 && (
            <div className="px-5 space-y-4">
              {selectedProduct.variations.map((group) => (
                <div
                  key={group.id}
                  className="bg-white rounded-2xl border border-gray-200 p-4 shadow-2xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                      {group.title}
                    </h3>
                    <span className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                      {group.max && group.max > 1
                        ? `${(selectedMultiOptions[group.id] || []).length} de ${group.max} selecionados`
                        : group.subtitle || 'Escolha 1'}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {group.options.map((opt) => {
                      const isMulti = Boolean(group.max && group.max > 1);
                      const isSelected = isMulti
                        ? (selectedMultiOptions[group.id] || []).includes(opt.id)
                        : selectedSingleOptions[group.id] === opt.id;

                      return (
                        <label
                          key={opt.id}
                          onClick={(e) => {
                            if (isMulti) {
                              e.preventDefault();
                              handleToggleMulti(group.id, opt.id, group.max || 3);
                            }
                          }}
                          className={`flex items-center justify-between p-3 rounded-xl border transition cursor-pointer ${
                            isSelected
                              ? 'border-[#0d4734] bg-emerald-50/40 shadow-2xs'
                              : 'border-gray-100 hover:border-gray-200 bg-gray-50/40'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 ${
                                isMulti ? 'rounded-md' : 'rounded-full'
                              } border flex items-center justify-center transition ${
                                isSelected
                                  ? 'border-[#0d4734] bg-[#0d4734] text-white'
                                  : 'border-gray-300 bg-white'
                              }`}
                            >
                              {isSelected && (
                                isMulti ? (
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                ) : (
                                  <div className="w-2 h-2 rounded-full bg-white" />
                                )
                              )}
                            </div>
                            <span className="text-xs font-semibold text-gray-800 uppercase tracking-tight">
                              {opt.name}
                            </span>
                          </div>

                          {opt.priceDelta ? (
                            <span className="text-xs font-bold text-emerald-800">
                              +{formatPrice(opt.priceDelta)}
                            </span>
                          ) : null}

                          {!isMulti && (
                            <input
                              type="radio"
                              name={group.id}
                              value={opt.id}
                              checked={isSelected}
                              onChange={() =>
                                setSelectedSingleOptions((prev) => ({ ...prev, [group.id]: opt.id }))
                              }
                              className="hidden"
                            />
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Observations input */}
          <div className="p-5 pt-2">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Observações do prato (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: sem cebola, molho à parte, bem passado..."
              rows={2}
              className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0d4734]/20 focus:border-[#0d4734] transition bg-gray-50/50"
            />
          </div>

          {/* "Veja também" section matching Screenshot 5 */}
          {suggestedProducts.length > 0 && (
            <div className="bg-[#f0f4f2] p-5">
              <h3 className="font-serif-brand text-lg font-bold text-[#0d4734] mb-3">
                Veja também
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {suggestedProducts.map((sug: Product) => (
                  <button
                    key={sug.id}
                    onClick={() => setSelectedProduct(sug)}
                    className="bg-white rounded-2xl p-2.5 text-left border border-gray-100 shadow-2xs hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div className="w-full h-24 rounded-xl overflow-hidden bg-gray-50 mb-2">
                      <img
                        src={sug.image}
                        alt={sug.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <h4 className="text-[11px] font-bold text-gray-900 line-clamp-2 uppercase leading-tight">
                      {sug.name}
                    </h4>
                    <span className="text-xs font-black text-[#0d4734] mt-1">
                      {formatPrice(sug.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Bottom Actions matching Screenshot 5 */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-lg flex items-center justify-between gap-4">
          {/* Quantity selector */}
          <div className="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1.5">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-7 h-7 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-xs active:scale-90 transition disabled:opacity-40"
              disabled={quantity <= 1}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-sm font-bold text-gray-900 w-4 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-7 h-7 rounded-full bg-[#0d4734] text-white flex items-center justify-center shadow-xs active:scale-90 transition"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3 px-5 rounded-full bg-[#5f8578] hover:bg-[#0d4734] text-white text-sm font-bold shadow-md transition active:scale-98 flex items-center justify-center gap-2"
          >
            <span>Adicionar {formatPrice(calculateTotal())}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
