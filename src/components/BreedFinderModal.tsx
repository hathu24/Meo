import React, { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import { CAT_BREEDS, CatBreed } from '../data/catBreeds';
import { BreedMedia } from './BreedMedia';

interface BreedFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBreed: (breed: CatBreed) => void;
}

interface FinderAnswers {
  space: 'apartment' | 'spacious';
  groomingTime: 'low' | 'high';
  quietness: 'quiet' | 'lively';
  experience: 'beginner' | 'experienced';
}

const DEFAULT_ANSWERS: FinderAnswers = {
  space: 'apartment',
  groomingTime: 'low',
  quietness: 'quiet',
  experience: 'beginner',
};

export const BreedFinderModal: React.FC<BreedFinderModalProps> = ({
  isOpen,
  onClose,
  onSelectBreed,
}) => {
  const [answers, setAnswers] = useState<FinderAnswers>(DEFAULT_ANSWERS);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rankedBreeds = [...CAT_BREEDS]
    .map((breed) => {
      let score = 0;
      const reasons: string[] = [];

      if (answers.space === 'apartment') {
        if (breed.scores.energy <= 3) {
          score += 3;
          reasons.push('Phù hợp không gian căn hộ yên tĩnh');
        }
      } else {
        if (breed.scores.energy >= 3) {
          score += 3;
          reasons.push('Thích hợp nhà rộng rãi có góc vận động');
        } else {
          score += 1;
        }
      }

      if (answers.groomingTime === 'low') {
        if (breed.scores.grooming <= 2) {
          score += 3;
          reasons.push('Chải chuốt nhanh gọn, không tốn nhiều thời gian');
        }
      } else {
        if (breed.scores.grooming >= 3) {
          score += 2;
          reasons.push('Xứng đáng cho người thích chăm chút bộ lông');
        } else {
          score += 2;
        }
      }

      if (answers.quietness === 'quiet') {
        if (breed.scores.vocalization <= 2) {
          score += 2;
          reasons.push('Hiếm khi kêu ồn ào');
        }
      } else {
        if (breed.scores.vocalization >= 3 || breed.scores.energy >= 4) {
          score += 2;
          reasons.push('Hoạt bát, thích tương tác cùng chủ');
        }
      }

      if (answers.experience === 'beginner') {
        if (breed.beginnerFriendly) {
          score += 3;
          reasons.push('Dễ làm quen cho người nuôi lần đầu');
        }
      } else {
        score += 2;
      }

      return { breed, score, reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="finder-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] border border-[#DED8CC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4DFD5] bg-[#FAF8F4]">
          <div>
            <p className="text-xs text-[#57534E]">Gợi ý tương thích lối sống</p>
            <h2 id="finder-modal-title" className="text-xl font-serif font-semibold text-[#1C1917]">
              Tìm giống mèo phù hợp với bạn
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng công cụ tìm giống mèo"
            className="p-2 text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFECE5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {!showResults ? (
            <>
              <div className="space-y-6">
                {/* Q1 */}
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    01. Không gian sống hiện tại của bạn như thế nào?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, space: 'apartment' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.space === 'apartment'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Căn hộ hoặc phòng vừa</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Ưu tiên giống điềm đạm, ít chạy nhảy quá mức
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, space: 'spacious' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.space === 'spacious'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Nhà rộng hoặc có kệ leo cao</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Thoải mái nuôi giống năng động, thích khám phá
                      </div>
                    </button>
                  </div>
                </div>

                {/* Q2 */}
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    02. Quỹ thời gian bạn có thể dành cho việc chải lông &amp; vệ sinh?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, groomingTime: 'low' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.groomingTime === 'low'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Ít thời gian (1–2 lần/tuần)</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Phù hợp mèo lông ngắn hoặc ít rụng lông
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, groomingTime: 'high' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.groomingTime === 'high'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Có thể chăm chút mỗi ngày</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Sẵn sàng chải lông dài hoặc lau da định kỳ
                      </div>
                    </button>
                  </div>
                </div>

                {/* Q3 */}
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    03. Bạn thích một chú mèo có tính cách như thế nào?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, quietness: 'quiet' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.quietness === 'quiet'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Êm ái, ít kêu, thư thái</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Thích hợp khi làm việc tại nhà cần sự yên tĩnh
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, quietness: 'lively' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.quietness === 'lively'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Linh hoạt, thích tương tác nhiều</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Thích chơi đùa, trò chuyện và bám theo chủ nhân
                      </div>
                    </button>
                  </div>
                </div>

                {/* Q4 */}
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    04. Kinh nghiệm nuôi mèo trước đây của bạn?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, experience: 'beginner' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.experience === 'beginner'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Lần đầu nuôi mèo</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Cần giống khỏe mạnh, dễ thích nghi, ít bệnh vặt
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, experience: 'experienced' }))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        answers.experience === 'experienced'
                          ? 'bg-white border-[#1B4332] text-[#1C1917]'
                          : 'bg-[#F2EFE9] border-[#E4DFD5] text-[#57534E] hover:bg-white'
                      }`}
                    >
                      <div className="text-sm font-medium text-[#1C1917]">Đã có kinh nghiệm</div>
                      <div className="text-xs text-[#57534E] mt-1">
                        Sẵn sàng chăm sóc các giống đặc thù hơn
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-[#E4DFD5]">
                <button
                  type="button"
                  onClick={() => setShowResults(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143527] transition-colors cursor-pointer"
                >
                  <span>Xem gợi ý phù hợp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-[#57534E]">
                  Ba giống mèo phù hợp nhất với điều kiện sinh hoạt bạn vừa chọn:
                </p>
                <button
                  type="button"
                  onClick={() => setShowResults(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Chọn lại</span>
                </button>
              </div>

              <div className="space-y-4">
                {rankedBreeds.map(({ breed, reasons }, index) => (
                  <div
                    key={breed.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-5 bg-white border border-[#E4DFD5] p-4 items-center"
                  >
                    <div className="sm:col-span-4 border border-[#EFECE5]">
                      <BreedMedia breed={breed} aspectClass="aspect-[4/3]" showPlateHeader={false} />
                    </div>
                    <div className="sm:col-span-8 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                        <span>Gợi ý số {index + 1} · {breed.coatCategoryLabel}</span>
                        <span className="font-mono text-[#1B4332]">{breed.careDifficulty}</span>
                      </div>
                      <h3 className="text-xl font-serif font-semibold text-[#1C1917]">
                        {breed.name}
                      </h3>
                      <p className="text-sm text-[#44403C] leading-relaxed">{breed.shortSummary}</p>
                      {reasons.length > 0 && (
                        <p className="text-xs text-[#57534E]">
                          Lý do phù hợp: {reasons.join(' · ')}.
                        </p>
                      )}
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectBreed(breed);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline cursor-pointer"
                        >
                          <span>Đọc hướng dẫn chăm sóc chi tiết</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
