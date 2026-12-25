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
  { icon: '{ }', en: 'Languages', items: ['JavaScript', 'TypeScript'] },
  { icon: '</>', en: 'Frontend', items: ['HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design'] },
  { icon: 'API', en: 'Backend', items: ['Node.js', 'Express.js', 'RESTful APIs'] },
  { icon: 'SQL', en: 'Databases', items: ['PostgreSQL', 'MongoDB'] },
  { icon: 'O(n)', en: 'Concepts', items: ['OOP', 'Data Structures', 'Algorithms', 'Problem Solving'] },
  { icon: 'git', en: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Visual Studio Code'] },
];

export const JOURNEY = [
  {
    dates: { en: 'COMPLETED 12/2026' },
    pos: { en: 'React Front-End Developer' },
    comp: { en: 'Digital Egypt Pioneers Initiative (DEPI) · iLearn' },
    bullets: {
      en: [
        'Completed 195 hours of hybrid, project-based Front-End training covering HTML5, CSS3, JavaScript, TypeScript, Bootstrap, React, Git & GitHub, Node.js + Express, Docker, prompt engineering and unit testing.',
        'Delivered Maharty, a local services platform, as the team graduation project, developing the administration and moderation area.',
        'Worked within a development team using Git and GitHub for version control and collaboration.',
      ],
    },
    ach: { en: 'DEPI Graduate · 195 Hours' },
  },
  {
    dates: { en: 'SINCE 2025' },
    pos: { en: 'Volunteer' },
    comp: { en: 'Min Agl Masr Family · Damietta University' },
    bullets: {
      en: ['Participate in student activities and help organize university events.'],
    },
    ach: { en: 'Student Activities · Damietta University' },
  },
  {
    dates: { en: '2025 – 2029 (EXPECTED)' },
    pos: { en: "Bachelor's Degree, Computers & Artificial Intelligence" },
    comp: { en: 'Damietta University' },
    bullets: {
      en: [
        'Computer Science and Artificial Intelligence student and Full-Stack Developer.',
        'Languages: Arabic (native), English (conversational).',
      ],
    },
    ach: { en: 'CS & AI · Class of 2029' },
  },
];

export const PROJECTS = [
  {
    code: 'P-01',
    img: 'assets/images/project-maharty.svg',
    title: { en: 'Maharty — Local Services Platform' },
    sub: { en: 'Graduation Project · Admin & Moderation' },
    desc: { en: 'A local services platform connecting customers with professionals in Egypt. I developed the administration and moderation area — admin main page, user management and dispute handling — with React.js, Node.js, Express.js and MongoDB.' },
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    href: 'https://maharty-self.vercel.app/',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-02',
    img: 'assets/images/project-movies.png',
    title: { en: 'Movie Explorer' },
    sub: { en: 'React Movie Discovery App' },
    desc: { en: 'A responsive movie discovery application built with React.js and TypeScript, focused on a clean interface and smooth browsing across screen sizes.' },
    tech: ['React.js', 'TypeScript', 'REST API', 'Vercel'],
    href: 'https://movie-explorer-rho-rust.vercel.app',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-03',
    img: 'assets/images/project-cafe.png',
    title: { en: 'Caffeine Cove' },
    sub: { en: 'Café Website' },
    desc: { en: 'A modern, responsive café website built with React.js, TypeScript and Tailwind CSS, with a layout that adapts to all screen sizes.' },
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/Caffeine-Cove/',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-04',
    img: 'assets/images/project-taskflow.svg',
    title: { en: 'TaskFlow' },
    sub: { en: 'Task Management App' },
    desc: { en: 'A React application for organizing and tracking tasks, with a clean, responsive interface for everyday task management.' },
    tech: ['React.js', 'TypeScript', 'Playwright', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/task-flow-react/',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-05',
    img: 'assets/images/project-portfolio.png',
    title: { en: 'Portfolio — Personal Website' },
    sub: { en: 'This Site' },
    desc: { en: 'A personal portfolio website presenting my projects and technical skills in a responsive, modern layout that works across devices.' },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/portfolio-/',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-06',
    img: 'assets/images/project-furniture.png',
    title: { en: 'Royal Furniture' },
    sub: { en: 'Furniture Website' },
    desc: { en: 'A fully responsive furniture e-commerce website built with HTML5 and CSS3, spanning 5+ sections, with mobile-first design tested across 3 breakpoints.' },
    tech: ['HTML5', 'CSS3', 'Mobile-First', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/Royal_Furniture/',
    btn: { en: 'View Live Site ↗' },
  },
  {
    code: 'P-07',
    img: 'assets/images/project-gathering.png',
    title: { en: 'The Gathering Table' },
    sub: { en: 'Restaurant Website' },
    desc: { en: 'A 4-section restaurant website with menu display, a login interface and responsive product cards built from 10+ reusable components.' },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    href: 'https://shetaya07-maker.github.io/The-Gathering-Table/',
    btn: { en: 'View Live Site ↗' },
  },
];

export const KPIS = [
  { value: 195, suffix: '', pct: 90, label: { en: 'Training Hours' }, desc: { en: 'Hybrid, project-based Front-End training at DEPI (iLearn) in React, TypeScript, Node.js + Express, Docker and unit testing.' } },
  { value: 15, suffix: '+', pct: 80, label: { en: 'Technologies' }, desc: { en: 'React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, MongoDB and more.' } },
  { value: 7, suffix: '', pct: 100, label: { en: 'Projects' }, desc: { en: 'Full-stack and front-end projects, from Maharty to Caffeine Cove.' } },
  { value: 9, suffix: '', pct: 70, label: { en: 'Certification Levels' }, desc: { en: 'Five algorithms and data-structures levels plus four web and tools courses, ProgrammingAdvices 2026.' } },
  { value: 7, suffix: '', pct: 100, label: { en: 'Live Websites' }, desc: { en: 'Every project deployed and running on the web.' } },
];

export const CREDENTIALS = [
  {
    key: 'algo',
    name: { en: 'ALGORITHMS' },
    title: { en: 'Algorithms & Data Structures · 5 levels' },
    text: { en: 'Problem-solving practice and core data structures with ProgrammingAdvices (2026).' },
    code: ['Problem-Solving Level 1', 'Problem-Solving Level 5', 'Problem-Solving Level 6', 'Data Structures Level 1', 'Data Structures Level 2'],
  },
  {
    key: 'web',
    name: { en: 'WEB & TOOLS' },
    title: { en: 'Web & Tools · 4 courses' },
    text: { en: 'Front-end foundations, REST and version control with ProgrammingAdvices (2026).' },
    code: ['CSS Foundations Deep Dive', 'Introduction to RESTful API', 'Git & GitHub for Beginners', 'Programming Foundations Level 1'],
  },
  {
    key: 'stack',
    name: { en: 'STACK' },
    title: { en: 'Full-Stack Stack' },
    text: { en: 'React.js, Next.js and TypeScript on the front end; Node.js, Express.js and PostgreSQL behind RESTful APIs.' },
    code: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'RESTful APIs', 'MongoDB'],
  },
  {
    key: 'edu',
    name: { en: 'EDUCATION' },
    title: { en: 'B.Sc. Computers & Artificial Intelligence' },
    text: { en: 'Damietta University, 2025 – 2029 (expected).' },
    code: ['Damietta University', '2025 – 2029 (Expected)', 'Computers & AI'],
  },
  {
    key: 'lang',
    name: { en: 'LANGUAGES' },
    title: { en: 'Arabic & English' },
    text: { en: 'Arabic native, English conversational.' },
    code: ['Arabic: Native', 'English: Conversational'],
  },
];

export const TECH_ROW_A = ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'RESTful APIs', 'Tailwind CSS'];
export const TECH_ROW_B = ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Git', 'GitHub', 'Docker', 'VS Code', 'OOP', 'Data Structures', 'Algorithms', 'Problem Solving'];
