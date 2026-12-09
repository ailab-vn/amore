// =========================================================================
// CẤU HÌNH WEBSITE SPA "1-CLICK CLONE" — ĐỒNG BỘ TRỰC TIẾP VỚI ADMIN.HTML
// =========================================================================
window.DEFAULT_SPA_CONFIG = {
  presetId: "amore",
  brandMain: "AMORE",
  brandSub: "SPA & CLINIC",
  promoEnabled: true,
  promoText: "Ưu đãi tháng này: Soi da chuẩn Y khoa miễn phí & Giữ suất Combo tiết kiệm đến 68% khi đặt qua Zalo",
  locationShort: "107A Bùi Thị Xuân, Hai Bà Trưng, Hà Nội",
  mapsUrl: "https://maps.google.com/?q=107A+Bui+Thi+Xuan+Hai+Ba+Trung+Ha+Noi",
  hotlineDisplay: "0358 385 745",
  zaloUrl: "https://zalo.me/0358385745",
  requirePhoneToUnlock: true,
  leadWebhookUrl: "",
  googleFormLead: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdy3GskDypeVJbWLANthuwikpnWDfbZKBbXXMIjrcTy8VmN4Q/formResponse",
    fields: {
      name: "entry.840238227",
      phone: "entry.762862593",
      spa: "entry.2012476469",
      service: "entry.474311359",
      note: "entry.461436779"
    }
  },
  openHours: "09:00 – 20:00, tất cả các ngày trong tuần",
  footerNote: "Website vận hành bởi hệ sinh thái công nghệ NEX TECH • Tích hợp Trợ lý AI chăm khách 24/7.",

  images: {
    heroBg: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85",
    spaceBanner: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1400&q=85",
    cosmeticsPhoto: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85"
  },

  hero: {
    headline: "Chăm da kỹ, thư giãn trọn vẹn",
    subcopy:
      "Amore Spa & Clinic tại 107A Bùi Thị Xuân. Soi da và tư vấn kỹ trước mỗi liệu trình, dùng dược mỹ phẩm chuyên nghiệp chuẩn GMP, phòng riêng sạch và yên tĩnh.",
    stats: [
      { value: "2 gói", label: "combo trẻ hóa" },
      { value: "9 vùng", label: "triệt lông SHR" },
      { value: "GMP", label: "mỹ phẩm chuẩn Y khoa" }
    ]
  },

  servicesIntro:
    "Mỗi khách được soi da, hỏi kỹ tình trạng rồi mới lên liệu trình. Kết quả tùy cơ địa từng người, kỹ thuật viên sẽ nói rõ trước khi làm.",
  services: [
    {
      icon: "spark",
      title: "Chăm sóc da mặt chuyên sâu",
      desc: "Detox da 4F làm sạch lỗ chân lông, phục hồi hàng rào da Dr.NEXClinic, điện di Ion Therapy."
    },
    {
      icon: "glow",
      title: "Trẻ hóa & Đặc trị sắc tố",
      desc: "Peel căng bóng The Glow Revolution, phác đồ nám Melastop 3+3, cấy tinh chất Meso Cocktails."
    },
    {
      icon: "feather",
      title: "Triệt lông công nghệ SHR",
      desc: "9 vùng từ nách, mép đến cả chân. Công khai bảng giá theo từng vùng, không chèo kéo phát sinh."
    },
    {
      icon: "calendar",
      title: "Liệu trình Combo tiết kiệm",
      desc: "Gói 10 và 30 buổi đi theo lịch linh hoạt, giữ đúng 1 kỹ thuật viên hiểu da & AI nhắc chăm tại nhà."
    }
  ],

  combosIntro:
    "Giá trọn gói đã gồm tất cả buổi trong bảng, cam kết không phát sinh chi phí ẩn. Lịch đi do khách chọn, spa giữ chỗ trước qua Zalo.",
  combos: [
    {
      name: "Combo 10 buổi",
      subtitle: "Làm quen, phục hồi & sáng mịn nền da",
      price: "4.200.000đ",
      oldPrice: "7.900.000đ",
      discountBadge: "bớt 47%",
      perSessionNote: "Tính ra khoảng 420k mỗi buổi",
      items: [
        { label: "Detox da 4F làm sạch sâu", detail: "600k/buổi × 4" },
        { label: "Chăm sóc da cao cấp chuyên sâu", detail: "600k/buổi × 3" },
        { label: "Laser Toning đều màu da", detail: "1.500k/buổi × 1" },
        { label: "Peel trẻ hóa căng bóng The Glow", detail: "1.000k/buổi × 1" },
        { label: "Điện di tinh chất Ion Therapy", detail: "700k/buổi × 1" }
      ]
    },
    {
      name: "Combo 30 buổi",
      subtitle: "Liệu trình dài, chăm da chuyên sâu cả quý",
      price: "7.900.000đ",
      oldPrice: "24.600.000đ",
      discountBadge: "bớt 68%",
      perSessionNote: "Tính ra khoảng 263k mỗi buổi",
      items: [
        { label: "Detox da 4F làm sạch sâu", detail: "600k/buổi × 10" },
        { label: "Chăm sóc da cao cấp chuyên sâu", detail: "600k/buổi × 10" },
        { label: "Cấy Meso Cocktails phục hồi đa tầng", detail: "3.000k/buổi × 1" },
        { label: "Laser Toning xử lý sắc tố", detail: "1.500k/buổi × 3" },
        { label: "Peel trẻ hóa căng bóng The Glow", detail: "1.000k/buổi × 3" },
        { label: "Điện di phục hồi & khóa ẩm", detail: "700k/buổi × 3" }
      ]
    }
  ],

  priceTabs: [
    {
      id: "shr",
      label: "Triệt lông SHR (9 vùng)",
      caption: "Giá cho một lần làm theo từng vùng. Thanh hồng là phần tiết kiệm so với giá niêm yết gốc.",
      rows: [
        { zone: "Nách", listPrice: "1,5tr", spaPrice: "300k", savePercent: 80 },
        { zone: "Mép", listPrice: "1tr", spaPrice: "250k", savePercent: 75 },
        { zone: "Cả tay", listPrice: "3,5tr", spaPrice: "1,1tr", savePercent: 69 },
        { zone: "1/2 tay", listPrice: "2,5tr", spaPrice: "800k", savePercent: 68 },
        { zone: "Cả chân", listPrice: "4,5tr", spaPrice: "1,4tr", savePercent: 69 },
        { zone: "1/2 chân", listPrice: "3tr", spaPrice: "1,2tr", savePercent: 60 },
        { zone: "Mặt", listPrice: "3tr", spaPrice: "700k", savePercent: 77 },
        { zone: "Bikini", listPrice: "3tr", spaPrice: "950k", savePercent: 68 },
        { zone: "Bụng", listPrice: "4tr", spaPrice: "1,1tr", savePercent: 73 }
      ]
    },
    {
      id: "skin",
      label: "Chăm sóc & Đặc trị da lẻ",
      caption: "Áp dụng cho khách trải nghiệm lẻ từng buổi — đã bao gồm soi da và tư vấn phác đồ tại nhà.",
      rows: [
        { zone: "Peel căng bóng The Glow Revolution", listPrice: "2,2tr", spaPrice: "1,5tr", savePercent: 32 },
        { zone: "Detox 4F thải độc & làm sạch sâu", listPrice: "900k", spaPrice: "600k", savePercent: 33 },
        { zone: "Trị mụn vi sinh chuẩn Y khoa (60p)", listPrice: "1,2tr", spaPrice: "790k", savePercent: 34 },
        { zone: "Điện di phục hồi da mỏng yếu", listPrice: "1tr", spaPrice: "700k", savePercent: 30 },
        { zone: "Cấy tinh chất Meso căng bóng", listPrice: "4,5tr", spaPrice: "3tr", savePercent: 33 },
        { zone: "Buổi lẻ đặc trị sắc tố Melastop", listPrice: "2,5tr", spaPrice: "1,8tr", savePercent: 28 }
      ]
    }
  ],

  trustSection: {
    title: "Mỹ phẩm chuyên nghiệp, mở ngay trước mặt khách",
    bullets: [
      "Dược mỹ phẩm chuẩn GMP & công bố Sở Y tế (Dr.NEXClinic, Dr.Lavic, Rejin, Thalgo Pháp).",
      "Khăn, ga và dụng cụ tiệt trùng thay mới hoàn toàn cho từng khách.",
      "Phòng nhiều giường có rèm riêng tư, gương lớn, không gian yên tĩnh thư giãn.",
      "Trợ lý AI chăm khách 24/7 nhắc lịch thoa dưỡng & giữ chỗ qua Zalo cực tiện."
    ],
    ctaLabel: "Hỏi lịch trống qua Zalo"
  },

  testimonials: [
    {
      name: "Chị Minh Hằng (38 tuổi)",
      tag: "Combo 30 buổi & Phục hồi da nám",
      quote: "Mình thích nhất là ở đây nói chuyện rất thật, soi da xong báo rõ lộ trình chứ không chèo kéo mua thêm. Đi được nửa gói mà da sáng và mịn lên thấy rõ."
    },
    {
      name: "Chị Thu Thảo (31 tuổi)",
      tag: "Peel căng bóng The Glow Revolution",
      quote: "Phòng sạch, thơm dịu và yên tĩnh. Làm xong 1 buổi căng bóng mà không hề đỏ rát hay phải nghỉ làm. Đặt lịch qua Zalo tối muộn vẫn có trợ lý phản hồi ngay."
    },
    {
      name: "Bạn Khánh Linh (26 tuổi)",
      tag: "Triệt lông SHR & Detox 4F",
      quote: "Bảng giá công khai ngay trên web nên đi làm rất yên tâm, không sợ bị báo giá trên trời. Kỹ thuật viên nhẹ tay và kỹ cực kỳ."
    }
  ],

  bookingServices: [
    "Combo 10 buổi (4.200.000đ)",
    "Combo 30 buổi (7.900.000đ)",
    "Peel căng bóng The Glow Revolution",
    "Tư vấn phác đồ Nám Melastop 3+3",
    "Triệt lông SHR theo vùng",
    "Soi da & tư vấn miễn phí"
  ],

  aiTraining: {
    consultantName: "Minh Anh",
    toneRule: "Ấm áp, lễ phép, xưng em gọi chị; mỗi tin nhắn chỉ 1–2 câu cực ngắn (25–45 chữ) rồi kết thúc bằng đúng 1 câu hỏi mở dễ trả lời để đánh bóng bàn với khách.",
    extraKnowledge:
      "- Phác đồ chủ lực chuẩn GMP: Peel căng bóng The Glow Revolution (Dr.Lavic), Đặc trị nám Melastop 3+3 (40 ngày), Trị mụn vi sinh 7 ngày, Dược mỹ phẩm Rejin Hàn Quốc.\n- Cam kết: Không sưng, không bong mảng xấu, đi làm bình thường; soi da bằng máy miễn phí 100% trước khi quyết định.\n- Tiện ích: Có phòng riêng yên tĩnh, nhận lịch sau 18h và cuối tuần, có chỗ đỗ xe thuận tiện.",
    customFaqs: [
      {
        keywords: "bảo hành, cam kết, tái nám",
        answer: "Bên em có lộ trình dưỡng phục hồi tại nhà kèm soi da định kỳ để giữ nền da khỏe, hạn chế tối đa tái nám chị nhé! Trước đây chị từng bị tái nám sau khi làm ở đâu chưa ạ?"
      },
      {
        keywords: "đỗ xe, gửi xe, ô tô",
        answer: "Dạ ngay cạnh spa có chỗ gửi xe máy và đỗ ô tô rất tiện ạ. Chị định ghé khung giờ nào để em giữ phòng riêng và dặn lễ tân đón mình nhé?"
      }
    ]
  }
};

// Tự động ưu tiên cấu hình vừa lưu từ trang Quản trị Admin (localStorage)
(function () {
  try {
    const saved = localStorage.getItem("NEX_SPA_LIVE_CONFIG");
    window.SPA_CONFIG = saved ? Object.assign({}, window.DEFAULT_SPA_CONFIG, JSON.parse(saved)) : window.DEFAULT_SPA_CONFIG;
  } catch (e) {
    window.SPA_CONFIG = window.DEFAULT_SPA_CONFIG;
  }
})();
