import { L, px, text, area, plain, color, image, url, collection, buyHint, statsFields, brandsFields, partnersFields, contactFields, reelsFields, offerFields, writeBundle } from "./kit.mjs";

const IMG = {
  hero: px(5807638, 1300),
  a: px(5807613, 700), b: px(5807635, 700), c: px(5807794, 700), d: px(7476445, 700), e: px(33723004, 700),
  f: px(15049754, 700), g: px(33901357, 700), h: px(37429799, 700), helmet: px(12956080, 600), i: px(5808013, 700),
  j: px(8926744, 700), k: px(34197976, 700), l: px(34185192, 700), repair: px(6334121, 600), m: px(37858364, 700),
  n: px(36685923, 700), o: px(31452637, 700), p: px(5851018, 700), q: px(5807615, 700), r: px(5807533, 700), s: px(25857240, 700),
  thumb: px(5807613, 200),
};

const components = [
  {
    title: "واجهة الانطلاق",
    icon: "sicon-image",
    name: "ride-hero",
    props: { "min-height": "620px" },
    fields: [
      text("kicker", "السطر العلوي", L("موسم الركوب بدأ", "Riding season is on")),
      text("title", "العنوان", L("اطلع للطريق", "Hit the road")),
      text("title_accent", "الكلمة الملونة", L("بدراجتك", "on your bike")),
      area("text", "النص", L("دراجات طريق وجبال ومدينة، نجمعها ونضبطها لك قبل الشحن.", "Road, mountain and city bikes, assembled and tuned before they ship.")),
      collection("specs", "مواصفة", [text("label", "النص", L("", ""), { max: 24 })], [{ label: L("ألمنيوم خفيف", "Light alloy") }, { label: L("٢١ سرعة", "21 speeds") }, { label: L("فرامل قرصية", "Disc brakes") }], 0, 4),
      image("image", "الصورة", "المقاس المقترح 1300×1000 بكسل.", IMG.hero),
      plain("price", "السعر (رقم)", "1450"),
      text("button", "نص الزر", L("اختر دراجتك", "Choose your bike")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "اختر التضاريس",
    icon: "sicon-location",
    name: "terrain-pick",
    props: { "min-height": "540px" },
    fields: [
      text("kicker", "السطر العلوي", L("أين تركب؟", "Where do you ride?")),
      text("title", "العنوان", L("الطريق يحدد الدراجة", "The road picks the bike")),
      area("text", "النص", L("", "")),
      collection("items", "تضاريس", [text("name", "التضاريس", L("", ""), { max: 20 }), text("bike", "نوع الدراجة", L("", ""), { max: 30 }), area("points", "المزايا (سطر لكل ميزة)", L("", "")), plain("price", "يبدأ من", "0"), image("image", "الصورة", "المقاس المقترح 900×650 بكسل.")], [
        { name: L("أسفلت", "Road"), bike: L("دراجة طريق", "Road bike"), points: L("إطارات رفيعة للسرعة\nهيكل كربون أو ألمنيوم\nمقود منحني", "Thin tyres for speed\nCarbon or alloy frame\nDrop handlebars"), price: "2200", image: IMG.a },
        { name: L("جبال", "Mountain"), bike: L("دراجة جبلية", "Mountain bike"), points: L("نوابض أمامية\nإطارات عريضة\nفرامل هيدروليك", "Front suspension\nWide tyres\nHydraulic brakes"), price: "1800", image: IMG.d },
        { name: L("مدينة", "City"), bike: L("دراجة مدينة", "City bike"), points: L("جلسة مستقيمة\nسلة وحامل\nواقي طين", "Upright seat\nBasket and rack\nMudguards"), price: "950", image: IMG.f },
        { name: L("حصى", "Gravel"), bike: L("دراجة حصى", "Gravel bike"), points: L("إطارات متوسطة\nمسافات طويلة\nتركيب حقائب", "Mid-width tyres\nLong distances\nBag mounts"), price: "2600", image: IMG.g },
      ], 1, 6),
      text("button", "نص الزر", L("شاهد الدراجات", "See the bikes")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "مقاس الإطار",
    icon: "sicon-ruler",
    name: "frame-sizer",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("المقاس", "Sizing")),
      text("title", "العنوان", L("أي مقاس يناسب طولك؟", "Which size fits your height?")),
      area("text", "النص", L("", "")),
      plain("start", "الطول عند الفتح (سم)", "172"),
      collection("items", "مقاس", [text("size", "المقاس", L("", ""), { max: 6 }), plain("from", "من (سم)", "150"), plain("to", "إلى (سم)", "165"), text("note", "ملاحظة", L("", ""), { max: 40 })], [
        { size: L("S", "S"), from: "145", to: "164", note: L("إطار ٤٨–٥٠ سم", "48–50 cm frame") },
        { size: L("M", "M"), from: "165", to: "176", note: L("إطار ٥٢–٥٤ سم", "52–54 cm frame") },
        { size: L("L", "L"), from: "177", to: "187", note: L("إطار ٥٦–٥٨ سم", "56–58 cm frame") },
        { size: L("XL", "XL"), from: "188", to: "205", note: L("إطار ٦٠ سم فأكثر", "60 cm and up") },
      ], 2, 6),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "حاسبة التوفير",
    icon: "sicon-calculator",
    name: "commute-saver",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("روح الدوام بالدراجة", "Ride to work")),
      text("title", "العنوان", L("كم توفّر في السنة؟", "How much do you save a year?")),
      area("text", "النص", L("", "")),
      plain("start_km", "المسافة عند الفتح (كم)", "8"),
      plain("days", "أيام الدوام في السنة", "220"),
      plain("cost_per_km", "تكلفة الكيلو بالسيارة", "0.35"),
      text("note", "ملاحظة", L("أرقام تقريبية ذهاباً وإياباً.", "Rough round-trip estimates.")),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "رف الدراجات",
    icon: "sicon-box",
    name: "bike-rack",
    props: { "min-height": "560px" },
    fields: [
      text("kicker", "السطر العلوي", L("المتجر", "Shop")),
      text("title", "العنوان", L("دراجات ومعدات", "Bikes and gear")),
      area("text", "النص", L("", "")),
      collection("items", "منتج", [text("name", "الاسم", L("", ""), { max: 30 }), text("tag", "التصنيف", L("", ""), { max: 16 }), plain("price", "السعر", "0"), image("image", "الصورة", "المقاس المقترح 700×520 بكسل.")], [
        { name: L("سبرنت ٢٢", "Sprint 22"), tag: L("طريق", "Road"), price: "2390", image: IMG.b },
        { name: L("رِدج ٢٩", "Ridge 29"), tag: L("جبلية", "Mountain"), price: "1890", image: IMG.e },
        { name: L("سيتي لوب", "City loop"), tag: L("مدينة", "City"), price: "990", image: IMG.h },
        { name: L("خوذة إيرو", "Aero helmet"), tag: L("معدات", "Gear"), price: "220", image: IMG.helmet },
        { name: L("طقم أدوات", "Tool kit"), tag: L("معدات", "Gear"), price: "140", image: IMG.repair },
        { name: L("ترِيل برو", "Trail pro"), tag: L("جبلية", "Mountain"), price: "3200", image: IMG.i },
      ], 1, 20),
      text("button", "نص الزر", L("كل المنتجات", "All products")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "باقات الصيانة",
    icon: "sicon-settings",
    name: "tune-plans",
    props: { "min-height": "480px" },
    fields: [
      text("kicker", "السطر العلوي", L("الورشة", "Workshop")),
      text("title", "العنوان", L("خلّ دراجتك مثل يومها الأول", "Keep it like day one")),
      area("text", "النص", L("", "")),
      collection("items", "باقة", [text("name", "الاسم", L("", ""), { max: 20 }), plain("price", "السعر", "0"), area("points", "ما تشمله (سطر لكل بند)", L("", ""))], [
        { name: L("فحص سريع", "Quick check"), price: "60", points: L("ضبط الفرامل\nنفخ الإطارات\nتزييت الجنزير", "Brake adjust\nTyre pressure\nChain lube") },
        { name: L("صيانة كاملة", "Full service"), price: "180", points: L("كل ما في الفحص\nضبط القير\nتنظيف عميق\nشد البراغي", "Everything in the check\nGear tuning\nDeep clean\nBolt torque") },
        { name: L("سنوية", "Annual"), price: "450", points: L("٤ صيانات كاملة\nقطع استهلاكية\nأولوية في الورشة", "4 full services\nWear parts included\nWorkshop priority") },
      ], 1, 4),
      text("button", "نص الزر", L("احجز موعد", "Book a slot")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "سجل الراكبين",
    icon: "sicon-chat",
    name: "rider-log",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("من الطريق", "From the road")),
      text("title", "العنوان", L("كيلومترات عملائنا", "Our riders' kilometres")),
      area("text", "النص", L("", "")),
      collection("items", "رأي", [area("text", "الرأي", L("", "")), text("name", "الاسم", L("", ""), { max: 30 }), plain("km", "الكيلومترات", "0"), text("route", "المسار", L("", ""), { max: 30 })], [
        { text: L("الدراجة وصلت مضبوطة، طلعت فيها نفس اليوم.", "The bike arrived tuned; I rode it the same day."), name: L("تركي", "Turki"), km: "1240", route: L("طريق الكورنيش", "Corniche road") },
        { text: L("حاسبة المقاس طلعت دقيقة، الجلسة مريحة جداً.", "The size calculator was spot on; the fit is very comfortable."), name: L("نوف", "Nouf"), km: "560", route: L("حي السفارات", "Diplomatic quarter") },
        { text: L("الصيانة السنوية وفّرت علي كثير.", "The annual service saved me a lot."), name: L("مازن", "Mazen"), km: "3100", route: L("جبال الطائف", "Taif mountains") },
      ], 1, 10),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "محطات الطريق (ريلز)",
    icon: "sicon-image",
    name: "bike-reels",
    props: { "min-height": "560px" },
    fields: reelsFields({ kicker: ["على الطريق", "On the road"], title: ["مقاطع من مشاويرنا", "Clips from our rides"], text: ["", ""],
      items: [
        ["https://videos.pexels.com/video-files/5920993/5920993-sd_540_960_25fps.mp4", "https://images.pexels.com/videos/5920993/pexels-photo-5920993.jpeg?auto=compress&cs=tinysrgb&w=600", ["الانطلاق", "The start"], ["صباح الجمعة", "Friday morning"], ["التضاريس", "Terrain"], "#terrain"],
        ["https://videos.pexels.com/video-files/8992656/8992656-sd_540_960_30fps.mp4", "https://images.pexels.com/photos/5807638/pexels-photo-5807638.jpeg?auto=compress&cs=tinysrgb&w=1300", ["الصعود", "The climb"], ["طريق الجبل", "Mountain road"], ["الدراجات", "Bikes"], "#bikes"],
        ["https://videos.pexels.com/video-files/18151074/18151074-sd_540_960_30fps.mp4", "https://images.pexels.com/videos/18151074/pexels-photo-18151074.jpeg?auto=compress&cs=tinysrgb&w=600", ["المدينة", "The city"], ["مشوار الدوام", "Commute"], ["", ""], ""],
        ["https://videos.pexels.com/video-files/19926259/19926259-sd_540_960_30fps.mp4", "https://images.pexels.com/videos/19926259/pexels-photo-19926259.jpeg?auto=compress&cs=tinysrgb&w=600", ["الورشة", "The workshop"], ["ضبط القير", "Gear tuning"], ["الصيانة", "Service"], "#service"],
      ] }),
  },
  {
    title: "أسئلة الدراجات",
    icon: "sicon-help",
    name: "bike-faq",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("أسئلة", "Questions")),
      text("title", "العنوان", L("قبل الانطلاق", "Before you roll")),
      area("text", "النص", L("", "")),
      collection("items", "سؤال", [text("q", "السؤال", L("", ""), { max: 160 }), area("a", "الجواب", L("", ""))], [
        { q: L("هل تصل الدراجة مجمّعة؟", "Does the bike arrive assembled?"), a: L("نعم، مجمّعة ومضبوطة، تحتاج فقط تركيب الدواسات.", "Yes, assembled and tuned; just fit the pedals.") },
        { q: L("هل يوجد ضمان على الهيكل؟", "Is the frame under warranty?"), a: L("ضمان خمس سنوات على الهيكل وسنة على القطع.", "Five years on the frame and one year on parts.") },
        { q: L("هل يمكن التقسيط؟", "Can I pay in instalments?"), a: L("نعم، على ٤ دفعات بدون فوائد.", "Yes, in 4 interest-free payments.") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "عدّاد المسافة (إحصائيات)",
    icon: "sicon-chart",
    name: "bike-odometer",
    props: { "min-height": "300px" },
    fields: statsFields({
      kicker: ["بالأرقام", "In numbers"], title: ["المسافة حتى الآن", "Distance so far"],
      items: [[["٦٨٠٠", "6,800"], ["دراجة على الطريق", "bikes on the road"]], [["٤٢٠٠", "4,200"], ["صيانة في الورشة", "workshop services"]], [["٥", "5"], ["سنوات ضمان الهيكل", "years frame warranty"]], [["٢٤", "24"], ["ساعة للتجميع", "hours to assemble"]]],
    }),
  },
  {
    title: "صواميل الورش (ماركات)",
    icon: "sicon-award",
    name: "bike-workshops",
    props: { "min-height": "320px" },
    fields: brandsFields({
      kicker: ["الأقسام", "Departments"], title: ["كل ما تحتاجه للركوب", "Everything to ride"],
      items: [
        [["طريق", "Road"], ["٢٤ موديلاً", "24 models"], IMG.j],
        [["جبلية", "Mountain"], ["٣١ موديلاً", "31 models"], IMG.k],
        [["أطفال", "Kids"], ["١٢ موديلاً", "12 models"], IMG.l],
        [["خوذ", "Helmets"], ["٤٠ قطعة", "40 items"], IMG.helmet],
        [["قطع", "Parts"], ["٢٠٠ قطعة", "200 items"], IMG.repair],
      ],
    }),
  },
  {
    title: "أرقام السباق (شركاء النجاح)",
    icon: "sicon-users",
    name: "bike-crew",
    props: { "min-height": "300px" },
    fields: partnersFields({
      kicker: ["شركاء النجاح", "Our partners"], title: ["فريقنا على الطريق", "Our crew on the road"],
      text: ["أندية ومصانع وشركات شحن نركب معها كل موسم.", "Clubs, factories and couriers we ride with every season."],
      items: [[["نادي الدراجات", "Cycling club"], ["فعاليات", "Events"]], [["مصنع الهياكل", "Frame factory"], ["تصنيع", "Making"]], [["ورشة الحي", "Local workshop"], ["صيانة", "Service"]], [["شحن الدراجات", "Bike courier"], ["توصيل", "Delivery"]]],
    }),
  },
  {
    title: "منطقة الصيانة (تواصل سريع)",
    icon: "sicon-phone",
    name: "bike-pit",
    props: { "min-height": "300px" },
    fields: contactFields({
      kicker: ["تواصل سريع", "Quick contact"], title: ["محتار بين دراجتين؟", "Torn between two bikes?"],
      text: ["قل لنا طولك وأين تركب ونرشح لك الأنسب.", "Tell us your height and where you ride; we suggest the best fit."],
      phoneText: ["اتصل بالورشة", "Call the workshop"], waText: ["أرسل طولك", "Send your height"],
      waMessage: ["مرحباً، طولي … وأركب في", "Hello, my height is … and I ride on"],
      hours: ["السبت إلى الخميس ٩ص–١٠م", "Sat–Thu 9 am–10 pm"],
    }),
  },
  {
    title: "رقم السباق (نافذة الخصم)",
    icon: "sicon-star",
    name: "bike-offer",
    props: { "min-height": "320px" },
    fields: offerFields({ kicker: ["رقم المتسابق", "Race number"], title: ["خصم على أول دراجة", "Off your first bike"], text: ["سجّل بالكود واحصل على خوذة بنصف السعر مع الدراجة.", "Use the code and get a half-price helmet with the bike."], percent: ["١٠٪", "10%"], code: "RIDE10", note: ["على الدراجات فوق ١٠٠٠ ر.س.", "On bikes over SAR 1,000."], button: ["اختر دراجتك", "Choose your bike"], image: IMG.m }),
  },
];

const tail = ["bike-odometer", "bike-workshops", "bike-crew", "bike-pit", "bike-offer"];
const templates = [
  { name: "dawwasa", is_default: true, primary_color: "#ff5a1f", order: ["ride-hero", "terrain-pick", "frame-sizer", "commute-saver", "bike-rack", "tune-plans", "rider-log", "bike-reels", "bike-faq", ...tail] },
  { name: "masar", is_default: false, primary_color: "#1f7a5a", order: ["ride-hero", "bike-rack", "frame-sizer", "rider-log", "bike-reels", "bike-faq", ...tail] },
];

writeBundle({
  slug: "tw-bikes-landing",
  name: { ar: "مجموعة الدراجات", en: "Saji Bicycles" },
  description: {
    ar: "صفحتا هبوط لمتاجر الدراجات. دوّاسة تعرض الدراجة حسب التضاريس وحاسبة المقاس والتوفير ورف المنتجات وباقات الصيانة، ومسار تختصر الطريق إلى المنتجات والمقاس والآراء.",
    en: "Two landing pages for bike stores. Dawwasa picks the bike by terrain, sizes the frame, shows commute savings, a product rack and service plans. Masar goes straight to products, sizing and reviews.",
  },
}, components, templates);
