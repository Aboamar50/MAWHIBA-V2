export const clubs = [
  { id: "hilal", name: "نادي الهلال", short: "الهلال", city: "الرياض", color: "#4d8dff", initials: "هـ", followers: "2.4M", founded: "1957", stadium: "المملكة أرينا" },
  { id: "ittihad", name: "نادي الاتحاد", short: "الاتحاد", city: "جدة", color: "#f2bb48", initials: "ا", followers: "1.8M", founded: "1927", stadium: "الجوهرة المشعة" },
  { id: "ahli", name: "النادي الأهلي", short: "الأهلي", city: "جدة", color: "#69e88c", initials: "أ", followers: "1.5M", founded: "1937", stadium: "ملعب الإنماء" },
  { id: "nasr", name: "نادي النصر", short: "النصر", city: "الرياض", color: "#ffd23f", initials: "ن", followers: "2.1M", founded: "1955", stadium: "الأول بارك" },
  { id: "qadsia", name: "نادي القادسية", short: "القادسية", city: "الخبر", color: "#f45f55", initials: "ق", followers: "640K", founded: "1967", stadium: "ملعب الأمير سعود" },
  { id: "fateh", name: "نادي الفتح", short: "الفتح", city: "الأحساء", color: "#ee8b3a", initials: "ف", followers: "420K", founded: "1958", stadium: "نادي الفتح" },
];

export const teams = [
  { id: "hilal-first", name: "الهلال الأول", club: "نادي الهلال", category: "الدوري الممتاز", color: "#4d8dff", players: 28, next: "الهلال × الاتحاد" },
  { id: "ittihad-first", name: "الاتحاد الأول", club: "نادي الاتحاد", category: "الدوري الممتاز", color: "#f2bb48", players: 29, next: "الهلال × الاتحاد" },
  { id: "ahli-u21", name: "الأهلي تحت 21", club: "النادي الأهلي", category: "تحت 21 سنة", color: "#69e88c", players: 25, next: "الأهلي × القادسية" },
  { id: "nasr-u18", name: "النصر تحت 18", club: "نادي النصر", category: "تحت 18 سنة", color: "#ffd23f", players: 24, next: "النصر × الفتح" },
];

export const players = [
  { id: "salem", name: "سالم الدوسري", position: "جناح أيسر", club: "نادي الهلال", team: "الهلال الأول", number: 29, rating: 8.8, goals: 12, assists: 8, color: "#5aa2ff" },
  { id: "firas", name: "فراس البريكان", position: "مهاجم", club: "النادي الأهلي", team: "الأهلي الأول", number: 9, rating: 8.4, goals: 14, assists: 4, color: "#69e88c" },
  { id: "abdulrahman", name: "عبدالرحمن غريب", position: "جناح", club: "نادي النصر", team: "النصر الأول", number: 29, rating: 8.2, goals: 8, assists: 9, color: "#ffd23f" },
  { id: "mohammed", name: "محمد كنو", position: "وسط", club: "نادي الهلال", team: "الهلال الأول", number: 28, rating: 8.0, goals: 3, assists: 6, color: "#4d8dff" },
  { id: "talal", name: "طلال حاجي", position: "مهاجم", club: "نادي الاتحاد", team: "الاتحاد الأول", number: 52, rating: 7.9, goals: 7, assists: 3, color: "#f2bb48" },
  { id: "layth", name: "ليث العتيبي", position: "حارس مرمى", club: "نادي القادسية", team: "القادسية الأول", number: 1, rating: 7.7, goals: 0, assists: 1, color: "#f45f55" },
];

export const matches = [
  { id: "m1", time: "20:00", date: "اليوم", home: "الهلال", away: "الاتحاد", homeShort: "هـ", awayShort: "ا", homeColor: "#4d8dff", awayColor: "#f2bb48", competition: "دوري روشن", status: "قادم" },
  { id: "m2", time: "21:30", date: "اليوم", home: "الأهلي", away: "القادسية", homeShort: "أ", awayShort: "ق", homeColor: "#69e88c", awayColor: "#f45f55", competition: "دوري روشن", status: "قادم" },
  { id: "m3", time: "انتهت", date: "أمس", home: "النصر", away: "الفتح", homeShort: "ن", awayShort: "ف", homeColor: "#ffd23f", awayColor: "#ee8b3a", competition: "دوري روشن", status: "انتهت", score: "3 - 1" },
  { id: "m4", time: "16:45", date: "غدًا", home: "الشباب", away: "التعاون", homeShort: "ش", awayShort: "ت", homeColor: "#f4f4f4", awayColor: "#f45f55", competition: "كأس الملك", status: "قادم" },
];

export const news = [
  { id: "n1", category: "أخبار الأندية", title: "موهبة تطلق موسمها الجديد باكتشافات كروية واعدة", excerpt: "منصة واحدة تجمع آخر الأخبار والنتائج والفرص لكل محبي كرة القدم.", time: "منذ ساعتين", accent: "blue", image: "/mawhiba-video.jpg" },
  { id: "n2", category: "الدوري المحلي", title: "الهلال والاتحاد.. قمة مرتقبة في الجولة القادمة", excerpt: "ترقب جماهيري كبير قبل مواجهة القمة في دوري روشن.", time: "منذ 4 ساعات", accent: "green", image: "/mawhiba-hero.jpg" },
  { id: "n3", category: "مواهب", title: "خمسة لاعبين صاعدين تحت مجهر الكشافين هذا الأسبوع", excerpt: "تعرف على الأسماء الأكثر تأثيرًا في مسابقات الفئات السنية.", time: "منذ 6 ساعات", accent: "orange", image: "/mawhiba-video.jpg" },
  { id: "n4", category: "عالمي", title: "أبرز أرقام الأسبوع في ملاعب العالم", excerpt: "قراءة سريعة في الأرقام واللحظات الأهم.", time: "أمس", accent: "blue", image: "/mawhiba-hero.jpg" },
];

export const competitions = [
  { id: "roshn", name: "دوري روشن السعودي", season: "2025 / 2026", teams: 18, status: "نشطة", color: "#69e88c", champion: "الهلال" },
  { id: "king", name: "كأس خادم الحرمين الشريفين", season: "2025 / 2026", teams: 32, status: "نشطة", color: "#ff8b39", champion: "قريبًا" },
  { id: "youth", name: "بطولة موهبة للفئات السنية", season: "النسخة الأولى", teams: 24, status: "تسجيل مفتوح", color: "#4d8dff", champion: "قريبًا" },
  { id: "popular", name: "بطولة الفرق الشعبية", season: "صيف موهبة", teams: 64, status: "قريبًا", color: "#c180ff", champion: "قريبًا" },
];

export const standings = [
  { rank: 1, team: "الهلال", played: 12, won: 10, drawn: 1, lost: 1, points: 31, trend: "up" },
  { rank: 2, team: "الاتحاد", played: 12, won: 9, drawn: 2, lost: 1, points: 29, trend: "same" },
  { rank: 3, team: "النصر", played: 12, won: 8, drawn: 2, lost: 2, points: 26, trend: "up" },
  { rank: 4, team: "الأهلي", played: 12, won: 7, drawn: 2, lost: 3, points: 23, trend: "down" },
  { rank: 5, team: "القادسية", played: 12, won: 6, drawn: 3, lost: 3, points: 21, trend: "up" },
  { rank: 6, team: "الفتح", played: 12, won: 5, drawn: 2, lost: 5, points: 17, trend: "same" },
];

export const directory = [
  { name: "المدربون", count: 184, icon: "coach", description: "مدربون معتمدون وملفات فنية" },
  { name: "الطاقم الطبي", count: 62, icon: "medical", description: "أخصائيون وأطقم طبية رياضية" },
  { name: "الحكام", count: 96, icon: "referee", description: "حكام معتمدون للمباريات" },
  { name: "المحللون", count: 48, icon: "analyst", description: "تحليل أداء وبيانات المباريات" },
  { name: "الكشافون", count: 38, icon: "scout", description: "اكتشاف المواهب الجديدة" },
  { name: "الوسطاء", count: 24, icon: "agent", description: "خدمات تمثيل واستشارات" },
];

export const membershipPlans = [
  { name: "البرونزية", price: "مجانية", color: "#cd8b55", features: ["متابعة الأندية والفرق", "أخبار ونتائج يومية", "مشاركة في المجتمع"] },
  { name: "الفضية", price: "29 ر.س / شهر", color: "#b7c2d2", features: ["كل مزايا البرونزية", "إحصائيات متقدمة", "تنبيهات المباريات", "خصومات المتجر"] },
  { name: "الذهبية", price: "59 ر.س / شهر", color: "#f5c84b", features: ["كل مزايا الفضية", "ملف موهبة مميز", "أولوية للكشافين", "دعوات وفعاليات خاصة"] },
];
