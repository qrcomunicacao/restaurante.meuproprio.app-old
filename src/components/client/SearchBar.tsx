import React from 'react';
import { Search, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const SearchBar: React.FC = () => {
  const { searchQuery, setSearchQuery } = useRestaurant();

  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        <Search className="absolute left-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar categoria ou prato..."
          className="w-full pl-10 pr-10 py-2.5 bg-[#f0f2f5] hover:bg-[#e9ebef] focus:bg-white text-sm text-gray-800 placeholder-gray-500 rounded-2xl border border-transparent focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0d4734]/20 transition shadow-inner"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 p-1 rounded-full text-gray-400 hover:text-gray-600 bg-gray-200/60 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
