export type VideoMeta = { title: string; desc: string; tags: string[] };

export type Niche = {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  features: { icon: string; text: string }[];
  color: string;
  stat: string;
  statLabel: string;
  video: VideoMeta;
};

export const niches: Niche[] = [
  {
    key: "telemedicine",
    title: "الطب عن بُعد",
    subtitle: "Telemedicine",
    description:
      "منصات الاستشارة الطبية عبر الفيديو والصوت والنص، تربط المرضى بالأطباء في أي مكان وفي أي وقت بأمان كامل ومطابقة لمعايير HIPAA و GDPR.",
    features: [
      { icon: "V", text: "مكالمات فيديو مشفرة عالية الجودة بتقنية WebRTC" },
      { icon: "R", text: "وصفات طبية رقمية معتمدة بتوقيع إلكتروني" },
      { icon: "M", text: "متابعة المرضى المزمنين عن بُعد" },
      { icon: "S", text: "جدولة المواعيد الذكية وتذكيرات تلقائية" },
    ],
    color: "#00C4B3",
    stat: "45%",
    statLabel: "نمو سنوي في السوق",
    video: {
      title: "بناء منصة Telemedicine",
      desc: "شرح تفصيلي لمعمارية منصات الطب عن بُعد، اختيار مزوّد WebRTC، إدارة الجلسات، تشفير البيانات، والتكامل مع أنظمة EHR.",
      tags: ["WebRTC", "Video", "HIPAA"],
    },
  },
  {
    key: "ehr",
    title: "السجلات الطبية الإلكترونية",
    subtitle: "EHR / EMR",
    description:
      "أنظمة لتخزين وإدارة السجلات الصحية الكاملة للمرضى رقمياً مع دعم معايير التشغيل البيني HL7 FHIR وتكامل سلس مع المختبرات والصيدليات.",
    features: [
      { icon: "D", text: "ملف طبي موحّد لكل مريض" },
      { icon: "F", text: "دعم كامل لمعيار HL7 FHIR" },
      { icon: "L", text: "تكامل مع المختبرات والأشعة" },
      { icon: "A", text: "تدقيق كامل لكل عملية وصول" },
    ],
    color: "#00E5D3",
    stat: "78%",
    statLabel: "من المستشفيات تستخدم EHR",
    video: {
      title: "تصميم نظام EHR متوافق",
      desc: "كيف تصمم قاعدة بيانات سجلات طبية تدعم FHIR، تطبق RBAC الصارم، وتخزن البيانات بتشفير على مستوى الحقول.",
      tags: ["EHR", "FHIR", "PostgreSQL"],
    },
  },
  {
    key: "tracking",
    title: "تتبّع الصحة الشخصية",
    subtitle: "Health Tracking",
    description:
      "تطبيقات تجمع بيانات الأنشطة اليومية والعلامات الحيوية من الأجهزة القابلة للارتداء وتحلّلها لتقديم رؤى شخصية للمستخدم.",
    features: [
      { icon: "W", text: "تكامل مع Apple Health و Google Fit" },
      { icon: "B", text: "قراءة العلامات الحيوية لحظياً" },
      { icon: "G", text: "أهداف ذكية وتحفيز سلوكي" },
      { icon: "C", text: "مزامنة سحابية آمنة" },
    ],
    color: "#FF6B35",
    stat: "1.2B",
    statLabel: "جهاز قابل للارتداء عالمياً",
    video: {
      title: "بناء تطبيق تتبّع صحي",
      desc: "دمج HealthKit و Google Fit، تخزين السلاسل الزمنية، حساب المقاييس الذكية، وعرضها برسوم تفاعلية.",
      tags: ["Wearables", "HealthKit", "Mobile"],
    },
  },
  {
    key: "pharmacy",
    title: "الصيدلية الرقمية",
    subtitle: "E-Pharmacy",
    description:
      "منصات لطلب الأدوية إلكترونياً مع تحقق من الوصفات الطبية، إدارة المخزون، التذكير بمواعيد الجرعات، والتوصيل المنزلي.",
    features: [
      { icon: "Rx", text: "التحقق من الوصفات الطبية الرقمية" },
      { icon: "I", text: "إدارة المخزون لحظياً" },
      { icon: "T", text: "تذكير المرضى بالجرعات" },
      { icon: "D", text: "تتبع التوصيل المنزلي" },
    ],
    color: "#00C4B3",
    stat: "180B$",
    statLabel: "حجم السوق المتوقع 2028",
    video: {
      title: "منصة صيدلية إلكترونية متكاملة",
      desc: "تصميم workflow الوصفات، التكامل مع شركات الشحن، اكتشاف التداخلات الدوائية بالذكاء الاصطناعي.",
      tags: ["Pharmacy", "Workflow", "AI"],
    },
  },
  {
    key: "ai",
    title: "الذكاء الاصطناعي الطبي",
    subtitle: "Medical AI",
    description:
      "حلول تشخيصية مدعومة بالتعلم العميق لتحليل الصور الطبية، التنبؤ بالأمراض، ودعم القرار السريري للأطباء.",
    features: [
      { icon: "X", text: "تحليل الأشعة بدقة عالية" },
      { icon: "P", text: "نماذج تنبؤية للمخاطر" },
      { icon: "N", text: "معالجة اللغة الطبية الطبيعية" },
      { icon: "S", text: "دعم القرار السريري" },
    ],
    color: "#FF6B35",
    stat: "95%",
    statLabel: "دقة في تحليل الصور",
    video: {
      title: "نماذج AI للتشخيص الطبي",
      desc: "تدريب نماذج CNN لتصنيف الأشعة، إعداد بيانات DICOM، التحقق السريري، والنشر مع مراقبة الانحراف.",
      tags: ["AI", "Deep Learning", "DICOM"],
    },
  },
];

export type ComplianceItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  badge: string;
  description: string;
  requirements: string[];
  tooltipText: string;
  video: VideoMeta;
};

export const compliance: ComplianceItem[] = [
  {
    id: "hipaa",
    title: "HIPAA",
    subtitle: "قانون حماية بيانات المرضى الأمريكي",
    icon: "SH",
    color: "#00C4B3",
    badge: "إلزامي في USA",
    description:
      "يُلزم كل منصة صحية رقمية بتشفير البيانات الصحية المحمية (PHI)، وإدارة الوصول بدقة، والاحتفاظ بسجل تدقيق كامل لكل العمليات.",
    requirements: ["تشفير AES-256", "سجل وصول كامل", "اتفاقية BAA مع الموردين", "تدريب الموظفين سنوياً"],
    tooltipText: "يشمل: تشفير البيانات، إدارة الوصول، سياسة الاحتفاظ، والإشعار الإلزامي بالخرق خلال 60 يوماً.",
    video: {
      title: "شرح HIPAA للمطورين",
      desc: "ما هو HIPAA، من يخضع له، البنود التقنية الإلزامية، وكيف تطبقه في معماريتك من اليوم الأول.",
      tags: ["HIPAA", "Security", "Compliance"],
    },
  },
  {
    id: "gdpr",
    title: "GDPR",
    subtitle: "اللائحة الأوروبية لحماية البيانات",
    icon: "EU",
    color: "#00E5D3",
    badge: "إلزامي في EU",
    description:
      "يطبَّق على أي منصة تخدم مستخدمين في الاتحاد الأوروبي، ويمنح المستخدم حقوقاً صريحة في الوصول والتعديل والحذف.",
    requirements: ["الموافقة الصريحة", "الحق في النسيان", "نقل البيانات", "تعيين DPO"],
    tooltipText: "غرامات تصل إلى 4% من الإيرادات السنوية العالمية أو 20 مليون يورو، أيهما أعلى.",
    video: {
      title: "تطبيق GDPR عملياً",
      desc: "نموذج بيانات شفاف، نظام موافقات حبيبي، عمليات حذف فعلية وليست منطقية، وتوثيق سجلات المعالجة.",
      tags: ["GDPR", "Privacy", "EU"],
    },
  },
  {
    id: "fda",
    title: "FDA 21 CFR",
    subtitle: "اعتماد إدارة الغذاء والدواء",
    icon: "Rx",
    color: "#FF6B35",
    badge: "للأجهزة الطبية",
    description:
      "للبرمجيات التي تُصنَّف كأجهزة طبية (SaMD)، يجب اتباع متطلبات تصنيف صارمة، توثيق دورة التطوير، والتحقق السريري.",
    requirements: ["تصنيف الجهاز (Class I-III)", "وثائق DHF كاملة", "تحقق وتثبيت", "ما بعد التسويق"],
    tooltipText: "تطبيقات حاسبات الجرعات وتشخيص الأمراض غالباً ما تصنّف SaMD وتحتاج تصريح FDA قبل الإطلاق.",
    video: {
      title: "FDA لتطبيقات SaMD",
      desc: "متى يُعتبر تطبيقك جهازاً طبياً، مسارات الموافقة (510k، De Novo، PMA)، وما يتوقعه المراجعون.",
      tags: ["FDA", "SaMD", "Regulation"],
    },
  },
  {
    id: "iso",
    title: "ISO 27001",
    subtitle: "المعيار الدولي لأمن المعلومات",
    icon: "ISO",
    color: "#00C4B3",
    badge: "معيار دولي",
    description:
      "إطار شامل لإدارة أمن المعلومات (ISMS) يثبت للعملاء والشركاء أن ممارساتك في حماية البيانات تتبع أفضل المعايير.",
    requirements: ["تقييم المخاطر", "ضوابط 114", "مراجعة داخلية", "تدقيق خارجي"],
    tooltipText: "المسار العام: 6-12 شهر إعداد، تدقيق Stage 1 ثم Stage 2، وتجديد كل 3 سنوات.",
    video: {
      title: "الطريق إلى ISO 27001",
      desc: "خطوات بناء ISMS، توثيق السياسات، إجراء تقييم المخاطر، واختيار المُدقّق المعتمد.",
      tags: ["ISO", "Security", "ISMS"],
    },
  },
];

export type MvpFeature = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  progress: { label: string; value: number }[];
  video: VideoMeta;
};

export const mvpFeatures: MvpFeature[] = [
  {
    id: "auth",
    title: "المصادقة وإدارة الأدوار",
    subtitle: "Authentication & RBAC",
    description:
      "نظام مصادقة قوي يدعم البريد، الهاتف، والمصادقة متعددة العوامل، مع إدارة أدوار دقيقة (مريض، طبيب، صيدلي، مسؤول).",
    bullets: [
      "تسجيل دخول بالبريد + OTP عبر SMS",
      "MFA إلزامية لحسابات الأطباء",
      "RBAC على مستوى الصف والعمود",
      "جلسات قصيرة + Refresh tokens",
    ],
    progress: [
      { label: "أمان الحسابات", value: 95 },
      { label: "تجربة المستخدم", value: 88 },
      { label: "قابلية التوسع", value: 92 },
    ],
    video: {
      title: "بناء نظام Auth طبي",
      desc: "تصميم تدفق MFA متوافق، تخزين الجلسات، استرداد الحسابات بأمان، وتدقيق الوصول.",
      tags: ["Auth", "MFA", "RBAC"],
    },
  },
  {
    id: "appointments",
    title: "حجز المواعيد الذكي",
    subtitle: "Smart Scheduling",
    description:
      "محرك حجز يعالج جداول الأطباء المعقدة، مناطق زمنية متعددة، ومنع التعارضات مع تذكيرات تلقائية للمريض والطبيب.",
    bullets: [
      "تقويم لحظي يمنع التعارض",
      "دعم المناطق الزمنية للمسافرين",
      "تذكير عبر SMS / Email / Push",
      "إعادة جدولة بنقرة واحدة",
    ],
    progress: [
      { label: "دقة التقويم", value: 98 },
      { label: "نسبة الحضور", value: 84 },
      { label: "رضا المرضى", value: 91 },
    ],
    video: {
      title: "محرك جدولة المواعيد",
      desc: "نمذجة فترات الطبيب، خوارزمية اقتراح الفترات، إدارة الإلغاءات، وتقليل عدم الحضور.",
      tags: ["Scheduling", "Calendar", "UX"],
    },
  },
  {
    id: "video",
    title: "الاستشارة المرئية",
    subtitle: "Video Consultations",
    description:
      "غرف فيديو مشفرة طرف-إلى-طرف بتقنية WebRTC مع دعم مشاركة الشاشة، رفع التقارير، ودردشة نصية لحظية.",
    bullets: [
      "تشفير E2E بمعيار DTLS-SRTP",
      "مشاركة شاشة وتقارير DICOM",
      "تسجيل الجلسة بإذن صريح",
      "جودة تكيفية للشبكات الضعيفة",
    ],
    progress: [
      { label: "جودة الاتصال", value: 93 },
      { label: "الأمان", value: 99 },
      { label: "زمن البدء", value: 87 },
    ],
    video: {
      title: "غرف فيديو طبية آمنة",
      desc: "اختيار مزوّد WebRTC، إدارة TURN، التعامل مع انقطاع الشبكة، وتسجيل الجلسات بشكل قانوني.",
      tags: ["WebRTC", "Video", "E2E"],
    },
  },
  {
    id: "records",
    title: "السجل الطبي الموحّد",
    subtitle: "Unified Medical Record",
    description:
      "ملف طبي شامل لكل مريض يجمع التشخيصات، الوصفات، نتائج المختبر، والصور الطبية بتنسيق FHIR قابل للتبادل.",
    bullets: [
      "موارد FHIR R4 كاملة",
      "خط زمني للأحداث الطبية",
      "بحث ذكي في النصوص الطبية",
      "تصدير PDF موقّع رقمياً",
    ],
    progress: [
      { label: "التوافق مع FHIR", value: 96 },
      { label: "سرعة البحث", value: 89 },
      { label: "اكتمال البيانات", value: 90 },
    ],
    video: {
      title: "نمذجة السجل الطبي",
      desc: "تصميم مخطط FHIR، فهرسة Postgres للبحث، تخزين المرفقات في S3 مشفّرة، وتدقيق الوصول.",
      tags: ["FHIR", "Records", "Search"],
    },
  },
  {
    id: "payments",
    title: "المدفوعات والتأمين",
    subtitle: "Payments & Insurance",
    description:
      "تكامل مع بوابات الدفع المحلية والعالمية، التحقق من تغطية التأمين لحظياً، وإصدار فواتير ضريبية متوافقة.",
    bullets: [
      "دعم Mada، Visa، Apple Pay",
      "تحقق التأمين عبر EDI 270/271",
      "فواتير VAT متوافقة محلياً",
      "استرداد بنقرة وتسوية تلقائية",
    ],
    progress: [
      { label: "نسبة نجاح الدفع", value: 97 },
      { label: "سرعة المعالجة", value: 92 },
      { label: "دقة التأمين", value: 86 },
    ],
    video: {
      title: "دمج المدفوعات الطبية",
      desc: "اختيار البوابة، إدارة 3DS، التعامل مع مطالبات التأمين، والتسويات اليومية الآلية.",
      tags: ["Payments", "Insurance", "Stripe"],
    },
  },
];

export type Tech = {
  symbol: string;
  name: string;
  category: string;
  description: string;
  level: number;
  color: string;
  detail: string;
};

export const techStack: Tech[] = [
  { symbol: "Rct", name: "React.js", category: "Frontend", description: "مكتبة UI لبناء واجهات سريعة وتفاعلية بمكونات قابلة لإعادة الاستخدام", level: 92, color: "#61DAFB",
    detail: "React مع TypeScript هو الخيار الأمثل لمنصات HealthTech نظراً لقابلية إعادة استخدام المكونات، النظام البيئي الضخم، ودعم SSR لتحسين الأداء وSEO." },
  { symbol: "Nxt", name: "Next.js", category: "Framework", description: "إطار React متكامل بدعم SSR و SSG و API Routes", level: 88, color: "#ffffff",
    detail: "Next.js يقدم SSR و edge functions جاهزة، مما يقلل زمن استجابة المنصات الطبية ويحسّن الترتيب في محركات البحث." },
  { symbol: "ND", name: "Node.js", category: "Backend", description: "بيئة تشغيل JavaScript على الخادم بأداء عالٍ", level: 85, color: "#68A063",
    detail: "Node.js مثالي للـ APIs الطبية ذات الحمل العالي بفضل نموذج I/O غير المتزامن، ومجتمع NPM الواسع." },
  { symbol: "PG", name: "PostgreSQL", category: "Database", description: "قاعدة بيانات علائقية قوية بدعم JSON و RLS", level: 80, color: "#336791",
    detail: "PostgreSQL يوفر Row-Level Security بشكل أصيل، مما يتيح فرض سياسات HIPAA على مستوى الصف مباشرة في القاعدة." },
  { symbol: "AW", name: "AWS", category: "Cloud", description: "بنية تحتية سحابية شاملة مع خدمات HIPAA-eligible", level: 78, color: "#FF9900",
    detail: "AWS يوفر BAA رسمياً ويغطي عشرات الخدمات بحالة HIPAA-eligible، مما يبسّط الامتثال للمنصات الصحية." },
  { symbol: "DC", name: "Docker", category: "DevOps", description: "حاويات لتغليف التطبيقات ونشرها بشكل موحد", level: 75, color: "#2496ED",
    detail: "Docker يضمن أن البيئة الإنتاجية متطابقة مع التطوير، ويسهّل النشر على Kubernetes للتوسع الأفقي." },
  { symbol: "ML", name: "TensorFlow", category: "AI/ML", description: "إطار عمل للتعلم العميق لبناء نماذج تشخيصية", level: 70, color: "#FF6F00",
    detail: "TensorFlow مع Keras يسرّع بناء نماذج CNN لتحليل الأشعة، ويدعم النشر على الحافة لتقليل زمن التشخيص." },
  { symbol: "HL7", name: "HL7 FHIR", category: "Standards", description: "المعيار الحديث لتبادل البيانات الصحية بين الأنظمة", level: 82, color: "#00C4B3",
    detail: "FHIR يستخدم REST و JSON، مما يجعل تكامل المنصات الصحية أبسط بكثير من معايير HL7 v2 التقليدية." },
];

export type Phase = {
  number: string;
  period: string;
  title: string;
  description: string;
  tags: string[];
  color: string;
  details: string;
};

export const phases: Phase[] = [
  {
    number: "01",
    period: "الأشهر 1-3",
    title: "البحث والتأسيس",
    description: "تحليل السوق، تحديد الجمهور، متطلبات الامتثال، وتشكيل الفريق المؤسس.",
    tags: ["Market Research", "Team Building", "Compliance"],
    color: "#00C4B3",
    details:
      "في هذه المرحلة تُحدَّد المشكلة الطبية المستهدفة، تُجرى مقابلات مع الأطباء والمرضى، تُحدَّد المتطلبات القانونية في كل سوق مستهدف، ويُبنى فريق نواة يجمع بين الخبرة الطبية والتقنية.",
  },
  {
    number: "02",
    period: "الأشهر 4-6",
    title: "بناء MVP",
    description: "تطوير النسخة الأولى بأبسط مجموعة ميزات تختبر الفرضية الأساسية.",
    tags: ["Development", "Design", "Testing"],
    color: "#00E5D3",
    details:
      "تركيز كامل على المسار الذهبي: تسجيل، حجز، استشارة، وفاتورة. تجنب تماماً ميزات «جميلة لكن غير ضرورية» وأعطِ الأولوية للأمان والامتثال من اليوم الأول.",
  },
  {
    number: "03",
    period: "الأشهر 7-9",
    title: "الاختبار والإطلاق",
    description: "Beta مغلقة، اختبارات سريرية، تدقيق أمني، ثم إطلاق محدود.",
    tags: ["Beta", "Launch", "Marketing"],
    color: "#FF6B35",
    details:
      "اختيار 3-5 عيادات شريكة لتجربة Beta، إجراء اختبار اختراق رسمي، تجهيز خطة دعم 24/7، وإطلاق تدريجي يبدأ بمدينة واحدة قبل التوسع.",
  },
  {
    number: "04",
    period: "الأشهر 10-12",
    title: "التوسع والنمو",
    description: "توسعة جغرافية، شراكات تأمينية، وإضافة ميزات الذكاء الاصطناعي.",
    tags: ["Scale", "AI", "Partnerships"],
    color: "#00C4B3",
    details:
      "التوسع لمدن أخرى، إبرام عقود مع شركات التأمين، إطلاق وحدات الذكاء الاصطناعي للتشخيص المساعد، وبناء فريق نمو وعلاقات مع المنظومة الطبية.",
  },
];

export type QuizQ = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

export const quizData: QuizQ[] = [
  {
    question: "ما هو القانون الأمريكي الذي ينظم حماية البيانات الصحية الإلكترونية؟",
    options: ["GDPR", "HIPAA", "FDA 21 CFR", "ISO 27001"],
    correct: 1,
    explanation: "HIPAA هو القانون الفيدرالي الأمريكي الذي يُلزم مقدمي الرعاية الصحية بحماية بيانات المرضى المحمية (PHI).",
  },
  {
    question: "أي من التقنيات التالية يُستخدم للاتصال المرئي في منصات Telemedicine؟",
    options: ["GraphQL", "WebRTC", "REST API", "WebSocket فقط"],
    correct: 1,
    explanation: "WebRTC هو المعيار المفتوح لبث الفيديو والصوت في الوقت الفعلي مباشرة في المتصفح دون مكوّنات إضافية.",
  },
  {
    question: "ما هو المصطلح الصحيح لنظام السجلات الطبية الإلكترونية؟",
    options: ["ERP", "CRM", "EHR/EMR", "LIS"],
    correct: 2,
    explanation: "EHR (Electronic Health Record) أو EMR هو النظام الرقمي لتخزين وإدارة السجلات الطبية للمرضى.",
  },
  {
    question: "ما هو المعيار العالمي لتبادل البيانات الصحية الرقمية بين الأنظمة؟",
    options: ["JSON-LD", "HL7 FHIR", "DICOM فقط", "XML Schema"],
    correct: 1,
    explanation: "HL7 FHIR هو المعيار الحديث والأوسع انتشاراً لتبادل البيانات الصحية بين الأنظمة المختلفة.",
  },
  {
    question: "في بناء MVP لمنصة HealthTech، ما هي أولى الخطوات الإلزامية؟",
    options: [
      "تصميم الواجهة فوراً",
      "تحديد متطلبات الامتثال القانوني",
      "تطوير تطبيق الموبايل",
      "التسويق الرقمي",
    ],
    correct: 1,
    explanation:
      "تحديد متطلبات الامتثال (HIPAA/GDPR) أولاً ضروري لأن تكلفة إضافتها لاحقاً تتضاعف وقد توقف المنتج كلياً.",
  },
];