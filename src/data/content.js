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
  { icon: '{ }', en: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java'] },
  { icon: '</>', en: 'Web Development', items: ['HTML5', 'CSS3', 'React.js', 'TypeScript', 'Tailwind CSS', 'Responsive Web Design'] },
  { icon: 'API', en: 'Backend', items: ['Node.js', 'Express.js', 'RESTful APIs'] },
  { icon: 'SQL', en: 'Databases', items: ['MongoDB', 'Mongoose'] },
  { icon: 'O(n)', en: 'Concepts', items: ['OOP', 'Data Structures', 'Algorithms', 'Problem Solving'] },
  { icon: 'git', en: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Visual Studio Code'] },
];

export const JOURNEY = [
  {
    dates: { en: 'COMPLETED DEC 2026' },
    pos: { en: 'Front-End Web Development Trainee' },
    comp: { en: 'Digital Egypt Pioneers Initiative (DEPI) · iLearn' },
    bullets: {
      en: [
        'Completed Front-End training at iLearn covering HTML5, CSS3, JavaScript, TypeScript and React.js.',
        'Delivered Maharty, a local services platform, as the team graduation project, developing the administration and moderation area.',
        'Worked within a development team using Git and GitHub for version control and collaboration.',
      ],
    },
    ach: { en: 'DEPI Graduate · Maharty' },
  },
  {
    dates: { en: '2026 – PRESENT' },
    pos: { en: 'Full-Stack Development' },
    comp: { en: 'Currently Studying' },
    bullets: {
      en: [
        'Server-side development with Node.js and Express.js.',
        'Database design and data access with MongoDB and Mongoose.',
        'Building and consuming RESTful APIs, with Docker basics for deployment.',
      ],
    },
    ach: { en: 'Node.js · Express.js · MongoDB · REST APIs' },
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
    img: 'assets/images/project-maharty.svg',
    title: { en: 'Maharty — Local Services Platform' },
    sub: { en: 'DEPI Graduation Project · Admin & Moderation' },
    desc: { en: 'A local services platform connecting customers with professionals in Egypt. I developed the administration and moderation area: admin main page, user management and dispute handling.' },
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    href: 'https://github.com/shetaya07-maker/Maharty-Local-Services-Platform',
    btn: { en: 'View on GitHub ↗' },
  },
  {
    code: 'P-02',
    img: 'assets/images/project-movies.png',
    title: { en: 'Movie Explorer' },
    sub: { en: 'React Movie Discovery App' },
    desc: { en: 'A React app to browse popular movies, search, view details and save favorites, built with reusable components and live movie data.' },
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
    desc: { en: 'A React task management app with dashboard, search and filters, add/toggle/delete with confirmation and undo, and Playwright tests.' },
    tech: ['React.js', 'TypeScript', 'Playwright', 'Responsive'],
    href: 'https://github.com/shetaya07-maker/task-flow-react',
    btn: { en: 'View on GitHub ↗' },
  }
];

export const KPIS = [
  { value: 200, suffix: '+', pct: 90, label: { en: 'Training Hours' }, desc: { en: 'Structured, project-based training in OOP, database design and RESTful APIs.' } },
  { value: 10, suffix: '+', pct: 70, label: { en: 'Technologies' }, desc: { en: 'Node.js, Express.js, React.js, JavaScript, TypeScript, MongoDB and more.' } },
  { value: 5, suffix: '', pct: 100, label: { en: 'Certification Tracks' }, desc: { en: 'Professional tracks completed with ProgrammingAdvices in 2026.' } },
  { value: 15, suffix: '+', pct: 80, label: { en: 'Levels Completed' }, desc: { en: 'Programming fundamentals, databases and algorithms.' } },
  { value: 2, suffix: '', pct: 50, label: { en: 'Websites Deployed' }, desc: { en: 'Fully responsive websites built from scratch.' } },
];

export const CREDENTIALS = [
  {
    key: 'fullstack',
    name: { en: 'FULL-STACK' },
    title: { en: 'Full-Stack Study · Node & React' },
    text: { en: 'Studying Full-Stack skills: Node.js, Express.js, MongoDB and RESTful APIs, applied in practical projects.' },
    code: ['Node.js', 'Express.js', 'MongoDB', 'RESTful APIs', 'React.js', 'TypeScript'],
  },
  {
    key: 'db',
    name: { en: 'MONGODB' },
    title: { en: 'MongoDB · Data Layer' },
    text: { en: 'Document data modeling with MongoDB and Mongoose in full-stack projects.' },
    code: ['MongoDB', 'Mongoose', 'Data Modeling'],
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

export const TECH_ROW_A = ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'TypeScript', 'JavaScript', 'Python', 'Java', 'OOP'];
export const TECH_ROW_B = ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Node.js', 'Express.js', 'Docker', 'Git', 'GitHub', 'VS Code'];
