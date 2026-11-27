import { MonitorSmartphone } from 'lucide-react';

/**
 * Authentic, crisp vector icons for every technology in Ajay's stack & projects.
 */
export function TechIcon({ name, size = 20, className = '' }) {
  const key = String(name || '').toLowerCase().trim();

  switch (key) {
    case 'react':
    case 'react.js':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            d="M11.6 16.9c0 1.4-.8 2.1-2.1 2.1-.9 0-1.5-.4-1.9-1.1l1.1-.7c.2.4.5.6.8.6.4 0 .7-.2.7-.9v-4.6h1.4v4.6zm2.3.1c.3.6.9 1 1.7 1 .7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.5-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.4-2.1 1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.2-2.6 2.2-1.4 0-2.4-.7-2.8-1.6l1.3-.8z"
            fill="#111"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#EF652A" />
          <path d="M7.5 7.5h9l-.3 2.5H9.9l.2 2.2h5.8l-.6 5.2-3.3 1-3.3-1-.2-2.3h2.1l.1 1 1.3.4 1.3-.4.2-2H8l-.5-6.6z" fill="#fff" />
        </svg>
      );

    case 'css3':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC" />
          <path d="M7.6 7.5h8.8l-.3 2.3H10l.2 2.1h5.6l-.5 5.4-3.3 1-3.3-1-.2-2.2h2.1l.1.9 1.3.4 1.3-.4.2-2H8.2l-.2-2.1h5.8l.2-2.1H7.8l-.2-2.3z" fill="#fff" />
        </svg>
      );

    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.7 3 11.4s2.7 4.5 2.7 4.5h1.6v-2.2s-.1-2.7 2.6-2.7h4.4s2.5 0 2.5-2.4V4.7s.4-2.2-4.9-2.2zm-2.3 1.3a.8.8 0 110 1.6.8.8 0 010-1.6z" fill="#3776AB" />
          <path d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.3 3.1-4.4-2.7-4.5-2.7-4.5h-1.6v2.2s.1 2.7-2.6 2.7H9.7s-2.5 0-2.5 2.4v3.9s-.4 2.2 4.9 2.2zm2.3-1.3a.8.8 0 110-1.6.8.8 0 010 1.6z" fill="#FFD43B" />
        </svg>
      );

    case 'c':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#283593" />
          <path d="M15.4 14.3a4.1 4.1 0 110-4.6l-1.9 1.1a2 2 0 100 2.4l1.9 1.1z" fill="#fff" />
        </svg>
      );

    case 'cpp':
    case 'c++':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <path d="M12.8 14.2a3.7 3.7 0 110-4.4l-1.6 1a1.9 1.9 0 100 2.4l1.6 1z" fill="#fff" />
          <path d="M15.6 11.4h1v-1h.9v1h1v.9h-1v1h-.9v-1h-1v-.9zm3.4 0h.8v-1h.8v1h.8v.9h-.8v1h-.8v-1H19v-.9z" fill="#fff" />
        </svg>
      );

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
          <circle cx="15.5" cy="12" r="1.4" fill="#fff" />
          <path d="M12 9.5v5M12.8 9.3l2.2 2.2" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0112 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );

    case 'mongodb':
    case 'mongodb (basic)':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12.2 2.4c-.5 1.4-4.7 4.4-4.7 10.2 0 4.3 2.9 6.8 4.2 7.8l.3 1.4h.6l.3-1.4c1.3-1 4.2-3.5 4.2-7.8 0-5.8-4.2-8.8-4.7-10.2h-.2z" fill="#47A248" />
          <path d="M12.3 2.4v18.1c1.3-1 4.2-3.5 4.2-7.8 0-5.8-4.1-8.8-4.2-10.3z" fill="#3F9140" />
        </svg>
      );

    case 'vite':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M21 5.2L12.4 20.6a.6.6 0 01-1 0L3 5.2a.6.6 0 01.6-.9l8.4 1.5 8.4-1.5a.6.6 0 01.6.9z" fill="#646CFF" />
          <path d="M15.8 3.2L9.9 4.4a.3.3 0 00-.2.3l-.4 6a.3.3 0 00.4.3l1.7-.4c.2 0 .4.1.3.3l-.5 2.4c0 .2.2.4.4.3l1-.3c.2-.1.4.1.3.3l-.8 3.8c0 .2.3.3.4.1l.1-.1 4.9-9.7a.3.3 0 00-.3-.4l-1.7.3c-.2 0-.4-.2-.3-.4l1.1-3.9a.3.3 0 00-.4-.3z" fill="#FFD62E" />
        </svg>
      );

    case 'react-router':
    case 'react router dom':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="6.5" cy="17" r="2.5" fill="#CA4245" />
          <circle cx="17.5" cy="17" r="2.5" fill="#CA4245" />
          <circle cx="12" cy="6.5" r="2.5" fill="#F44250" />
          <path d="M10.4 8.5L7.6 14.8M13.6 8.5l2.8 6.3M9 17h6" stroke="#CA4245" strokeWidth="1.6" />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3" />
          <path d="M8.5 7.5h4.2c1.8 0 2.9.9 2.9 2.3 0 1-.6 1.7-1.4 2 1.1.3 1.8 1.1 1.8 2.3 0 1.6-1.2 2.5-3.2 2.5H8.5v-9.1zm2 3.8h1.9c.8 0 1.3-.4 1.3-1.1 0-.7-.5-1.1-1.3-1.1h-1.9v2.2zm0 3.7h2.1c.9 0 1.4-.4 1.4-1.2 0-.7-.5-1.2-1.4-1.2h-2.1v2.4z" fill="#fff" />
        </svg>
      );

    case 'numpy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="#013243" stroke="#4DABCF" strokeWidth="1.3" />
          <path d="M8.5 16V8l7 8V8" stroke="#4DABCF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'pandas':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="4" width="2.6" height="6" rx="0.8" fill="#150458" />
          <rect x="6" y="13.5" width="2.6" height="6" rx="0.8" fill="#150458" />
          <rect x="6" y="10.8" width="2.6" height="2" rx="0.6" fill="#FFCA00" />
          <rect x="11" y="3" width="2.6" height="18" rx="0.8" fill="#150458" />
          <rect x="15.8" y="4" width="2.6" height="6" rx="0.8" fill="#150458" />
          <rect x="15.8" y="13.5" width="2.6" height="6" rx="0.8" fill="#150458" />
          <rect x="15.8" y="10.8" width="2.6" height="2" rx="0.6" fill="#E70488" />
        </svg>
      );

    case 'scikit':
    case 'scikit-learn':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="9.5" cy="13.5" r="5.5" fill="#F89939" fillOpacity="0.9" />
          <circle cx="15" cy="10" r="4.5" fill="#3499CD" fillOpacity="0.88" />
          <circle cx="14.5" cy="15.5" r="2.2" fill="#fff" />
        </svg>
      );

    case 'vscode':
    case 'vs code':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M17.5 3L9.5 10.5 5.2 7.2 3.5 8.2v7.6l1.7 1 4.3-3.3 8 7.5 3-1.4V4.4L17.5 3zm0 4.4v9.2l-5.6-4.6 5.6-4.6z" fill="#007ACC" />
        </svg>
      );

    case 'vercel':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <polygon points="12,4 21,19.5 3,19.5" />
        </svg>
      );

    case 'netlify':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 21.5,12 12,21.5 2.5,12" fill="#00C7B7" />
          <path d="M8 12h8M12 8v8" stroke="#08090B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13.2 6.5L8.2 13h3.6l-.9 4.5 5-6.5h-3.6l.9-4.5z" fill="#fff" />
        </svg>
      );

    case 'tailwind css':
    case 'tailwind':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.7 7 14.6 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.6-2z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'node.js':
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="#339933" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff" fontFamily="monospace">
            JS
          </text>
        </svg>
      );

    case 'express.js':
    case 'express':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" fill="var(--bg-secondary)" stroke="currentColor" strokeWidth="1.4" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="currentColor" fontFamily="monospace">
            Ex
          </text>
        </svg>
      );

    default:
      return <MonitorSmartphone size={size} className={className} aria-hidden="true" />;
  }
}
