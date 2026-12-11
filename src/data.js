
const email = 'kalinduworkkaushan@gmail.com';
const github = 'https://github.com/kalinduworkkaushan';
const linkedin = 'https://linkedin.com/in/kalindu-kaushan';

const education = {
  dates: 'COMPLETED 1 JULY 2025',
  degree: 'BSc in Information Technology',
  institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
  award: 'Performance-Based Dean’s List Scholarship',
};

const certifications = [
  'Microsoft Certified: Azure Fundamentals (AZ-900)',
  'AWS Academy Graduate: Cloud Foundations',
  'MongoDB Fundamentals — MongoDB University',
];

const dysgraphiaHelper = {
  title: 'DysgraphiaHelper',
  category: 'FINAL-YEAR PROJECT · APPLIED AI / FULL STACK',
  visual: 'handwriting',
  type: 'Academic project',
  description:
    'I worked on this four-person final-year project to explore handwriting support for people with dysgraphia. The application brings together a React writing experience, OCR, therapy recommendations and a FastAPI inference service backed by a TensorFlow model that classifies motor or spatial dysgraphia patterns.',
  highlights: [
    'Led the machine-learning component and compared MobileNetV2 with a custom CNN and EfficientNetB0 before selecting MobileNetV2.',
    'Built a FastAPI inference endpoint with image validation and JSON label/confidence output; end-to-end inference completes in under 3 seconds.',
    'Built React features for a canvas-based writing task, image upload, Tesseract.js OCR and therapy recommendations.',
  ],
  tech: ['React', 'FastAPI', 'TensorFlow', 'MobileNetV2', 'Tesseract.js'],
  github: 'https://github.com/kalinduworkkaushan/dysgraphia-ai',
  live: 'https://dysgraphia-ai.vercel.app/',
  status: '2024 – 2025',
};

const recipeManagement = {
  title: 'Recipe Management System',
  category: 'FULL-STACK WEB APPLICATION · MERN',
  visual: 'recipe',
  type: 'Academic project',
  description:
    'I built this MERN application as a recipe management tool. It connects a React interface to Express REST APIs and MongoDB, with the core features focused on managing recipes, uploading images and producing PDF reports.',
  highlights: [
    'Implemented create, read, update and delete (CRUD) operations for recipe records.',
    'Added image uploads, PDF report generation, and search/filter functionality.',
    'Connected the frontend and database through Express REST APIs.',
  ],
  tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  status: '2023 – 2024',
};

const bankOperationsIntelligence = {
  title: 'Bank Operations Intelligence',
  category: 'DATA ANALYTICS · MACHINE LEARNING',
  visual: 'dashboard',
  type: 'Personal project',
  description:
    'A banking transaction analytics and anomaly-detection dashboard built using synthetic transaction data. The project combines PostgreSQL, Python and Streamlit to explore transaction patterns and identify potentially unusual activity using an Isolation Forest model.',
  highlights: [
    'Generated and analysed a synthetic dataset containing 10,000 banking transactions.',
    'Used PostgreSQL for transaction data storage and SQL-based analysis.',
    'Implemented Isolation Forest for unsupervised anomaly detection.',
    'Built a Streamlit dashboard to explore transaction activity, customer metrics and flagged anomalies.',
  ],
  tech: ['Python', 'PostgreSQL', 'SQL', 'Streamlit', 'Pandas', 'Scikit-learn', 'Isolation Forest'],
  github: 'https://github.com/kalinduworkkaushan/bank-operations-intelligence',
  live: 'https://bank-operations-intelligence.streamlit.app/',
  status: '2026',
};

const bankingOperationsAssistant = {
  title: 'Banking Operations Assistant',
  category: 'FULL-STACK APPLICATION · APPLIED MACHINE LEARNING',
  visual: 'dashboard',
  type: 'Personal project',
  description:
    'An ML-assisted banking operations prototype that classifies customer service requests and supports a human-review workflow. It combines a React and TypeScript frontend, FastAPI backend, SQLite storage and a TF-IDF with Logistic Regression classification model.',
  highlights: [
    'Built a React and TypeScript dashboard with request submission, request queue and operational metrics.',
    'Developed FastAPI endpoints for request submission, health checks and ML-assisted classification.',
    'Trained a TF-IDF and Logistic Regression model to classify requests into banking support categories.',
    'Achieved 93.3% accuracy and 0.9327 macro F1 on a fixed 30-record synthetic holdout dataset.',
    'Implemented human-review handling for requests rather than allowing automated banking actions.',
  ],
  tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'SQLite', 'Scikit-learn', 'TF-IDF'],
  github: 'https://github.com/kalinduworkkaushan/banking-operations-assistant',
  live: 'https://banking-operations-assistant-system.vercel.app/',
  status: 'Frontend deployed · Backend deployment pending',
};

const bit64Deployment = {
  title: 'bit64 Company Website — Server Setup & Deployment',
  category: 'LINUX SERVER ADMINISTRATION · VPS DEPLOYMENT',
  visual: 'server',
  type: 'Freelance project',
  description:
    'I manage the VPS hosting the bit64 company website, from preparing the Ubuntu server to configuring the web server and securing access. The work covers the operational steps needed to keep the site deployed and available.',
  highlights: [
    'Provisioned and administered an Ubuntu 24.04 VPS for the live website.',
    'Configured Nginx and secured server access with SSH hardening and fail2ban.',
    'Configured SSL/TLS certificates through Let’s Encrypt.',
    'Handled website hosting and on-page SEO metadata, and monitored search appearance with Google Search Console.',
  ],
  tech: ['Ubuntu 24.04', 'Linux', 'Nginx', 'SSH', 'fail2ban', 'Let’s Encrypt', 'VPS'],
  status: '2025 – Present',
};

const hotelSupportCaseStudy = {
  title: 'Hotel IT Operations & Level 1 Support',
  category: 'WORK EXPERIENCE CASE STUDY · IT OPERATIONS',
  visual: 'support',
  type: 'Professional experience case study',
  description:
    'This case study summarises my IT Assistant work at Cinnamon Lakeside. I supported staff and guests with everyday device, printing, connectivity and POS issues in a live hotel environment where operational interruptions needed to be resolved promptly.',
  highlights: [
    'Troubleshot Windows computers, software, hardware and printers; installed updates, formatted machines and prepared desktops for staff use.',
    'Connected and set up switches, routers and Oracle Simphony POS machines; worked with IP addresses and investigated network issues.',
    'Issued guest Wi-Fi access, assigned access cards, created user accounts in Oracle databases and supported Microsoft 365 users.',
  ],
  tech: ['Windows', 'Hardware & Printers', 'IP Networking', 'Switches & Routers', 'Oracle Simphony POS', 'Oracle', 'Microsoft 365'],
  status: 'Cinnamon Lakeside · Oct – Nov 2026',
};

const shared = {
  shortName: 'KK',
  email,
  github,
  linkedin,
  location: 'Maharagama, Sri Lanka',
  defaultTheme: 'light',
  nav: ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'],
  primaryAction: { href: '#projects', label: 'Explore my work' },
  education,
  certifications,
  certificationYear: '2024',
};

const developerExperience = [
  {
    company: 'Cinnamon Lakeside',
    role: 'IT Assistant',
    dates: 'Oct 2026 – Nov 2026',
    description:
      'Provided first-level technical support to hotel staff and guests. Troubleshot Windows, hardware, software and printer issues; prepared staff computers; supported switches, routers, IP connectivity and Oracle Simphony POS; and assisted with guest Wi-Fi, access cards, Oracle user accounts and Microsoft 365.',
  },
  {
    company: 'bit64 (self-employed)',
    role: 'Freelance Developer',
    dates: '2025 – Present',
    description:
      'Deployed and hosted the bit64 company website on a VPS, managing the path from code to a live website. Implemented on-page SEO metadata and used Google Search Console to monitor how pages appear in search results.',
  },
  {
    company: 'Brand Corridor',
    role: 'Intern Web Developer',
    dates: 'Nov 2024 – May 2025',
    description:
      'Developed React frontend and Python Flask backend modules for live stakeholder-facing features in a four-person engineering team. Designed REST endpoints connecting React with MongoDB and MySQL, standardised data schemas, built responsive screens with Tailwind CSS and participated in sprint planning, peer reviews and Git/GitHub workflows.',
  },
];

export const portfolio = {
  ...shared,
  theme: 'main',
  role: 'IT GRADUATE · FULL-STACK DEVELOPER',
  tagline: 'React & Python Developer | Full-Stack Applications | Applied ML',
  intro:
    'An Information Technology graduate from SLIIT with a six-month web development internship and hands-on experience building React interfaces, REST APIs and database-backed applications. I have worked with Python, Java and JavaScript stacks, and led the machine-learning component of my final-year project.',
  resume: {
    available: true,
    url: '/cv/Kalindu-Gunawardane-Developer-Resume.pdf',
    filename: 'Kalindu-Gunawardane-Developer-Resume.pdf',
  },
  aboutTitle: 'About me',
  about: [
    'I’m an IT graduate from the Sri Lanka Institute of Information Technology (SLIIT), where I received the Performance-Based Dean’s List Scholarship. My interests span full-stack application development, backend engineering and practical machine learning.',
    'At Brand Corridor, I spent six months in a four-person engineering team building React and Python Flask modules for live, stakeholder-facing features. I designed REST API integrations with MongoDB and MySQL, built responsive interfaces and took part in an Agile/Scrum workflow.',
    'My project work includes a final-year handwriting-support application, a MERN recipe management system and a Java Spring Boot meal-plan platform. I also have freelance experience deploying and hosting a company website on a VPS, alongside first-level IT support experience in a hotel environment.',
  ],
  skillsTitle: 'Skills & technologies',
  skillsSubtitle: 'Technologies and practices reflected in my project work, internship and technical experience.',
  skills: [
    { title: 'Languages', icon: 'code', items: ['Java', 'Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3'] },
    { title: 'Frontend development', icon: 'layout', items: ['React.js', 'Next.js 14', 'Hooks & Context API', 'Tailwind CSS', 'Responsive Design'] },
    { title: 'Backend development', icon: 'server', items: ['Spring Boot', 'FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'MVC'] },
    { title: 'Databases', icon: 'database', items: ['MongoDB', 'MySQL', 'SQL'] },
    { title: 'AI & machine learning', icon: 'brain', items: ['TensorFlow', 'Keras', 'MobileNetV2', 'Tesseract.js'] },
    { title: 'Cloud & workflow', icon: 'cloud', items: ['AWS Cloud Foundations', 'Azure AZ-900', 'Docker (basic)', 'VPS Hosting', 'Vercel', 'Git/GitHub', 'Agile/Scrum'] },
  ],
  projectsTitle: 'Selected development projects',
  projectsSubtitle:
    'Selected academic and personal projects covering full-stack development, applied machine learning and banking operations.',
  projects: [
    dysgraphiaHelper,
    recipeManagement,
    bankOperationsIntelligence,
    bankingOperationsAssistant,
  ],
  experienceTitle: 'Professional experience',
  experience: developerExperience,
  experienceFirst: false,
  educationTitle: 'Education & certifications',
  contactTitle: 'Have a development role or project in mind?',
  contactDescription:
    'I’m open to junior software development opportunities, full-stack roles and collaborative projects involving web applications, APIs and practical machine learning.',
  pageTitle: 'Kalindu Kaushan Gunawardane | Developer Portfolio',
  pageDescription:
    'Full-stack developer portfolio of Kalindu Kaushan Gunawardane, an SLIIT IT graduate with React, Python, Java, REST API, database and applied machine-learning project experience.',
};

export const itSupport = {
  ...shared,
  theme: 'support',
  role: 'IT GRADUATE · IT SUPPORT & SYSTEMS',
  tagline: 'IT Support | Windows & Hardware | Networking | Linux & Cloud Foundations',
  intro:
    'An IT graduate with hands-on first-level IT support experience in a Colombo hotel, covering Windows troubleshooting, printers, IP networking, switches, routers, POS systems and staff computer setup. I also bring six months of experience resolving application issues in a live development team, plus practical VPS, Linux and cloud foundations.',
  resume: {
    available: true,
    url: '/cv/Kalindu-Kaushan-Gunawardane-IT-Support.pdf',
    filename: 'Kalindu-Kaushan-Gunawardane-IT-Support.pdf',
  },
  aboutTitle: 'About my IT support background',
  about: [
    'I’m an SLIIT Information Technology graduate with practical exposure to first-level support, end-user troubleshooting and day-to-day systems operations. At Cinnamon Lakeside, I supported staff and guests in a live hotel environment where reliable computers, printers, connectivity and POS systems mattered to daily operations.',
    'My support work included Windows updates and machine preparation, printer troubleshooting, network connectivity, switch/router and Oracle Simphony POS setup, guest Wi-Fi, access cards, Oracle user accounts and Microsoft 365 assistance.',
    'Before that, I completed a six-month web development internship at Brand Corridor, where I investigated application bugs and stakeholder-reported issues across frontend, API and database layers and tracked fixes through QA sign-off. I also manage the VPS deployment of the bit64 company website using Ubuntu, Nginx and SSL/TLS.',
  ],
  skillsTitle: 'IT support & technical skills',
  skillsSubtitle: 'Practical support skills, technical foundations and tools listed in my IT Support CV.',
  skills: [
    { title: 'IT support', icon: 'server', items: ['Windows OS troubleshooting', 'Hardware & software support', 'Printer support', 'Windows updates', 'Formatting & machine setup', 'End-user support', 'Technical documentation'] },
    { title: 'Networking', icon: 'workflow', items: ['IP addressing', 'Connectivity troubleshooting', 'Switch & router setup', 'Oracle Simphony POS', 'Guest Wi-Fi', 'TCP/IP', 'DNS & DHCP (coursework)'] },
    { title: 'Systems & cloud', icon: 'cloud', items: ['Ubuntu', 'Linux server administration', 'Nginx', 'SSH hardening', 'SSL/TLS', 'AWS Cloud Foundations', 'Azure Fundamentals'] },
    { title: 'Databases', icon: 'database', items: ['SQL', 'Oracle user setup', 'MySQL', 'PostgreSQL', 'MongoDB', 'Query writing', 'Data validation'] },
    { title: 'Tools & workflow', icon: 'layout', items: ['Microsoft 365', 'MS Office', 'Git/GitHub', 'Agile/Scrum ticket workflows', 'Bug tracking', 'Stakeholder communication'] },
    { title: 'Programming', icon: 'code', items: ['Python', 'Java', 'JavaScript', 'React.js', 'REST APIs'] },
  ],
  projectsTitle: 'Selected IT operations & infrastructure work',
  projectsSubtitle: 'One VPS deployment project and one case study drawn from my first-level support experience.',
  projects: [bit64Deployment, hotelSupportCaseStudy],
  experienceTitle: 'Professional experience',
  experience: [
    developerExperience[0],
    {
      company: 'Brand Corridor',
      role: 'Intern Web Developer',
      dates: 'Nov 2024 – May 2025',
      description:
        'Investigated and resolved application bugs and stakeholder-reported issues on live systems, tracking fixes through QA sign-off in a four-person Agile/Scrum team. Maintained a client-facing WordPress website and traced faults across frontend, API and database layers.',
    },
    {
      company: 'bit64 (self-employed)',
      role: 'Freelance Developer',
      dates: '2025 – Present',
      description:
        'Deployed and hosted the bit64 company website on a VPS, managing the path from code to live site. Implemented page-level keywords and metadata and monitored search appearance with Google Search Console.',
    },
  ],
  experienceFirst: true,
  educationTitle: 'Education & certifications',
  contactTitle: 'Need a hands-on IT support teammate?',
  contactDescription:
    'I’m interested in IT support, service desk, desktop support, junior systems and infrastructure opportunities where I can contribute, learn and grow.',
  pageTitle: 'Kalindu Kaushan Gunawardane | IT Support Portfolio',
  pageDescription:
    'IT support portfolio of Kalindu Kaushan Gunawardane, featuring first-level support, Windows troubleshooting, networking, Linux VPS deployment and systems experience.',
};

export const dataAnalyst = {
  ...portfolio,
  theme: 'data',
  role: 'IT GRADUATE · DATA & APPLIED MACHINE LEARNING',
  tagline: 'Python, SQL & Practical Machine Learning',
  intro:
    'An IT graduate with a software-development foundation and project experience across applied machine learning, databases and data-backed applications. My final-year project involved model comparison, image inference and a React/FastAPI application workflow.',
  aboutTitle: 'About my data interests',
  about: [
    'My Information Technology degree at SLIIT gave me a foundation in database systems, programming, data structures and machine learning. I am interested in using these foundations to build practical data-driven applications.',
    'For DysgraphiaHelper, I led the machine-learning component, compared MobileNetV2 with a custom CNN and EfficientNetB0, and built a FastAPI inference API that returns a predicted label and confidence value.',
    'My wider project and internship work includes MongoDB and MySQL integrations, data schema standardisation, SQL and application workflows. I am looking to keep developing my skills in Python, SQL, data handling and applied machine learning.',
  ],
  skillsTitle: 'Data & technical skills',
  skillsSubtitle: 'A practical foundation across programming, databases, machine learning and application development.',
  projectsTitle: 'Data-driven project work',
  projectsSubtitle:
    'Projects covering applied machine learning, transaction analytics, anomaly detection and ML-assisted banking operations.',
  projects: [
    dysgraphiaHelper,
    recipeManagement,
    bankOperationsIntelligence,
    bankingOperationsAssistant,
  ],
  contactTitle: 'Interested in practical data and ML work?',
  contactDescription:
    'I’m interested in junior opportunities involving Python, SQL, databases, data applications and practical machine learning.',
  pageTitle: 'Kalindu Kaushan Gunawardane | Data & ML Portfolio',
  pageDescription:
    'Data and applied machine-learning portfolio of Kalindu Kaushan Gunawardane, an IT graduate with Python, SQL, database and application-development foundations.',
};

export const itAudit = {
  ...itSupport,
  theme: 'audit',
  role: 'IT GRADUATE · IT AUDIT & TECHNOLOGY RISK INTEREST',
  tagline: 'Systems awareness | Technical understanding | Structured problem-solving',
  intro:
    'An IT graduate with hands-on technical support, application troubleshooting and infrastructure exposure. I am interested in applying this technical foundation to entry-level IT audit, technology risk and controls-focused work.',
  aboutTitle: 'About my technology background',
  about: [
    'I hold an Information Technology degree from SLIIT, with academic foundations in computer networks, database systems and software engineering. My technical experience spans end-user support, application issue investigation, databases and VPS deployment.',
    'At Cinnamon Lakeside, I supported Windows machines, printers, network connectivity, switches, routers, Oracle Simphony POS and user access processes. At Brand Corridor, I investigated application issues across frontend, API and database layers and tracked fixes through QA sign-off.',
    'I am interested in entry-level IT audit, technology risk and IT controls opportunities. This is an area of career interest rather than prior professional IT audit experience; I am keen to deepen my knowledge of audit methodologies, governance and control frameworks.',
  ],
  skillsTitle: 'Technical foundations',
  skillsSubtitle: 'Relevant technical foundations and areas of interest — not a claim of prior IT audit employment.',
  projectsTitle: 'Relevant technical work',
  contactTitle: 'Discuss technology, systems and risk.',
  contactDescription:
    'I’m interested in junior IT audit, technology risk, IT operations and systems-focused opportunities where I can continue learning.',
  pageTitle: 'Kalindu Kaushan Gunawardane | IT Audit & Technology Risk',
  pageDescription:
    'IT audit and technology risk interest profile for Kalindu Kaushan Gunawardane, an IT graduate with application, support, database and cloud foundations.',
};

export function contactMailto(name, senderEmail, message, recipient = email) {
  const body = `${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
}
