'use strict';
/* ================================================================
   WOSOL CONCIERGE KNOWLEDGE HUB — app.js
   All data + all application logic
   ================================================================ */

// ── LANGUAGE STATE ──────────────────────────────────────────────
let LANG = localStorage.getItem('wkh_lang') || 'ar';
let favPodcasts   = JSON.parse(localStorage.getItem('wkh_fav_pod')  || '[]');
let watchlist     = JSON.parse(localStorage.getItem('wkh_watchlist') || '[]');
let completedDays = JSON.parse(localStorage.getItem('wkh_days')     || '[]');
let completedPod  = JSON.parse(localStorage.getItem('wkh_done_pod') || '[]');
let watchedMovies = JSON.parse(localStorage.getItem('wkh_watched')  || '[]');
let dayNotes      = JSON.parse(localStorage.getItem('wkh_day_notes')|| '{}');
let actionCards   = JSON.parse(localStorage.getItem('wkh_actions')  || '{"ideas":[],"partnerships":[],"scripts":[],"sops":[]}');

// ── PODCASTS DATA ───────────────────────────────────────────────
const PODCASTS = [
  {
    id:'p01', priority:true, rating:10,
    name:'The Luxury Item',
    category_ar:'البراند الفاخر', category_en:'Luxury Branding',
    why_ar:'يساعدك على فهم تموضع الفخامة، الندرة، التسعير الراقي، رغبة العميل الفاخر، وتصور العلامة التجارية — أساس أي خطاب تسويقي في WOSOL.',
    why_en:'Helps understand luxury positioning, scarcity, premium pricing, high-end client desire, and brand perception — core to WOSOL\'s marketing language.',
    learn_ar:'لغة الفخامة · بناء الرغبة · الندرة كاستراتيجية · تسعير الخدمات الراقية',
    learn_en:'Luxury language · Building desire · Scarcity strategy · Premium service pricing',
    start_ar:'ابدأ بحلقة: "Why Luxury Brands Avoid Discounts"',
    start_en:'Start with: "Why Luxury Brands Avoid Discounts"',
    url:'https://podcasts.apple.com/search?term=The%20Luxury%20Item%20podcast'
  },
  {
    id:'p02', priority:true, rating:10,
    name:'The Family Office Podcast',
    category_ar:'الثروة الخاصة / Family Office', category_en:'Private Wealth / Family Office',
    why_ar:'يكشف كيف تفكر المكاتب العائلية في الحفاظ على الثروة والخصوصية والثقة — هذا هو عقل عميل WOSOL Imperial الحقيقي.',
    why_en:'Reveals how family offices think about wealth preservation, privacy, and trust — this is the real mindset of WOSOL\'s Imperial-tier client.',
    learn_ar:'عقلية الثروة المتوارثة · قرارات Family Office · بناء الثقة مع UHNW · الخصوصية كقيمة أساسية',
    learn_en:'Multi-generational wealth mindset · Family Office decisions · Building UHNW trust · Privacy as a core value',
    start_ar:'ابدأ بحلقة تتحدث عن "الخصوصية في العائلات الثرية"',
    start_en:'Start with any episode on "Privacy in Wealthy Families"',
    url:'https://podcasts.apple.com/search?term=The%20Family%20Office%20Podcast'
  },
  {
    id:'p03', priority:true, rating:10,
    name:'Hospitality Daily Podcast',
    category_ar:'الضيافة الفاخرة', category_en:'Luxury Hospitality',
    why_ar:'يُعلِّمك الثقافة التشغيلية للفنادق الفاخرة، وكيف تُبنى تجربة الضيف بمنهجية، والقيادة في قطاع الضيافة.',
    why_en:'Teaches the operational culture of luxury hotels, how guest experience is systematically built, and hospitality leadership.',
    learn_ar:'ثقافة الخدمة الفندقية · SOP الضيافة · ريادة تجربة الضيف · إدارة الجودة',
    learn_en:'Hotel service culture · Hospitality SOPs · Guest experience leadership · Quality management',
    start_ar:'ابدأ بأي حلقة عن "تجربة الضيف"',
    start_en:'Start with any episode tagged "Guest Experience"',
    url:'https://podcasts.apple.com/search?term=Hospitality%20Daily%20Podcast'
  },
  {
    id:'p04', priority:true, rating:10,
    name:'Negotiate Anything',
    category_ar:'التفاوض', category_en:'Negotiation',
    why_ar:'يطور مهاراتك في التفاوض مع الشركاء الفاخرين، وإدارة الاعتراضات، والمحادثات الصعبة، والتواصل التنفيذي.',
    why_en:'Develops your negotiation skills with luxury partners, objection handling, difficult conversations, and executive communication.',
    learn_ar:'فن التفاوض · إدارة الاعتراضات · لغة التأثير · التفاوض مع التنفيذيين',
    learn_en:'Art of negotiation · Objection management · Influence language · C-suite negotiation',
    start_ar:'ابدأ بحلقة: "Negotiating with High-Value Clients"',
    start_en:'Start with: "Negotiating with High-Value Clients"',
    url:'https://podcasts.apple.com/search?term=Negotiate%20Anything%20podcast'
  },
  {
    id:'p05', priority:true, rating:9,
    name:'All-In Podcast',
    category_ar:'الأعمال / المستثمرون', category_en:'Business / Investors / Markets',
    why_ar:'يمنحك لغة المستثمرين والمؤسسين وكيف يفكر أثرياء يعتبرهم كعملاء محتملين لـ WOSOL.',
    why_en:'Gives you the language of investors and founders — how potential WOSOL clients at the highest level actually think.',
    learn_ar:'تفكير المستثمر · ديناميكيات السوق · الشبكات عالية المستوى · لغة صفقات الأعمال',
    learn_en:'Investor thinking · Market dynamics · High-level networking · Business deal language',
    start_ar:'ابدأ بأي حلقة تغطي قرارات الأعمال',
    start_en:'Start with any episode covering major business decisions',
    url:'https://podcasts.apple.com/search?term=All-In%20Podcast'
  },
  {
    id:'p06', priority:false, rating:9,
    name:'Masters of Scale',
    category_ar:'تطوير الأعمال / التوسع', category_en:'Business Development / Scale',
    why_ar:'يُعلِّمك كيف يفكر بناة الأعمال العالمية في التوسع — منهجيات قابلة للتطبيق في WOSOL.',
    why_en:'Teaches how world-class business builders think about scaling — directly applicable to WOSOL growth.',
    learn_ar:'ذهنية التوسع · بناء الأعمال · القيادة الريادية',
    learn_en:'Scale mindset · Business building · Entrepreneurial leadership',
    start_ar:'ابدأ بحلقة Reed Hoffman عن الشراكات',
    start_en:'Start with Reed Hoffman\'s episode on partnerships',
    url:'https://podcasts.apple.com/search?term=Masters%20of%20Scale%20podcast'
  },
  {
    id:'p07', priority:false, rating:9,
    name:'Acquired',
    category_ar:'تاريخ الشركات / الفخامة', category_en:'Business History / Luxury Companies',
    why_ar:'يحكي قصص بناء أكبر الشركات في العالم — حلقة LVMH مرجع إلزامي لكل من يعمل في الفخامة.',
    why_en:'Tells the stories of how the world\'s greatest companies were built — the LVMH episode is mandatory for luxury professionals.',
    learn_ar:'بناء إمبراطوريات الفخامة · استراتيجية الاستحواذ · ذهنية الريادة طويلة المدى',
    learn_en:'Building luxury empires · Acquisition strategy · Long-term founder mindset',
    start_ar:'ابدأ بحلقة LVMH أو Hermès',
    start_en:'Start with the LVMH or Hermès episode',
    url:'https://podcasts.apple.com/search?term=Acquired%20podcast'
  },
  {
    id:'p08', priority:false, rating:9,
    name:'Capital Allocators',
    category_ar:'الأسواق الخاصة / الثروة', category_en:'Private Markets / Wealth',
    why_ar:'يكشف كيف يفكر مديرو الثروات الكبرى — لغة الاستثمار التي يتحدثها عملاء WOSOL.',
    why_en:'Reveals how major wealth managers think — the investment language your WOSOL clients speak.',
    learn_ar:'عقلية إدارة الثروات · الاستثمار في الأسواق الخاصة · التفكير الاستراتيجي طويل المدى',
    learn_en:'Wealth management mindset · Private market investing · Long-horizon strategic thinking',
    start_ar:'ابدأ بأي حلقة تناقش Family Office',
    start_en:'Start with any episode discussing Family Offices',
    url:'https://podcasts.apple.com/search?term=Capital%20Allocators'
  },
  {
    id:'p09', priority:false, rating:8,
    name:'HBR IdeaCast',
    category_ar:'القيادة / الاستراتيجية', category_en:'Leadership / Strategy',
    why_ar:'Harvard Business Review — المرجع الأكاديمي للقيادة والإستراتيجية. يبني عقليتك التجارية.',
    why_en:'Harvard Business Review — the academic reference for leadership and strategy. Builds your business thinking.',
    learn_ar:'القيادة الاستراتيجية · اتخاذ القرار · إدارة المنظمات الراقية',
    learn_en:'Strategic leadership · Decision making · Premium organization management',
    start_ar:'ابدأ بحلقات عن التفاوض أو تجربة العميل',
    start_en:'Start with episodes on negotiation or customer experience',
    url:'https://podcasts.apple.com/search?term=HBR%20IdeaCast'
  },
  {
    id:'p10', priority:false, rating:9,
    name:'The Knowledge Project',
    category_ar:'اتخاذ القرار', category_en:'Decision Making',
    why_ar:'يطور جودة تفكيرك وقراراتك — مهارة نادرة تميز التنفيذيين الراقيين.',
    why_en:'Develops the quality of your thinking and decisions — a rare skill that distinguishes premium executives.',
    learn_ar:'النماذج العقلية · اتخاذ القرار تحت الضغط · التفكير المنظومي',
    learn_en:'Mental models · High-pressure decisions · Systems thinking',
    start_ar:'ابدأ بحلقة عن Mental Models',
    start_en:'Start with the Mental Models episode',
    url:'https://podcasts.apple.com/search?term=The%20Knowledge%20Project%20podcast'
  },
  {
    id:'p11', priority:false, rating:8,
    name:'Coaching for Leaders',
    category_ar:'التواصل التنفيذي', category_en:'Executive Communication',
    why_ar:'يطور قدرتك على التأثير والقيادة والتواصل مع مسؤولين ومديرين وعملاء رفيعي المستوى.',
    why_en:'Develops your ability to influence, lead, and communicate with senior officials, executives, and high-level clients.',
    learn_ar:'التواصل الراقي · بناء التأثير · قيادة المحادثات الصعبة',
    learn_en:'Premium communication · Building influence · Leading difficult conversations',
    start_ar:'ابدأ بحلقة عن Executive Presence',
    start_en:'Start with the Executive Presence episode',
    url:'https://podcasts.apple.com/search?term=Coaching%20for%20Leaders'
  },
  {
    id:'p12', priority:false, rating:8,
    name:'The Diary of a CEO',
    category_ar:'القيادة / علم النفس', category_en:'Leadership / Psychology',
    why_ar:'يكشف عقليات القادة والمؤسسين — مقابلات عميقة مع أشخاص نجحوا في بناء علامات وأعمال فاخرة.',
    why_en:'Reveals the mindsets of leaders and founders — deep interviews with those who built premium brands and businesses.',
    learn_ar:'عقلية القيادة الطموحة · بناء الهوية المهنية · الاستمرارية في الضغط',
    learn_en:'Ambitious leadership mindset · Building professional identity · Resilience under pressure',
    start_ar:'ابدأ بحلقات Steve Bartlett عن القيادة',
    start_en:'Start with Steve Bartlett\'s leadership episodes',
    url:'https://podcasts.apple.com/search?term=The%20Diary%20of%20a%20CEO'
  },
  {
    id:'p13', priority:false, rating:8,
    name:'Bloomberg Wealth with David Rubenstein',
    category_ar:'الثروة / القيادة', category_en:'Wealth / Leadership',
    why_ar:'مقابلات مع أثرى الأثرياء في العالم — تتيح لك رؤية كيف يفكر ويتحدث UHNW الحقيقي.',
    why_en:'Interviews with the world\'s wealthiest — lets you see exactly how real UHNWIs think and speak.',
    learn_ar:'لغة الثروة والقيادة · الأرستقراطية الحديثة · التفكير متعدد الأبعاد',
    learn_en:'Language of wealth and leadership · Modern aristocracy · Multi-dimensional thinking',
    start_ar:'ابدأ بأي مقابلة مع مستثمر أو رجل أعمال ثري',
    start_en:'Start with any interview featuring a major investor or wealthy entrepreneur',
    url:'https://podcasts.apple.com/search?term=Bloomberg%20Wealth%20David%20Rubenstein'
  },
  {
    id:'p14', priority:false, rating:8,
    name:'WealthManagement.com Advisor Innovations',
    category_ar:'إدارة الثروات', category_en:'Wealth Management',
    why_ar:'يطلعك على أحدث ما يفكر فيه مستشارو الثروات — من أقرب المهنيين لعملاء WOSOL.',
    why_en:'Updates you on what wealth advisors are thinking — among the closest professionals to WOSOL clients.',
    learn_ar:'ابتكار إدارة الثروات · تجربة عميل الثروات · تكنولوجيا الثروة',
    learn_en:'Wealth management innovation · Wealth client experience · Wealth technology',
    start_ar:'ابدأ بحلقة عن Client Experience',
    start_en:'Start with an episode on Client Experience',
    url:'https://podcasts.apple.com/search?term=WealthManagement.com%20Advisor%20Innovations'
  },
  {
    id:'p15', priority:false, rating:7,
    name:'The Big View by Reuters',
    category_ar:'الثروة / الاقتصاد', category_en:'Wealth / Economy',
    why_ar:'يمنحك سياقاً اقتصادياً عالمياً يساعدك على التحدث بذكاء مع العملاء حول السوق والثروة.',
    why_en:'Gives you global economic context to speak intelligently with clients about markets and wealth.',
    learn_ar:'المشهد الاقتصادي العالمي · الأسواق الناشئة · الجغرافيا السياسية والثروة',
    learn_en:'Global economic landscape · Emerging markets · Geopolitics and wealth',
    start_ar:'ابدأ بأحدث الحلقات',
    start_en:'Start with the latest episodes',
    url:'https://podcasts.apple.com/search?term=The%20Big%20View%20Reuters'
  },
  {
    id:'p16', priority:false, rating:8,
    name:'The Business of Fashion Podcast',
    category_ar:'البراند الفاخر / الموضة', category_en:'Luxury Branding / Fashion',
    why_ar:'الموضة الفاخرة هي المرآة الأعمق لعالم الفخامة — يُعلِّمك كيف تبنى ماركات مثل Chanel وLouis Vuitton.',
    why_en:'Luxury fashion is the deepest mirror of the luxury world — teaches how brands like Chanel and Louis Vuitton are built.',
    learn_ar:'بناء العلامة الفاخرة · الهوية والتراث · التوسع بدون تخفيف الفخامة',
    learn_en:'Luxury brand building · Identity and heritage · Scaling without diluting luxury',
    start_ar:'ابدأ بحلقة عن Luxury Brand Strategy',
    start_en:'Start with the Luxury Brand Strategy episode',
    url:'https://podcasts.apple.com/search?term=The%20Business%20of%20Fashion%20Podcast%20luxury'
  },
  {
    id:'p17', priority:false, rating:7,
    name:'Fashion Neurosis with Bella Freud',
    category_ar:'هوية الفخامة / سيكولوجيا الموضة', category_en:'Luxury Identity / Fashion Psychology',
    why_ar:'يستكشف لماذا يرتبط الناس عاطفياً بعلامات الفخامة — رؤية نفسية عميقة للعميل الثري.',
    why_en:'Explores why people emotionally attach to luxury brands — deep psychological insight into the luxury client.',
    learn_ar:'سيكولوجيا الارتباط بالفخامة · الهوية والمكانة · الرغبة العاطفية والشراء',
    learn_en:'Psychology of luxury attachment · Identity and status · Emotional desire and purchasing',
    start_ar:'ابدأ بأي حلقة عن هوية الموضة',
    start_en:'Start with any episode on fashion identity',
    url:'https://podcasts.apple.com/search?term=Fashion%20Neurosis%20Bella%20Freud'
  },
  {
    id:'p18', priority:false, rating:7,
    name:'Psychologie of Home',
    category_ar:'نمط الحياة الراقي / تصميم المنازل', category_en:'Home Lifestyle / Design Psychology',
    why_ar:'يفهم رغبة عملاء UHNW في إقامتهم الخاصة — العقارات والفيلات والمنازل الخاصة جزء من خدمات WOSOL.',
    why_en:'Understands UHNW client desires in private residences — estates and private villas are part of WOSOL services.',
    learn_ar:'سيكولوجيا الإقامة الراقية · التصميم كتعبير عن المكانة · نمط حياة المنازل الخاصة',
    learn_en:'Psychology of luxury residences · Design as status expression · Private home lifestyle',
    start_ar:'ابدأ بحلقة عن Luxury Living',
    start_en:'Start with an episode on Luxury Living',
    url:'https://podcasts.apple.com/us/podcast/psychologie-of-home/id1693060210'
  },
  {
    id:'p19', priority:false, rating:7,
    name:'No Vacancy Live',
    category_ar:'الفنادق / أعمال الضيافة', category_en:'Hotels / Hospitality Business',
    why_ar:'يناقش تحديات وأعمال صناعة الفنادق من منظور رجال أعمال متخصصين — سياق تشغيلي مهم.',
    why_en:'Discusses hotel industry challenges and business from a specialist perspective — important operational context.',
    learn_ar:'اقتصاديات الفنادق · أعمال الضيافة · الاتجاهات العالمية للسياحة الفاخرة',
    learn_en:'Hotel economics · Hospitality business · Global luxury tourism trends',
    start_ar:'ابدأ بحلقة عن Luxury Hotel Operations',
    start_en:'Start with a Luxury Hotel Operations episode',
    url:'https://podcasts.apple.com/search?term=No%20Vacancy%20Live'
  },
  {
    id:'p20', priority:false, rating:8,
    name:'Hotels with History',
    category_ar:'الفنادق الفاخرة / التراث', category_en:'Luxury Hotels / Heritage',
    why_ar:'يحكي قصص أعرق الفنادق الفاخرة في العالم — كيف تبنى التراث وكيف يُصان بمرور الزمن.',
    why_en:'Tells stories of the world\'s most legendary luxury hotels — how heritage is built and preserved over time.',
    learn_ar:'بناء تراث الفندق الفاخر · كيف تصبح المكان أيقونة · قصص الضيافة التاريخية',
    learn_en:'Building luxury hotel heritage · How places become icons · Historic hospitality stories',
    start_ar:'ابدأ بحلقة عن Ritz Paris أو Peninsula',
    start_en:'Start with an episode on Ritz Paris or The Peninsula',
    url:'https://podcasts.apple.com/search?term=Hotels%20with%20History%20podcast'
  },
  {
    id:'p21', priority:false, rating:9,
    name:'Tinfoil Swans',
    category_ar:'سرد قصص الضيافة', category_en:'Hospitality Storytelling',
    why_ar:'سرد قصص مذهل عن تجارب الضيافة من منظور من عاشها — يُعيد تعريف ما تعنيه الخدمة الاستثنائية.',
    why_en:'Remarkable storytelling about hospitality experiences from those who lived them — redefines what exceptional service means.',
    learn_ar:'الخدمة من القلب · اللحظات التي تصنع الولاء · سرد تجربة الضيف',
    learn_en:'Service from the heart · Loyalty-creating moments · Guest experience storytelling',
    start_ar:'ابدأ بحلقة June Rodil',
    start_en:'Start with the June Rodil episode',
    url:'https://podcasts.apple.com/search?term=Tinfoil%20Swans'
  },
  {
    id:'p22', priority:false, rating:8,
    name:'Communal Table',
    category_ar:'الضيافة / الخدمة الإنسانية', category_en:'Hospitality / Human Service',
    why_ar:'يتناول الجانب الإنساني العميق في الضيافة — كيف تخلق الاتصالات الحقيقية مع الضيف قيمة لا تُقاس.',
    why_en:'Explores the deep human side of hospitality — how genuine guest connections create immeasurable value.',
    learn_ar:'الاتصال الإنساني في الخدمة · التعاطف كمهارة راقية · خلق تجارب لا تُنسى',
    learn_en:'Human connection in service · Empathy as a premium skill · Creating unforgettable experiences',
    start_ar:'ابدأ بحلقة Sarah Robbins',
    start_en:'Start with the Sarah Robbins episode',
    url:'https://podcasts.apple.com/search?term=Communal%20Table%20podcast'
  }
];

// ── MOVIES DATA ─────────────────────────────────────────────────
const MOVIES = [
  {
    id:'m01', type:'series',
    title:'Succession',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'UHNW / الأعمال العائلية / القوة', category_en:'UHNW / Family Business / Power',
    why_ar:'يُظهر ديناميكيات العائلات الثرية، القرارات خلف الكواليس، لغة القوة الضمنية، والتواصل غير المباشر — فهم لا يمكن اكتسابه من كتاب.',
    why_en:'Shows wealthy family dynamics, behind-the-scenes decisions, implicit power language, and non-direct communication — understanding unavailable from any book.',
    observe_ar:'لاحظ كيف يتحدث الأثرياء مع بعضهم · كيف تُتخذ القرارات الكبيرة · كيف تعمل الشبكات في الخفاء',
    observe_en:'Notice how the wealthy speak to each other · How major decisions are made · How networks operate invisibly',
    imdb:'https://www.imdb.com/find/?q=Succession+HBO',
    google:'https://www.google.com/search?q=Succession+HBO+where+to+watch'
  },
  {
    id:'m02', type:'series',
    title:'Billions',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'الثروة / الصفقات / التأثير', category_en:'Wealth / Deals / Influence',
    why_ar:'يعلمك كيف تعمل الشبكات عالية الأداء والتفاوض في الصفقات الكبيرة والنفوذ من وراء الستار.',
    why_en:'Teaches how high-performance networks work, negotiation in major deals, and behind-the-scenes influence.',
    observe_ar:'كيف يتفاوض الأثرياء · لغة الصفقات غير الرسمية · بناء التحالفات الاستراتيجية',
    observe_en:'How the wealthy negotiate · Informal deal language · Building strategic alliances',
    imdb:'https://www.imdb.com/find/?q=Billions+Showtime',
    google:'https://www.google.com/search?q=Billions+showtime+where+to+watch'
  },
  {
    id:'m03', type:'series',
    title:'Suits',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'الحضور التنفيذي / التفاوض', category_en:'Executive Presence / Negotiation',
    why_ar:'مدرسة التواصل الراقي: الثقة، الإطار اللفظي، الحضور في الاجتماعات، وإدارة الغرفة.',
    why_en:'A school of premium communication: confidence, verbal framing, meeting presence, and room control.',
    observe_ar:'الثقة في التحدث · صياغة العروض تحت الضغط · التعامل مع العملاء الصعبين',
    observe_en:'Confident speaking · Pitching under pressure · Handling difficult clients',
    imdb:'https://www.imdb.com/find/?q=Suits+TV+series',
    google:'https://www.google.com/search?q=Suits+TV+series+where+to+watch'
  },
  {
    id:'m04', type:'series',
    title:'Mad Men',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'البراند / الإعلان / الرغبة', category_en:'Branding / Advertising / Desire',
    why_ar:'يعلمك كيف يُباع الشعور والمكانة والهوية — وهذا بالضبط ما تبيعه WOSOL.',
    why_en:'Teaches how to sell feeling, status, and identity — which is exactly what WOSOL sells.',
    observe_ar:'كيف يُفكر المعلنون الكبار · بناء الرغبة من الصفر · قصص تحريك المشاعر',
    observe_en:'How great advertisers think · Building desire from scratch · Stories that move emotions',
    imdb:'https://www.imdb.com/find/?q=Mad+Men+AMC',
    google:'https://www.google.com/search?q=Mad+Men+AMC+where+to+watch'
  },
  {
    id:'m05', type:'series',
    title:'The Bear',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'التشغيل / التميز في الخدمة', category_en:'Operations / Service Excellence',
    why_ar:'يُظهر كيف تصنع الضغط والمعايير والتفاصيل وأنظمة الفريق تجربة عميل استثنائية — درس تشغيلي نادر.',
    why_en:'Shows how pressure, standards, details, and team systems create an exceptional client experience — a rare operational lesson.',
    observe_ar:'ثقافة المعايير العالية · التعامل مع الأزمات · الجودة كقيمة لا تُساوم عليها',
    observe_en:'High standards culture · Crisis management · Quality as a non-negotiable value',
    imdb:'https://www.imdb.com/find/?q=The+Bear+FX',
    google:'https://www.google.com/search?q=The+Bear+FX+where+to+watch'
  },
  {
    id:'m06', type:'series',
    title:'The White Lotus',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'الضيافة الفاخرة / سلوك الضيف', category_en:'Luxury Hospitality / Guest Behavior',
    why_ar:'مراقبة عملاء فنادق فاخرة من الداخل — توقعاتهم المخفية، شكاواهم، حاجاتهم العاطفية، وكيف يختبرون الخدمة الراقية.',
    why_en:'Observing luxury hotel guests from inside — their hidden expectations, complaints, emotional needs, and how they experience premium service.',
    observe_ar:'ماذا يريد الضيف الثري حقاً · الفجوة بين التوقع والواقع · الحساسية في الخدمة',
    observe_en:'What the wealthy guest truly wants · Gap between expectation and reality · Service sensitivity',
    imdb:'https://www.imdb.com/find/?q=The+White+Lotus+HBO',
    google:'https://www.google.com/search?q=The+White+Lotus+HBO+where+to+watch'
  },
  {
    id:'m07', type:'series',
    title:'Downton Abbey',
    type_ar:'مسلسل', type_en:'Series',
    category_ar:'الخدمة الكلاسيكية / البروتوكول', category_en:'Classic Service / Protocol',
    why_ar:'المرجع التاريخي للخدمة الصامتة الراقية — الآداب، التوقيت، التسلسل الهرمي، والبروتوكول الذي يجعل الضيف يشعر بالتكريم.',
    why_en:'The historical reference for silent premium service — etiquette, timing, hierarchy, and protocol that makes guests feel honored.',
    observe_ar:'الخدمة الصامتة المتقنة · البروتوكول في الاستقبال والتوديع · التعامل مع الأرستقراطية',
    observe_en:'Silent mastered service · Reception and farewell protocol · Handling aristocracy',
    imdb:'https://www.imdb.com/find/?q=Downton+Abbey',
    google:'https://www.google.com/search?q=Downton+Abbey+where+to+watch'
  },
  {
    id:'m08', type:'movie',
    title:'The Founder',
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'أنظمة الأعمال / SOP', category_en:'Business Systems / SOP',
    why_ar:'يعلمك كيف تحول خدمة إلى نظام قابل للتكرار والتوسع — درس في بناء الـ SOP الذي تحتاجه WOSOL.',
    why_en:'Teaches how to transform a service into a repeatable, scalable system — a lesson in building the SOPs WOSOL needs.',
    observe_ar:'فكرة النظام قبل المنتج · التوسع عبر الاتساق · القوة في التوحيد والمعايرة',
    observe_en:'System before product thinking · Scaling through consistency · Power of standardization',
    imdb:'https://www.imdb.com/find/?q=The+Founder+2016',
    google:'https://www.google.com/search?q=The+Founder+2016+where+to+watch'
  },
  {
    id:'m09', type:'movie',
    title:'The Intern',
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'الاحترافية / القيادة الهادئة', category_en:'Professionalism / Calm Leadership',
    why_ar:'يُجسِّد الذكاء العاطفي والموثوقية والحضور الراقي الهادئ — مثالي لتطوير أسلوب التعامل مع كبار العملاء.',
    why_en:'Embodies emotional intelligence, reliability, and calm premium presence — ideal for developing your senior client interaction style.',
    observe_ar:'الاستماع الفعّال · القيادة بالنموذج · الهدوء في الضغط',
    observe_en:'Active listening · Leading by example · Calm under pressure',
    imdb:'https://www.imdb.com/find/?q=The+Intern+2015',
    google:'https://www.google.com/search?q=The+Intern+2015+where+to+watch'
  },
  {
    id:'m10', type:'movie',
    title:'Moneyball',
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'التفكير بالبيانات / النمو', category_en:'Data Thinking / Growth',
    why_ar:'يُعيد تعريف كيف نتخذ قرارات الأعمال — باستخدام البيانات لا الحدس. درس في الاستراتيجية غير التقليدية.',
    why_en:'Redefines how business decisions are made — using data not intuition. A lesson in unconventional strategy.',
    observe_ar:'قرارات مبنية على البيانات · الاستراتيجية المضادة للحدس · الابتكار في بيئة محدودة الموارد',
    observe_en:'Data-driven decisions · Counter-intuitive strategy · Innovation with limited resources',
    imdb:'https://www.imdb.com/find/?q=Moneyball+2011',
    google:'https://www.google.com/search?q=Moneyball+2011+where+to+watch'
  },
  {
    id:'m11', type:'movie',
    title:'The Devil Wears Prada',
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'الذوق الفاخر / المعايير العالية', category_en:'Luxury Taste / High Expectations',
    why_ar:'يُظهر كيف تعمل البيئات عالية المعايير وكيف تشكّل الحساسية للتفاصيل الخدمات الراقية.',
    why_en:'Shows how high-standard environments operate and how sensitivity to detail shapes premium services.',
    observe_ar:'التفكير من عيون العميل الصعب · المعايير كثقافة لا كقواعد · الأناقة في التفاصيل',
    observe_en:'Thinking through the difficult client\'s eyes · Standards as culture not rules · Elegance in details',
    imdb:'https://www.imdb.com/find/?q=The+Devil+Wears+Prada',
    google:'https://www.google.com/search?q=The+Devil+Wears+Prada+where+to+watch'
  },
  {
    id:'m12', type:'movie',
    title:"Ocean's Eleven",
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'التخطيط / تنفيذ الفريق', category_en:'Planning / Team Execution',
    why_ar:'نموذج في التخطيط الدقيق والتنسيق وتوزيع الأدوار والتنفيذ تحت الضغط — يشبه تنفيذ طلب VIP معقد.',
    why_en:'A model of precise planning, coordination, role distribution, and execution under pressure — similar to executing a complex VIP request.',
    observe_ar:'توزيع الأدوار والمهارات · التخطيط للطوارئ · الثقة في الفريق',
    observe_en:'Role and skill distribution · Contingency planning · Team trust',
    imdb:"https://www.imdb.com/find/?q=Ocean's+Eleven+2001",
    google:"https://www.google.com/search?q=Ocean's+Eleven+2001+where+to+watch"
  },
  {
    id:'m13', type:'movie',
    title:'A Good Year',
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'نمط الحياة / الفخامة الهادئة', category_en:'Lifestyle / Quiet Luxury',
    why_ar:'يجسّد معنى الفخامة الهادئة والحياة المتعمدة — مثير للتفكير في ما يشتريه عملاء WOSOL فعلاً.',
    why_en:'Embodies the meaning of quiet luxury and intentional living — thought-provoking about what WOSOL clients truly purchase.',
    observe_ar:'قيمة الوقت والمكان · الرفاهية كشعور لا ممتلكات · الحياة المختارة بتأنٍّ',
    observe_en:'Value of time and place · Luxury as feeling not possessions · Deliberate life choices',
    imdb:'https://www.imdb.com/find/?q=A+Good+Year+2006',
    google:'https://www.google.com/search?q=A+Good+Year+2006+where+to+watch'
  },
  {
    id:'m14', type:'movie',
    title:'Chef',
    type_ar:'فيلم', type_en:'Movie',
    category_ar:'البراند الشخصي / ولاء العملاء', category_en:'Personal Brand / Customer Loyalty',
    why_ar:'يعلمك الأصالة والجودة والسمعة وحب العميل والبراند المبني على التجربة — قصة نجاح من القلب.',
    why_en:'Teaches authenticity, quality, reputation, client love, and experience-led branding — a success story from the heart.',
    observe_ar:'كيف تبني عملاء مخلصين · القيمة المضافة بدون تسويق صريح · الجودة تسوق نفسها',
    observe_en:'How to build loyal clients · Adding value without explicit marketing · Quality markets itself',
    imdb:'https://www.imdb.com/find/?q=Chef+2014+movie',
    google:'https://www.google.com/search?q=Chef+2014+movie+where+to+watch'
  }
];

// ── ARTICLES DATA ───────────────────────────────────────────────
const ARTICLES = [
  {
    id:'a01',
    title_ar:'فهم عملاء UHNW', title_en:'Understanding UHNW Clients',
    category_ar:'ثروة خاصة / UHNW', category_en:'Private Wealth / UHNW',
    why_ar:'الأساس الأول — لا يمكن تقديم خدمة راقية لمن لا تفهم كيف يفكر ويقرر ويُقيّم.',
    why_en:'The foundation — you cannot provide premium service to someone whose thinking, decision-making, and evaluation process you don\'t understand.',
    takeaway_ar:'UHNW لا يشترون الخدمة — يشترون الأمان، الخصوصية، الثقة، والشعور بأنهم يُعاملون كشخص لا كعميل.',
    takeaway_en:'UHNW don\'t buy service — they buy safety, privacy, trust, and the feeling of being treated as a person not a client.',
    url:'https://www.google.com/search?q=understanding+ultra+high+net+worth+clients'
  },
  {
    id:'a02',
    title_ar:'تجربة عميل Family Office', title_en:'Family Office Client Experience',
    category_ar:'Family Office / الثروة الخاصة', category_en:'Family Office / Private Wealth',
    why_ar:'المكاتب العائلية تدير ثروات متوارثة — فهم كيف تتعامل معهم يفتح باب شراكات طويلة المدى لـ WOSOL.',
    why_en:'Family offices manage inherited wealth — understanding how to work with them opens long-term partnership doors for WOSOL.',
    takeaway_ar:'الثقة تُبنى على السنوات لا الصفقات — كن مستشاراً قبل أن تكون مزود خدمة.',
    takeaway_en:'Trust is built over years not deals — be an advisor before a service provider.',
    url:'https://www.google.com/search?q=family+office+client+experience+private+wealth'
  },
  {
    id:'a03',
    title_ar:'معايير الخدمة في الضيافة الفاخرة', title_en:'Luxury Hospitality Service Standards',
    category_ar:'الضيافة الفاخرة', category_en:'Luxury Hospitality',
    why_ar:'المعايير هي الفخامة — كل لحظة اتصال مع الضيف يجب أن تكون محددة ومعايَرة ومتسقة.',
    why_en:'Standards are the luxury — every guest touchpoint must be defined, calibrated, and consistent.',
    takeaway_ar:'الخدمة الفاخرة ليست لحظة بل نظام متكامل من اللحظات المتكررة بنفس الجودة.',
    takeaway_en:'Luxury service isn\'t a moment — it\'s an integrated system of moments repeated at the same quality.',
    url:'https://www.google.com/search?q=luxury+hospitality+service+standards'
  },
  {
    id:'a04',
    title_ar:'تسويق الفخامة — Forbes', title_en:'Forbes Luxury Marketing',
    category_ar:'تسويق الفخامة', category_en:'Luxury Marketing',
    why_ar:'التسويق الفاخر يعمل بمنطق معاكس — كلما قلّلت من الوصول، زادت الرغبة.',
    why_en:'Luxury marketing operates in reverse logic — the less accessible, the more desired.',
    takeaway_ar:'لا تسعى لأكبر عدد من الناس — اسعَ للأقل عدداً الأعلى قيمةً.',
    takeaway_en:'Don\'t seek the most people — seek the fewest with the highest value.',
    url:'https://www.google.com/search?q=Forbes+luxury+marketing+strategy'
  },
  {
    id:'a05',
    title_ar:'استراتيجية التفاوض — Harvard', title_en:'Harvard Business Review Negotiation',
    category_ar:'التفاوض', category_en:'Negotiation',
    why_ar:'Harvard البراند الأكاديمي الأعلى في التفاوض — مبادئه تنطبق على كل اجتماع شراكة في WOSOL.',
    why_en:'Harvard is the top academic brand in negotiation — its principles apply to every WOSOL partnership meeting.',
    takeaway_ar:'التفاوض الجيد لا يُخلق فائزاً وخاسراً — يخلق اتفاقاً يريد كلا الطرفين الالتزام به.',
    takeaway_en:'Good negotiation doesn\'t create a winner and loser — it creates an agreement both parties want to honor.',
    url:'https://www.google.com/search?q=Harvard+Business+Review+negotiation+strategy'
  },
  {
    id:'a06',
    title_ar:'استراتيجية تجربة العميل الراقية', title_en:'Premium Customer Experience Strategy',
    category_ar:'تجربة العميل', category_en:'Customer Experience',
    why_ar:'تجربة العميل الراقية تُقاس بالمشاعر لا بالإجراءات — هل شعر العميل بأنه مُقدَّر ومُعتنى به؟',
    why_en:'Premium client experience is measured by emotions not procedures — did the client feel valued and cared for?',
    takeaway_ar:'اصنع لحظات تجعل العميل يتذكر — ليس ما فعلت بل كيف أشعره.',
    takeaway_en:'Create moments the client will remember — not what you did but how you made them feel.',
    url:'https://www.google.com/search?q=premium+customer+experience+strategy'
  },
  {
    id:'a07',
    title_ar:'إدارة العلامة الفاخرة', title_en:'Luxury Brand Management',
    category_ar:'البراند الفاخر', category_en:'Luxury Branding',
    why_ar:'العلامة الفاخرة ليست شعاراً أو لوناً — هي وعد يُنفَّذ في كل لحظة تواصل.',
    why_en:'A luxury brand isn\'t a logo or color — it\'s a promise executed at every touchpoint.',
    takeaway_ar:'البراند الفاخر يُبنى من الداخل — من ثقافة الفريق قبل الحملات التسويقية.',
    takeaway_en:'Luxury brand is built from inside — from team culture before marketing campaigns.',
    url:'https://www.google.com/search?q=luxury+brand+management+strategy'
  },
  {
    id:'a08',
    title_ar:'تجربة العميل في الطيران الخاص', title_en:'Private Aviation Customer Experience',
    category_ar:'الطيران الخاص', category_en:'Private Aviation',
    why_ar:'الطيران الخاص أحد أعلى نقاط اللمس في خدمات WOSOL — يجب أن تفهم توقعات عملائه بعمق.',
    why_en:'Private aviation is one of the highest touchpoints in WOSOL services — you must deeply understand its client expectations.',
    takeaway_ar:'في الطيران الخاص يُشترى الوقت والخصوصية والراحة — ليس مجرد النقل.',
    takeaway_en:'In private aviation, time, privacy, and comfort are purchased — not merely transportation.',
    url:'https://www.google.com/search?q=private+aviation+customer+experience'
  },
  {
    id:'a09',
    title_ar:'تجربة عميل تأجير اليخوت', title_en:'Yacht Charter Client Experience',
    category_ar:'اليخوت الفاخرة', category_en:'Luxury Yachts',
    why_ar:'اليخت ليس وسيلة نقل — هو بيت عائم يُعبِّر عن هوية وأسلوح حياة العميل الثري.',
    why_en:'A yacht is not transportation — it\'s a floating home expressing the identity and lifestyle of the wealthy client.',
    takeaway_ar:'التجربة على اليخت تبدأ قبل الصعود وتنتهي بعد النزول — كل تفصيلة مهمة.',
    takeaway_en:'The yacht experience begins before boarding and ends after disembarking — every detail matters.',
    url:'https://www.google.com/search?q=luxury+yacht+charter+client+experience'
  },
  {
    id:'a10',
    title_ar:'نموذج أعمال الكونسيرج الفاخر', title_en:'Luxury Concierge Business Model',
    category_ar:'الكونسيرج / الأعمال', category_en:'Concierge / Business',
    why_ar:'فهم كيف تعمل شركات الكونسيرج الأكثر نجاحاً في العالم — نموذج قابل للدراسة والتحليل.',
    why_en:'Understanding how the world\'s most successful concierge companies operate — a model worth studying and analyzing.',
    takeaway_ar:'الكونسيرج الناجح يبيع الوصول لا الخدمة — الوصول إلى ما لا يستطيع أحد الوصول إليه.',
    takeaway_en:'Successful concierge sells access not service — access to what no one else can access.',
    url:'https://www.google.com/search?q=luxury+concierge+business+model'
  },
  {
    id:'a11',
    title_ar:'البيع بالعلاقات لعملاء القيمة العالية', title_en:'Relationship Selling for High Value Clients',
    category_ar:'المبيعات / بناء العلاقات', category_en:'Sales / Relationship Building',
    why_ar:'العملاء ذوو القيمة العالية لا يُشترَون — يُكسَبون. فهم منهجية البيع بالعلاقة يغير كل شيء.',
    why_en:'High-value clients aren\'t bought — they\'re earned. Understanding relationship-based selling changes everything.',
    takeaway_ar:'ابنِ شخصاً حقيقياً في علاقتك — لا مجرد مزود خدمة، بل موثوق يُعتمد عليه.',
    takeaway_en:'Build a real person in your relationship — not just a service provider, but a trusted resource they rely on.',
    url:'https://www.google.com/search?q=relationship+selling+high+net+worth+clients'
  },
  {
    id:'a12',
    title_ar:'الحضور التنفيذي', title_en:'Executive Presence',
    category_ar:'التواصل التنفيذي / القيادة', category_en:'Executive Communication / Leadership',
    why_ar:'الحضور التنفيذي هو السمة التي تفرّق بين من يُسمَع ومن يُقاطَع — أداة حيوية في كل اجتماع كبير.',
    why_en:'Executive presence is the trait that separates who gets heard from who gets interrupted — vital in every senior meeting.',
    takeaway_ar:'الحضور التنفيذي يمكن تطويره — من خلال الإعداد، والهدوء، ووضوح الكلمة، وثقة اللغة غير اللفظية.',
    takeaway_en:'Executive presence can be developed — through preparation, calm, word clarity, and non-verbal language confidence.',
    url:'https://www.google.com/search?q=executive+presence+communication+skills'
  }
];

// ── 30-DAY PLAN ─────────────────────────────────────────────────
const PLAN = [
  { week:1, week_ar:'الأسبوع الأول: ذهنية الفخامة والثروة', week_en:'Week 1: Luxury & Wealth Mindset',
    days:[
      { day:1, type:'podcast', title:'The Luxury Item — Luxury Branding', url:'https://podcasts.apple.com/search?term=The%20Luxury%20Item%20luxury%20branding', ar:'حلقة عن البراند الفاخر' },
      { day:2, type:'podcast', title:'The Luxury Item — Luxury Hospitality', url:'https://podcasts.apple.com/search?term=The%20Luxury%20Item%20hospitality', ar:'حلقة عن الضيافة الفاخرة' },
      { day:3, type:'podcast', title:'The Family Office Podcast — Family Offices', url:'https://podcasts.apple.com/search?term=The%20Family%20Office%20Podcast%20family%20office', ar:'حلقة عن Family Offices' },
      { day:4, type:'podcast', title:'Bloomberg Wealth with David Rubenstein', url:'https://podcasts.apple.com/search?term=Bloomberg%20Wealth%20David%20Rubenstein', ar:'مقابلة مع ثري عالمي' },
      { day:5, type:'write', title:'', ar:'اكتب ملاحظة: "ما الذي يشتريه العميل الثري حقاً؟"', en:'Write a reflection: "What does a wealthy client truly buy?"' },
      { day:6, type:'replay', title:'', ar:'أعد سماع أفضل حلقة من الأسبوع', en:'Replay the best episode from this week' },
      { day:7, type:'write', title:'', ar:'اكتب 5 جمل تسويقية مناسبة لـ WOSOL', en:'Write 5 marketing sentences suitable for WOSOL' }
    ]
  },
  { week:2, week_ar:'الأسبوع الثاني: الضيافة وتجربة الضيف', week_en:'Week 2: Hospitality & Guest Experience',
    days:[
      { day:8, type:'podcast', title:'Hospitality Daily — Guest Experience', url:'https://podcasts.apple.com/search?term=Hospitality%20Daily%20guest%20experience', ar:'تجربة الضيف' },
      { day:9, type:'podcast', title:'Tinfoil Swans — June Rodil', url:'https://podcasts.apple.com/search?term=Tinfoil%20Swans%20June%20Rodil', ar:'حلقة June Rodil' },
      { day:10, type:'podcast', title:'Communal Table — Sarah Robbins', url:'https://podcasts.apple.com/search?term=Communal%20Table%20Sarah%20Robbins', ar:'حلقة Sarah Robbins' },
      { day:11, type:'podcast', title:'Hotels with History', url:'https://podcasts.apple.com/search?term=Hotels%20with%20History%20podcast', ar:'قصص الفنادق التاريخية' },
      { day:12, type:'podcast', title:'Hospitality Daily — Service Culture', url:'https://podcasts.apple.com/search?term=Hospitality%20Daily%20service%20culture', ar:'ثقافة الخدمة' },
      { day:13, type:'write', title:'', ar:'اكتب SOP بسيط: "كيف يستقبل WOSOL طلب VIP؟"', en:'Write a simple SOP: "How does WOSOL receive a VIP request?"' },
      { day:14, type:'write', title:'', ar:'اكتب الفرق بين: الخدمة vs الضيافة', en:'Write the difference between: Service vs Hospitality' }
    ]
  },
  { week:3, week_ar:'الأسبوع الثالث: التفاوض والشراكات', week_en:'Week 3: Negotiation & Partnerships',
    days:[
      { day:15, type:'podcast', title:'Negotiate Anything — Difficult Conversations', url:'https://podcasts.apple.com/search?term=Negotiate%20Anything%20difficult%20conversations', ar:'المحادثات الصعبة' },
      { day:16, type:'podcast', title:'Negotiate Anything — Executive Negotiation', url:'https://podcasts.apple.com/search?term=Negotiate%20Anything%20executive%20negotiation', ar:'التفاوض التنفيذي' },
      { day:17, type:'podcast', title:'HBR IdeaCast — Negotiation', url:'https://podcasts.apple.com/search?term=HBR%20IdeaCast%20negotiation', ar:'استراتيجية التفاوض' },
      { day:18, type:'podcast', title:'Masters of Scale — Partnerships', url:'https://podcasts.apple.com/search?term=Masters%20of%20Scale%20partnerships', ar:'الشراكات' },
      { day:19, type:'podcast', title:'All-In Podcast — Markets & Deals', url:'https://podcasts.apple.com/search?term=All-In%20Podcast%20markets%20deals', ar:'الأسواق والصفقات' },
      { day:20, type:'write', title:'', ar:'اكتب سكريبت تواصل مع شريك فاخر', en:'Write a luxury partner outreach script' },
      { day:21, type:'write', title:'', ar:'حوّل السكريبت إلى: رسالة واتساب + إيميل', en:'Convert the script into: WhatsApp message + Email message' }
    ]
  },
  { week:4, week_ar:'الأسبوع الرابع: النمو والتفكير التنفيذي', week_en:'Week 4: Growth & Executive Thinking',
    days:[
      { day:22, type:'podcast', title:'Acquired — LVMH', url:'https://podcasts.apple.com/search?term=Acquired%20LVMH', ar:'حلقة LVMH' },
      { day:23, type:'podcast', title:'The Knowledge Project — Decision Making', url:'https://podcasts.apple.com/search?term=The%20Knowledge%20Project%20decision%20making', ar:'اتخاذ القرار' },
      { day:24, type:'podcast', title:'Coaching for Leaders — Influence', url:'https://podcasts.apple.com/search?term=Coaching%20for%20Leaders%20influence', ar:'التأثير' },
      { day:25, type:'podcast', title:'The Diary of a CEO — Leadership', url:'https://podcasts.apple.com/search?term=The%20Diary%20of%20a%20CEO%20leadership', ar:'القيادة' },
      { day:26, type:'podcast', title:'The Business of Fashion Podcast — Luxury', url:'https://podcasts.apple.com/search?term=The%20Business%20of%20Fashion%20Podcast%20luxury', ar:'أعمال الفخامة' },
      { day:27, type:'write', title:'', ar:'اكتب: 20 نوع من الشركاء المحتملين لـ WOSOL', en:'Write: 20 potential partner types for WOSOL' },
      { day:28, type:'write', title:'', ar:'اكتب: ملاحظات WOSOL لسيكولوجيا العميل الثري', en:'Write: WOSOL Luxury Client Psychology Notes' },
      { day:29, type:'write', title:'', ar:'اختر 3 أفكار للتطبيق الفوري في العمل', en:'Choose 3 ideas to apply immediately at work' },
      { day:30, type:'write', title:'', ar:'أعدّ ملاحظة تنفيذية: ماذا تعلمت لنمو WOSOL', en:'Prepare a one-page executive note: What I Learned for WOSOL Growth' }
    ]
  }
];

// ── NOTE PROMPTS ────────────────────────────────────────────────
const NOTE_PROMPTS = {
  ar: [
    'ما الشعور الذي يشتريه العميل الثري؟',
    'ما الفكرة التي تصلح لعضوية WOSOL؟',
    'ما الشراكة التي يمكن بناؤها من هذا المحتوى؟',
    'ما الجملة التي يمكن استخدامها في عرض مبيعات؟',
    'ما SOP الذي يمكن تطويره من هذا الدرس؟'
  ],
  en: [
    'What feeling does the wealthy client buy?',
    'What idea can improve WOSOL memberships?',
    'What partnership can be created from this content?',
    'What sales sentence can be used?',
    'What SOP can be improved from this lesson?'
  ]
};

// ── TRANSLATIONS ─────────────────────────────────────────────────
const T = {
  ar: {
    nav_hub:'المكتبة المعرفية', nav_pod:'البودكاست', nav_movies:'الأفلام والمسلسلات',
    nav_articles:'المقالات', nav_plan:'خطة 30 يوم', nav_notes:'ملاحظاتي', nav_action:'خطة العمل',
    hero_title:'مكتبة WOSOL المعرفية',
    hero_sub:'مركز تعلّم خاص لفهم عالم الكونسيرج الفاخر، عملاء الثروات العالية، الضيافة الراقية، الشراكات، التفاوض، وتجربة العميل.',
    cta1:'ابدأ من أفضل 5 بودكاست', cta2:'شاهد خطة 30 يوم',
    purpose_title:'الهدف الاستراتيجي',
    purpose_body:'العرض ليس مجرد تجميع روابط. الهدف هو بناء عقلية Growth Engineer داخل WOSOL Concierge.',
    purpose_points:['فهم كيف يفكر عملاء UHNW و HNW','تعلّم لغة الفخامة الهادئة','تطوير مهارة التفاوض وبناء الشراكات','فهم الضيافة كمنظومة تجربة وليست خدمة فقط','تحويل كل حلقة أو فيلم أو مقال إلى فكرة قابلة للتطبيق داخل WOSOL'],
    podcasts_title:'مكتبة البودكاست', podcasts_sub:'22 بودكاست منتقى بعناية لبناء عقلية تنافسية في عالم الكونسيرج الفاخر',
    movies_title:'الأفلام والمسلسلات', movies_sub:'14 عملاً درامياً يُعلِّمك ما لا تُعلِّمه الكتب — من ديناميكيات الثروة إلى تميز الخدمة',
    articles_title:'المقالات والمراجع', articles_sub:'12 مرجعاً استراتيجياً في الفخامة والتفاوض وتجربة العملاء',
    plan_title:'خطة 30 يوم', plan_sub:'خارطة طريق مدروسة لبناء معرفة قابلة للتطبيق في WOSOL',
    notes_title:'ملاحظات WOSOL التعليمية', notes_sub:'حوّل كل ما تستمع إليه أو تشاهده إلى فكرة قابلة للتطبيق',
    action_title:'خطة العمل الشخصية', action_sub:'منظومة متابعة الأفكار والشراكات والسكريبتات والـ SOP',
    btn_open:'فتح على Apple Podcasts', btn_fav:'إضافة للمفضلة', btn_done:'تم الاستماع',
    btn_imdb:'بحث على IMDb', btn_google:'أين أشاهد', btn_watch:'إضافة للقائمة', btn_watched:'شاهدت',
    btn_read:'فتح المصدر', btn_save:'حفظ الملاحظات',
    label_why:'لماذا يهم WOSOL', label_learn:'ماذا ستتعلم', label_start:'من أين تبدأ',
    label_observe:'ما تلاحظه', label_key:'الفكرة الرئيسية',
    label_rating:'التقييم', label_category:'الفئة',
    plan_progress:'تقدم الخطة', day:'اليوم',
    complete_day:'✓ أتممت هذا اليوم', uncomplete_day:'○ إلغاء الإتمام',
    note_placeholder:'اكتب ملاحظاتك هنا...',
    action_col:['الأفكار','الشراكات المحتملة','سكريبتات المبيعات','تطوير SOPs'],
    action_add:'إضافة بطاقة', action_placeholder:'اكتب فكرتك...',
    search_placeholder:'ابحث في المكتبة...', filter_all:'الكل', filter_fav:'المفضلة', filter_done:'المكتملة',
    footer_text:'تم تصميم هذا المركز ليكون مرجعًا معرفيًا خاصًا لتطوير الأداء داخل WOSOL Concierge.',
    priority_badge:'أولوية قصوى', fav_badge:'مفضل', done_badge:'مكتمل',
    search_label:'بحث وفلترة', results_count:'نتائج',
    note_prompts_title:'محفزات التفكير',
    stats_pod:'بودكاست', stats_movies:'فيلم/مسلسل', stats_art:'مقال', stats_done:'مكتمل', stats_fav:'مفضل'
  },
  en: {
    nav_hub:'Knowledge Hub', nav_pod:'Podcasts', nav_movies:'Movies & Series',
    nav_articles:'Articles', nav_plan:'30-Day Plan', nav_notes:'My Notes', nav_action:'Action Plan',
    hero_title:'WOSOL Concierge Knowledge Hub',
    hero_sub:'A private learning dashboard for mastering luxury concierge, UHNW clients, premium hospitality, business development, partnerships, negotiation, and executive client experience.',
    cta1:'Start with Top 5 Podcasts', cta2:'View 30-Day Plan',
    purpose_title:'Strategic Purpose',
    purpose_body:'This is not just a link collection. The goal is to build a Growth Engineer mindset inside WOSOL Concierge.',
    purpose_points:['Understand how UHNW and HNW clients think','Learn the language of quiet luxury','Improve negotiation and partnership skills','Understand hospitality as an experience system','Convert every podcast, movie, or article into an actionable WOSOL idea'],
    podcasts_title:'Podcasts Library', podcasts_sub:'22 carefully selected podcasts to build a competitive mindset in luxury concierge',
    movies_title:'Movies & Series', movies_sub:'14 dramatic works that teach what books cannot — from wealth dynamics to service excellence',
    articles_title:'Articles & Resources', articles_sub:'12 strategic references on luxury, negotiation, and client experience',
    plan_title:'30-Day Learning Plan', plan_sub:'A structured roadmap to build actionable knowledge for WOSOL',
    notes_title:'WOSOL Learning Notes', notes_sub:'Transform everything you hear or watch into an actionable idea',
    action_title:'Personal Action Plan', action_sub:'Track your ideas, partnerships, sales scripts, and SOP improvements',
    btn_open:'Open on Apple Podcasts', btn_fav:'Add to Favorites', btn_done:'Mark as Listened',
    btn_imdb:'Search on IMDb', btn_google:'Where to Watch', btn_watch:'Add to Watchlist', btn_watched:'Mark as Watched',
    btn_read:'Open Source', btn_save:'Save Notes',
    label_why:'Why it matters for WOSOL', label_learn:'What you will learn', label_start:'Where to start',
    label_observe:'What to observe', label_key:'Key Takeaway',
    label_rating:'Rating', label_category:'Category',
    plan_progress:'Plan Progress', day:'Day',
    complete_day:'✓ Completed', uncomplete_day:'○ Uncomplete',
    note_placeholder:'Write your notes here...',
    action_col:['Ideas','Potential Partnerships','Sales Scripts','SOP Improvements'],
    action_add:'Add Card', action_placeholder:'Write your idea...',
    search_placeholder:'Search the library...', filter_all:'All', filter_fav:'Favorites', filter_done:'Completed',
    footer_text:'Designed as a private learning system to support growth, partnerships, and premium client experience at WOSOL Concierge.',
    priority_badge:'Top Priority', fav_badge:'Favorite', done_badge:'Completed',
    search_label:'Search & Filter', results_count:'results',
    note_prompts_title:'Thinking Prompts',
    stats_pod:'Podcasts', stats_movies:'Films/Series', stats_art:'Articles', stats_done:'Completed', stats_fav:'Favorites'
  }
};

// ── SAVE HELPERS ────────────────────────────────────────────────
function save(){
  localStorage.setItem('wkh_fav_pod',  JSON.stringify(favPodcasts));
  localStorage.setItem('wkh_watchlist', JSON.stringify(watchlist));
  localStorage.setItem('wkh_days',      JSON.stringify(completedDays));
  localStorage.setItem('wkh_done_pod',  JSON.stringify(completedPod));
  localStorage.setItem('wkh_watched',   JSON.stringify(watchedMovies));
  localStorage.setItem('wkh_day_notes', JSON.stringify(dayNotes));
  localStorage.setItem('wkh_actions',   JSON.stringify(actionCards));
}

// ── LANG ─────────────────────────────────────────────────────────
function setLang(l){
  LANG=l;
  localStorage.setItem('wkh_lang',l);
  document.documentElement.lang=l;
  document.documentElement.dir=l==='ar'?'rtl':'ltr';
  renderAll();
}

// ── TOAST ────────────────────────────────────────────────────────
function toast(msg){
  const t=document.getElementById('toast');
  if(!t)return;
  t.textContent=msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2200);
}

// ── NAV ──────────────────────────────────────────────────────────
function switchSection(id,btn){
  document.querySelectorAll('.section-panel').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(b=>b.classList.remove('active'));
  const el=document.getElementById('sec-'+id);
  if(el)el.classList.add('active');
  if(btn)btn.classList.add('active');
  document.getElementById('nav-mobile')?.classList.remove('open');
}

// ── RENDER ALL ───────────────────────────────────────────────────
function renderAll(){
  const t=T[LANG];
  // lang button
  const lb=document.getElementById('langBtn');
  if(lb)lb.textContent=LANG==='ar'?'EN':'AR';
  // nav
  const navItems=['pod','movies','articles','plan','notes','action'];
  const navKeys =['nav_pod','nav_movies','nav_articles','nav_plan','nav_notes','nav_action'];
  navItems.forEach((id,i)=>{
    const el=document.getElementById('nav-'+id);
    if(el)el.textContent=t[navKeys[i]];
  });
  // hero
  const ht=document.getElementById('hero-title');   if(ht)ht.textContent=t.hero_title;
  const hs=document.getElementById('hero-sub');     if(hs)hs.textContent=t.hero_sub;
  const hc1=document.getElementById('hero-cta1');   if(hc1)hc1.textContent=t.cta1;
  const hc2=document.getElementById('hero-cta2');   if(hc2)hc2.textContent=t.cta2;
  // stats
  renderStats();
  // sections
  renderPodcasts();
  renderMovies();
  renderArticles();
  renderPlan();
  renderNotes();
  renderAction();
}

// ── STATS ────────────────────────────────────────────────────────
function renderStats(){
  const t=T[LANG];
  const doneTotal=completedPod.length+watchedMovies.length;
  const favTotal=favPodcasts.length+watchlist.length;
  const s=document.getElementById('stats-bar');
  if(!s)return;
  s.innerHTML=`
    <div class="stat-item"><span class="stat-n">${PODCASTS.length}</span><span class="stat-l">${t.stats_pod}</span></div>
    <div class="stat-item"><span class="stat-n">${MOVIES.length}</span><span class="stat-l">${t.stats_movies}</span></div>
    <div class="stat-item"><span class="stat-n">${ARTICLES.length}</span><span class="stat-l">${t.stats_art}</span></div>
    <div class="stat-item"><span class="stat-n gold">${doneTotal}</span><span class="stat-l">${t.stats_done}</span></div>
    <div class="stat-item"><span class="stat-n gold">${favTotal}</span><span class="stat-l">${t.stats_fav}</span></div>
  `;
}

// ── SEARCH STATE ─────────────────────────────────────────────────
let searchQ='', activeFilter='all';

// ── PODCASTS ─────────────────────────────────────────────────────
function renderPodcasts(){
  const t=T[LANG];
  const sec=document.getElementById('sec-pod');
  if(!sec)return;
  let list=PODCASTS;
  if(searchQ) list=list.filter(p=>
    p.name.toLowerCase().includes(searchQ)||
    (LANG==='ar'?p.category_ar:p.category_en).toLowerCase().includes(searchQ)||
    (LANG==='ar'?p.why_ar:p.why_en).toLowerCase().includes(searchQ)
  );
  if(activeFilter==='fav') list=list.filter(p=>favPodcasts.includes(p.id));
  if(activeFilter==='done') list=list.filter(p=>completedPod.includes(p.id));
  const cards=list.map(p=>podCard(p,t)).join('');
  sec.innerHTML=`
    <div class="sec-header">
      <h2 class="sec-title">${t.podcasts_title}</h2>
      <p class="sec-sub">${t.podcasts_sub}</p>
    </div>
    ${searchBar(t)}
    <div class="cards-grid">${cards||`<div class="no-res">${LANG==='ar'?'لا نتائج':'No results'}</div>`}</div>
  `;
  bindSearch('pod');
}

function podCard(p,t){
  const isFav=favPodcasts.includes(p.id);
  const isDone=completedPod.includes(p.id);
  return `
  <div class="card${p.priority?' card-priority':''}${isDone?' card-done':''}${isFav?' card-fav':''}">
    <div class="card-top">
      <div class="card-badges">
        ${p.priority?`<span class="badge badge-priority">${t.priority_badge}</span>`:''}
        ${isFav?`<span class="badge badge-fav">${t.fav_badge}</span>`:''}
        ${isDone?`<span class="badge badge-done">${t.done_badge}</span>`:''}
      </div>
      <div class="card-rating">
        <span class="rating-num">${p.rating}</span><span class="rating-max">/10</span>
        <div class="rating-bar"><div class="rating-fill" style="width:${p.rating*10}%"></div></div>
      </div>
    </div>
    <div class="card-icon-row"><span class="card-icon">🎙️</span></div>
    <h3 class="card-title">${p.name}</h3>
    <span class="card-cat">${LANG==='ar'?p.category_ar:p.category_en}</span>
    <div class="card-section">
      <div class="card-label">${t.label_why}</div>
      <p class="card-text">${LANG==='ar'?p.why_ar:p.why_en}</p>
    </div>
    <div class="card-section">
      <div class="card-label">${t.label_learn}</div>
      <p class="card-text">${LANG==='ar'?p.learn_ar:p.learn_en}</p>
    </div>
    <div class="card-section">
      <div class="card-label">${t.label_start}</div>
      <p class="card-text start-text">${LANG==='ar'?p.start_ar:p.start_en}</p>
    </div>
    <div class="card-actions">
      <a href="${p.url}" target="_blank" class="btn btn-primary">${t.btn_open}</a>
      <button class="btn btn-ghost${isFav?' active':''}" onclick="toggleFavPod('${p.id}')">${isFav?'❤️':'🤍'} ${t.btn_fav}</button>
      <button class="btn btn-outline${isDone?' active':''}" onclick="toggleDonePod('${p.id}')">${isDone?'✅':'⬜'} ${t.btn_done}</button>
    </div>
  </div>`;
}

function toggleFavPod(id){
  favPodcasts=favPodcasts.includes(id)?favPodcasts.filter(x=>x!==id):[...favPodcasts,id];
  save(); renderPodcasts(); renderStats();
  toast(LANG==='ar'?'تم التحديث ❤️':'Updated ❤️');
}
function toggleDonePod(id){
  completedPod=completedPod.includes(id)?completedPod.filter(x=>x!==id):[...completedPod,id];
  save(); renderPodcasts(); renderStats();
  toast(LANG==='ar'?'تم التحديث ✅':'Updated ✅');
}

// ── MOVIES ───────────────────────────────────────────────────────
function renderMovies(){
  const t=T[LANG];
  const sec=document.getElementById('sec-movies');
  if(!sec)return;
  let list=MOVIES;
  if(searchQ) list=list.filter(m=>
    m.title.toLowerCase().includes(searchQ)||
    (LANG==='ar'?m.category_ar:m.category_en).toLowerCase().includes(searchQ)||
    (LANG==='ar'?m.why_ar:m.why_en).toLowerCase().includes(searchQ)
  );
  if(activeFilter==='fav') list=list.filter(m=>watchlist.includes(m.id));
  if(activeFilter==='done') list=list.filter(m=>watchedMovies.includes(m.id));
  const cards=list.map(m=>movieCard(m,t)).join('');
  sec.innerHTML=`
    <div class="sec-header">
      <h2 class="sec-title">${t.movies_title}</h2>
      <p class="sec-sub">${t.movies_sub}</p>
    </div>
    ${searchBar(t)}
    <div class="cards-grid">${cards||`<div class="no-res">${LANG==='ar'?'لا نتائج':'No results'}</div>`}</div>
  `;
  bindSearch('movies');
}

function movieCard(m,t){
  const inList=watchlist.includes(m.id);
  const watched=watchedMovies.includes(m.id);
  const icon=m.type==='series'?'📺':'🎬';
  return `
  <div class="card${watched?' card-done':''}${inList?' card-fav':''}">
    <div class="card-top">
      <div class="card-badges">
        ${watched?`<span class="badge badge-done">${t.done_badge}</span>`:''}
        ${inList?`<span class="badge badge-fav">${t.fav_badge}</span>`:''}
      </div>
      <span class="type-badge">${LANG==='ar'?m.type_ar:m.type_en}</span>
    </div>
    <div class="card-icon-row"><span class="card-icon">${icon}</span></div>
    <h3 class="card-title">${m.title}</h3>
    <span class="card-cat">${LANG==='ar'?m.category_ar:m.category_en}</span>
    <div class="card-section">
      <div class="card-label">${t.label_why}</div>
      <p class="card-text">${LANG==='ar'?m.why_ar:m.why_en}</p>
    </div>
    <div class="card-section">
      <div class="card-label">${t.label_observe}</div>
      <p class="card-text">${LANG==='ar'?m.observe_ar:m.observe_en}</p>
    </div>
    <div class="card-actions">
      <a href="${m.imdb}" target="_blank" class="btn btn-primary">IMDb</a>
      <a href="${m.google}" target="_blank" class="btn btn-ghost">${t.btn_google}</a>
      <button class="btn btn-outline${inList?' active':''}" onclick="toggleWatch('${m.id}')">${inList?'📌':'🔖'} ${t.btn_watch}</button>
      <button class="btn btn-outline${watched?' active':''}" onclick="toggleWatched('${m.id}')">${watched?'✅':'⬜'} ${t.btn_watched}</button>
    </div>
  </div>`;
}

function toggleWatch(id){
  watchlist=watchlist.includes(id)?watchlist.filter(x=>x!==id):[...watchlist,id];
  save(); renderMovies(); renderStats();
  toast(LANG==='ar'?'تم التحديث':'Updated');
}
function toggleWatched(id){
  watchedMovies=watchedMovies.includes(id)?watchedMovies.filter(x=>x!==id):[...watchedMovies,id];
  save(); renderMovies(); renderStats();
  toast(LANG==='ar'?'تم التحديث ✅':'Updated ✅');
}

// ── ARTICLES ─────────────────────────────────────────────────────
function renderArticles(){
  const t=T[LANG];
  const sec=document.getElementById('sec-articles');
  if(!sec)return;
  let list=ARTICLES;
  if(searchQ) list=list.filter(a=>
    (LANG==='ar'?a.title_ar:a.title_en).toLowerCase().includes(searchQ)||
    (LANG==='ar'?a.category_ar:a.category_en).toLowerCase().includes(searchQ)||
    (LANG==='ar'?a.why_ar:a.why_en).toLowerCase().includes(searchQ)
  );
  const cards=list.map(a=>articleCard(a,t)).join('');
  sec.innerHTML=`
    <div class="sec-header">
      <h2 class="sec-title">${t.articles_title}</h2>
      <p class="sec-sub">${t.articles_sub}</p>
      <p class="search-note">⚠️ ${LANG==='ar'?'الروابط تفتح بحثاً محدَّثاً للحفاظ على تحديث المصادر':'Links open a current search to keep resources up to date'}</p>
    </div>
    ${searchBar(t)}
    <div class="cards-grid">${cards||`<div class="no-res">${LANG==='ar'?'لا نتائج':'No results'}</div>`}</div>
  `;
  bindSearch('articles');
}

function articleCard(a,t){
  return `
  <div class="card">
    <div class="card-icon-row"><span class="card-icon">📄</span></div>
    <h3 class="card-title">${LANG==='ar'?a.title_ar:a.title_en}</h3>
    <span class="card-cat">${LANG==='ar'?a.category_ar:a.category_en}</span>
    <div class="card-section">
      <div class="card-label">${t.label_why}</div>
      <p class="card-text">${LANG==='ar'?a.why_ar:a.why_en}</p>
    </div>
    <div class="card-section">
      <div class="card-label">${t.label_key}</div>
      <p class="card-text">${LANG==='ar'?a.takeaway_ar:a.takeaway_en}</p>
    </div>
    <div class="card-actions">
      <a href="${a.url}" target="_blank" class="btn btn-primary">${t.btn_read} ↗</a>
    </div>
  </div>`;
}

// ── PLAN ─────────────────────────────────────────────────────────
function renderPlan(){
  const t=T[LANG];
  const sec=document.getElementById('sec-plan');
  if(!sec)return;
  const totalDays=30;
  const done=completedDays.length;
  const pct=Math.round((done/totalDays)*100);
  const weeks=PLAN.map(w=>{
    const days=w.days.map(d=>{
      const isDone=completedDays.includes(d.day);
      const note=dayNotes[d.day]||'';
      return `
      <div class="plan-day${isDone?' plan-day-done':''}">
        <div class="plan-day-header">
          <div class="plan-day-num">
            <span class="day-circle${isDone?' done':''}">${d.day}</span>
          </div>
          <div class="plan-day-info">
            <div class="plan-day-title">${d.type==='write'||d.type==='replay'
              ? (LANG==='ar'?d.ar:d.en||d.ar)
              : d.title}
            </div>
            ${d.url?`<a href="${d.url}" target="_blank" class="plan-link">→ ${LANG==='ar'?'افتح':'Open'}</a>`:''}
          </div>
        </div>
        ${d.type==='write'?`<textarea class="plan-note" placeholder="${t.note_placeholder}" oninput="saveDayNote(${d.day},this.value)">${note}</textarea>`:''}
        <button class="btn ${isDone?'btn-done-active':'btn-outline'} plan-btn" onclick="toggleDay(${d.day})">
          ${isDone?t.uncomplete_day:t.complete_day}
        </button>
      </div>`;
    }).join('');
    return `
    <div class="plan-week">
      <div class="plan-week-header">
        <h3 class="week-title">${LANG==='ar'?w.week_ar:w.week_en}</h3>
      </div>
      <div class="plan-days">${days}</div>
    </div>`;
  }).join('');
  sec.innerHTML=`
    <div class="sec-header">
      <h2 class="sec-title">${t.plan_title}</h2>
      <p class="sec-sub">${t.plan_sub}</p>
    </div>
    <div class="plan-progress-card">
      <div class="progress-info">
        <span class="progress-label">${t.plan_progress}</span>
        <span class="progress-pct">${pct}%</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <p class="progress-note">${done}/${totalDays} ${LANG==='ar'?'يوم مكتمل':'days completed'}</p>
    </div>
    <div class="plan-weeks">${weeks}</div>
  `;
}

function toggleDay(d){
  completedDays=completedDays.includes(d)?completedDays.filter(x=>x!==d):[...completedDays,d];
  save(); renderPlan(); renderStats();
  toast(LANG==='ar'?`اليوم ${d} ✅`:`Day ${d} ✅`);
}

function saveDayNote(d,v){
  dayNotes[d]=v;
  save();
}

// ── NOTES ────────────────────────────────────────────────────────
function renderNotes(){
  const t=T[LANG];
  const sec=document.getElementById('sec-notes');
  if(!sec)return;
  const savedNotes=localStorage.getItem('wkh_general_notes')||'';
  const prompts=NOTE_PROMPTS[LANG].map((p,i)=>`
    <button class="prompt-btn" onclick="insertPrompt(${i})">${p}</button>
  `).join('');
  sec.innerHTML=`
    <div class="sec-header">
      <h2 class="sec-title">${t.notes_title}</h2>
      <p class="sec-sub">${t.notes_sub}</p>
    </div>
    <div class="notes-container">
      <div class="prompts-section">
        <h4 class="prompts-title">${t.note_prompts_title}</h4>
        <div class="prompts-grid">${prompts}</div>
      </div>
      <textarea id="general-notes" class="notes-area" placeholder="${t.note_placeholder}">${savedNotes}</textarea>
      <div class="notes-actions">
        <button class="btn btn-primary" onclick="saveNotes()">${t.btn_save}</button>
        <button class="btn btn-ghost" onclick="clearNotes()">${LANG==='ar'?'مسح':'Clear'}</button>
      </div>
    </div>
  `;
}

function insertPrompt(i){
  const ta=document.getElementById('general-notes');
  if(!ta)return;
  const p=NOTE_PROMPTS[LANG][i];
  ta.value=(ta.value?ta.value+'\n\n':'')+p+'\n';
  ta.focus();
}

function saveNotes(){
  const ta=document.getElementById('general-notes');
  if(ta)localStorage.setItem('wkh_general_notes',ta.value);
  toast(LANG==='ar'?'تم الحفظ 💾':'Saved 💾');
}

function clearNotes(){
  if(confirm(LANG==='ar'?'هل تريد مسح الملاحظات؟':'Clear all notes?')){
    const ta=document.getElementById('general-notes');
    if(ta)ta.value='';
    localStorage.removeItem('wkh_general_notes');
    toast(LANG==='ar'?'تم المسح':'Cleared');
  }
}

// ── ACTION PLAN ──────────────────────────────────────────────────
function renderAction(){
  const t=T[LANG];
  const sec=document.getElementById('sec-action');
  if(!sec)return;
  const colKeys=['ideas','partnerships','scripts','sops'];
  const cols=colKeys.map((key,i)=>{
    const cards=(actionCards[key]||[]).map((c,ci)=>`
      <div class="action-card">
        <p class="action-card-text">${c}</p>
        <div class="action-card-btns">
          <button class="act-btn act-edit" onclick="editActionCard('${key}',${ci})">✏️</button>
          <button class="act-btn act-del" onclick="deleteActionCard('${key}',${ci})">🗑️</button>
        </div>
      </div>
    `).join('');
    return `
    <div class="action-col">
      <h4 class="action-col-title">${t.action_col[i]}</h4>
      <div class="action-cards" id="col-${key}">${cards}</div>
      <button class="btn btn-outline add-card-btn" onclick="addActionCard('${key}','${t.action_placeholder}')">${t.action_add}</button>
    </div>`;
  }).join('');
  sec.innerHTML=`
    <div class="sec-header">
      <h2 class="sec-title">${t.action_title}</h2>
      <p class="sec-sub">${t.action_sub}</p>
    </div>
    <div class="action-board">${cols}</div>
  `;
}

function addActionCard(key,ph){
  const text=prompt(ph);
  if(!text||!text.trim())return;
  actionCards[key]=[...(actionCards[key]||[]),text.trim()];
  save(); renderAction();
}

function deleteActionCard(key,idx){
  actionCards[key].splice(idx,1);
  save(); renderAction();
}

function editActionCard(key,idx){
  const t=T[LANG];
  const newText=prompt(t.action_placeholder,actionCards[key][idx]);
  if(!newText||!newText.trim())return;
  actionCards[key][idx]=newText.trim();
  save(); renderAction();
}

// ── SEARCH BAR ───────────────────────────────────────────────────
function searchBar(t){
  return `
  <div class="search-filter-row">
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input type="text" class="search-input" id="search-input" placeholder="${t.search_placeholder}" value="${searchQ}" oninput="onSearch(this.value)"/>
    </div>
    <div class="filter-chips">
      <button class="chip${activeFilter==='all'?' active':''}" onclick="setFilter('all')">${t.filter_all}</button>
      <button class="chip${activeFilter==='fav'?' active':''}" onclick="setFilter('fav')">❤️ ${t.filter_fav}</button>
      <button class="chip${activeFilter==='done'?' active':''}" onclick="setFilter('done')">✅ ${t.filter_done}</button>
    </div>
  </div>`;
}

function bindSearch(sec){
  const el=document.getElementById('search-input');
  if(el)el.focus();
}

function onSearch(v){
  searchQ=v.toLowerCase();
  const active=document.querySelector('.section-panel.active');
  if(!active)return;
  const id=active.id.replace('sec-','');
  if(id==='pod')renderPodcasts();
  else if(id==='movies')renderMovies();
  else if(id==='articles')renderArticles();
}

function setFilter(f){
  activeFilter=f;
  const active=document.querySelector('.section-panel.active');
  if(!active)return;
  const id=active.id.replace('sec-','');
  if(id==='pod')renderPodcasts();
  else if(id==='movies')renderMovies();
}

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  document.documentElement.lang=LANG;
  document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
  renderAll();
  // mobile nav toggle
  const ham=document.getElementById('ham');
  const navM=document.getElementById('nav-mobile');
  if(ham&&navM)ham.addEventListener('click',()=>navM.classList.toggle('open'));
});

// expose globals
window.setLang=setLang;
window.switchSection=switchSection;
window.toggleFavPod=toggleFavPod;
window.toggleDonePod=toggleDonePod;
window.toggleWatch=toggleWatch;
window.toggleWatched=toggleWatched;
window.toggleDay=toggleDay;
window.saveDayNote=saveDayNote;
window.saveNotes=saveNotes;
window.clearNotes=clearNotes;
window.insertPrompt=insertPrompt;
window.addActionCard=addActionCard;
window.deleteActionCard=deleteActionCard;
window.editActionCard=editActionCard;
window.onSearch=onSearch;
window.setFilter=setFilter;
