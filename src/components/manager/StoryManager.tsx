import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { StoryItem } from '../../types/restaurant';
import { CATEGORIES } from '../../data/mockData';
import {
  Film,
  Plus,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Clock,
  Calendar,
  Repeat,
  Upload,
  Link as LinkIcon,
  Tag as TagIcon,
  Play,
  Image as ImageIcon,
  CheckCircle2,
  X,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';

const PRESET_STORY_MEDIAS = [
  {
    label: 'Rodízio Árabe',
    type: 'image' as const,
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
  },
  {
    label: 'Esfihas & Forno',
    type: 'image' as const,
    url: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80',
  },
  {
    label: 'Trio de Pastas',
    type: 'image' as const,
    url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80',
  },
  {
    label: 'Limonada Suíça',
    type: 'image' as const,
    url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
  },
  {
    label: 'Vídeo Banquete',
    type: 'video' as const,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-hands-serving-food-at-a-buffet-43306-large.mp4',
  },
  {
    label: 'Vídeo Cozinha Árabe',
    type: 'video' as const,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-chef-plating-a-delicious-meal-43288-large.mp4',
  },
];

const WEEK_DAYS = [
  { id: 'dom', label: 'Dom' },
  { id: 'seg', label: 'Seg' },
  { id: 'ter', label: 'Ter' },
  { id: 'qua', label: 'Qua' },
  { id: 'qui', label: 'Qui' },
  { id: 'sex', label: 'Sex' },
  { id: 'sab', label: 'Sáb' },
];

const PRESET_TAGS = ['PROMOÇÃO', 'NOVIDADE', 'RODÍZIO', 'HAPPY HOUR', 'CHEF RECOMENDA', 'SOBREMESA'];

export const StoryManager: React.FC = () => {
  const { stories, addStory, updateStory, deleteStory, toggleStoryActive, showToast } =
    useRestaurant();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [mediaUrl, setMediaUrl] = useState('');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [tag, setTag] = useState('PROMOÇÃO');
  const [buttonText, setButtonText] = useState('Ver Cardápio & Pedir');
  const [buttonLink, setButtonLink] = useState('rodizios');

  // Repetition / Scheduling state
  const [isRepeating, setIsRepeating] = useState(false);
  const [repeatPeriod, setRepeatPeriod] = useState<'diario' | 'semanal' | 'mensal' | 'customizado'>('semanal');
  const [repeatTimes, setRepeatTimes] = useState(1);
  const [repeatDays, setRepeatDays] = useState<string[]>(['sex', 'sab', 'dom']);

  // Preview Story Modal
  const [previewStory, setPreviewStory] = useState<StoryItem | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setMediaType('image');
    setMediaUrl(PRESET_STORY_MEDIAS[0].url);
    setTitle('');
    setCaption('');
    setTag('PROMOÇÃO');
    setButtonText('Ver Cardápio & Pedir');
    setButtonLink('rodizios');
    setIsRepeating(false);
    setRepeatPeriod('semanal');
    setRepeatTimes(1);
    setRepeatDays(['sex', 'sab', 'dom']);
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEdit = (story: StoryItem) => {
    setEditingId(story.id);
    setMediaType(story.mediaType || 'image');
    setMediaUrl(story.image || story.videoUrl || '');
    setTitle(story.title);
    setCaption(story.caption);
    setTag(story.tag || story.badge || 'PROMOÇÃO');
    setButtonText(story.buttonText || 'Ver Cardápio & Pedir');
    setButtonLink(story.buttonLink || story.linkAction || 'rodizios');
    setIsRepeating(Boolean(story.isRepeating));
    setRepeatPeriod(story.repeatPeriod || 'semanal');
    setRepeatTimes(story.repeatTimes || 1);
    setRepeatDays(story.repeatDays || ['sex', 'sab', 'dom']);
    setIsModalOpen(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('video/')) {
        setMediaType('video');
      } else {
        setMediaType('image');
      }
      const fileUrl = URL.createObjectURL(file);
      setMediaUrl(fileUrl);
      showToast('Arquivo carregado!', `${file.name} foi importado com sucesso.`, 'info');
    }
  };

  const toggleDay = (dayId: string) => {
    setRepeatDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Título obrigatório', 'Por favor informe o título do story.', 'info');
      return;
    }
    if (!mediaUrl.trim()) {
      showToast('Mídia obrigatória', 'Selecione ou envie uma imagem ou vídeo.', 'info');
      return;
    }

    const storyData: Omit<StoryItem, 'id'> = {
      title,
      badge: tag,
      tag,
      caption,
      image: mediaType === 'image' ? mediaUrl : 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
      videoUrl: mediaType === 'video' ? mediaUrl : undefined,
      mediaType,
      buttonText,
      buttonLink,
      linkAction: buttonLink,
      isRepeating,
      repeatPeriod,
      repeatTimes,
      repeatDays,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      isActive: true,
    };

    if (editingId) {
      updateStory(editingId, storyData);
    } else {
      addStory(storyData);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 text-left animate-fadeIn">
      {/* Header with Call to Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#0d4734] flex items-center justify-center font-bold">
              <Film className="w-4 h-4" />
            </div>
            <h2 className="font-serif-brand text-xl font-bold text-gray-900">
              Gerenciador de Stories
            </h2>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Publique fotos e vídeos de até 60 segundos com duração de 24 horas, botões e agendamento.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="py-2.5 px-4 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Novo Story</span>
        </button>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stories.map((story) => (
          <div
            key={story.id}
            className={`bg-white rounded-3xl border overflow-hidden shadow-2xs transition flex flex-col justify-between ${
              story.isActive ? 'border-gray-200 hover:shadow-md' : 'border-gray-200 opacity-60'
            }`}
          >
            <div>
              {/* Media Preview Header */}
              <div className="relative h-44 bg-gray-900 overflow-hidden">
                {story.mediaType === 'video' ? (
                  <div className="relative w-full h-full">
                    <video
                      src={story.videoUrl || story.image}
                      className="w-full h-full object-cover"
                      muted
                      playsInline
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                {/* Badges on top */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0d4734] text-white text-[10px] font-bold uppercase tracking-wider">
                    {story.tag || story.badge || 'PROMOÇÃO'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        story.isActive
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gray-400 text-white'
                      }`}
                    >
                      {story.isActive ? 'Ativo 24h' : 'Pausado'}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-xs text-white text-[10px] font-mono">
                      {story.mediaType === 'video' ? 'Vídeo 60s' : 'Foto'}
                    </span>
                  </div>
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-serif-brand text-base font-bold text-white uppercase leading-tight line-clamp-1">
                    {story.title}
                  </h3>
                </div>
              </div>

              {/* Story Content Info */}
              <div className="p-4 space-y-3 text-xs">
                <p className="text-gray-600 line-clamp-2 leading-relaxed">
                  {story.caption}
                </p>

                {/* Action Button Details */}
                <div className="p-2.5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 truncate">
                    <ArrowRight className="w-3.5 h-3.5 text-[#0d4734] shrink-0" />
                    <span className="font-semibold text-gray-800 truncate">
                      {story.buttonText || 'Ver Cardápio'}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400 shrink-0">
                    → {story.buttonLink || 'Geral'}
                  </span>
                </div>

                {/* Scheduling Details */}
                <div className="flex items-center gap-2 text-[11px] text-gray-500">
                  <Repeat className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  {story.isRepeating ? (
                    <span>
                      Repete <strong>{story.repeatTimes}x</strong> ({story.repeatPeriod}), nos dias:{' '}
                      <strong>{story.repeatDays?.join(', ').toUpperCase()}</strong>
                    </span>
                  ) : (
                    <span>Exibição única (24 horas contínuas)</span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => toggleStoryActive(story.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  story.isActive
                    ? 'text-gray-600 hover:bg-gray-200'
                    : 'text-emerald-700 bg-emerald-100 hover:bg-emerald-200'
                }`}
                title={story.isActive ? 'Pausar Story' : 'Ativar Story'}
              >
                {story.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{story.isActive ? 'Pausar' : 'Ativar'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(story)}
                  className="p-1.5 text-gray-500 hover:text-[#0d4734] hover:bg-emerald-50 rounded-lg transition"
                  title="Editar Story"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteStory(story.id)}
                  className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  title="Excluir Story"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp text-left my-8">
            {/* Modal Header */}
            <div className="bg-[#0d4734] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-700/80 text-white font-bold flex items-center justify-center text-sm border border-emerald-400/30">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-brand text-lg font-bold">
                    {editingId ? 'Editar Story 24h' : 'Criar Novo Story 24h'}
                  </h3>
                  <p className="text-xs text-emerald-200">
                    Fotos e vídeos de até 60s com link de ação e repetição
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Media Type Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                  Tipo de Mídia
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMediaType('image')}
                    className={`py-3 px-4 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                      mediaType === 'image'
                        ? 'border-[#0d4734] bg-emerald-50 text-[#0d4734]'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <ImageIcon className="w-4 h-4" />
                    <span>Foto / Imagem</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMediaType('video')}
                    className={`py-3 px-4 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                      mediaType === 'video'
                        ? 'border-[#0d4734] bg-emerald-50 text-[#0d4734]'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Play className="w-4 h-4" />
                    <span>Vídeo (até 60 segundos)</span>
                  </button>
                </div>
              </div>

              {/* Upload or URL */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gray-700 uppercase">
                  Arquivo ou URL da Mídia
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    placeholder="https://... (URL da foto ou vídeo MP4)"
                    required
                    className="flex-1 p-3 rounded-2xl border border-gray-200 text-xs font-mono text-gray-800 focus:outline-none focus:border-[#0d4734]"
                  />
                  <label className="py-3 px-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold flex items-center gap-2 cursor-pointer transition shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>Subir Arquivo</span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Preset Suggestions */}
                <div className="pt-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1.5">
                    Sugestões Rápidas de Mídia:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_STORY_MEDIAS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setMediaType(preset.type);
                          setMediaUrl(preset.url);
                        }}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition ${
                          mediaUrl === preset.url
                            ? 'bg-[#0d4734] text-white border-[#0d4734]'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {preset.type === 'video' ? '🎬' : '📷'} {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Title & Tag */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Título do Story
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Rodízio Árabe Completo"
                    required
                    className="w-full p-3 rounded-2xl border border-gray-200 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Tag do Story
                  </label>
                  <input
                    type="text"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    placeholder="Ex: PROMOÇÃO, NOVIDADE..."
                    className="w-full p-3 rounded-2xl border border-gray-200 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {PRESET_TAGS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTag(t)}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                          tag === t
                            ? 'bg-[#0d4734] text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Caption / Text */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Texto / Legenda do Story
                </label>
                <textarea
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Ex: Mais de 15 especialidades árabes à vontade, incluindo pastas, esfihas, kibes, kafta e muito mais!"
                  className="w-full p-3 rounded-2xl border border-gray-200 text-xs text-gray-900 focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              {/* Action Button & Link */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-[#0d4734]" />
                  <span className="text-xs font-bold text-gray-800 uppercase">
                    Botão de Ação com Link
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                      Texto do Botão
                    </label>
                    <input
                      type="text"
                      value={buttonText}
                      onChange={(e) => setButtonText(e.target.value)}
                      placeholder="Ex: Ver Cardápio & Pedir"
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                      Destino do Link
                    </label>
                    <select
                      value={buttonLink}
                      onChange={(e) => setButtonLink(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734] bg-white"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          Cardápio: {c.name}
                        </option>
                      ))}
                      <option value="https://instagram.com/restaurantehassan">
                        Link Externo: Instagram
                      </option>
                      <option value="https://g.page/r/restaurantehassan/review">
                        Link Externo: Google Reviews
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Repetition & Scheduling */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Repeat className="w-4 h-4 text-[#0d4734]" />
                    <div>
                      <h4 className="text-xs font-bold text-[#0d4734] uppercase">
                        Programação & Repetição Automática
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Os stories duram 24h a cada exibição programada.
                      </p>
                    </div>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isRepeating}
                      onChange={(e) => setIsRepeating(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0d4734]" />
                  </label>
                </div>

                {isRepeating && (
                  <div className="space-y-3 pt-2 border-t border-emerald-100">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                          Período de Repetição
                        </label>
                        <select
                          value={repeatPeriod}
                          onChange={(e: any) => setRepeatPeriod(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-900 bg-white"
                        >
                          <option value="diario">Diariamente</option>
                          <option value="semanal">Semanalmente</option>
                          <option value="mensal">Mensalmente</option>
                          <option value="customizado">Dias Personalizados</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                          Quantas vezes por período
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={5}
                          value={repeatTimes}
                          onChange={(e) => setRepeatTimes(Number(e.target.value))}
                          className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-900 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1.5">
                        Quais dias da semana exibir:
                      </label>
                      <div className="flex gap-1.5">
                        {WEEK_DAYS.map((day) => {
                          const active = repeatDays.includes(day.id);
                          return (
                            <button
                              key={day.id}
                              type="button"
                              onClick={() => toggleDay(day.id)}
                              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition ${
                                active
                                  ? 'bg-[#0d4734] text-white shadow-xs'
                                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                              }`}
                            >
                              {day.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{editingId ? 'Salvar Alterações' : 'Publicar Story (24 Horas)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
