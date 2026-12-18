/**
 * ALL EDITABLE CONTENT LIVES IN THIS FILE.
 * Leave a value as '' if you don't have it yet; the site handles it gracefully.
 */

// Set to false before sharing with recruiters to hide empty certificate,
// achievement and internship placeholders.
export const showPlaceholders = true;

export const profile = {
  name: 'Karthik Jangala',
  headline: 'Building Intelligent Solutions Through Code and Innovation.',
  intro:
    'I am a 3rd-year Computer Science and Engineering (Artificial Intelligence) student at SIMATS Engineering, Chennai. I enjoy turning real-world problems into working software, with a focus on AI, data and application development.',
  roles: ['AI Enthusiast', 'Software Developer', 'Computer Science Student'],
  objective:
    'Aspiring AI and Software Developer passionate about developing practical solutions using modern technologies.',
  photo: 'images/profile.jpeg',
  resume: 'resume.pdf', // file goes in public/
  resumeDownloadName: 'J_Karthik_Resume.pdf',
};

export const links = {
  github: 'https://github.com/J-KARTHIK-0205',
  linkedin: 'https://www.linkedin.com/in/jangala-karthik-3a0aa633b',
  email: 'jangalakarthik9@gmail.com',
};

export const contactForm = {
  // Optional: paste a form endpoint (for example from Formspree) to send messages
  // directly. While empty, the form opens the visitor's email app instead.
  endpoint: '',
};

export const about = {
  paragraphs: [
    'I am pursuing a B.Tech in Computer Science and Engineering with a specialisation in Artificial Intelligence at SIMATS Engineering, Chennai, currently in my 3rd year with a CGPA of 8.80 out of 10.',
    'My interest lies where AI meets software engineering. I have been building a foundation in Python, Java, C and C++, working with NumPy and Pandas for data analysis, and learning the fundamentals of machine learning.',
    'On the application side, I built a Business CRM mobile app with Flutter, a PHP backend, MySQL and Firebase. It taught me how the screen, the API and the database have to agree with each other, and how to test until they do.',
    'I like to break a problem into small parts, understand each one, and then build something people can actually use.',
  ],
  interests: ['Artificial Intelligence', 'Machine Learning', 'Software Development', 'Data Science', 'Full-Stack Development'],
};

export const education = [
  {
    title: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
    school: 'SIMATS Engineering, Chennai',
    status: 'Currently in 3rd year',
    scoreLabel: 'CGPA',
    score: '8.80/10',
  },
  {
    title: 'Higher Secondary Education',
    school: 'Harvest Junior College',
    status: 'Completed',
    scoreLabel: 'Percentage',
    score: '84.9%',
  },
];

// `icon` must be a key of the icon map in sections/Skills.jsx
export const skillGroups = [
  { title: 'Programming languages', icon: 'code', items: ['Python', 'Java', 'C', 'C++'] },
  { title: 'AI and data science', icon: 'brain', items: ['NumPy', 'Pandas', 'Data Analysis', 'Artificial Intelligence', 'Machine Learning fundamentals'] },
  { title: 'Web development', icon: 'globe', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Database', icon: 'database', items: ['SQL', 'MySQL', 'Firebase'] },
  { title: 'Development tools', icon: 'wrench', items: ['VS Code', 'Android Studio', 'Git', 'GitHub', 'Flutter'] },
];

export const featuredProject = {
  title: 'Business CRM Mobile Application',
  summary:
    'A mobile Customer Relationship Management app that keeps customers, leads and tasks in one place for a business.',
  stack: ['Flutter', 'Dart', 'PHP', 'MySQL', 'Firebase'],
  features: ['Authentication', 'Customer management', 'Lead management', 'Task management', 'Reports', 'Notifications', 'Settings'],
  details: [
    'Built the mobile frontend in Flutter and Dart.',
    'Developed the backend in PHP.',
    'Integrated MySQL and Firebase for data and authentication.',
    'Implemented create, read, update and delete (CRUD) operations across the app.',
  ],
  // One button is shown per repository. Add or remove lines as needed.
  repos: [
    { label: 'Mobile app code', url: 'https://github.com/J-KARTHIK-0205/business-crm-mobile-app' },
    { label: 'API code', url: 'https://github.com/J-KARTHIK-0205/business-crm-api' },
  ],
};

// Planned work. These are shown with an "Upcoming" label.
export const upcomingProjects = [
  { title: 'Machine learning project', icon: 'brain', description: 'A prediction or classification model trained and evaluated on a real dataset.', stack: ['Python', 'Pandas', 'NumPy'], github: '' },
  { title: 'Data analysis project', icon: 'chart', description: 'Exploring a public dataset and presenting the findings clearly.', stack: ['Python', 'Pandas', 'SQL'], github: '' },
  { title: 'Full-stack web application', icon: 'layers', description: 'A web app with its own interface, API and database.', stack: ['HTML', 'CSS', 'JavaScript', 'MySQL'], github: '' },
];

export const internship = {
  role: 'Application Development Intern',
  project: 'Business CRM Mobile Application',
  organization: '', // add the company name
  duration: '', // e.g. 'May 2026 to July 2026'
  summary: 'Developed a Business CRM mobile application, working across the app, the API and the database.',
  highlights: [
    { title: 'Application development', text: 'Built the screens and workflows of the mobile app.' },
    { title: 'Flutter integration', text: 'Connected the Flutter frontend with backend services.' },
    { title: 'Firebase authentication', text: 'Added sign-in and user authentication.' },
    { title: 'PHP API development', text: 'Wrote APIs for the app to exchange data.' },
    { title: 'MySQL integration', text: 'Stored and retrieved business records.' },
    { title: 'CRUD and testing', text: 'Implemented create, read, update and delete, then tested each flow.' },
  ],
};

// Fill in title, issuer, year and link to turn a placeholder into a certificate.
export const certifications = [
  { category: 'IoT course', title: 'Introduction to IoT', issuer: 'IIT Kharagpur', year: '', link: 'certificates/iot-iit-kharagpur.pdf' },
  { category: 'Computer science course', title: 'Social Networks', issuer: 'IIT Ropar', year: '', link: 'certificates/social-networks-iit-ropar.pdf' },
  { category: 'Job simulation', title: 'GenAI-Powered Data Analytics Job Simulation', issuer: 'TATA', year: '', link: 'certificates/tata-genai-analytics.pdf' },
  { category: 'Job simulation', title: 'Cybersecurity Analyst Job Simulation', issuer: 'TATA', year: '', link: 'certificates/tata-cybersecurity.pdf' },
  { category: 'Job simulation', title: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia', year: '2026', link: 'certificates/deloitte-data-analytics.pdf' },
  { category: 'Hackathon', title: 'Certificate of Participation, HackX Hackathon', issuer: 'HackX', year: '', link: 'certificates/hackx-participation.pdf' },
  { category: 'Award', title: 'Certificate of Appreciation: Enthusiastic Learner', issuer: 'BEST Foundation', year: '2026', link: 'certificates/best-enthusiastic-learner.pdf' },
];

export const achievements = [
  { category: 'Academics', icon: 'graduation', items: ['CGPA of 8.78 in B.E CSE (AI)', 'Certificate of Appreciation (Enthusiastic Learner), BEST Foundation, May 2026'] },
  { category: 'Technical events', icon: 'calendar', items: ['EVENT NAME, COLLEGE, YEAR'] },
  { category: 'Hackathons', icon: 'rocket', items: ['Participated in HackX Hackathon'] },
  { category: 'Coding achievements', icon: 'terminal', items: [] },
  { category: 'Workshops', icon: 'presentation', items: [] },
];
