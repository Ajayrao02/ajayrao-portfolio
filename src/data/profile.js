import portraitWebp from '../assets/images/ajay-portrait.webp';
import portraitPng from '../assets/images/ajay-portrait.png';

/**
 * Centralized Personal, Social, Resume, and Contact Configuration.
 * Update missing fields (email, linkedin, resume, emailjs) here without touching UI components.
 */
export const PROFILE = {
  name: 'Ajay Rao',
  initials: 'AR',
  role: 'Frontend Developer | React.js Developer',
  headlineLead: "Hey, I'm Ajay Rao",
  heroSupporting:
    'Frontend Developer specializing in React.js and modern web technologies. Passionate about building beautiful, responsive, and meaningful digital experiences.',
  availabilityBadge: 'AVAILABLE FOR OPPORTUNITIES',
  availabilityDetail: 'Open to internships and full-time entry-level developer opportunities',
  location: 'Gorakhpur, Uttar Pradesh, India',
  shortLocation: 'Gorakhpur, India',
  portrait: {
    webp: portraitWebp,
    fallback: portraitPng,
    alt: 'Ajay Rao — Frontend and React.js Developer',
  },
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    shortDegree: 'B.Tech CSE',
    university: 'University of Lucknow',
    expectedGraduation: '2027',
    diploma: 'Diploma in Electronics and Communication Engineering',
    diplomaInstitute: 'Government Polytechnic Lucknow',
    diplomaCompleted: '2023',
  },
  about: {
    intro:
      "I'm a Computer Science and Engineering student at the University of Lucknow with a strong passion for frontend development and modern web technologies. I enjoy transforming ideas into visually appealing, interactive, and user-friendly digital experiences. My focus is on building clean, responsive, and scalable applications while continuously improving my technical and problem-solving skills.",
    philosophy:
      'Great digital experiences are built where creativity meets clean engineering.',
    learningGoals: [
      'Deepening React architecture, state patterns, and UI performance optimization',
      'Building accessible, motion-refined interfaces with modern CSS and Framer Motion',
      'Connecting frontend applications cleanly to Python & Node.js APIs',
    ],
  },
  terminalMeta: [
    { key: 'Developer', value: 'Ajay Rao' },
    { key: 'Role', value: 'Frontend Developer' },
    { key: 'Location', value: 'Gorakhpur, India' },
    { key: 'Education', value: 'B.Tech CSE' },
    { key: 'Primary Framework', value: 'React.js' },
    { key: 'Status', value: 'Open to Work', highlight: true },
    { key: 'Graduation', value: '2027' },
  ],
  socials: {
    github: 'https://github.com/Ajayrao02',
    githubUsername: 'Ajayrao02',
    // Set your LinkedIn URL below when ready, e.g. 'https://www.linkedin.com/in/your-handle'
    linkedin: null,
    // Set your direct contact email below when ready, e.g. 'ajay@example.com'
    email: 'ajayraocselu@gmail.com',
  },
  resume: {
    // Place your resume PDF in public/resume/Ajay_Rao_Resume.pdf and set available: true
    available: true,
    url: '/resume/Ajay_Rao_Resume.pdf',
    fileName: 'Ajay_Rao_Resume.pdf',
  },
  contactService: {
    // Configure via .env (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY)
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
