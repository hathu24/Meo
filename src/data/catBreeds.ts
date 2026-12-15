export type CoatCategory = 'short' | 'long' | 'hairless' | 'domestic';

export interface TraitScore {
  affection: number; // 1-5: Mức độ quấn chủ
  energy: number; // 1-5: Nhu cầu vận động
  shedding: number; // 1-5: Độ rụng lông
  grooming: number; // 1-5: Công sức chải chuốt
  vocalization: number; // 1-5: Mức độ kêu
  kidFriendly: number; // 1-5: Thân thiện trẻ nhỏ
}

export interface CareGuide {
  nutrition: {
    summary: string;
    details: string[];
    dailyMeals: string;
  };
  grooming: {
    summary: string;
    details: string[];
    frequency: string;
  };
  environment: {
    summary: string;
    details: string[];
    spaceFit: string;
  };
  health: {
    summary: string;
    watchouts: string[];
    checkupNote: string;
  };
  dailyChecklist: string[];
}

export interface CatBreed {
  id: string;
  catalogCode: string;
  name: string;
  englishName: string;
  origin: string;
  coatCategory: CoatCategory;
  coatCategoryLabel: string;
  weightRange: string;
  lifespan: string;
  eyeColors: string;
  coatColors: string[];
  colorSwatches: string[];
  imageUrl?: string;
  plateVariant: 'british' | 'persian' | 'scottish' | 'maine' | 'siamese' | 'ragdoll' | 'bengal' | 'sphynx' | 'tabby-vn';
  shortSummary: string;
  historyAndOrigin: string;
  physicalTraits: string[];
  temperamentTraits: string[];
  scores: TraitScore;
  careDifficulty: 'Dễ' | 'Trung bình' | 'Cần tỉ mỉ';
  beginnerFriendly: boolean;
  careGuide: CareGuide;
  figureCaption: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_feline_atlas_1797320444758.jpg';

export const CAT_BREEDS: CatBreed[] = [
  {
    id: 'british-shorthair',
    catalogCode: 'M-01',
    name: 'Mèo Anh Lông Ngắn',
    englishName: 'British Shorthair',
    origin: 'Vương quốc Anh',
    coatCategory: 'short',
    coatCategoryLabel: 'Lông ngắn',
    weightRange: '4.0 – 8.0 kg',
    lifespan: '14 – 20 năm',
    eyeColors: 'Vàng đồng, hổ phách, xanh lục',
    coatColors: ['Xám xanh (Blue)', 'Bạc vân (Silver Tabby)', 'Vàng kem', 'Nhị thể'],
    colorSwatches: ['#6B7280', '#9CA3AF', '#D6C7B2', '#292524'],
    imageUrl: '/src/assets/images/breed_british_shorthair_1797320444082.jpg',
    plateVariant: 'british',
    shortSummary:
      'Thân hình tròn trịa, bộ lông dày mịn như nhung và tính cách điềm đạm, rất phù hợp với cuộc sống căn hộ yên tĩnh.',
    historyAndOrigin:
      'Là một trong những giống mèo cổ xưa nhất nước Anh, tổ tiên của chúng theo quân đội La Mã đặt chân tới đảo Anh từ thế kỷ thứ nhất và được nhân giống chọn lọc vào cuối thế kỷ 19.',
    physicalTraits: [
      'Đầu tròn to, má phúng phính đặc trưng ở mèo trưởng thành',
      'Bộ lông kép cực kỳ dày, đứng thẳng và mềm mịn như thảm nhung',
      'Khung xương chắc khỏe, ngực rộng, chân ngắn vừa và bàn chân tròn',
      'Đôi mắt to tròn màu vàng đồng hoặc hổ phách rực rỡ'
    ],
    temperamentTraits: [
      'Điềm tĩnh, ít khi kêu lớn hay phá phách đồ đạc',
      'Gắn bó với chủ nhưng vẫn giữ sự độc lập, không đòi hỏi bế ẵm liên tục',
      'Hòa đồng với trẻ nhỏ và các thú cưng khác nếu được làm quen sớm'
    ],
    scores: {
      affection: 4,
      energy: 2,
      shedding: 3,
      grooming: 2,
      vocalization: 1,
      kidFriendly: 5
    },
    careDifficulty: 'Dễ',
    beginnerFriendly: true,
    figureCaption: 'Hình 1 — Cá thể Mèo Anh Lông Ngắn màu xám xanh (British Blue) với cặp mắt đồng đặc trưng.',
    careGuide: {
      nutrition: {
        summary: 'Dễ tăng cân do cơ địa ít vận động, cần kiểm soát lượng tinh bột và calo.',
        dailyMeals: '2 – 3 bữa/ngày theo định lượng cân nặng',
        details: [
          'Ưu tiên hạt giàu đạm động vật (trên 35%) kết hợp pate ướt để bổ sung nước.',
          'Hạn chế thức ăn vặt nhiều chất béo; dùng bát ăn chậm nếu mèo có thói quen ăn nhanh.',
          'Đặt bát nước sạch hoặc đài phun nước ở nơi yên tĩnh để phòng sỏi thận.'
        ]
      },
      grooming: {
        summary: 'Lông ngắn nhưng lớp lông lót dày, rụng nhiều vào mùa thay lông.',
        frequency: 'Chải lông 2 – 3 lần/tuần',
        details: [
          'Dùng lược cao su hoặc lược răng thưa chải xuôi chiều lông để loại bỏ lông chết.',
          'Vệ sinh khóe mắt và vành tai bằng bông ẩm ấm mỗi tuần một lần.',
          'Tắm 1 – 2 tháng/lần bằng sữa tắm dịu nhẹ và sấy khô hoàn toàn lớp lông lót.'
        ]
      },
      environment: {
        summary: 'Thích nghi hoàn hảo với căn hộ chung cư, không cần không gian quá rộng.',
        spaceFit: 'Căn hộ nhỏ đến vừa',
        details: [
          'Chuẩn bị trụ cào móng bằng dây thừng sisal và cây leo mèo tầm thấp chắc chắn.',
          'Dành 15 – 20 phút buổi tối chơi cần câu lông vũ để duy trì cân nặng lý tưởng.',
          'Tránh đặt khay cát gần khu vực ăn uống hoặc nơi có tiếng máy giặt ồn.'
        ]
      },
      health: {
        summary: 'Thể trạng bền bỉ nhưng cần theo dõi tim mạch và cân nặng định kỳ.',
        checkupNote: 'Khám tổng quát 6 – 12 tháng/lần',
        watchouts: [
          'Bệnh cơ tim phì đại (HCM) — nên siêu âm tim định kỳ từ 2 tuổi.',
          'Béo phì gây áp lực lên khớp hông và cột sống nếu lười vận động.',
          'Bệnh thận đa nang (PKD) ở một số dòng lai tạo trước đây.'
        ]
      },
      dailyChecklist: [
        'Cấp nước sạch mới và dọn khay vệ sinh 2 lần mỗi ngày',
        'Chia khẩu phần ăn đúng gram theo cân nặng lý tưởng',
        'Dành ít nhất 15 phút vận động nhẹ bằng đồ chơi tương tác',
        'Kiểm tra khóe mắt và bàn chân sau khi đi vệ sinh'
      ]
    }
  },
  {
    id: 'persian',
    catalogCode: 'M-02',
    name: 'Mèo Ba Tư',
    englishName: 'Persian',
    origin: 'Iran (Ba Tư cổ đại)',
    coatCategory: 'long',
    coatCategoryLabel: 'Lông dài',
    weightRange: '3.5 – 6.5 kg',
    lifespan: '12 – 17 năm',
    eyeColors: 'Hổ phách, xanh dương, hai màu',
    coatColors: ['Trắng tuyết', 'Vàng kem', 'Khói bạc', 'Tam thể'],
    colorSwatches: ['#F5F5F4', '#E7D8C9', '#A8A29E', '#D97706'],
    imageUrl: '/src/assets/images/breed_persian_1797320444245.jpg',
    plateVariant: 'persian',
    shortSummary:
      'Vẻ đẹp quý tộc với bộ lông dài bồng bềnh, khuôn mặt tẹt biểu cảm và phong thái thư thái nhẹ nhàng.',
    historyAndOrigin:
      'Được đưa từ vùng Ba Tư (Iran ngày nay) sang châu Âu từ thế kỷ 17, Mèo Ba Tư nhanh chóng trở thành biểu tượng trong các gia đình quý tộc nhờ bộ lông lộng lẫy và tính khí dịu dàng.',
    physicalTraits: [
      'Khuôn mặt tròn bầu bĩnh, mũi ngắn tẹt (hoặc mũi cao nhẹ ở dòng mặt búp bê)',
      'Bộ lông dài hai lớp phủ kín thân, tạo bờm dày quanh cổ và đuôi xù',
      'Tai nhỏ hơi tròn, mọc thấp ở hai bên đầu',
      'Mắt to tròn biểu cảm, thường có tuyến lệ dễ chảy nước'
    ],
    temperamentTraits: [
      'Rất hiền lành, thích nằm thư giãn trên sofa hoặc bệ cửa sổ đầy nắng',
      'Giọng kêu nhỏ nhẹ như tiếng chim hót, ưa môi trường sống yên bình',
      'Không thích sự ồn ào đột ngột hoặc bị trẻ nhỏ trêu chọc mạnh'
    ],
    scores: {
      affection: 4,
      energy: 1,
      shedding: 5,
      grooming: 5,
      vocalization: 1,
      kidFriendly: 3
    },
    careDifficulty: 'Cần tỉ mỉ',
    beginnerFriendly: false,
    figureCaption: 'Hình 2 — Mèo Ba Tư trắng lông dài với cấu trúc mặt tròn và đôi mắt vàng hổ phách.',
    careGuide: {
      nutrition: {
        summary: 'Cần thức ăn hỗ trợ đào thải búi lông và hạt thiết kế phù hợp cấu trúc hàm ngắn.',
        dailyMeals: '2 – 3 bữa nhỏ/ngày',
        details: [
          'Chọn hạt hình quả hạnh hoặc kích thước vừa để mèo mặt tẹt dễ ngoạm nhai.',
          'Bổ sung gel tiêu búi lông (hairball control) hoặc cỏ mèo tươi 2 lần/tuần.',
          'Ưu tiên thực phẩm giàu Omega-3, Omega-6 giúp lông bóng mượt và giảm xơ rối.'
        ]
      },
      grooming: {
        summary: 'Đòi hỏi chăm sóc lông và vệ sinh vùng mắt hằng ngày để tránh bết rối và ố lệ.',
        frequency: 'Chải lông và lau mắt mỗi ngày',
        details: [
          'Chải kỹ từng lớp lông bằng lược kim loại răng rộng từ 10 – 15 phút mỗi ngày.',
          'Lau sạch vết nước mắt dưới khóe mắt bằng gạc mềm và dung dịch chuyên dụng.',
          'Tỉa gọn lông vùng hậu môn và kẽ chân; tắm định kỳ 3 – 4 tuần/lần và sấy khô kỹ.'
        ]
      },
      environment: {
        summary: 'Cần sống hoàn toàn trong nhà, thoáng mát và ít bụi bẩn.',
        spaceFit: 'Trong nhà có điều hòa hoặc thoáng khí',
        details: [
          'Giữ nhiệt độ phòng ổn định 22 – 26°C vì mèo Ba Tư dễ sốc nhiệt và khó thở khi trời nóng.',
          'Sử dụng khay cát thành thấp và loại cát ít bụi để bảo vệ mắt và đường hô hấp.',
          'Bố trí đệm nằm thấp êm ái thay vì các tháp leo quá cao.'
        ]
      },
      health: {
        summary: 'Cần tầm soát sớm bệnh thận di truyền và theo dõi hô hấp do cấu trúc mũi ngắn.',
        checkupNote: 'Siêu âm thận và kiểm tra mắt mỗi năm',
        watchouts: [
          'Hội chứng đường thở đầu ngắn (Brachycephalic) gây thở khò khè khi nóng hoặc căng thẳng.',
          'Bệnh thận đa nang (PKD) — nên chọn mèo bố mẹ đã xét nghiệm âm tính.',
          'Viêm kết mạc hoặc tắc tuyến lệ nếu không vệ sinh khóe mắt đều đặn.'
        ]
      },
      dailyChecklist: [
        'Lau sạch vùng khóe mắt và nếp gấp mũi bằng khăn ẩm sạch',
        'Chải gỡ rối lông vùng nách, bụng và cổ',
        'Kiểm tra hơi thở và thân nhiệt trong những ngày nắng nóng',
        'Đảm bảo bát ăn nông, rộng vành để mèo không bị cọ râu khi ăn'
      ]
    }
  },
  {
    id: 'scottish-fold',
    catalogCode: 'M-03',
    name: 'Mèo Tai Cụp Scotland',
    englishName: 'Scottish Fold',
    origin: 'Scotland',
    coatCategory: 'short',
    coatCategoryLabel: 'Lông ngắn',
    weightRange: '3.0 – 6.0 kg',
    lifespan: '12 – 15 năm',
    eyeColors: 'Vàng đồng, xanh lá, hổ phách',
    coatColors: ['Trắng bạc vằn', 'Xám xanh', 'Kem nhạt', 'Vàng trắng'],
    colorSwatches: ['#D6D3D1', '#A8A29E', '#E6CCB2', '#78716C'],
    imageUrl: '/src/assets/images/breed_scottish_fold_1797320445484.jpg',
    plateVariant: 'scottish',
    shortSummary:
      'Đôi tai cụp hướng về phía trước tạo dáng vẻ như chim cú cùng bản tính ngọt ngào, thích quấn quýt bên người.',
    historyAndOrigin:
      'Xuất hiện lần đầu năm 1961 tại một trang trại ở Perthshire, Scotland với cá thể mèo cái tên Susie mang đột biến gen tự nhiên làm sụn tai gập xuống.',
    physicalTraits: [
      'Tai gập sát về phía trước và hướng xuống dưới (độ cụp khác nhau tùy cá thể)',
      'Đầu tròn như quả bóng, cổ ngắn, đôi mắt to tròn biểu cảm',
      'Thân hình cân đối vừa phải, thường có dáng ngồi duỗi chân sau kiểu "Đức Phật"',
      'Có cả biến thể lông ngắn dày và lông dài (Scottish Straight / Highland Fold)'
    ],
    temperamentTraits: [
      'Rất quấn chủ, thường đi theo các thành viên trong nhà từ phòng này sang phòng khác',
      'Thân thiện, dễ gần và thích các trò chơi nhẹ nhàng cùng gia đình',
      'Ít bị stress khi có khách ghé thăm nếu được nuôi dạy trong môi trường ấm áp'
    ],
    scores: {
      affection: 5,
      energy: 3,
      shedding: 3,
      grooming: 2,
      vocalization: 2,
      kidFriendly: 5
    },
    careDifficulty: 'Trung bình',
    beginnerFriendly: true,
    figureCaption: 'Hình 3 — Mèo Tai Cụp Scotland với đôi tai gập đặc trưng và mắt tròn biểu cảm.',
    careGuide: {
      nutrition: {
        summary: 'Cần bổ sung dưỡng chất hỗ trợ sụn khớp bên cạnh khẩu phần cân bằng.',
        dailyMeals: '2 – 3 bữa/ngày',
        details: [
          'Bổ sung thực phẩm giàu Glucosamine, Chondroitin và Omega-3 theo tư vấn thú y.',
          'Kiểm soát cân nặng nghiêm ngặt vì thừa cân làm nặng thêm áp lực lên khớp xương.',
          'Cung cấp nguồn đạm chất lượng cao từ thịt gà, cá hồi hoặc thức ăn hạt chuyên biệt.'
        ]
      },
      grooming: {
        summary: 'Đặc biệt chú ý vệ sinh bên trong vành tai cụp để ngăn ngừa viêm tai và ve tai.',
        frequency: 'Chải lông 2 lần/tuần · Kiểm tra tai mỗi tuần',
        details: [
          'Nhẹ nhàng nâng vành tai để kiểm tra và lau sạch ráy tai bằng dung dịch chuyên dụng.',
          'Tuyệt đối không dùng tăm bông thọc sâu vào ống tai.',
          'Chải lông đều đặn và cắt móng 2 tuần/lần.'
        ]
      },
      environment: {
        summary: 'Ưa sàn nhà có độ bám tốt, tránh nhảy từ độ cao lớn.',
        spaceFit: 'Căn hộ an toàn, có thảm lót sàn',
        details: [
          'Lót thảm ở khu vực mèo hay chạy nhảy để giảm chấn động lên khớp.',
          'Sử dụng bậc thang mềm nếu mèo thích leo lên giường hoặc sofa cao.',
          'Không để mèo ở một mình quá 8 – 10 tiếng mỗi ngày vì chúng rất cần sự bầu bạn.'
        ]
      },
      health: {
        summary: 'Đột biến gen tạo tai cụp cũng ảnh hưởng đến sụn khớp, cần theo dõi dáng đi.',
        checkupNote: 'Kiểm tra khớp và X-quang khi có dấu hiệu cứng chân',
        watchouts: [
          'Loạn sản sụn xương (Osteochondrodysplasia) khiến đuôi cứng, khớp chân sưng đau.',
          'Không bao giờ phối giống hai cá thể tai cụp với nhau để tránh dị tật nặng.',
          'Viêm tai ngoài do cấu trúc tai cụp giữ ẩm và ít thông thoáng.'
        ]
      },
      dailyChecklist: [
        'Quan sát dáng đi, độ linh hoạt của đuôi và bốn chân khi mèo di chuyển',
        'Dành thời gian vuốt ve và tương tác nhẹ nhàng vào buổi tối',
        'Giữ khu vực nằm nghỉ khô thoáng, ấm áp',
        'Kiểm tra vành tai có mùi lạ hoặc mèo có gãi tai nhiều không'
      ]
    }
  },
  {
    id: 'maine-coon',
    catalogCode: 'M-04',
    name: 'Mèo Maine Coon',
    englishName: 'Maine Coon',
    origin: 'Hoa Kỳ (Bang Maine)',
    coatCategory: 'long',
    coatCategoryLabel: 'Lông bán dài',
    weightRange: '5.5 – 11.0 kg',
    lifespan: '12 – 15 năm',
    eyeColors: 'Xanh lục, vàng kim, hổ phách',
    coatColors: ['Vằn nâu cổ điển', 'Đen khói', 'Đỏ vằn', 'Bạc vằn'],
    colorSwatches: ['#574637', '#8C6D46', '#292524', '#C2A886'],
    imageUrl: '/src/assets/images/breed_maine_coon_1797320445022.jpg',
    plateVariant: 'maine',
    shortSummary:
      'Gã khổng lồ hiền lành trong thế giới mèo nhà với chỏm lông tai linh miêu, đuôi xù và trí thông minh đáng kinh ngạc.',
    historyAndOrigin:
      'Giống mèo bản địa lâu đời của bang Maine, Bắc Mỹ, phát triển tự nhiên để chống chọi mùa đông khắc nghiệt nhờ bộ lông chống thấm nước và bàn chân lớn đi trên tuyết.',
    physicalTraits: [
      'Kích thước lớn nhất trong các giống mèo nhà, chiều dài thân có thể tới 1 mét',
      'Tai to dựng đứng có chỏm lông nhọn ở đỉnh giống mèo rừng linh miêu',
      'Bộ lông bán dài bóng mượt, dày quanh cổ và chân sau, đuôi dài xù rậm',
      'Hàm vuông khỏe, bàn chân to có chùm lông mọc giữa các ngón'
    ],
    temperamentTraits: [
      'Tính cách trung thành như chó, hay đón chủ ở cửa và có thể học nhặt đồ',
      'Rất dịu dàng, kiên nhẫn với trẻ nhỏ dù sở hữu ngoại hình oai vệ',
      'Thích nghịch nước và giao tiếp bằng những tiếng gừ, tiếng "trill" trầm ấm'
    ],
    scores: {
      affection: 5,
      energy: 4,
      shedding: 4,
      grooming: 4,
      vocalization: 3,
      kidFriendly: 5
    },
    careDifficulty: 'Trung bình',
    beginnerFriendly: true,
    figureCaption: 'Hình 4 — Mèo Maine Coon vằn nâu với bờm cổ dày và chỏm lông đỉnh tai đặc trưng.',
    careGuide: {
      nutrition: {
        summary: 'Phát triển chậm tới năm 4 tuổi, cần lượng đạm và calo cao để nuôi khung xương lớn.',
        dailyMeals: '3 bữa/ngày ở tuổi phát triển · 2 bữa khi trưởng thành',
        details: [
          'Cung cấp hạt kích thước lớn để kích thích nhai kỹ, bảo vệ răng và nướu.',
          'Bổ sung thịt nạc, tim gà hoặc pate giàu Taurine tốt cho tim mạch.',
          'Dùng đài phun nước lớn vì Maine Coon thích uống nước chảy và nghịch nước.'
        ]
      },
      grooming: {
        summary: 'Lông dài nhưng ít bị bết như mèo Ba Tư nhờ kết cấu mượt tự nhiên.',
        frequency: 'Chải lông 3 – 4 lần/tuần',
        details: [
          'Tập trung chải kỹ vùng bụng, nách và phần lông quần ở hai chân sau.',
          'Sử dụng lược thép răng thưa trước rồi dùng bàn chải lông mềm để làm mượt.',
          'Đánh răng 2 – 3 lần/tuần và cắt tỉa nhẹ lông thừa dưới gan bàn chân.'
        ]
      },
      environment: {
        summary: 'Cần không gian rộng rãi, trụ cào và cây leo chịu tải trọng lớn.',
        spaceFit: 'Nhà phố hoặc căn hộ rộng có khu vực leo trèo',
        details: [
          'Chọn cây leo mèo loại đế nặng, bệ nằm bản lớn phù hợp mèo nặng 7 – 11 kg.',
          'Khay vệ sinh phải cỡ đại (jumbo) để mèo xoay trở thoải mái.',
          'Chơi trò giải đố tìm đồ ăn hoặc chạy đuổi đồ chơi mỗi ngày 20 – 30 phút.'
        ]
      },
      health: {
        summary: 'Cần sàng lọc bệnh tim và theo dõi khớp hông do trọng lượng cơ thể lớn.',
        checkupNote: 'Tầm soát tim HCM và khớp hông định kỳ',
        watchouts: [
          'Bệnh cơ tim phì đại (HCM) có yếu tố di truyền phổ biến ở giống mèo lớn.',
          'Loạn sản khớp hông (Hip Dysplasia) gây khó khăn khi nhảy cao ở mèo lớn tuổi.',
          'Teo cơ tủy sống (SMA) — có thể xét nghiệm gen ở mèo giống.'
        ]
      },
      dailyChecklist: [
        'Thay nước trong đài phun và rửa sạch bát ăn mỗi ngày',
        'Chải gỡ vùng lông quanh cổ và sau đùi',
        'Tổ chức 2 lượt chơi vận động mạnh để giải phóng năng lượng',
        'Dọn khay cát cỡ lớn tối thiểu 2 lần/ngày'
      ]
    }
  },
  {
    id: 'siamese',
    catalogCode: 'M-05',
    name: 'Mèo Xiêm',
    englishName: 'Siamese',
    origin: 'Thái Lan (Vương quốc Xiêm cổ)',
    coatCategory: 'short',
    coatCategoryLabel: 'Lông ngắn',
    weightRange: '3.0 – 5.5 kg',
    lifespan: '15 – 20 năm',
    eyeColors: 'Xanh sapphire thẫm',
    coatColors: ['Seal Point (nâu sẫm)', 'Chocolate Point', 'Blue Point', 'Lilac Point'],
    colorSwatches: ['#EFE6D8', '#3F2E21', '#64748B', '#1D4ED8'],
    imageUrl: '/src/assets/images/breed_siamese_1797320446869.jpg',
    plateVariant: 'siamese',
    shortSummary:
      'Thanh mảnh, thông minh bậc nhất với mảng màu tương phản ở mặt, tai, chân và đôi mắt xanh sapphire sâu thẳm.',
    historyAndOrigin:
      'Từng được tôn vinh trong các bản thảo Tamra Maew của hoàng gia Xiêm (Thái Lan) từ thế kỷ 14 và được giữ làm mèo thiêng canh giữ đền đài.',
    physicalTraits: [
      'Cơ thể mảnh mai, cơ bắp săn chắc, chân thon dài và đuôi nhọn',
      'Khuôn mặt tam giác thanh thoát, đôi tai lớn dựng cao',
      'Màu lông điểm (colorpoint) đậm ở mặt, tai, bàn chân và đuôi do gen nhạy nhiệt độ',
      'Đôi mắt hình quả hạnh nhân màu xanh dương rực rỡ không lẫn sắc khác'
    ],
    temperamentTraits: [
      'Cực kỳ hoạt ngôn, thích "trò chuyện" và đáp lại lời nói của chủ nhân',
      'Thông minh, học nhanh các trò mở cửa, đi dây dắt hoặc làm theo hiệu lệnh',
      'Gắn bó sâu sắc với một hoặc hai người trong gia đình, dễ buồn nếu bị bỏ quên'
    ],
    scores: {
      affection: 5,
      energy: 5,
      shedding: 2,
      grooming: 1,
      vocalization: 5,
      kidFriendly: 4
    },
    careDifficulty: 'Trung bình',
    beginnerFriendly: false,
    figureCaption: 'Hình 5 — Mèo Xiêm Seal Point với bộ lông kem tương phản mảng nâu sẫm và mắt xanh lam.',
    careGuide: {
      nutrition: {
        summary: 'Chuyển hóa năng lượng cao nhưng dễ gặp vấn đề răng miệng nếu ăn toàn đồ mềm.',
        dailyMeals: '2 – 3 bữa/ngày',
        details: [
          'Kết hợp thức ăn hạt giòn giúp ma sát làm sạch mảng bám răng và pate chất lượng cao.',
          'Đảm bảo hàm lượng đạm động vật cao để duy trì khối cơ săn chắc.',
          'Tránh cho ăn khuya quá muộn nếu không muốn mèo kêu gọi vào sáng sớm.'
        ]
      },
      grooming: {
        summary: 'Lông cực ngắn và ít rụng, dễ chăm sóc nhưng cần vệ sinh răng miệng kỹ.',
        frequency: 'Vuốt chải 1 lần/tuần · Chăm răng 3 lần/tuần',
        details: [
          'Dùng khăn da lộn hoặc găng tay cao su vuốt nhẹ để bộ lông thêm bóng mượt.',
          'Đánh răng bằng kem đánh răng chuyên dụng cho mèo để ngừa viêm nướu.',
          'Lau tai và cắt móng định kỳ mỗi 2 tuần.'
        ]
      },
      environment: {
        summary: 'Cần nhiều kích thích trí tuệ, đồ chơi tương tác và tương tác xã hội hằng ngày.',
        spaceFit: 'Phù hợp người có thời gian bầu bạn hoặc nuôi cặp',
        details: [
          'Lắp đặt kệ treo tường, cây leo cao và đồ chơi giải đố (puzzle feeder).',
          'Có thể tập đeo dây yếm dắt đi dạo ở khu vực sân vườn an toàn.',
          'Nên cân nhắc nuôi thêm một bạn mèo khác nếu bạn thường xuyên vắng nhà ban ngày.'
        ]
      },
      health: {
        summary: 'Tuổi thọ rất cao nhưng cần chú ý răng miệng, mắt và đường hô hấp.',
        checkupNote: 'Kiểm tra răng miệng và mắt mỗi 6 tháng',
        watchouts: [
          'Viêm nướu và bệnh nha chu thường gặp sớm hơn ở các giống mặt dài.',
          'Thoái hóa võng mạc tiến triển (PRA) hoặc chứng lé mắt nhẹ di truyền.',
          'Hen suyễn mèo (Feline Asthma) khi tiếp xúc bụi mịn hoặc hương liệu mạnh.'
        ]
      },
      dailyChecklist: [
        'Tương tác, trò chuyện và chơi đùa cường độ cao ít nhất 30 phút',
        'Kiểm tra tình trạng nướu răng và hơi thở',
        'Thay đổi vị trí đồ chơi thông minh để mèo không bị nhàm chán',
        'Giữ môi trường không khói thuốc, không xịt phòng hóa chất nồng'
      ]
    }
  },
  {
    id: 'ragdoll',
    catalogCode: 'M-06',
    name: 'Mèo Ragdoll',
    englishName: 'Ragdoll',
    origin: 'Hoa Kỳ (California)',
    coatCategory: 'long',
    coatCategoryLabel: 'Lông dài',
    weightRange: '4.5 – 9.0 kg',
    lifespan: '12 – 17 năm',
    eyeColors: 'Xanh dương thẫm',
    coatColors: ['Bicolor (hai màu)', 'Colorpoint', 'Mitted (đeo tất trắng)'],
    colorSwatches: ['#FAF7F2', '#7C6250', '#94A3B8', '#2563EB'],
    plateVariant: 'ragdoll',
    shortSummary:
      'Nổi tiếng với phản xạ thả lỏng cơ thể hoàn toàn như búp bê vải khi được bế lên, tính tình dịu ngọt và mắt xanh biếc.',
    historyAndOrigin:
      'Được lai tạo vào thập niên 1960 tại Riverside, California bởi nhà nhân giống Ann Baker từ giống mèo lông dài Ba Tư/Angora và mèo Miến Điện.',
    physicalTraits: [
      'Cơ thể lớn, dài và vạm vỡ với bộ lông dài mềm mượt như lông thỏ, ít lớp lót dày',
      'Đôi mắt to hình bầu dục màu xanh dương rực rỡ',
      'Ba kiểu hoa văn đặc trưng: Bicolor (mặt chữ V ngược trắng), Mitted (chân trắng), Colorpoint',
      'Phải mất 3 – 4 năm mới đạt kích thước và màu lông hoàn chỉnh'
    ],
    temperamentTraits: [
      'Hiền khô, thích được bế ẵm và thường chạy ra cửa đón chủ mỗi khi đi làm về',
      'Rất kiên nhẫn với trẻ em, hiếm khi dùng móng vuốt để phản kháng',
      'Thích nằm sát bên chân hoặc trên đùi chủ khi đọc sách, làm việc'
    ],
    scores: {
      affection: 5,
      energy: 2,
      shedding: 4,
      grooming: 3,
      vocalization: 2,
      kidFriendly: 5
    },
    careDifficulty: 'Dễ',
    beginnerFriendly: true,
    figureCaption: 'Bản vẽ Ký họa 6 — Cấu trúc hoa văn Bicolor chữ V ngược và bộ lông dài mượt của Mèo Ragdoll.',
    careGuide: {
      nutrition: {
        summary: 'Cần khẩu phần giàu đạm và chất béo tốt để nuôi bộ lông mượt và cơ bắp lớn.',
        dailyMeals: '2 – 3 bữa/ngày',
        details: [
          'Ưu tiên thức ăn chứa dầu cá hồi, kẽm và biotin để lông không bị xỉn màu.',
          'Kết hợp thức ăn ướt hằng ngày để phòng ngừa các vấn đề tiết niệu.',
          'Theo dõi vòng eo vì Ragdoll thường ít vận động nên dễ tích mỡ bụng.'
        ]
      },
      grooming: {
        summary: 'Lông dài nhưng ít bị rối nút hơn mèo Ba Tư nhờ kết cấu tơ mượt tự nhiên.',
        frequency: 'Chải lông 2 – 3 lần/tuần',
        details: [
          'Dùng lược thép răng dài chải nhẹ từ cổ xuống đuôi để giữ độ phồng tự nhiên.',
          'Chú ý gỡ rối vùng lông dưới nách và khu vực lông quần sau đùi.',
          'Vệ sinh vùng lông quanh hậu môn nếu mèo đi phân mềm.'
        ]
      },
      environment: {
        summary: 'Hoàn toàn không thích hợp thả rông ngoài trời vì bản tính quá tin người và thiếu cảnh giác.',
        spaceFit: 'Trong nhà an toàn, có lưới bảo vệ ban công',
        details: [
          'Lắp lưới an toàn ở cửa sổ và ban công vì Ragdoll ít phản xạ tự vệ khi rơi hoặc gặp nguy hiểm.',
          'Bố trí chỗ nằm mát mẻ, rộng rãi và cột cào móng đặt nằm ngang hoặc thẳng đứng.',
          'Thường xuyên tương tác nhẹ bằng cần câu để kích thích mèo di chuyển.'
        ]
      },
      health: {
        summary: 'Cần kiểm tra tim mạch định kỳ và chú ý hệ tiêu hóa nhạy cảm.',
        checkupNote: 'Tầm soát tim HCM và thận mỗi năm một lần',
        watchouts: [
          'Bệnh cơ tim phì đại (HCM) có gen di truyền riêng ở dòng Ragdoll.',
          'Sỏi bàng quang hoặc viêm đường tiết niệu nếu uống ít nước.',
          'Dễ bị tiêu chảy khi thay đổi thức ăn đột ngột.'
        ]
      },
      dailyChecklist: [
        'Chải nhẹ phần lông bờm cổ và sau chân để tránh tạo búi',
        'Kiểm tra cửa sổ và ban công luôn được đóng lưới an toàn',
        'Đảm bảo nguồn nước sạch ở nhiều vị trí trong nhà',
        'Dành 15 phút chơi nhẹ giúp duy trì độ dẻo dai cơ bắp'
      ]
    }
  },
  {
    id: 'bengal',
    catalogCode: 'M-07',
    name: 'Mèo Bengal',
    englishName: 'Bengal',
    origin: 'Hoa Kỳ',
    coatCategory: 'short',
    coatCategoryLabel: 'Lông ngắn',
    weightRange: '4.0 – 7.5 kg',
    lifespan: '12 – 16 năm',
    eyeColors: 'Xanh ngọc, vàng hổ phách',
    coatColors: ['Vàng nâu hoa thị (Brown Spotted)', 'Bạc tuyết (Snow)', 'Đá cẩm thạch (Marble)'],
    colorSwatches: ['#C68B45', '#6E4726', '#1C1917', '#D6D3D1'],
    plateVariant: 'bengal',
    shortSummary:
      'Mang vẻ đẹp hoang dã của báo gấm với bộ lông đốm hoa thị ánh nhũ và nguồn năng lượng dồi dào bậc nhất.',
    historyAndOrigin:
      'Được lai tạo từ mèo báo rừng châu Á (Asian Leopard Cat) và mèo nhà vào cuối thế kỷ 20 nhằm kết hợp ngoại hình rừng rậm với tính cách thân thiện.',
    physicalTraits: [
      'Bộ lông ngắn cực mịn, có ánh kim tuyến nhẹ (glitter) dưới ánh nắng',
      'Hoa văn đốm hoa thị (rosette) hai tông màu hoặc vân đá cẩm thạch nổi bật',
      'Thân hình cơ bắp săn chắc, chân sau hơi dài hơn chân trước giúp bật nhảy cực tốt',
      'Đuôi dày vừa, mắt to sắc sảo có đường viền tối quanh mắt'
    ],
    temperamentTraits: [
      'Cực kỳ hiếu động, tò mò và thích khám phá mọi ngóc ngách trên cao',
      'Thích nước, nhiều cá thể sẵn sàng vọc nước hoặc tắm cùng chủ',
      'Thông minh, cần thử thách vận động liên tục để không sinh buồn chán'
    ],
    scores: {
      affection: 4,
      energy: 5,
      shedding: 2,
      grooming: 1,
      vocalization: 4,
      kidFriendly: 4
    },
    careDifficulty: 'Cần tỉ mỉ',
    beginnerFriendly: false,
    figureCaption: 'Bản vẽ Ký họa 7 — Hoa văn đốm hoa thị (Rosette) và dáng cơ bắp săn chắc của Mèo Bengal.',
    careGuide: {
      nutrition: {
        summary: 'Nhu cầu đạm rất cao để nuôi hệ cơ bắp hoạt động cường độ mạnh.',
        dailyMeals: '2 – 3 bữa giàu đạm/ngày',
        details: [
          'Ưu tiên chế độ ăn giàu thịt (thức ăn ướt không ngũ cốc, hạt cao cấp hoặc thịt sống tiệt trùng theo chuẩn).',
          'Hệ tiêu hóa của Bengal hơi nhạy cảm với ngũ cốc và phụ gia nhân tạo.',
          'Đảm bảo bổ sung đủ nước sau các buổi chạy nhảy cường độ cao.'
        ]
      },
      grooming: {
        summary: 'Lông rất ngắn, gần như không cần chải cầu kỳ và ít rụng.',
        frequency: 'Chải nhẹ 1 lần/tuần',
        details: [
          'Dùng găng tay chải lông mềm để loại bỏ lông rụng và kích thích dầu tự nhiên làm bóng lông.',
          'Cắt móng đều đặn mỗi 10 – 14 ngày vì Bengal rất thích leo trèo.',
          'Vệ sinh tai và đánh răng định kỳ hằng tuần.'
        ]
      },
      environment: {
        summary: 'Đòi hỏi không gian vận động theo chiều dọc và đồ chơi giải phóng năng lượng.',
        spaceFit: 'Nhà có hệ kệ leo tường hoặc bánh xe chạy mèo',
        details: [
          'Lắp đặt đường chạy trên cao (cat shelves) hoặc bánh xe chạy bộ (cat wheel).',
          'Cất gọn đồ dễ vỡ ở trên kệ cao và khóa các ngăn tủ nhẹ.',
          'Dành tối thiểu 30 – 45 phút mỗi ngày chơi đuổi bắt hoặc tập đi dây dắt.'
        ]
      },
      health: {
        summary: 'Thể lực rất khỏe mạnh nhưng cần theo dõi di truyền mắt và tim mạch.',
        checkupNote: 'Khám định kỳ hàng năm và theo dõi tiêu hóa',
        watchouts: [
          'Thoái hóa võng mạc tiến triển (PRA-b) gây suy giảm thị lực sớm.',
          'Bệnh cơ tim phì đại (HCM) và thiếu hụt men Pyruvate Kinase (PK-Def).',
          'Dễ rối loạn tiêu hóa nếu ăn phải thức ăn chứa nhiều tinh bột độn.'
        ]
      },
      dailyChecklist: [
        'Tổ chức 2 buổi vận động cường độ cao sáng và tối',
        'Kiểm tra độ chắc chắn của các kệ leo treo tường',
        'Cung cấp đồ chơi tương tác mới để kích thích bản năng săn mồi',
        'Quan sát phân và độ bóng của bộ lông để điều chỉnh khẩu phần'
      ]
    }
  },
  {
    id: 'sphynx',
    catalogCode: 'M-08',
    name: 'Mèo Sphynx Không Lông',
    englishName: 'Sphynx',
    origin: 'Canada (Toronto)',
    coatCategory: 'hairless',
    coatCategoryLabel: 'Không lông',
    weightRange: '3.5 – 5.5 kg',
    lifespan: '12 – 15 năm',
    eyeColors: 'Vàng chanh, xanh lục, hổ phách',
    coatColors: ['Hồng da tự nhiên', 'Xám tro', 'Loang đen trắng'],
    colorSwatches: ['#E7C6B9', '#A89F9D', '#44403C', '#D6B2A1'],
    plateVariant: 'sphynx',
    shortSummary:
      'Làn da ấm áp mềm mịn như quả đào, đôi tai lớn vểnh cao và tính cách hướng ngoại, ấm áp như một lò sưởi nhỏ.',
    historyAndOrigin:
      'Bắt nguồn từ cá thể mèo đột biến không lông tự nhiên tên Prune sinh năm 1966 tại Ontario, Canada, sau đó được nhân giống ổn định và công nhận rộng rãi.',
    physicalTraits: [
      'Không có lông phủ, thay vào đó là lớp tơ cực mảnh mềm như da lộn',
      'Nếp nhăn tự nhiên ở trán, cổ và vai; làn da ấm hơn bình thường khi chạm vào',
      'Tai rất lớn và rộng ở gốc, mắt to hình quả chanh tạo nét biểu cảm độc đáo',
      'Bụng tròn đặc trưng và đuôi mảnh thuôn dài như đuôi chuột'
    ],
    temperamentTraits: [
      'Cực kỳ thân thiện, thích chui vào chăn ngủ chung với chủ để tìm hơi ấm',
      'Hiếu khách, không nhút nhát trước người lạ và hòa đồng với chó mèo khác',
      'Thông minh, lanh lợi và luôn tìm cách thu hút sự chú ý của mọi người'
    ],
    scores: {
      affection: 5,
      energy: 4,
      shedding: 1,
      grooming: 4,
      vocalization: 3,
      kidFriendly: 5
    },
    careDifficulty: 'Cần tỉ mỉ',
    beginnerFriendly: false,
    figureCaption: 'Bản vẽ Ký họa 8 — Cấu trúc tai lớn, nếp da vùng vai và dáng thân mảnh của Mèo Sphynx.',
    careGuide: {
      nutrition: {
        summary: 'Tốc độ trao đổi chất cao để giữ thân nhiệt, cần nhiều calo hơn mèo có lông.',
        dailyMeals: '3 – 4 bữa nhỏ/ngày',
        details: [
          'Cung cấp thức ăn giàu năng lượng, đạm và chất béo lành mạnh để duy trì thân nhiệt.',
          'Chia nhiều bữa nhỏ giúp hệ tiêu hóa hấp thu tốt mà không bị quá tải.',
          'Tránh thức ăn có nhiều chất bảo quản dễ gây nổi mẩn trên da nhạy cảm.'
        ]
      },
      grooming: {
        summary: 'Không có lông hút dầu nên da tiết bã nhờn, cần lau và tắm định kỳ hơn mèo thường.',
        frequency: 'Lau da 2 ngày/lần · Tắm 1 – 2 tuần/lần',
        details: [
          'Dùng khăn ấm mềm hoặc khăn lau không cồn vệ sinh các nếp gấp da vùng cổ và bụng.',
          'Tắm bằng sữa tắm pH trung tính dành riêng cho mèo không lông để tránh tắc lỗ chân lông.',
          'Vệ sinh tai và kẽ móng kỹ mỗi tuần vì ráy tai và dầu thừa tích tụ rất nhanh.'
        ]
      },
      environment: {
        summary: 'Nhạy cảm với gió lạnh và nắng gắt; cần quần áo cotton mỏng khi trời trở lạnh.',
        spaceFit: 'Trong nhà ấm áp, tránh nắng trực tiếp',
        details: [
          'Chuẩn bị ổ nằm lót lông cừu hoặc chăn ấm, mặc áo cotton thoáng khí vào mùa lạnh.',
          'Hạn chế để mèo phơi nắng gắt qua cửa kính quá lâu vì da sáng màu dễ bị cháy nắng.',
          'Giặt ga trải giường và vỏ chăn của mèo mỗi tuần để giữ vệ sinh da.'
        ]
      },
      health: {
        summary: 'Cần bảo vệ da liễu, giữ ấm đường hô hấp và tầm soát tim mạch.',
        checkupNote: 'Tầm soát tim HCM định kỳ và theo dõi da liễu',
        watchouts: [
          'Viêm da tiết bã nhờn hoặc nhiễm nấm Malassezia ở kẽ móng và nếp gấp.',
          'Bệnh cơ tim phì đại (HCM) — giống mèo này có tỷ lệ mắc cần theo dõi sát.',
          'Cảm lạnh hoặc viêm đường hô hấp trên nếu nằm máy lạnh trực tiếp.'
        ]
      },
      dailyChecklist: [
        'Lau nhẹ các nếp gấp da bằng khăn ẩm sạch nếu thấy vết dầu nâu',
        'Kiểm tra thân nhiệt và độ ấm của chỗ ngủ',
        'Đảm bảo bữa ăn đủ lượng calo theo nhu cầu giữ ấm',
        'Làm sạch kẽ móng và vành tai định kỳ'
      ]
    }
  },
  {
    id: 'vietnamese-tabby',
    catalogCode: 'M-09',
    name: 'Mèo Mướp Việt Nam',
    englishName: 'Vietnamese Domestic Tabby (Mèo Ta)',
    origin: 'Việt Nam',
    coatCategory: 'domestic',
    coatCategoryLabel: 'Mèo bản địa',
    weightRange: '3.0 – 5.0 kg',
    lifespan: '14 – 18 năm',
    eyeColors: 'Vàng hổ phách, xanh lục nhạt',
    coatColors: ['Mướp vằn xám nâu', 'Vàng mướp', 'Tam thể', 'Nhị thể đen trắng'],
    colorSwatches: ['#6B5E51', '#A68A64', '#262626', '#E5E0D8'],
    plateVariant: 'tabby-vn',
    shortSummary:
      'Giống mèo bản địa gắn bó với đời sống người Việt qua nhiều thế hệ, sức đề kháng vượt trội, nhanh nhẹn và rất tình cảm.',
    historyAndOrigin:
      'Phát triển tự nhiên qua hàng trăm năm tại khí hậu nhiệt đới gió mùa Việt Nam, mèo Mướp (Mèo Ta) sở hữu vốn gen đa dạng và khả năng thích nghi đáng nể.',
    physicalTraits: [
      'Cơ thể thon gọn, linh hoạt, tứ chi nhanh nhẹn và khả năng giữ thăng bằng xuất sắc',
      'Bộ lông ngắn sát thân dễ thoát nhiệt, hoa văn vằn mướp với chữ "M" đặc trưng trên trán',
      'Đôi tai dựng nhọn nhạy bén với âm thanh, mắt sáng tinh anh',
      'Mũi thẳng, hàm khỏe và sức bền cơ bắp cao'
    ],
    temperamentTraits: [
      'Thông minh, cảnh giác nhưng rất trung thành và nhớ mặt người nuôi',
      'Bản năng săn bắt côn trùng và chuột nhạy bén',
      'Dễ nuôi, thích nghi nhanh với nếp sinh hoạt gia đình Việt'
    ],
    scores: {
      affection: 4,
      energy: 4,
      shedding: 2,
      grooming: 1,
      vocalization: 3,
      kidFriendly: 4
    },
    careDifficulty: 'Dễ',
    beginnerFriendly: true,
    figureCaption: 'Bản vẽ Ký họa 9 — Dấu chữ "M" đặc trưng trên trán và họa tiết vằn mướp của Mèo Ta Việt Nam.',
    careGuide: {
      nutrition: {
        summary: 'Không kén ăn nhưng cần tránh thói quen cho ăn cơm thừa nhiều gia vị và xương cá sắc.',
        dailyMeals: '2 – 3 bữa/ngày',
        details: [
          'Cung cấp hạt dinh dưỡng cân bằng hoặc thịt, cá hấp chín không nêm muối, hành tỏi.',
          'Tuyệt đối không cho ăn xương cá nhọn hoặc xương gà nhỏ dễ gây hóc, thủng ruột.',
          'Bổ sung nước sạch hằng ngày để duy trì chức năng thận bền bỉ.'
        ]
      },
      grooming: {
        summary: 'Tự làm sạch lông rất tốt, chỉ cần chải nhẹ hỗ trợ trong mùa thay lông.',
        frequency: 'Chải lông 1 lần/tuần',
        details: [
          'Chải lông nhanh mỗi tuần bằng lược thưa để giảm lông bay trong nhà.',
          'Nhỏ thuốc phòng ve rận và tẩy giun định kỳ nếu mèo có thói quen ra sân vườn.',
          'Cắt đầu móng nhọn nhẹ nhàng 2 – 3 tuần/lần nếu nuôi hoàn toàn trong phòng kín.'
        ]
      },
      environment: {
        summary: 'Thích không gian thoáng đãng, có chỗ phơi nắng sáng và vị trí quan sát cao.',
        spaceFit: 'Linh hoạt từ căn hộ đến nhà vườn có rào chắn',
        details: [
          'Khuyến khích nuôi trong nhà hoặc sân vườn có rào lưới an toàn để tránh tai nạn giao thông và bệnh truyền nhiễm.',
          'Bố trí trụ cào móng và bệ cửa sổ nắng sớm để mèo thư giãn.',
          'Triệt sản đúng độ tuổi (6 – 8 tháng) giúp mèo khỏe mạnh và hạn chế bỏ nhà đi lang thang.'
        ]
      },
      health: {
        summary: 'Sức đề kháng tự nhiên cao nhưng vẫn cần tiêm phòng đầy đủ các bệnh truyền nhiễm phổ biến.',
        checkupNote: 'Tiêm vắc-xin 4 bệnh và tẩy giun đúng lịch',
        watchouts: [
          'Bệnh giảm bạch cầu (FPV) và viêm mũi khí quản truyền nhiễm nếu chưa tiêm phòng.',
          'Ký sinh trùng đường ruột, bọ chét hoặc nấm da vào mùa nồm ẩm.',
          'Chấn thương do đi lang thang nếu không kiểm soát không gian ra ngoài.'
        ]
      },
      dailyChecklist: [
        'Đảm bảo thức ăn hoàn toàn không có gia vị, hành, tỏi hoặc xương nhỏ',
        'Kiểm tra tình trạng ve rận và bộ lông vào mùa mưa ẩm',
        'Chơi tương tác 15 – 20 phút giúp mèo thỏa mãn bản năng săn bắt',
        'Kiểm tra lịch tẩy giun (3 tháng/lần) và nhắc lại vắc-xin hằng năm'
      ]
    }
  }
];
