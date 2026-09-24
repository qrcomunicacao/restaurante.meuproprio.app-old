import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import {
  X,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Instagram,
  Globe,
  Star,
  ExternalLink,
  ChefHat,
  Share2,
} from 'lucide-react';

export const RestaurantInfoModal: React.FC = () => {
  const { isRestaurantInfoModalOpen, setIsRestaurantInfoModalOpen, restaurantInfo } =
    useRestaurant();

  if (!isRestaurantInfoModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp text-left">
        {/* Header */}
        <div className="bg-[#0d4734] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-700/80 text-white font-bold flex items-center justify-center text-sm border border-emerald-400/30">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-brand text-lg font-bold">{restaurantInfo.name}</h3>
              <p className="text-xs text-emerald-200">Tradição & gastronomia árabe contemporânea</p>
            </div>
          </div>
          <button
            onClick={() => setIsRestaurantInfoModalOpen(false)}
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs">
          {/* Address */}
          <div className="flex items-start gap-3 p-3 rounded-2xl bg-gray-50 border border-gray-100">
            <MapPin className="w-5 h-5 text-[#0d4734] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-gray-900 text-xs">Endereço</h4>
              <p className="text-gray-600 mt-0.5">{restaurantInfo.address}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">CEP: {restaurantInfo.cep}</p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex items-start gap-3 p-3 rounded-2xl bg-gray-50 border border-gray-100">
            <Clock className="w-5 h-5 text-[#0d4734] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-gray-900 text-xs">Horário de Atendimento</h4>
              <p className="text-gray-600 mt-0.5">{restaurantInfo.openingHours || 'Segunda a Domingo: 11h30 às 23h30'}</p>
              <span className="inline-block mt-1 bg-emerald-100 text-[#0d4734] text-[10px] font-bold px-2 py-0.5 rounded-full">
                Cozinha aberta agora
              </span>
            </div>
          </div>

          {/* Contacts */}
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${restaurantInfo.phone?.replace(/\D/g, '')}`}
              className="flex items-center gap-2 p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 transition border border-gray-100"
            >
              <Phone className="w-4 h-4 text-[#0d4734]" />
              <div className="truncate">
                <span className="text-[10px] text-gray-400 block">Telefone</span>
                <span className="font-bold text-gray-800 text-[11px] truncate">
                  {restaurantInfo.phone || '(11) 3842-1200'}
                </span>
              </div>
            </a>

            <a
              href={`https://wa.me/55${restaurantInfo.whatsapp?.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 transition border border-emerald-100"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <div className="truncate">
                <span className="text-[10px] text-emerald-600 block">WhatsApp</span>
                <span className="font-bold text-emerald-900 text-[11px] truncate">
                  {restaurantInfo.whatsapp || '(11) 99876-5432'}
                </span>
              </div>
            </a>
          </div>

          {/* Social Links */}
          <div className="space-y-2 pt-1">
            <h4 className="font-bold text-gray-700 uppercase text-[11px]">Redes Sociais & Links</h4>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://instagram.com/restaurantehassan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-pink-50 hover:bg-pink-100 transition border border-pink-100 text-pink-900"
              >
                <div className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-pink-600" />
                  <span className="font-bold text-xs">Instagram</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-pink-400" />
              </a>

              <a
                href={restaurantInfo.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 transition border border-gray-100 text-gray-800"
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#0d4734]" />
                  <span className="font-bold text-xs">Site Oficial</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Google Review direct callout */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-400 text-white flex items-center justify-center font-bold">
                <Star className="w-4 h-4 fill-white" />
              </div>
              <div>
                <h5 className="font-bold text-xs text-amber-950">Gostou da experiência?</h5>
                <p className="text-[11px] text-amber-800">Avalie o Hassan com 5 estrelas no Google</p>
              </div>
            </div>
            <a
              href="https://g.page/r/restaurantehassan/review"
              target="_blank"
              rel="noreferrer"
              className="py-1.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition"
            >
              Avaliar
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
          <button
            onClick={() => setIsRestaurantInfoModalOpen(false)}
            className="w-full py-2.5 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold transition"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
