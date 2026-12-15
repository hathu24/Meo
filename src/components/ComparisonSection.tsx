import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { CAT_BREEDS, CatBreed } from '../data/catBreeds';
import { BreedMedia } from './BreedMedia';

interface ComparisonSectionProps {
  selectedIds: string[];
  onSelectBreedAt: (index: number, breedId: string) => void;
  onRemoveBreed: (breedId: string) => void;
  onInspectBreed: (breed: CatBreed) => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  selectedIds,
  onSelectBreedAt,
  onRemoveBreed,
  onInspectBreed,
}) => {
  const comparedBreeds = selectedIds
    .map((id) => CAT_BREEDS.find((b) => b.id === id))
    .filter((b): b is CatBreed => Boolean(b));

  const slots = [0, 1, 2];

  const rows: Array<{
    label: string;
    render: (breed: CatBreed) => React.ReactNode;
  }> = [
    {
      label: 'Nguồn gốc',
      render: (b) => b.origin,
    },
    {
      label: 'Nhóm lông',
      render: (b) => b.coatCategoryLabel,
    },
    {
      label: 'Cân nặng trưởng thành',
      render: (b) => <span className="font-mono tabular-nums">{b.weightRange}</span>,
    },
    {
      label: 'Tuổi thọ trung bình',
      render: (b) => <span className="font-mono tabular-nums">{b.lifespan}</span>,
    },
    {
      label: 'Độ khó chăm sóc',
      render: (b) => (
        <span className="font-medium text-[#1B4332]">{b.careDifficulty}</span>
      ),
    },
    {
      label: 'Mức độ quấn chủ',
      render: (b) => <span className="font-mono tabular-nums">{b.scores.affection}/5</span>,
    },
    {
      label: 'Nhu cầu vận động',
      render: (b) => <span className="font-mono tabular-nums">{b.scores.energy}/5</span>,
    },
    {
      label: 'Mức độ rụng lông',
      render: (b) => <span className="font-mono tabular-nums">{b.scores.shedding}/5</span>,
    },
    {
      label: 'Thân thiện trẻ nhỏ',
      render: (b) => <span className="font-mono tabular-nums">{b.scores.kidFriendly}/5</span>,
    },
    {
      label: 'Tần suất chải chuốt',
      render: (b) => b.careGuide.grooming.frequency,
    },
    {
      label: 'Không gian phù hợp',
      render: (b) => b.careGuide.environment.spaceFit,
    },
    {
      label: 'Lưu ý sức khỏe chính',
      render: (b) => b.careGuide.health.watchouts[0],
    },
  ];

  return (
    <section id="so-sanh" className="py-16 lg:py-20 border-t border-[#E4DFD5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs text-[#57534E] mb-2">Đối chiếu trực quan</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#1C1917] text-balance">
              So sánh đặc điểm và nhu cầu chăm sóc
            </h2>
            <p className="mt-3 text-[15px] text-[#57534E] leading-relaxed">
              Chọn tối đa 3 giống mèo để đối chiếu tuổi thọ, mức độ rụng lông, không gian sống và
              yêu cầu chăm sóc trước khi quyết định đón một người bạn mới.
            </p>
          </div>
        </div>

        {/* Breed selector bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {slots.map((slotIndex) => {
            const currentId = selectedIds[slotIndex] || '';
            const currentBreed = CAT_BREEDS.find((b) => b.id === currentId);
            return (
              <div
                key={slotIndex}
                className="bg-white border border-[#E4DFD5] p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`compare-select-${slotIndex}`}
                    className="text-xs font-medium text-[#57534E]"
                  >
                    Giống thứ {slotIndex + 1}
                  </label>
                  {currentBreed && selectedIds.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveBreed(currentBreed.id)}
                      className="text-xs text-[#78716C] hover:text-[#1C1917] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Bỏ chọn</span>
                    </button>
                  )}
                </div>

                <select
                  id={`compare-select-${slotIndex}`}
                  value={currentId}
                  onChange={(e) => onSelectBreedAt(slotIndex, e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F4] border border-[#D6CFC2] text-[#1C1917] focus:outline-none focus:border-[#1B4332]"
                >
                  <option value="">-- Chọn giống mèo --</option>
                  {CAT_BREEDS.map((breed) => (
                    <option key={breed.id} value={breed.id}>
                      {breed.name} ({breed.englishName})
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        {comparedBreeds.length > 0 ? (
          <div className="bg-white border border-[#E4DFD5] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#E4DFD5] bg-[#F7F4EE]">
                  <th className="p-4 sm:p-5 w-48 text-xs font-medium text-[#57534E] align-bottom">
                    Tiêu chí đối chiếu
                  </th>
                  {comparedBreeds.map((breed) => (
                    <th key={breed.id} className="p-4 sm:p-5 align-top border-l border-[#E4DFD5]">
                      <div className="space-y-3">
                        <div className="w-full max-w-[220px] border border-[#E4DFD5]">
                          <BreedMedia breed={breed} aspectClass="aspect-[4/3]" showPlateHeader={false} />
                        </div>
                        <div>
                          <div className="text-base font-serif font-semibold text-[#1C1917]">
                            {breed.name}
                          </div>
                          <button
                            type="button"
                            onClick={() => onInspectBreed(breed)}
                            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                          >
                            <span>Xem hồ sơ chăm sóc</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE5] text-sm">
                {rows.map((row) => (
                  <tr key={row.label} className="hover:bg-[#FAF8F4]/70">
                    <td className="p-4 sm:px-5 text-[#57534E] font-medium align-top">
                      {row.label}
                    </td>
                    {comparedBreeds.map((breed) => (
                      <td
                        key={`${breed.id}-${row.label}`}
                        className="p-4 sm:px-5 text-[#1C1917] border-l border-[#EFECE5] align-top leading-relaxed"
                      >
                        {row.render(breed)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white border border-[#E4DFD5] p-10 text-center text-sm text-[#57534E]">
            Vui lòng chọn ít nhất một giống mèo ở phía trên để bắt đầu bảng so sánh.
          </div>
        )}
      </div>
    </section>
  );
};
