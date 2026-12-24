import type { EventConfig } from '../types';

/**
 * CẤU HÌNH TRUNG TÂM SỰ KIỆN — FOUR OF US
 * -----------------------------------------------------------
 * Bạn có thể chỉnh sửa toàn bộ nội dung, hình ảnh, thời gian,
 * địa điểm, danh sách 4 nhân vật chính, chương trình và bảng màu
 * ngay tại file này mà không cần chỉnh sửa các component giao diện.
 */
const BASE_URL = import.meta.env.BASE_URL;

export const eventConfig: EventConfig = {
  eventName: 'FOUR OF US',
  tagline: 'MỘT NGÀY – BỐN ĐIỀU ƯỚC',
  subtitle: 'Tiệc Sinh Nhật Đặc Biệt',
  heroQuote: 'Cùng nâng ly, thổi nến và lưu giữ những khoảnh khắc đẹp.',
  companyName: 'Private Birthday Soirée',
  companyLogoText: 'FOUR OF US',
  companyLogoUrl: '', // Để trống để dùng monogram cao cấp, hoặc dán đường dẫn logo PNG/SVG
  heroImageUrl: `${BASE_URL}images/hero-cake.jpg`,

  envelope: {
    teaser: 'Bạn có một lời mời đặc biệt',
    buttonLabel: 'Chạm để mở thiệp',
    sealText: 'IV',
    editionLabel: 'Private Birthday Soirée',
  },

  invitation: {
    salutation: 'Trân trọng kính mời',
    guestGroup: 'QUÝ ANH CHỊ VÀ TOÀN THỂ ĐỒNG NGHIỆP',
    message:
      'Tháng Giêng lại về mang theo những khởi đầu mới và thật nhiều niềm vui. Nhân dịp sinh nhật của bốn thành viên tháng 01 — Công Thành, An Ngân, Hương Giang và Tuấn Minh — chúng tôi trân trọng kính mời bạn cùng đến chung vui, nâng ly chúc mừng và lưu giữ thêm thật nhiều kỷ niệm đáng nhớ bên nhau.',
    dateDisplay: 'Thứ Sáu, ngày 15 tháng 01 năm 2027',
    timeDisplay: '18:00 – 23:00',
    venueName: 'Đang cập nhật',
    venueAddress: 'Địa điểm cụ thể sẽ được thông báo sớm tới mọi người',
    dressCode: 'Hồng Phấn · Xanh Mint · Trắng Kem · Vàng Pastel',
    dressCodeColors: [
      { name: 'Hồng Phấn', hex: '#F9A8D4' },
      { name: 'Xanh Mint', hex: '#6EE7B7' },
      { name: 'Trắng Kem', hex: '#FFFBF5' },
      { name: 'Vàng Pastel', hex: '#FDE68A' },
    ],
    googleMapsUrl: '',
  },

  dateTime: {
    startIso: '2027-01-15T18:00:00+07:00',
    endIso: '2027-01-15T23:00:00+07:00',
    timezone: 'Asia/Ho_Chi_Minh',
    startedMessage: 'Bữa tiệc đã bắt đầu!',
  },

  audio: {
    // File nhạc nền trong /public/audio/ — để trống nếu muốn dùng giai điệu piano Web Audio tích hợp sẵn.
    backgroundMusicUrl: `${BASE_URL}audio/happy-birthday-remix.mp3`,
    trackTitle: 'Happy Birthday (Remix)',
    defaultVolume: 0.45,
  },

  palette: {
    burgundy: '#064E3B',
    burgundyDeep: '#053B2E',
    cream: '#FFF9F2',
    creamWarm: '#FFF1E0',
    champagne: '#FACC15',
    champagneLight: '#FEF08A',
    dustyRose: '#FF5E3A',
    ink: '#112A22',
  },

  celebrants: [
    {
      id: 'cong-thanh',
      name: 'Trần Công Thành',
      role: 'Nhân viên Kỹ thuật Website & Dữ liệu',
      department: 'Kỹ thuật Website & Dữ liệu',
      birthDate: '01 Tháng 01',
      shortIntro:
        'Người âm thầm giữ cho hệ thống website và dữ liệu vận hành mượt mà, luôn sáng tạo, chỉn chu và sẵn sàng hỗ trợ đồng nghiệp.',
      personalWish:
        'Chúc Công Thành bước sang tuổi mới nhiều sức khỏe, bứt phá trong công việc, mọi dự án đều hanh thông và luôn giữ nguồn năng lượng tích cực.',
      candleWish:
        'Chúc tuổi mới thật nhiều trải nghiệm đáng nhớ, công việc thuận lợi và mọi dự định đều thành công rực rỡ.',
      portraitUrl: `${BASE_URL}images/celebrant-1.jpg?v=2`,
      accentColor: '#059669',
      accentSoft: '#ECFDF5',
      monogram: 'CT',
      quote: 'Tinh gọn trong tư duy, vững vàng trong từng bước tiến.',
    },
    {
      id: 'vuong-an-ngan',
      name: 'Vương An Ngân',
      role: 'Nhân viên Admin',
      department: 'Hành chính – Admin',
      birthDate: '12 Tháng 01',
      shortIntro:
        'Gương mặt thân thiện, tận tâm và khéo léo — người luôn chăm lo chu đáo từng chi tiết nhỏ để văn phòng luôn ấm áp và ngăn nắp.',
      personalWish:
        'Chúc An Ngân một tuổi mới thật bình an, rạng rỡ, công việc suôn sẻ và luôn tràn ngập niềm vui bên gia đình cùng đồng nghiệp.',
      candleWish:
        'Mong tuổi mới mang đến thật nhiều dịu dàng, sức khỏe dồi dào và những khoảnh khắc hạnh phúc trọn vẹn.',
      portraitUrl: `${BASE_URL}images/celebrant-2.jpg?v=2`,
      accentColor: '#DB2777',
      accentSoft: '#FDF2F8',
      monogram: 'AN',
      quote: 'Sự chu đáo tạo nên những kết nối bền lâu nhất.',
    },
    {
      id: 'huong-giang',
      name: 'Đào Thị Hương Giang',
      role: 'Nhân viên Kế toán Bán hàng',
      department: 'Kế toán Bán hàng',
      birthDate: '13 Tháng 01',
      shortIntro:
        'Điềm đạm, cẩn trọng và giàu kinh nghiệm — điểm tựa tin cậy trong từng con số và luôn mang lại cảm giác an tâm cho cả tập thể.',
      personalWish:
        'Chúc chị Hương Giang tuổi mới thật nhiều sức khỏe, gia đình hạnh phúc viên mãn, công việc thuận buồm xuôi gió và mãi tươi trẻ.',
      candleWish:
        'Chúc năm mới bình an, mọi con số đều tròn đầy và mỗi ngày trôi qua đều nhẹ nhàng, vui vẻ.',
      portraitUrl: `${BASE_URL}images/celebrant-3.jpg?v=2`,
      accentColor: '#EA580C',
      accentSoft: '#FFF7ED',
      monogram: 'HG',
      quote: 'Vững vàng từ những điều nhỏ bé, trọn vẹn trong từng khoảnh khắc.',
    },
    {
      id: 'tuan-minh',
      name: 'Trần Tuấn Minh',
      role: 'Nhân viên Data Analyst',
      department: 'Data Analyst',
      birthDate: '30 Tháng 01',
      shortIntro:
        'Trẻ trung, sắc bén và nhạy bén với những con số — người luôn biến dữ liệu thành góc nhìn sáng rõ và mang tới tinh thần tươi mới.',
      personalWish:
        'Chúc Tuấn Minh tuổi mới thật nhiều bứt phá, tư duy ngày càng sắc bén, chinh phục thêm nhiều cột mốc mới và luôn vui vẻ, nhiệt huyết.',
      candleWish:
        'Chúc cho chặng đường tuổi mới rực rỡ, nhiều cơ hội lớn và luôn giữ lửa đam mê trong công việc.',
      portraitUrl: `${BASE_URL}images/celebrant-4.jpg?v=2`,
      accentColor: '#0284C7',
      accentSoft: '#F0F9FF',
      monogram: 'TM',
      quote: 'Mỗi con số đều kể một câu chuyện đáng giá.',
    },
  ],

  timeline: [
    {
      id: 'welcome',
      time: '18:30',
      title: 'Đón khách',
      description:
        'Check-in trong không gian nến hoa ấm áp, thưởng thức welcome drink và gửi lời chúc vào sổ lưu bút.',
      icon: 'welcome',
    },
    {
      id: 'photo',
      time: '19:00',
      title: 'Chụp ảnh kỷ niệm',
      description:
        'Lưu giữ những khung hình thanh lịch tại khu vực backdrop hoa tươi cùng bốn nhân vật chính.',
      icon: 'camera',
    },
    {
      id: 'toast',
      time: '19:30',
      title: 'Chúc mừng 4 nhân vật chính',
      description:
        'Cùng nâng ly champagne, lắng nghe những chia sẻ bất ngờ và lời chúc thân thương từ đồng nghiệp.',
      icon: 'toast',
    },
    {
      id: 'cake',
      time: '20:00',
      title: 'Thổi nến và cắt bánh',
      description:
        'Khoảnh khắc đặc biệt nhất buổi tối — thắp sáng bốn ngọn nến và gửi gắm bốn điều ước cho tuổi mới.',
      icon: 'cake',
    },
    {
      id: 'dining',
      time: '20:20',
      title: 'Dùng tiệc',
      description:
        'Thưởng thức thực đơn tối tinh tế trong tiếng nhạc nhẹ nhàng và những câu chuyện thân tình.',
      icon: 'dining',
    },
    {
      id: 'games',
      time: '21:00',
      title: 'Giao lưu và trò chơi',
      description:
        'Mini-game gắn kết, trao quà bí mật và khép lại đêm tiệc bằng thật nhiều tiếng cười.',
      icon: 'sparkles',
    },
  ],

  departments: [
    'Kỹ thuật Website & Dữ liệu',
    'Data Analyst',
    'Kế toán',
    'Hành chính – Admin',
    'Kinh doanh',
    'Ban Giám Đốc',
    'Khách Mời',
  ],

  initialWishes: [
    {
      id: 'seed-1',
      sender_name: 'Ban Tổ Chức',
      recipient_id: 'all',
      recipient_label: 'Cả 4 nhân vật chính',
      message:
        'Chúc Minh Anh, Quốc Bảo, Thảo Vy và Hoàng Nam một tuổi mới thật rực rỡ, bình an và ngập tràn những khoảnh khắc đáng nhớ bên nhau!',
      created_at: '2026-12-20T09:00:00+07:00',
    },
    {
      id: 'seed-2',
      sender_name: 'Lan Phương',
      recipient_id: 'minh-anh',
      recipient_label: 'Nguyễn Minh Anh',
      message:
        'Chúc chị Minh Anh tuổi mới luôn xinh đẹp, dịu dàng và có thêm thật nhiều dự án để đời nhé!',
      created_at: '2026-12-21T14:30:00+07:00',
    },
    {
      id: 'seed-3',
      sender_name: 'Đức Thịnh',
      recipient_id: 'quoc-bao',
      recipient_label: 'Trần Quốc Bảo',
      message:
        'Happy Birthday anh Bảo! Chúc anh code đâu mượt đó, luôn vui vẻ và sớm chinh phục mọi mục tiêu mới.',
      created_at: '2026-12-22T10:15:00+07:00',
    },
  ],
};
