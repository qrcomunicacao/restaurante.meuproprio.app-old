import React from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Sparkles, User, Play } from 'lucide-react';

export const StoriesBar: React.FC = () => {
  const {
    stories,
    setIsStoriesOpen,
    setCurrentStoryIndex,
    currentUser,
    setIsRememberStoriesOpen,
    setIsAuthModalOpen,
  } = useRestaurant();

  const handleCustomerStoryClick = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      setIsRememberStoriesOpen(true);
    }
  };

  const activeStories = stories.filter((s) => s.isActive !== false);

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2 px-1">
        {/* FIRST ITEM: Stories do próprio cliente (Lembranças / Remember / Sua Jornada) */}
        <button
          onClick={handleCustomerStoryClick}
          className="flex flex-col items-center gap-1.5 shrink-0 group focus:outline-none"
        >
          {/* Glowing Animated Gradient Ring */}
          <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-400 via-emerald-600 to-[#0d4734] group-hover:scale-105 transition transform shadow-md relative">
            <div className="p-0.5 bg-white rounded-full">
              <div className="w-14 h-14 rounded-full overflow-hidden relative bg-emerald-950 flex items-center justify-center">
                {currentUser?.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0d4734] flex flex-col items-center justify-center text-white">
                    <Sparkles className="w-6 h-6 text-amber-300" />
                  </div>
                )}
                {/* Badge indicator */}
                <div className="absolute bottom-0 inset-x-0 bg-amber-500 text-gray-950 text-[8px] font-black text-center py-0.5 uppercase tracking-tighter">
                  Você
                </div>
              </div>
            </div>
          </div>

          <span className="text-[11px] font-bold text-gray-800 max-w-[70px] truncate text-center">
            {currentUser ? 'Lembranças' : 'Sua Jornada'}
          </span>
        </button>

        {/* RESTAURANT PROMOTIONAL STORIES (Managed by Manager & System) */}
        {activeStories.map((story, index) => (
          <button
            key={story.id}
            onClick={() => {
              setCurrentStoryIndex(index);
              setIsStoriesOpen(true);
            }}
            className="flex flex-col items-center gap-1.5 shrink-0 group focus:outline-none"
          >
            {/* Gradient border ring */}
            <div className="p-0.5 rounded-full bg-gradient-to-tr from-amber-400 via-[#e23c34] to-[#0d4734] group-hover:scale-105 transition transform shadow-xs relative">
              <div className="p-0.5 bg-white rounded-full">
                <div className="w-14 h-14 rounded-full overflow-hidden relative bg-gray-100">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/15" />
                  {story.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-5 h-5 rounded-full bg-black/50 text-white flex items-center justify-center">
                        <Play className="w-2.5 h-2.5 fill-white" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <span className="text-[11px] font-semibold text-gray-700 max-w-[68px] truncate text-center">
              {story.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
