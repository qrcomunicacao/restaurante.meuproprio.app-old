import React, { useEffect, useState, useRef } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { X, ChevronLeft, ChevronRight, ArrowRight, ExternalLink } from 'lucide-react';

export const StoriesModal: React.FC = () => {
  const {
    isStoriesOpen,
    setIsStoriesOpen,
    currentStoryIndex,
    setCurrentStoryIndex,
    setActiveCategory,
    setIsLoyaltyOpen,
    stories,
  } = useRestaurant();

  const [progress, setProgress] = useState(0);
  const activeStories = stories.filter((s) => s.isActive !== false);
  const currentStory = activeStories[currentStoryIndex] || activeStories[0];
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!isStoriesOpen || activeStories.length === 0) {
      setProgress(0);
      return;
    }

    setProgress(0);
    const durationMs = currentStory?.mediaType === 'video' ? 12000 : 6000;
    const intervalTime = 100;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += intervalTime;
      const currentPct = Math.min((elapsed / durationMs) * 100, 100);
      setProgress(currentPct);

      if (elapsed >= durationMs) {
        clearInterval(interval);
        if (currentStoryIndex < activeStories.length - 1) {
          setCurrentStoryIndex(currentStoryIndex + 1);
        } else {
          setIsStoriesOpen(false);
        }
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [
    isStoriesOpen,
    currentStoryIndex,
    setCurrentStoryIndex,
    setIsStoriesOpen,
    activeStories.length,
    currentStory?.mediaType,
  ]);

  // Keep index within bounds if active stories count changes
  useEffect(() => {
    if (activeStories.length > 0 && currentStoryIndex >= activeStories.length) {
      setCurrentStoryIndex(0);
    }
  }, [activeStories.length, currentStoryIndex, setCurrentStoryIndex]);

  if (!isStoriesOpen || !currentStory) return null;

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentStoryIndex < activeStories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1);
      setProgress(0);
    } else {
      setIsStoriesOpen(false);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1);
      setProgress(0);
    }
  };

  const handleAction = () => {
    setIsStoriesOpen(false);
    if (currentStory.buttonLink) {
      if (currentStory.buttonLink.startsWith('http')) {
        window.open(currentStory.buttonLink, '_blank');
      } else {
        setActiveCategory(currentStory.buttonLink);
      }
    } else if (currentStory.linkAction) {
      setActiveCategory(currentStory.linkAction);
    } else {
      setActiveCategory('rodizios');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-0 sm:p-4 backdrop-blur-md animate-fadeIn select-none">
      {/* Container */}
      <div className="relative w-full max-w-md h-full sm:h-[88vh] sm:rounded-3xl overflow-hidden bg-gray-950 flex flex-col justify-between text-white shadow-2xl">
        {/* Progress bars on top */}
        <div className="absolute top-3 left-3 right-3 z-30 flex gap-1.5">
          {activeStories.map((s, idx) => (
            <div key={s.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-linear rounded-full"
                style={{
                  width:
                    idx < currentStoryIndex
                      ? '100%'
                      : idx === currentStoryIndex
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
            <div className="w-8 h-8 rounded-full bg-[#0d4734] flex items-center justify-center text-xs font-serif-brand font-bold text-white shadow-md">
              H
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-tight">Restaurante Hassan</p>
              <p className="text-[10px] text-gray-300 font-medium">
                {currentStory.tag || currentStory.badge || 'Destaque'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsStoriesOpen(false)}
            className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media: Image or Video */}
        <div className="relative w-full h-full overflow-hidden">
          {currentStory.mediaType === 'video' ? (
            <video
              ref={videoRef}
              src={currentStory.videoUrl || currentStory.image}
              autoPlay
              muted
              playsInline
              loop
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={currentStory.image}
              alt={currentStory.title}
              className="w-full h-full object-cover select-none"
            />
          )}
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

        {/* Bottom Content / Caption & Action */}
        <div className="absolute bottom-6 left-4 right-4 z-30 text-left space-y-2">
          <div className="flex items-center gap-2">
            {(currentStory.tag || currentStory.badge) && (
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0d4734] border border-emerald-400 text-white text-[10px] font-bold uppercase tracking-wider">
                {currentStory.tag || currentStory.badge}
              </span>
            )}
            {currentStory.expiresAt && (
              <span className="text-[10px] text-emerald-200/80 font-mono">
                Disponível por 24h
              </span>
            )}
          </div>

          <h2 className="font-serif-brand text-2xl font-bold text-white leading-tight">
            {currentStory.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-200 leading-snug line-clamp-3">
            {currentStory.caption}
          </p>

          <button
            onClick={handleAction}
            className="w-full py-3 px-4 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition active:scale-98 border border-emerald-500/30"
          >
            <span>{currentStory.buttonText || 'Ver Cardápio & Pedir'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
