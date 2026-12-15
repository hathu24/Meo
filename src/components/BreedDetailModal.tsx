import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckSquare,
  GitCompareArrows,
  HeartPulse,
  Home,
  Scissors,
  Square,
  Utensils,
  X,
} from 'lucide-react';
import { CatBreed } from '../data/catBreeds';
import { BreedMedia } from './BreedMedia';

interface BreedDetailModalProps {
  breed: CatBreed | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  checkedTasks: Record<string, boolean>;
  onToggleTask: (taskKey: string) => void;
}

type CareTab = 'nutrition' | 'grooming' | 'environment' | 'health';

const TRAIT_LABELS: Array<{ key: keyof CatBreed['scores']; label: string }> = [
  { key: 'affection', label: 'Mức độ quấn chủ' },
  { key: 'energy', label: 'Nhu cầu vận động' },
  { key: 'shedding', label: 'Mức độ rụng lông' },
  { key: 'grooming', label: 'Nhu cầu chải chuốt' },
  { key: 'vocalization', label: 'Mức độ kêu' },
  { key: 'kidFriendly', label: 'Thân thiện với trẻ nhỏ' },
];

export const BreedDetailModal: React.FC<BreedDetailModalProps> = ({
  breed,
  onClose,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  checkedTasks,
  onToggleTask,
}) => {
  const [activeTab, setActiveTab] = useState<CareTab>('nutrition');

  useEffect(() => {
    setActiveTab('nutrition');
  }, [breed?.id]);

  useEffect(() => {
    if (!breed) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [breed, onClose]);

  if (!breed) return null;

  const tabs: Array<{ id: CareTab; label: string; icon: React.ReactNode }> = [
    { id: 'nutrition', label: 'Dinh dưỡng', icon: <Utensils className="w-4 h-4" /> },
    { id: 'grooming', label: 'Chải chuốt', icon: <Scissors className="w-4 h-4" /> },
    { id: 'environment', label: 'Môi trường sống', icon: <Home className="w-4 h-4" /> },
    { id: 'health', label: 'Sức khỏe', icon: <HeartPulse className="w-4 h-4" /> },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="breed-detail-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FAF8F4] border border-[#DED8CC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E4DFD5]">
          <div className="flex items-center gap-2 text-xs text-[#57534E] font-mono tabular-nums min-w-0">
            <span className="shrink-0">{breed.catalogCode}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{breed.englishName}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{breed.origin}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(breed.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                isCompared
                  ? 'bg-[#1B4332] text-white border-[#1B4332]'
                  : 'bg-white text-[#1C1917] border-[#D6CFC2] hover:bg-[#F2EFE9]'
              }`}
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
              <span>{isCompared ? 'Đang so sánh' : 'So sánh'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(breed.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                isFavorite
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#D6CFC2] hover:bg-[#F2EFE9]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Đã lưu' : 'Lưu giống'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết giống mèo"
              className="p-2 text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFECE5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10 space-y-10">
          {/* Top Specimen Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <div className="border border-[#DFD8CA] bg-white p-2">
                <BreedMedia breed={breed} aspectClass="aspect-[4/3]" />
              </div>
              <p className="text-xs font-serif italic text-[#57534E] leading-relaxed">
                {breed.figureCaption}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs text-[#57534E] mb-1.5">
                  {breed.coatCategoryLabel} · Mức độ chăm sóc: {breed.careDifficulty}
                </p>
                <h2
                  id="breed-detail-title"
                  className="text-3xl sm:text-4xl font-serif font-semibold text-[#1C1917] leading-tight text-balance"
                >
                  {breed.name}
                </h2>
                <p className="mt-3 text-[15px] text-[#44403C] leading-relaxed">
                  {breed.historyAndOrigin}
                </p>
              </div>

              {/* Museum Accession Definition List */}
              <dl className="divide-y divide-[#E4DFD5] border-y border-[#E4DFD5] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Nguồn gốc</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{breed.origin}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Cân nặng trưởng thành</dt>
                  <dd className="font-mono text-[#1C1917] tabular-nums text-right">{breed.weightRange}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Tuổi thọ trung bình</dt>
                  <dd className="font-mono text-[#1C1917] tabular-nums text-right">{breed.lifespan}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Màu mắt phổ biến</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{breed.eyeColors}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Màu lông điển hình</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{breed.coatColors.join(', ')}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Physical & Temperament + Trait Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#E4DFD5]">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-xl font-serif font-semibold text-[#1C1917] mb-3">
                  Đặc điểm ngoại hình nhận dạng
                </h3>
                <ul className="space-y-2 text-[15px] text-[#44403C] leading-relaxed list-disc pl-5">
                  {breed.physicalTraits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-serif font-semibold text-[#1C1917] mb-3">
                  Tính cách &amp; Hành vi
                </h3>
                <ul className="space-y-2 text-[15px] text-[#44403C] leading-relaxed list-disc pl-5">
                  {breed.temperamentTraits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F2EFE9] border border-[#E4DFD5] p-6">
              <h3 className="text-lg font-serif font-semibold text-[#1C1917] mb-4">
                Hồ sơ chỉ số đặc tính
              </h3>
              <div className="space-y-3.5">
                {TRAIT_LABELS.map(({ key, label }) => {
                  const val = breed.scores[key];
                  return (
                    <div key={key} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#44403C] font-medium">{label}</span>
                        <span className="font-mono text-[#1C1917] tabular-nums">{val}/5</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1 h-1.5" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map((step) => (
                          <div
                            key={step}
                            className={step <= val ? 'bg-[#1B4332]' : 'bg-[#DCD6CA]'}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Detailed Care Guide */}
          <div className="pt-6 border-t border-[#E4DFD5] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#57534E] mb-1">Quy trình chăm sóc chuyên biệt</p>
                <h3 className="text-2xl font-serif font-semibold text-[#1C1917]">
                  Cách chăm sóc {breed.name}
                </h3>
              </div>

              {/* Segmented interactive tabs */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E4DFD5]">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                      activeTab === tab.id
                        ? 'bg-white text-[#1B4332] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white border border-[#E4DFD5] p-6 space-y-4">
                {activeTab === 'nutrition' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFECE5]">
                      <h4 className="text-lg font-serif font-semibold text-[#1C1917]">
                        Chế độ dinh dưỡng &amp; Khẩu phần
                      </h4>
                      <span className="text-xs font-mono text-[#1B4332] tabular-nums">
                        {breed.careGuide.nutrition.dailyMeals}
                      </span>
                    </div>
                    <p className="text-[15px] font-medium text-[#292524] leading-relaxed">
                      {breed.careGuide.nutrition.summary}
                    </p>
                    <ul className="space-y-2.5 text-[15px] text-[#44403C] leading-relaxed list-disc pl-5">
                      {breed.careGuide.nutrition.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}

                {activeTab === 'grooming' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFECE5]">
                      <h4 className="text-lg font-serif font-semibold text-[#1C1917]">
                        Chải lông &amp; Vệ sinh cơ thể
                      </h4>
                      <span className="text-xs font-mono text-[#1B4332] tabular-nums">
                        {breed.careGuide.grooming.frequency}
                      </span>
                    </div>
                    <p className="text-[15px] font-medium text-[#292524] leading-relaxed">
                      {breed.careGuide.grooming.summary}
                    </p>
                    <ul className="space-y-2.5 text-[15px] text-[#44403C] leading-relaxed list-disc pl-5">
                      {breed.careGuide.grooming.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}

                {activeTab === 'environment' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFECE5]">
                      <h4 className="text-lg font-serif font-semibold text-[#1C1917]">
                        Không gian sống &amp; Vận động
                      </h4>
                      <span className="text-xs font-mono text-[#1B4332]">
                        {breed.careGuide.environment.spaceFit}
                      </span>
                    </div>
                    <p className="text-[15px] font-medium text-[#292524] leading-relaxed">
                      {breed.careGuide.environment.summary}
                    </p>
                    <ul className="space-y-2.5 text-[15px] text-[#44403C] leading-relaxed list-disc pl-5">
                      {breed.careGuide.environment.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}

                {activeTab === 'health' && (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFECE5]">
                      <h4 className="text-lg font-serif font-semibold text-[#1C1917]">
                        Sức khỏe &amp; Bệnh lý cần lưu ý
                      </h4>
                      <span className="text-xs font-mono text-[#1B4332]">
                        {breed.careGuide.health.checkupNote}
                      </span>
                    </div>
                    <p className="text-[15px] font-medium text-[#292524] leading-relaxed">
                      {breed.careGuide.health.summary}
                    </p>
                    <ul className="space-y-2.5 text-[15px] text-[#44403C] leading-relaxed list-disc pl-5">
                      {breed.careGuide.health.watchouts.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              {/* Interactive Daily Checklist */}
              <div className="lg:col-span-5 bg-[#F2EFE9] border border-[#E4DFD5] p-6 space-y-4">
                <div>
                  <h4 className="text-lg font-serif font-semibold text-[#1C1917]">
                    Danh mục chăm sóc hằng ngày
                  </h4>
                  <p className="text-xs text-[#57534E] mt-1">
                    Đánh dấu các đầu việc bạn đã hoàn thành hôm nay cho {breed.name}.
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {breed.careGuide.dailyChecklist.map((task, idx) => {
                    const taskKey = `${breed.id}:${idx}`;
                    const done = Boolean(checkedTasks[taskKey]);
                    return (
                      <li key={taskKey}>
                        <button
                          type="button"
                          onClick={() => onToggleTask(taskKey)}
                          className="w-full flex items-start gap-3 text-left p-2.5 bg-white/80 hover:bg-white border border-[#E4DFD5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                        >
                          {done ? (
                            <CheckSquare className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm leading-snug ${
                              done ? 'line-through text-[#78716C]' : 'text-[#292524]'
                            }`}
                          >
                            {task}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
