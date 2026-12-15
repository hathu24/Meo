import React from 'react';

const CARE_CHAPTERS = [
  {
    index: '01.',
    title: 'Lịch tiêm phòng & tẩy giun chuẩn thú y',
    subtitle: 'Phòng ngừa các bệnh truyền nhiễm nguy hiểm từ giai đoạn mèo con',
    points: [
      'Mũi 1 (vắc-xin 4 bệnh: giảm bạch cầu, viêm mũi khí quản, calicivirus, chlamydia) tiêm khi mèo đủ 8 tuần tuổi.',
      'Nhắc lại mũi 2 và mũi 3 cách nhau 3 – 4 tuần; tiêm phòng dại khi mèo đạt từ 12 – 16 tuần tuổi.',
      'Tẩy giun định kỳ 1 tháng/lần cho mèo dưới 6 tháng tuổi và 3 tháng/lần với mèo trưởng thành.'
    ],
  },
  {
    index: '02.',
    title: 'Nguyên tắc dinh dưỡng & cấp nước hằng ngày',
    subtitle: 'Cân bằng giữa thức ăn khô, thức ăn ướt và nguồn nước sạch',
    points: [
      'Mèo là loài ăn thịt bắt buộc (obligate carnivore), cần Taurine thiết yếu từ thịt và cá để bảo vệ tim và thị lực.',
      'Kết hợp tối thiểu 1 bữa thức ăn ướt (pate) mỗi ngày giúp giảm nguy cơ sỏi thận và viêm đường tiết niệu.',
      'Tuyệt đối tránh hành, tỏi, sô-cô-la, nho, sữa bò chứa lactose và thức ăn mặn có gia vị của người.'
    ],
  },
  {
    index: '03.',
    title: 'Đọc hiểu ngôn ngữ cơ thể & tâm lý mèo',
    subtitle: 'Nhận biết tín hiệu thư giãn hay căng thẳng qua tai, mắt và đuôi',
    points: [
      'Chớp mắt chậm là dấu hiệu tin tưởng và thể hiện tình cảm sâu sắc nhất của loài mèo.',
      'Đuôi dựng thẳng, đầu đuôi hơi cong hình dấu hỏi cho thấy mèo đang vui vẻ và sẵn sàng chào đón bạn.',
      'Tai ép sát ra sau, đồng tử giãn rộng và đuôi quất mạnh sang hai bên cảnh báo mèo đang sợ hãi hoặc khó chịu.'
    ],
  },
  {
    index: '04.',
    title: 'Chuẩn bị không gian sống an toàn trong nhà',
    subtitle: 'Thiết lập môi trường giảm stress và hạn chế tai nạn sinh hoạt',
    points: [
      'Lắp lưới bảo vệ ở ban công và cửa sổ tầng cao; luôn tuân thủ quy tắc số khay cát bằng số mèo cộng thêm 1.',
      'Đặt bát nước cách xa bát thức ăn và khay vệ sinh để kích thích bản năng uống nước tự nhiên của mèo.',
      'Trồng cỏ mèo hoặc đặt trụ cào móng bằng dây thừng sisal ở gần khu vực mèo hay đi qua.'
    ],
  },
];

export const GeneralCareGuide: React.FC = () => {
  return (
    <section id="cam-nang" className="py-16 lg:py-24 border-t border-[#E4DFD5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left sticky editorial intro */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs text-[#57534E]">Kiến thức nền tảng</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#1C1917] leading-tight text-balance">
              Cẩm nang chăm sóc mèo khoa học
            </h2>
            <p className="text-[15px] text-[#57534E] leading-relaxed">
              Dù bạn nuôi giống mèo quý tộc lông dài hay mèo ta bản địa, bốn nguyên tắc cốt lõi
              dưới đây giúp duy trì tuổi thọ khỏe mạnh và đời sống tinh thần cân bằng cho mèo.
            </p>
            <div className="pt-4 border-t border-[#E4DFD5] text-xs text-[#57534E] leading-relaxed">
              Lưu ý: Khi mèo bỏ ăn trên 24 giờ, đi tiểu ra máu hoặc lờ đờ bất thường, cần đưa tới
              cơ sở thú y kiểm tra ngay lập tức.
            </div>
          </div>

          {/* Right 2x2 editorial chapters */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {CARE_CHAPTERS.map((chapter) => (
              <article
                key={chapter.index}
                className="bg-white border border-[#E4DFD5] p-6 sm:p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2">
                  <span className="text-sm font-mono text-[#1B4332] font-medium block">
                    {chapter.index}
                  </span>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] leading-snug">
                    {chapter.title}
                  </h3>
                  <p className="text-xs text-[#57534E]">{chapter.subtitle}</p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[#EFECE5] text-sm text-[#44403C] leading-relaxed list-disc pl-4">
                  {chapter.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
