// All portfolio content, taken from Ahmed Shetaya's CV. Edit here.
export const CONTACTS = [
  { id: 'email', label: { en: 'Email' }, value: 'shetaya07@gmail.com', href: 'mailto:shetaya07@gmail.com', action: { en: 'Send Email' } },
  { id: 'phone', label: { en: 'Phone' }, value: '+20 101 533 5819', href: 'tel:+201015335819', action: { en: 'Call Me' } },
  { id: 'github', label: { en: 'GitHub' }, value: 'github.com/shetaya07-maker', href: 'https://github.com/shetaya07-maker', action: { en: 'Open GitHub' } },
  { id: 'linkedin', label: { en: 'LinkedIn' }, value: 'linkedin.com/in/ahmed-shetaya', href: 'https://www.linkedin.com/in/ahmed-shetaya', action: { en: 'Open LinkedIn' } },
  { id: 'location', label: { en: 'Location' }, value: 'Damietta, Egypt', href: 'https://www.google.com/maps/search/?api=1&query=Damietta,Egypt', action: { en: 'View Map' } },
  { id: 'cv', label: { en: 'Download CV' }, value: 'Ahmed-Shetaya-CV.pdf', href: 'assets/cv/Ahmed-Shetaya-CV.pdf', action: { en: 'Download CV' }, download: true },
];

export const SKILLS = [
  { icon: '{ }', en: 'Languages', items: ['C++', 'C#', 'Python', 'JavaScript', 'TypeScript'] },
  { icon: '</>', en: 'Web Development', items: ['HTML5', 'CSS3', 'React.js', 'Bootstrap', 'Responsive Web Design'] },
  { icon: 'API', en: 'Backend', items: ['ASP.NET Core', 'Node.js', 'Express.js', 'RESTful APIs'] },
  { icon: 'SQL', en: 'Databases', items: ['SQL Server', 'T-SQL', 'ADO.NET'] },
  { icon: 'O(n)', en: 'Concepts', items: ['OOP', 'Data Structures', 'Algorithms', 'Problem Solving'] },
  { icon: 'git', en: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Visual Studio Code'] },
];

export const JOURNEY = [
  {
    dates: { en: 'JUL 2026 – PRESENT' },
    pos: { en: 'Front-End Web Development Trainee' },
    comp: { en: 'Digital Egypt Youth (DEY) · Digital Egypt Pioneers Initiative' },
    bullets: {
      en: [
        'Completing 200+ hours of hybrid, project-based training across 6+ core technologies: HTML, CSS, JavaScript, C#, ASP.NET Core and SQL Server.',
        'Built and debugged 5+ full-stack features using OOP principles and RESTful API design in guided practical projects.',
        'Worked with fellow trainees on 10+ structured exercises: teamwork, code review and problem solving.',
      ],
    },
    ach: { en: '200+ hours · 6+ technologies' },
  },
  {
    dates: { en: '2026 – PRESENT' },
    pos: { en: 'Back-End Development' },
    comp: { en: 'Core Skills & Technologies' },
    bullets: {
      en: [
        'Server-side development with C#, ASP.NET Core, Node.js and Express.js.',
        'Database design and data access with SQL Server, T-SQL and ADO.NET.',
        'Building and consuming RESTful APIs, with Docker basics for deployment.',
      ],
    },
    ach: { en: 'ASP.NET Core · Node.js · SQL Server · REST APIs' },
  },
  {
    dates: { en: '2025 – 2029 (EXPECTED)' },
    pos: { en: "Bachelor's Degree, Computer Science & AI" },
    comp: { en: 'Damietta University' },
    bullets: {
      en: [
        'Computer Science and Artificial Intelligence student and Full-Stack Developer in training.',
        'Languages: Arabic (native), English (conversational).',
      ],
    },
    ach: { en: 'CS & AI · Class of 2029' },
  },
];

export const PROJECTS = [
  {
    code: 'P-01',
    img: 'assets/images/project-furniture.png',
    title: { en: 'Royal Furniture' },
    sub: { en: 'Furniture E-commerce Website' },
    desc: {
      en: 'A fully responsive furniture website with 5+ sections including navigation, product showcase and a modern UI layout. Mobile-first, tested across 3 screen breakpoints with structured semantic markup.',
    },
    tech: ['HTML5', 'CSS3', 'Responsive', 'Mobile-first'],
    href: 'https://shetaya07-maker.github.io/Royal-Furniture',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-02',
    img: 'assets/images/project-cafe.png',
    title: { en: 'Caffeine Cove' },
    sub: { en: 'Coffee House Website' },
    desc: {
      en: 'A modern, responsive coffee house website with a menu, testimonials, a booking call to action, dark mode, and favorites and cart counters. Built with HTML, CSS and JavaScript.',
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/Caffeine-Cove/',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-03',
    img: 'assets/images/project-movies.png',
    title: { en: 'Movie Explorer' },
    sub: { en: 'React Movie Discovery App' },
    desc: {
      en: 'A React app to browse popular movies, search, view details and save favorites. Built from an assessment brief with reusable components and live movie data.',
    },
    tech: ['React', 'JavaScript', 'REST API', 'Vercel'],
    href: 'https://movie-explorer-rho-rust.vercel.app',
    btn: { en: 'View Live Site ↗' },
  },
];

export const KPIS = [
  { value: 200, suffix: '+', pct: 90, label: { en: 'Training Hours' }, desc: { en: 'Structured, project-based training in OOP, database design and RESTful APIs.' } },
  { value: 10, suffix: '+', pct: 70, label: { en: 'Technologies' }, desc: { en: 'C#, ASP.NET Core, React.js, JavaScript, TypeScript, SQL Server and more.' } },
  { value: 5, suffix: '', pct: 100, label: { en: 'Certification Tracks' }, desc: { en: 'Professional tracks completed with ProgrammingAdvices in 2026.' } },
  { value: 15, suffix: '+', pct: 80, label: { en: 'Levels Completed' }, desc: { en: 'Programming fundamentals, databases and algorithms.' } },
  { value: 2, suffix: '', pct: 50, label: { en: 'Websites Deployed' }, desc: { en: 'Fully responsive websites built from scratch.' } },
];

export const CREDENTIALS = [
  {
    key: 'csharp',
    name: { en: 'C# TRACK' },
    title: { en: 'C# Track · 5 levels' },
    text: { en: 'Object-oriented programming, data access and a full real-world project, from the ProgrammingAdvices curriculum.' },
    code: ['OOP in C#', 'C# Level 1', 'C# Level 2', 'ADO.NET Connectivity', 'Windows Services', 'Full Real Project (DVLD)'],
  },
  {
    key: 'db',
    name: { en: 'DATABASE' },
    title: { en: 'Database Track · 3 levels' },
    text: { en: 'From SQL concepts to hands-on projects and advanced T-SQL.' },
    code: ['SQL Concepts & Practice', 'SQL Projects & Practice', 'T-SQL Level 2'],
  },
  {
    key: 'algo',
    name: { en: 'ALGORITHMS' },
    title: { en: 'Algorithms & Data Structures · 5 levels' },
    text: { en: 'Problem-solving practice and core data structures.' },
    code: ['Problem-Solving Level 1', 'Problem-Solving Level 5', 'Problem-Solving Level 6', 'Data Structures Level 1', 'Data Structures Level 2'],
  },
  {
    key: 'web',
    name: { en: 'WEB & TOOLS' },
    title: { en: 'Web & Tools · 4 courses' },
    text: { en: 'Front-end foundations, REST and version control.' },
    code: ['CSS Foundations Deep Dive', 'Introduction to RESTful API', 'Git & GitHub for Beginners', 'Programming Foundations Level 1'],
  },
  {
    key: 'edu',
    name: { en: 'EDUCATION' },
    title: { en: 'B.Sc. Computer Science & AI' },
    text: { en: 'Damietta University, 2025 – 2029 (expected).' },
    code: ['Arabic: Native', 'English: Conversational'],
  },
];

export const TECH_ROW_A = ['C#', 'ASP.NET Core', 'SQL Server', 'T-SQL', 'ADO.NET', 'REST APIs', 'C++', 'Python', 'OOP'];
export const TECH_ROW_B = ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Node.js', 'Express.js', 'Docker', 'Git', 'GitHub', 'VS Code'];
