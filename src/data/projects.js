import resumeDesktop from '../assets/projects/ai-resume-analyzer-desktop.webp';
import resumeResult from '../assets/projects/ai-resume-analyzer-result.webp';
import resumeMobile from '../assets/projects/ai-resume-analyzer-mobile.webp';

import greennestDesktop from '../assets/projects/greennest-desktop.webp';
import greennestSecondary from '../assets/projects/greennest-desktop-2.webp';
import greennestMobile from '../assets/projects/greennest-mobile.webp';

import ironpulseDesktop from '../assets/projects/ironpulse-desktop.webp';
import ironpulseSecondary from '../assets/projects/ironpulse-desktop-2.webp';
import ironpulseMobile from '../assets/projects/ironpulse-mobile.webp';

import floweraDesktop from '../assets/projects/flowera-desktop.webp';
import floweraSecondary from '../assets/projects/flowera-desktop-2.webp';
import floweraMobile from '../assets/projects/flowera-mobile.webp';

/**
 * Verified project catalog — strictly grounded in inspected repositories & live deployments.
 */
export const PROJECTS = [
  {
    slug: 'ai-resume-analyzer',
    number: '01',
    featured: true,
    title: 'AI Resume Analyzer',
    subtitle: 'ResumeIQ — Python NLP + React',
    category: 'AI-Powered Web Application',
    accent: '#7C5CFF',
    accentSoft: 'rgba(124, 92, 255, 0.14)',
    accentBorder: 'rgba(124, 92, 255, 0.38)',
    description:
      'An intelligent resume analysis and job recommendation application designed to help users evaluate their resumes, identify skill gaps, and improve their job readiness.',
    githubUrl: 'https://github.com/Ajayrao02/AI-Resume-Analyzer',
    liveUrl: 'https://ai-resume-analyzer-pink-sigma-93.vercel.app/',
    technologies: [
      'React.js',
      'Vite',
      'CSS3',
      'Python',
      'FastAPI',
      'NLTK',
      'Scikit-learn',
      'pdfminer.six',
    ],
    features: [
      'Multi-format PDF, DOCX, and TXT upload alongside direct text paste & built-in sample resume',
      'ATS Readiness Score (0–100) with circular gauge and weighted breakdown across contact, sections, skills & verbs',
      'TF-IDF + Cosine Similarity job-description matching with preset target roles or custom JDs',
      'Boundary-aware skill extraction across 7 technical domains and missing required skill recommendations',
      'Entity & structure audit detecting links, quantified metrics, action verbs, and resume sections',
    ],
    images: {
      primary: resumeResult,
      secondary: resumeDesktop,
      mobile: resumeMobile,
      primaryAlt: 'ResumeIQ AI Resume Analyzer dashboard showing 93 ATS Readiness score and skill gap analysis',
      secondaryAlt: 'ResumeIQ input workspace with file upload and target job description selector',
      mobileAlt: 'ResumeIQ responsive mobile interface',
    },
    caseStudy: {
      overview:
        'ResumeIQ pairs a responsive React + Vite analytical workspace with a Python FastAPI NLP engine to give job seekers transparent, actionable ATS feedback rather than opaque black-box scores.',
      problem:
        'Applicants frequently submit resumes without knowing whether automated Applicant Tracking Systems can parse their contact details, quantify their impact, or match required keywords in a target job description.',
      solution:
        'Built an end-to-end pipeline combining pdfminer.six and docx2txt extraction, NLTK tokenization and Porter stemming, scikit-learn TF-IDF cosine similarity, and a multi-tab React dashboard featuring a custom SVG ScoreGauge and prioritized recommendations.',
      architecture: [
        'Frontend: React 19 + Vite client proxying /api calls to FastAPI (/api/health, /api/roles, /api/analyze) with tabbed inspection views.',
        'NLP Engine: Python FastAPI backend running NLTK stopword removal, stemming, boundary-aware 7-domain skill taxonomy matching, and TF-IDF n-gram (1, 2) similarity.',
        'Audit Scoring: Deterministic weighted ATS scoring across Contact Info (15), Sections (25), Tech Skills (25), Impact & Verbs (25), and JD Alignment (10).',
      ],
      challenges:
        'Preventing false-positive substring matches on short technical skills (such as C, R, or Go) required boundary-aware regex matching in Python, while keeping the React results panel clear and scannable across five analysis tabs.',
    },
  },
  {
    slug: 'greennest',
    number: '02',
    featured: false,
    title: 'GreenNest',
    subtitle: 'Online Plant & Garden Storefront',
    category: 'E-Commerce Web Application',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    accentBorder: 'rgba(16, 185, 129, 0.36)',
    description:
      'A modern nursery e-commerce website designed to provide an engaging online shopping experience for plants, seeds, pots, and gardening products.',
    githubUrl: 'https://github.com/Ajayrao02/GreenNest',
    liveUrl: 'https://greenneste-commerce.vercel.app/',
    technologies: [
      'React.js',
      'React Router DOM',
      'JavaScript',
      'CSS3',
      'Bootstrap',
      'Chakra UI',
      'AOS',
    ],
    features: [
      'Dedicated multi-page navigation across Home, Plants, Pots & Planters, Seeds, About, Contact, and FAQs',
      'Interactive React shopping cart state with Add to Cart, live item badge counter, quantity controls, and total calculation',
      'Trending and Popular product showcases with pricing, wishlist heart actions, and responsive card grids',
      'Scroll-triggered AOS section transitions and newsletter Stay-in-the-Loop module',
    ],
    images: {
      primary: greennestDesktop,
      secondary: greennestSecondary,
      mobile: greennestMobile,
      primaryAlt: 'GreenNest nursery e-commerce hero banner and trending plants grid',
      secondaryAlt: 'GreenNest popular plants catalog and product cards',
      mobileAlt: 'GreenNest mobile shopping experience',
    },
    caseStudy: {
      overview:
        'GreenNest is a multi-route React e-commerce application crafted for indoor plants, planters, and gardening seeds with clean category discovery and stateful cart management.',
      problem:
        'Plant buyers often browse across multiple product types—live plants, decorative planters, and seeds—requiring effortless category switching and instant cart updates without page reloads.',
      solution:
        'Structured dedicated category pages using React Router DOM, lifted shared cart state into the root App component with price sanitization and quantity controls, and paired responsive product grids with AOS scroll reveals.',
      architecture: [
        'Routing: React Router DOM v7 managing 8 distinct routes (/plants, /pots-planters, /seeds, /cart, /faqs, etc.).',
        'Cart State: Centralized handleAddToCart and handleQuantityChange state handlers calculating live header cart counts and order subtotals.',
        'UI Layer: Modular reusable product cards styled with CSS3, Bootstrap 5, React-Bootstrap, Chakra UI, and AOS animations.',
      ],
      challenges:
        'Normalizing formatted currency strings (such as ₹399) during cart arithmetic required building a dedicated parseProductPrice helper so quantity updates and totals stay accurate across product categories.',
    },
  },
  {
    slug: 'ironpulse-fitness',
    number: '03',
    featured: false,
    title: 'IronPulse Fitness',
    subtitle: 'Personal Training & Coaching Platform',
    category: 'Fitness Web Application',
    accent: '#FF4D2D',
    accentSoft: 'rgba(255, 77, 45, 0.14)',
    accentBorder: 'rgba(255, 77, 45, 0.36)',
    description:
      'A modern fitness-focused web application designed to deliver an engaging digital experience for users interested in fitness, workouts, and healthy lifestyles.',
    githubUrl: 'https://github.com/Ajayrao02/IronPulse_Fitness',
    liveUrl: 'https://ironpulse-fitness-chi.vercel.app/',
    technologies: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Lucide Icons',
    ],
    features: [
      'High-contrast dark athletic landing page with sticky glassmorphic navigation and scroll progress bar',
      'Interactive Performance Hub featuring workout timing and BMI calculation utilities',
      'Dedicated trainer profile, coaching services, transformation stories, pricing plans, blog, and FAQ sections',
      'Express.js backend API with JSON persistence (database.json) and protected admin leads dashboard (admin.html)',
    ],
    images: {
      primary: ironpulseDesktop,
      secondary: ironpulseSecondary,
      mobile: ironpulseMobile,
      primaryAlt: 'IronPulse Fitness dark athletic hero section and navigation bar',
      secondaryAlt: 'IronPulse Fitness trainer showcase and credentials section',
      mobileAlt: 'IronPulse Fitness responsive mobile layout',
    },
    caseStudy: {
      overview:
        'IronPulse Fitness combines an energetic dark athletic frontend with a lightweight Node.js + Express backend for capturing coaching leads and managing inquiries through an admin view.',
      problem:
        'Fitness coaching sites need bold visual hierarchy to communicate intensity while still providing interactive utility tools and reliable lead capture for prospective clients.',
      solution:
        'Engineered a dark-mode multi-section experience with custom scroll progress tracking, an interactive Performance Hub (BMI calculator and workout timer), and an Express server storing lead submissions in local JSON.',
      architecture: [
        'Frontend: Semantic HTML5, Tailwind CSS configuration, custom CSS glow & orb effects, and modular Vanilla ES6+ scripts (app.js, login.js, admin.js).',
        'Backend: Express.js server (server.js) with CORS middleware serving static assets and persisting leads to database.json.',
        'Admin Portal: Dedicated admin.html interface with client-side login handling for reviewing submitted leads.',
      ],
      challenges:
        'Coordinating smooth loading-screen dismissal, scroll-aware navbar glass transitions, and responsive mobile drawer toggles in pure Vanilla JavaScript without heavy framework overhead.',
    },
  },
  {
    slug: 'flowera',
    number: '04',
    featured: false,
    title: 'Flowera',
    subtitle: 'Flower, Cake & Gifting Storefront',
    category: 'E-Commerce Frontend',
    accent: '#F43F5E',
    accentSoft: 'rgba(244, 63, 94, 0.14)',
    accentBorder: 'rgba(244, 63, 94, 0.36)',
    description:
      'A visually appealing e-commerce frontend inspired by online flower and gifting platforms, featuring an attractive interface for flowers, cakes, chocolates, and gifting products.',
    githubUrl: 'https://github.com/Ajayrao02/Flowera',
    liveUrl: null,
    technologies: [
      'HTML5',
      'CSS3',
      'React.js',
      'React Router DOM',
      'Bootstrap',
      'Vite',
    ],
    features: [
      'Curated gifting storefront covering flowers, cakes, cookies, brownies, and combo gift boxes',
      'Multi-page React Router architecture with Home, Shop, Gallery, About, and Contact routes',
      'Hero promotional carousel, category cards, and express/midnight delivery highlight banners',
      'Responsive grid layout built with Bootstrap 5, React-Bootstrap, React Icons, and custom CSS stylesheets',
    ],
    images: {
      primary: floweraDesktop,
      secondary: floweraSecondary,
      mobile: floweraMobile,
      primaryAlt: 'Flowera gifting storefront header, search bar, and hero cake banner',
      secondaryAlt: 'Flowera product categories and midnight delivery promotional cards',
      mobileAlt: 'Flowera responsive mobile gifting storefront',
    },
    caseStudy: {
      overview:
        'Flowera is a React + Vite multi-page e-commerce frontend inspired by Flowera.in, crafted to present floral bouquets, artisan cakes, and curated gifting combos in a clean retail layout.',
      problem:
        'Online gifting platforms carry wide product assortments across occasions, requiring clear visual categorization, approachable typography, and smooth navigation between shop, gallery, and support pages.',
      solution:
        'Built reusable React page and UI components paired with modular per-section CSS stylesheets, Bootstrap responsive grids, and React Router DOM navigation across five primary storefront pages.',
      architecture: [
        'Routing: React Router DOM linking /, /shop, /gallery, /about, and /contact views.',
        'Component Structure: Modular Components/ and Pages/ directories with scoped CSS stylesheets for header, carousels, category grids, and client testimonials.',
        'Tooling: Built on Vite with React-Bootstrap and React Icons.',
      ],
      challenges:
        'Organizing a large visual catalog of floral, bakery, and combo sections into responsive multi-column grids while preserving clean card alignment across desktop and mobile viewports.',
    },
  },
];

export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
