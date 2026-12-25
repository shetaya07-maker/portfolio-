// All portfolio content, taken from Ahmed Shetaya's CV. Edit here.
export const CONTACTS = [
  { id: 'email', label: { en: 'Email', ar: 'البريد الإلكتروني' }, value: 'shetaya07@gmail.com', href: 'mailto:shetaya07@gmail.com', action: { en: 'Send Email', ar: 'ابعت إيميل' } },
  { id: 'phone', label: { en: 'Phone', ar: 'الهاتف' }, value: '+20 101 533 5819', href: 'tel:+201015335819', action: { en: 'Call Me', ar: 'اتصل بي' } },
  { id: 'github', label: { en: 'GitHub', ar: 'GitHub' }, value: 'github.com/shetaya07-maker', href: 'https://github.com/shetaya07-maker', action: { en: 'Open GitHub', ar: 'افتح GitHub' } },
  { id: 'linkedin', label: { en: 'LinkedIn', ar: 'LinkedIn' }, value: 'linkedin.com/in/ahmed-shetaya', href: 'https://www.linkedin.com/in/ahmed-shetaya', action: { en: 'Open LinkedIn', ar: 'افتح LinkedIn' } },
  { id: 'location', label: { en: 'Location', ar: 'الموقع' }, value: 'Damietta, Egypt', valueAr: 'دمياط، مصر', href: 'https://www.google.com/maps/search/?api=1&query=Damietta,Egypt', action: { en: 'View Map', ar: 'اعرض الخريطة' } },
  { id: 'cv', label: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' }, value: 'Ahmed-Shetaya-CV.pdf', href: 'assets/cv/Ahmed-Shetaya-CV.pdf', action: { en: 'Download CV', ar: 'تحميل السيرة' }, download: true },
];

export const SKILLS = [
  { icon: '{ }', en: 'Languages', ar: 'اللغات', items: ['JavaScript', 'TypeScript'] },
  { icon: '</>', en: 'Frontend', ar: 'الواجهة الأمامية', items: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design'] },
  { icon: 'API', en: 'Backend', ar: 'الباك اند', items: ['Node.js', 'Express.js', 'RESTful APIs'] },
  { icon: 'SQL', en: 'Databases', ar: 'قواعد البيانات', items: ['PostgreSQL', 'MongoDB'] },
  { icon: 'O(n)', en: 'Concepts', ar: 'المفاهيم', items: ['OOP', 'Data Structures', 'Algorithms', 'Problem Solving'] },
  { icon: 'git', en: 'Tools', ar: 'الأدوات', items: ['Git', 'GitHub', 'Docker', 'Visual Studio Code'] },
];

export const JOURNEY = [
  {
    dates: { en: 'COMPLETED 12/2026', ar: 'مكتمل ١٢/٢٠٢٦' },
    pos: { en: 'React Front-End Developer', ar: 'مطوّر React للواجهة الأمامية' },
    comp: { en: 'Digital Egypt Pioneers Initiative (DEPI) · iLearn', ar: 'مبادرة رواد مصر الرقمية (DEPI) · iLearn' },
    bullets: {
      en: [
        'Completed 195 hours of hybrid, project-based Front-End training covering HTML5, CSS3, JavaScript, TypeScript, Bootstrap, React, Git & GitHub, Node.js + Express, Docker, prompt engineering and unit testing.',
        'Delivered Maharty, a local services platform, as the team graduation project, developing the administration and moderation area.',
        'Worked within a development team using Git and GitHub for version control and collaboration.',
      ],
      ar: [
        'أكملت ١٩٥ ساعة تدريب هجين قائم على المشاريع في الواجهة الأمامية، شملت HTML5، CSS3، JavaScript، TypeScript، Bootstrap، React، Git & GitHub، Node.js + Express، Docker وهندسة الأوامر (Prompt Engineering) واختبارات الوحدة (Unit Testing).',
        'سلّمت مشروع مهارتي، منصة خدمات محلية، كمشروع تخرّج الفريق، وطوّرت منطقة الإدارة والإشراف.',
        'اشتغلت داخل فريق تطوير باستخدام Git، GitHub لإدارة الإصدارات والتعاون.',
      ],
    },
    ach: { en: 'DEPI Graduate · 195 Hours', ar: 'خريج DEPI · ١٩٥ ساعة' },
  },
  {
    dates: { en: '2026', ar: '٢٠٢٦' },
    pos: { en: 'Back-End Development', ar: 'تطوير الباك اند' },
    comp: { en: 'Node.js · Express.js · RESTful APIs', ar: 'Node.js · Express.js · RESTful APIs' },
    bullets: {
      en: [
        'Back-end work in Node.js and Express.js: building RESTful APIs and connecting them to PostgreSQL and MongoDB data layers.',
        'Applied on Maharty, where the administration and moderation area I built runs on Node.js, Express.js and MongoDB.',
      ],
      ar: [
        'عمل على الباك اند بـ Node.js، Express.js: بناء RESTful APIs وربطها بقواعد بيانات PostgreSQL، MongoDB.',
        'مطبّق في مهارتي، حيث منطقة الإدارة والإشراف التي بنيتها تعمل بـ Node.js، Express.js، MongoDB.',
      ],
    },
    ach: { en: 'Node.js · Express.js · PostgreSQL · MongoDB', ar: 'Node.js · Express.js · PostgreSQL · MongoDB' },
  },
  {
    dates: { en: 'SINCE 2025', ar: 'منذ ٢٠٢٥' },
    pos: { en: 'Volunteer', ar: 'متطوّع' },
    comp: { en: 'Min Agl Masr Family · Damietta University', ar: 'أسرة من أجل مصر · جامعة دمياط' },
    bullets: {
      en: ['Participate in student activities and help organize university events.'],
      ar: ['أشارك في أنشطة الطلاب وأساعد في تنظيم فعاليات الجامعة.'],
    },
    ach: { en: 'Student Activities · Damietta University', ar: 'أنشطة طلابية · جامعة دمياط' },
  },
  {
    dates: { en: '2025 – 2029 (EXPECTED)', ar: '٢٠٢٥ – ٢٠٢٩ (متوقع)' },
    pos: { en: "Bachelor's Degree, Computers & Artificial Intelligence", ar: 'بكالوريوس الحاسبات والذكاء الاصطناعي' },
    comp: { en: 'Damietta University', ar: 'جامعة دمياط' },
    bullets: {
      en: [
        'Computer Science and Artificial Intelligence student and Full-Stack Developer.',
        'Languages: Arabic (native), English (conversational).',
      ],
      ar: [
        'طالب في الحاسبات والذكاء الاصطناعي ومطوّر Full-Stack.',
        'اللغات: العربية (لغة أم)، الإنجليزية (محادثة).',
      ],
    },
    ach: { en: 'CS & AI · Class of 2029', ar: 'حاسبات وذكاء اصطناعي · دفعة ٢٠٢٩' },
  },
];

export const PROJECTS = [
  {
    code: 'P-01',
    img: 'assets/images/project-maharty.png',
    title: { en: 'Maharty — Local Services Platform', ar: 'مهارتي — منصة خدمات محلية' },
    sub: { en: 'Graduation Project · Admin & Moderation', ar: 'مشروع التخرج · الإدارة والإشراف' },
    desc: { en: 'A local services platform connecting customers with professionals in Egypt. I developed the administration and moderation area — admin main page, user management and dispute handling — with React.js, Node.js, Express.js and MongoDB.', ar: 'منصة خدمات محلية تربط العملاء بالمهنيين في مصر. طوّرت منطقة الإدارة والإشراف — الصفحة الرئيسية للإدارة وإدارة المستخدمين ومعالجة النزاعات — بـ React.js، Node.js، Express.js، MongoDB.' },
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    href: 'https://maharty-self.vercel.app/',
    btn: { en: 'View Live Site ↗', ar: 'افتح الموقع ↗' },
  },
  {
    code: 'P-02',
    img: 'assets/images/project-movies.png',
    title: { en: 'Movie Explorer', ar: 'Movie Explorer' },
    sub: { en: 'React Movie Discovery App', ar: 'تطبيق React لاكتشاف الأفلام' },
    desc: { en: 'A responsive movie discovery application built with React.js and TypeScript, focused on a clean interface and smooth browsing across screen sizes.', ar: 'تطبيق لاكتشاف الأفلام سريع الاستجابة مبني بـ React.js، TypeScript، يركّز على واجهة نضيفة وتصفح سلس على كل مقاسات الشاشات.' },
    tech: ['React.js', 'TypeScript', 'REST API', 'Vercel'],
    href: 'https://movie-explorer-rho-rust.vercel.app',
    btn: { en: 'View Live Site ↗', ar: 'افتح الموقع ↗' },
  },
  {
    code: 'P-03',
    img: 'assets/images/project-cafe.png',
    title: { en: 'Caffeine Cove', ar: 'Caffeine Cove' },
    sub: { en: 'Café Website', ar: 'موقع كافيه' },
    desc: { en: 'A modern, responsive café website built with React.js, TypeScript and Tailwind CSS, with a layout that adapts to all screen sizes.', ar: 'موقع كافيه حديث وسريع الاستجابة مبني بـ React.js، TypeScript، Tailwind CSS، بتصميم يتكيّف مع كل مقاسات الشاشات.' },
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/Caffeine-Cove/',
    btn: { en: 'View Live Site ↗', ar: 'افتح الموقع ↗' },
  },
  {
    code: 'P-04',
    img: 'assets/images/project-taskflow.svg',
    title: { en: 'TaskFlow', ar: 'TaskFlow' },
    sub: { en: 'Task Management App', ar: 'تطبيق إدارة المهام' },
    desc: { en: 'A React application for organizing and tracking tasks, with a clean, responsive interface for everyday task management.', ar: 'تطبيق React لتنظيم المهام ومتابعتها، بواجهة نضيفة وسريعة الاستجابة للاستخدام اليومي.' },
    tech: ['React.js', 'TypeScript', 'Playwright', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/task-flow-react/',
    btn: { en: 'View Live Site ↗', ar: 'افتح الموقع ↗' },
  },
];

export const KPIS = [
  { value: 195, suffix: '', pct: 90, label: { en: 'Training Hours', ar: 'ساعات التدريب' }, desc: { en: 'Hybrid, project-based Front-End training at DEPI (iLearn) in React, TypeScript, Node.js + Express, Docker and unit testing.', ar: 'تدريب هجين قائم على المشاريع في مبادرة رواد مصر الرقمية (iLearn) في React، TypeScript، Node.js + Express، Docker واختبارات الوحدة.' } },
  { value: 15, suffix: '+', pct: 80, label: { en: 'Technologies', ar: 'التقنيات' }, desc: { en: 'React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, MongoDB and more.', ar: 'React.js، Next.js، TypeScript، Node.js، Express.js، PostgreSQL، MongoDB وغيرها.' } },
  { value: 4, suffix: '', pct: 100, label: { en: 'Projects', ar: 'المشاريع' }, desc: { en: 'Maharty, Movie Explorer, Caffeine Cove and TaskFlow.', ar: 'مهارتي، Movie Explorer، Caffeine Cove، TaskFlow.' } },
  { value: 9, suffix: '', pct: 70, label: { en: 'Certification Levels', ar: 'مستويات الشهادات' }, desc: { en: 'Five algorithms and data-structures levels plus four web and tools courses, ProgrammingAdvices 2026.', ar: 'خمسة مستويات في الخوارزميات وهياكل البيانات وأربع دورات في الويب والأدوات، ProgrammingAdvices ٢٠٢٦.' } },
  { value: 4, suffix: '', pct: 100, label: { en: 'Live Websites', ar: 'مواقع منشورة' }, desc: { en: 'Every one of them deployed and running on the web.', ar: 'كلها منشورة وتعمل على الإنترنت.' } },
];

export const CREDENTIALS = [
  {
    key: 'algo',
    name: { en: 'ALGORITHMS', ar: 'الخوارزميات' },
    title: { en: 'Algorithms & Data Structures · 5 levels', ar: 'الخوارزميات وهياكل البيانات · ٥ مستويات' },
    text: { en: 'Problem-solving practice and core data structures with ProgrammingAdvices (2026).', ar: 'تدريب على حل المشكلات وهياكل البيانات الأساسية مع ProgrammingAdvices (٢٠٢٦).' },
    code: ['Problem-Solving Level 1', 'Problem-Solving Level 5', 'Problem-Solving Level 6', 'Data Structures Level 1', 'Data Structures Level 2'],
  },
  {
    key: 'web',
    name: { en: 'WEB & TOOLS', ar: 'الويب والأدوات' },
    title: { en: 'Web & Tools · 4 courses', ar: 'الويب والأدوات · ٤ دورات' },
    text: { en: 'Front-end foundations, REST and version control with ProgrammingAdvices (2026).', ar: 'أساسيات الواجهة الأمامية، ومقدمة في REST، وإدارة الإصدارات مع ProgrammingAdvices (٢٠٢٦).' },
    code: ['CSS Foundations Deep Dive', 'Introduction to RESTful API', 'Git & GitHub for Beginners', 'Programming Foundations Level 1'],
  },
  {
    key: 'stack',
    name: { en: 'STACK', ar: 'التقنيات' },
    title: { en: 'Full-Stack Stack', ar: 'تقنيات Full-Stack' },
    text: { en: 'React.js, Next.js and TypeScript on the front end; Node.js, Express.js and PostgreSQL behind RESTful APIs.', ar: 'React.js، Next.js، TypeScript في الواجهة الأمامية؛ Node.js، Express.js، PostgreSQL خلف RESTful APIs.' },
    code: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'RESTful APIs', 'MongoDB'],
  },
  {
    key: 'edu',
    name: { en: 'EDUCATION', ar: 'التعليم' },
    title: { en: 'B.Sc. Computers & Artificial Intelligence', ar: 'بكالوريوس الحاسبات والذكاء الاصطناعي' },
    text: { en: 'Damietta University, 2025 – 2029 (expected).', ar: 'جامعة دمياط، ٢٠٢٥ – ٢٠٢٩ (متوقع).' },
    code: ['Damietta University', '2025 – 2029 (Expected)', 'Computers & AI'],
  },
  {
    key: 'lang',
    name: { en: 'LANGUAGES', ar: 'اللغات' },
    title: { en: 'Arabic & English', ar: 'العربية والإنجليزية' },
    text: { en: 'Arabic native, English conversational.', ar: 'العربية لغة أم، الإنجليزية محادثة.' },
    code: ['Arabic: Native', 'English: Conversational'],
  },
];

export const TECH_ROW_A = ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'RESTful APIs', 'Tailwind CSS'];
export const TECH_ROW_B = ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Git', 'GitHub', 'Docker', 'VS Code', 'OOP', 'Data Structures', 'Algorithms', 'Problem Solving'];
