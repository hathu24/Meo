import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  GitCompareArrows,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CAT_BREEDS, CatBreed, CoatCategory, HERO_IMAGE_URL } from './data/catBreeds';
import { BreedMedia } from './components/BreedMedia';
import { BreedDetailModal } from './components/BreedDetailModal';
import { ComparisonSection } from './components/ComparisonSection';
import { BreedFinderModal } from './components/BreedFinderModal';
import { GeneralCareGuide } from './components/GeneralCareGuide';

type FilterOption = 'all' | CoatCategory | 'saved';
type SortOption = 'catalog' | 'lifespan' | 'easy';

const STORAGE_FAVORITES_KEY = 'feline_atlas_favorites_v1';
const STORAGE_TASKS_KEY = 'feline_atlas_tasks_v1';

function parseLifespanMax(lifespan: string): number {
  const matches = lifespan.match(/\d+/g);
  if (!matches || matches.length === 0) return 0;
  return Number(matches[matches.length - 1]);
}

export default function App() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('catalog');
  const [selectedBreed, setSelectedBreed] = useState<CatBreed | null>(null);
  const [finderOpen, setFinderOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_TASKS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>([
    'british-shorthair',
    'persian',
    'scottish-fold',
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TASKS_KEY, JSON.stringify(checkedTasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedTasks]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleTask = (taskKey: string) => {
    setCheckedTasks((prev) => ({
      ...prev,
      [taskKey]: !prev[taskKey],
    }));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [prev[1], prev[2], id];
      }
      return [...prev, id];
    });
  };

  const handleSelectCompareAt = (index: number, breedId: string) => {
    setCompareIds((prev) => {
      const next = [...prev];
      if (!breedId) {
        next.splice(index, 1);
        return next;
      }
      const existingIdx = next.indexOf(breedId);
      if (existingIdx !== -1 && existingIdx !== index) {
        const temp = next[index];
        next[index] = breedId;
        if (temp) next[existingIdx] = temp;
        return next;
      }
      next[index] = breedId;
      return next.filter(Boolean);
    });
  };

  const handleRemoveCompare = (breedId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== breedId));
  };

  const filteredBreeds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = CAT_BREEDS.filter((breed) => {
      if (filter === 'saved' && !favorites.includes(breed.id)) return false;
      if (filter !== 'all' && filter !== 'saved' && breed.coatCategory !== filter) {
        return false;
      }
      if (!query) return true;
      return (
        breed.name.toLowerCase().includes(query) ||
        breed.englishName.toLowerCase().includes(query) ||
        breed.origin.toLowerCase().includes(query) ||
        breed.shortSummary.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'lifespan') {
      return [...list].sort((a, b) => parseLifespanMax(b.lifespan) - parseLifespanMax(a.lifespan));
    }
    if (sortBy === 'easy') {
      const difficultyRank: Record<CatBreed['careDifficulty'], number> = {
        Dễ: 1,
        'Trung bình': 2,
        'Cần tỉ mỉ': 3,
      };
      return [...list].sort(
        (a, b) => difficultyRank[a.careDifficulty] - difficultyRank[b.careDifficulty]
      );
    }
    return list;
  }, [filter, searchQuery, sortBy, favorites]);

  const filterTabs: Array<{ id: FilterOption; label: string }> = [
    { id: 'all', label: 'Tất cả giống' },
    { id: 'short', label: 'Lông ngắn' },
    { id: 'long', label: 'Lông dài' },
    { id: 'hairless', label: 'Không lông' },
    { id: 'domestic', label: 'Mèo bản địa' },
    { id: 'saved', label: `Đã lưu (${favorites.length})` },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      {/* Top Bar: Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#tong-quan"
            className="text-xl font-serif font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            Bách Khoa Mèo
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#tong-quan"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tổng quan
            </a>
            <a
              href="#bo-suu-tap"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Các giống mèo
            </a>
            <a
              href="#so-sanh"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              So sánh
            </a>
            <a
              href="#cam-nang"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cẩm nang
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <button
            type="button"
            onClick={() => setFinderOpen(true)}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143527] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Tìm giống hợp bạn
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Exhibition Marquee */}
        <section id="tong-quan" className="pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Editorial Intro */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
                <div className="space-y-5">
                  <p className="text-xs text-[#57534E] font-mono tracking-wide">
                    Tư liệu các giống mèo · Hình ảnh &amp; Quy trình chăm sóc
                  </p>
                  <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-serif font-semibold text-[#1C1917] leading-[1.12] tracking-tight text-balance">
                    Nghệ thuật thấu hiểu và chăm sóc các loài mèo
                  </h1>
                  <p className="text-base text-[#44403C] leading-relaxed max-w-xl">
                    Khám phá đặc điểm hình thái, tính cách tự nhiên và chế độ dinh dưỡng, chải
                    chuốt, phòng bệnh chuyên biệt cho 9 giống mèo được yêu thích nhất tại Việt Nam
                    và trên thế giới.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#bo-suu-tap"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143527] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Khám phá bộ sưu tập</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setFinderOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#1C1917] bg-white border border-[#D6CFC2] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Gợi ý theo lối sống</span>
                  </button>
                </div>
              </div>

              {/* Right Stretched Focal Media */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 border border-[#DED8CC] bg-white p-2.5 flex flex-col">
                  <div className="relative flex-1 min-h-[280px] lg:min-h-[380px] bg-[#EFECE5] overflow-hidden">
                    {!heroImgError ? (
                      <img
                        src={HERO_IMAGE_URL}
                        alt="Mèo Anh Lông Ngắn màu xám xanh ngồi thư thái bên ghế bành vải lanh dưới ánh sáng tự nhiên"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="w-full h-full object-cover lg:absolute lg:inset-0"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[#EFECE5]">
                        <p className="font-serif italic text-[#57534E]">
                          Chân dung Mèo Anh Lông Ngắn trong ánh sáng buổi sớm
                        </p>
                      </div>
                    )}
                  </div>
                  <p className="pt-2.5 text-xs font-serif italic text-[#57534E]">
                    Ấn bản lưu trữ — Mèo Anh Lông Ngắn (British Shorthair) với bộ lông nhung dày và
                    tính cách điềm đạm.
                  </p>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Factual Strip below Hero */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#E4DFD5] bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E4DFD5]">
              <div className="p-5 sm:p-6">
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tabular-nums">
                  09
                </div>
                <div className="mt-1 text-xs text-[#57534E]">Giống mèo tiêu biểu</div>
              </div>
              <div className="p-5 sm:p-6 border-l border-[#E4DFD5] lg:border-l-0">
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tabular-nums">
                  04
                </div>
                <div className="mt-1 text-xs text-[#57534E]">Nhóm cấu trúc bộ lông</div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tabular-nums">
                  36
                </div>
                <div className="mt-1 text-xs text-[#57534E]">Hướng dẫn chăm sóc chuyên biệt</div>
              </div>
              <div className="p-5 sm:p-6 border-l border-[#E4DFD5] lg:border-l-0">
                <div className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tabular-nums">
                  12–20 năm
                </div>
                <div className="mt-1 text-xs text-[#57534E]">Biên độ tuổi thọ trung bình</div>
              </div>
            </div>
          </div>
        </section>

        {/* Breed Encyclopedia Catalog */}
        <section id="bo-suu-tap" className="py-14 lg:py-20 border-t border-[#E4DFD5]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-xs text-[#57534E] mb-2">Danh mục phân loại</p>
                <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#1C1917] text-balance">
                  Các giống mèo phổ biến &amp; Hướng dẫn chăm sóc
                </h2>
              </div>
              <p className="text-sm text-[#57534E] tabular-nums">
                Hiển thị {filteredBreeds.length} / {CAT_BREEDS.length} giống mèo
              </p>
            </div>

            {/* Interactive Filter & Search Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E4DFD5]">
              {/* Segmented Filter Tabs */}
              <div
                role="tablist"
                aria-label="Lọc theo nhóm giống mèo"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E4DFD5]"
              >
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                      filter === tab.id
                        ? 'bg-white text-[#1B4332] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative min-w-[240px]">
                  <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên giống, nguồn gốc..."
                    aria-label="Tìm kiếm giống mèo"
                    className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[#D6CFC2] text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1B4332]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 bg-white border border-[#D6CFC2] px-3 py-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#57534E] shrink-0" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sắp xếp danh sách giống mèo"
                    className="text-sm bg-transparent text-[#1C1917] focus:outline-none cursor-pointer"
                  >
                    <option value="catalog">Thứ tự mặc định</option>
                    <option value="lifespan">Tuổi thọ cao nhất</option>
                    <option value="easy">Dễ chăm sóc nhất</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Breed Grid */}
            {filteredBreeds.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredBreeds.map((breed) => {
                  const isFav = favorites.includes(breed.id);
                  const isCompared = compareIds.includes(breed.id);

                  return (
                    <article
                      key={breed.id}
                      className="group bg-white border border-[#E4DFD5] flex flex-col justify-between transition-colors hover:border-[#C7BFB0]"
                    >
                      <div>
                        {/* Card Visual */}
                        <button
                          type="button"
                          onClick={() => setSelectedBreed(breed)}
                          className="w-full text-left block p-2 border-b border-[#EFECE5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                          aria-label={`Xem chi tiết ${breed.name}`}
                        >
                          <BreedMedia breed={breed} aspectClass="aspect-[4/3]" />
                        </button>

                        {/* Card Content */}
                        <div className="p-6 space-y-4">
                          {/* Clean Unboxed Metadata */}
                          <div className="flex items-center gap-2 text-xs text-[#57534E] truncate">
                            <span className="font-mono tabular-nums shrink-0">
                              {breed.catalogCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{breed.origin}</span>
                            <span aria-hidden="true">·</span>
                            <span className="shrink-0">{breed.coatCategoryLabel}</span>
                          </div>

                          <div>
                            <h3 className="text-2xl font-serif font-semibold text-[#1C1917] leading-snug">
                              <button
                                type="button"
                                onClick={() => setSelectedBreed(breed)}
                                className="text-left hover:text-[#1B4332] transition-colors cursor-pointer"
                              >
                                {breed.name}
                              </button>
                            </h3>
                            <p className="mt-2 text-sm text-[#44403C] leading-relaxed line-clamp-3">
                              {breed.shortSummary}
                            </p>
                          </div>

                          {/* Tabular Metric Rows */}
                          <dl className="pt-3 border-t border-[#EFECE5] space-y-2 text-xs">
                            <div className="flex justify-between gap-4">
                              <dt className="text-[#57534E]">Tuổi thọ</dt>
                              <dd className="font-mono text-[#1C1917] tabular-nums">
                                {breed.lifespan}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                              <dt className="text-[#57534E]">Cân nặng</dt>
                              <dd className="font-mono text-[#1C1917] tabular-nums">
                                {breed.weightRange}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                              <dt className="text-[#57534E]">Chải chuốt</dt>
                              <dd className="text-[#1C1917] font-medium text-right">
                                {breed.careGuide.grooming.frequency}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="px-6 py-4 border-t border-[#EFECE5] bg-[#FAF8F4]/60 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedBreed(breed)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                        >
                          <span>Đặc điểm &amp; Chăm sóc</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleCompare(breed.id)}
                            title={isCompared ? 'Bỏ khỏi bảng so sánh' : 'Thêm vào bảng so sánh'}
                            aria-label={
                              isCompared ? `Bỏ so sánh ${breed.name}` : `So sánh ${breed.name}`
                            }
                            className={`p-2 border transition-colors cursor-pointer ${
                              isCompared
                                ? 'bg-[#1B4332] text-white border-[#1B4332]'
                                : 'bg-white text-[#57534E] border-[#D6CFC2] hover:text-[#1C1917]'
                            }`}
                          >
                            <GitCompareArrows className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleFavorite(breed.id)}
                            title={isFav ? 'Bỏ lưu giống mèo' : 'Lưu giống mèo'}
                            aria-label={isFav ? `Bỏ lưu ${breed.name}` : `Lưu ${breed.name}`}
                            className={`p-2 border transition-colors cursor-pointer ${
                              isFav
                                ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                : 'bg-white text-[#57534E] border-[#D6CFC2] hover:text-[#1C1917]'
                            }`}
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-[#E4DFD5] p-12 text-center space-y-4">
                <p className="text-base font-serif text-[#1C1917]">
                  Không tìm thấy giống mèo nào phù hợp với tiêu chí hiện tại.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143527] transition-colors cursor-pointer"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Interactive Side-by-Side Comparison */}
        <ComparisonSection
          selectedIds={compareIds}
          onSelectBreedAt={handleSelectCompareAt}
          onRemoveBreed={handleRemoveCompare}
          onInspectBreed={(breed) => setSelectedBreed(breed)}
        />

        {/* Editorial 4-Chapter General Care Guide */}
        <GeneralCareGuide />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DFD5] bg-[#F2EFE9]">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-serif font-semibold text-sm text-[#1C1917]">
              Bách Khoa Thư Loài Mèo
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Tài liệu tham khảo đặc điểm &amp; chăm sóc mèo nhà</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#tong-quan" className="hover:text-[#1C1917] transition-colors">
              Đầu trang
            </a>
            <a href="#bo-suu-tap" className="hover:text-[#1C1917] transition-colors">
              Bộ sưu tập
            </a>
            <a href="#so-sanh" className="hover:text-[#1C1917] transition-colors">
              So sánh
            </a>
            <a href="#cam-nang" className="hover:text-[#1C1917] transition-colors">
              Cẩm nang
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <BreedDetailModal
        breed={selectedBreed}
        onClose={() => setSelectedBreed(null)}
        isFavorite={selectedBreed ? favorites.includes(selectedBreed.id) : false}
        onToggleFavorite={toggleFavorite}
        isCompared={selectedBreed ? compareIds.includes(selectedBreed.id) : false}
        onToggleCompare={toggleCompare}
        checkedTasks={checkedTasks}
        onToggleTask={toggleTask}
      />

      <BreedFinderModal
        isOpen={finderOpen}
        onClose={() => setFinderOpen(false)}
        onSelectBreed={(breed) => setSelectedBreed(breed)}
      />
    </div>
  );
}
