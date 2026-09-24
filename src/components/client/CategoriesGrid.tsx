import React from 'react';
import { CATEGORIES } from '../../data/mockData';
import { useRestaurant } from '../../context/RestaurantContext';
import { Category } from '../../types/restaurant';

export const CategoriesGrid: React.FC = () => {
  const { setActiveCategory } = useRestaurant();

  // Custom visual badge styles matching Hassan categories
  const getLogoStyle = (cat: Category) => {
    switch (cat.id) {
      case 'rodizios':
        return { bg: 'bg-[#1b4332] text-[#f4d06f] font-serif font-bold text-xs tracking-wider border border-[#d4af37]/30', text: 'RODÍZIO' };
      case 'salgados':
        return { bg: 'bg-[#9a3412] text-white font-serif font-bold text-[11px] tracking-wide', text: 'ESFIHAS' };
      case 'porcoes':
        return { bg: 'bg-[#b45309] text-amber-50 font-bold text-[11px] tracking-wide', text: 'PORÇÕES' };
      case 'pastas':
        return { bg: 'bg-[#2d5a27] text-white font-serif font-bold text-[11px] tracking-wide', text: 'HOMUS' };
      case 'pratos':
        return { bg: 'bg-[#374151] text-amber-300 font-serif font-bold text-xs tracking-wide', text: 'PRATOS' };
      case 'monte-seu-prato':
        return { bg: 'bg-[#0f766e] text-teal-50 font-bold text-[10px] tracking-tight', text: 'MONTE O SEU' };
      case 'saladas':
        return { bg: 'bg-[#15803d] text-emerald-50 font-serif font-bold text-[11px]', text: 'FATUCHE' };
      case 'shawarma':
        return { bg: 'bg-[#854d0e] text-yellow-100 font-serif font-bold text-[10px] tracking-tight', text: 'SHAWARMA' };
      case 'lanches':
        return { bg: 'bg-[#c2410c] text-orange-50 font-serif font-bold text-[10px]', text: 'BEIRUTES' };
      case 'sobremesas':
        return { bg: 'bg-[#b91c1c] text-rose-100 font-serif font-bold text-[10px]', text: 'BAKLAVA' };
      case 'bebidas':
        return { bg: 'bg-[#0284c7] text-sky-50 font-bold text-[10px]', text: 'SUCOS' };
      case 'bebidas-alcoolicas':
        return { bg: 'bg-[#4c1d95] text-purple-100 font-serif font-bold text-[10px]', text: 'DRINKS' };
      default:
        return { bg: 'bg-emerald-900 text-white font-bold text-sm', text: cat.logo };
    }
  };

  return (
    <section className="w-full text-left">
      <h2 className="font-serif-brand text-2xl font-bold text-[#0d4734] mb-3">
        Categorias
      </h2>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {CATEGORIES.map((cat) => {
          const style = getLogoStyle(cat);
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="bg-white hover:bg-gray-50/80 active:scale-95 rounded-2xl p-3 border border-gray-100 shadow-xs hover:shadow-md transition flex flex-col items-center text-center group"
            >
              {/* Circular Logo matching screenshot */}
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center p-2 mb-2 shadow-xs group-hover:scale-105 transition transform text-center leading-tight ${style.bg}`}
              >
                <span className="line-clamp-2">{style.text}</span>
              </div>

              {/* Title */}
              <h3 className="font-serif-brand text-[13px] font-bold text-gray-900 uppercase tracking-tight leading-tight group-hover:text-[#0d4734] transition">
                {cat.name}
              </h3>

              {/* Subtitle / Cuisine */}
              <span className="text-[10px] text-gray-500 font-medium mt-1 truncate max-w-full">
                {cat.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
