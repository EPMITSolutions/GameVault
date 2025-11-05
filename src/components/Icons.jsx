import React from 'react';

// --- Icon Components (para no usar dependencias externas) ---

export const GamepadIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="6" y1="12" x2="18" y2="12"></line>
    <line x1="12" y1="6" x2="12" y2="18"></line>
    <path d="M17.5 9.5a5.5 5.5 0 1 1 0 5h-11a5.5 5.5 0 1 1 0-5h11z"></path>
  </svg>
);

export const TrophyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V22h4v-7.34"></path>
    <path d="M12 9.5H8.5a3.5 3.5 0 0 0-3.465 3.5v0a3.5 3.5 0 0 0 3.465 3.5h7.07a3.5 3.5 0 0 0 3.465-3.5v0a3.5 3.5 0 0 0-3.465-3.5H12z"></path>
  </svg>
);

export const ClockIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

export const StarIcon = ({ className, filled = true }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

export const SearchIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

export const ListIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
);

export const DashboardIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
);

export const XIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

// 👇 Pega estos iconos nuevos al final de tu archivo Icons.jsx

export const PlayStationIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.636 14.818c-1.391-.505-2.262-1.428-2.262-2.738 0-.85.363-1.637.945-2.182.582-.545 1.364-.818 2.345-.818.85 0 1.545.273 2.091.818.545.545.818 1.332.818 2.382 0 1.05-.273 1.836-.818 2.382-.545.545-1.24.818-2.09.818-.619 0-1.164-.163-1.637-.482v.036zm-10.272 0c-1.391-.505-2.262-1.428-2.262-2.738 0-.85.364-1.637.945-2.182.582-.545 1.364-.818 2.345-.818.85 0 1.545.273 2.091.818.545.545.818 1.332.818 2.382 0 1.05-.273 1.836-.818 2.382-.545.545-1.241.818-2.091.818-.618 0-1.164-.163-1.636-.482v.036zM9.545 8.727c-.582.545-.945 1.332-.945 2.182 0 1.309.871 2.233 2.262 2.738v-.036c.473.319 1.018.482 1.636.482.85 0 1.545-.273 2.091-.818.545-.545.818-1.332.818-2.382 0-1.05-.273-1.836-.818-2.382C14.71 8.18 14.018 8 13.17 8c-1.2 0-2.145.364-2.807.727l-.818 1.018v-.018z"></path></svg>
);

export const PCIcon = ({ className }) => ( // (Logo de Windows como "PC")
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.001 10.978H2V4.595h9.001v6.383zm0 2.044H2v6.383h9.001v-6.383zm1.999-8.405v6.383H22V4.617h-9.001v-.001zm0 8.405v6.383H22v-6.383h-9.001z"></path></svg>
);

export const SwitchIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.012 3.018H4.988C3.889 3.018 3 3.907 3 5.006v13.988C3 20.093 3.889 21 4.988 21h14.024c1.1 0 1.988-.907 1.988-2.006V5.006C21 3.907 20.11 3.018 19.012 3.018zM8.5 8.25c.69 0 1.25.56 1.25 1.25S9.19 10.75 8.5 10.75 7.25 10.19 7.25 9.5 7.81 8.25 8.5 8.25zm7 7c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z"></path></svg>
);

export const NintendoIcon = ({ className }) => ( // Para GBA, DS, etc.
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.375 0v24h21.25V0H1.375zM12 6.136c2.188 0 3.945 1.734 3.945 3.864 0 2.13-1.758 3.864-3.945 3.864-2.188 0-3.945-1.734-3.945-3.864 0-2.13 1.758-3.864 3.945-3.864zm-5.73 9.477c-.9 0-1.63-.72-1.63-1.609 0-.888.73-1.609 1.63-1.609.902 0 1.632.72 1.632 1.609 0 .888-.73 1.609-1.632 1.609zm11.459 0c-.9 0-1.63-.72-1.63-1.609 0-.888.73-1.609 1.63-1.609.902 0 1.632.72 1.632 1.609 0 .888-.73 1.609-1.632 1.609z"></path></svg>
);

export const SteamDeckIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.06 8.35a5.5 5.5 0 00-4.6-4.6C12.4 3.4 11.5 4.3 11.5 5.3v.8a1 1 0 01-1 1h-.8c-1 0-1.9.9-1.9 1.9v.8a1 1 0 01-1 1H5.3c-1 0-1.9.9-1.9 1.9v.8a1 1 0 01-1 1H.8c-1 0-1.9.9-1.9 1.9v.8a1 1 0 01-1 1h-.5a1 1 0 000 2h.5a1 1 0 011 1v.8c0 1 .9 1.9 1.9 1.9h.8a1 1 0 011 1v.8c0 1 .9 1.9 1.9 1.9h.8a1 1 0 011 1v.8c0 1 .9 1.9 1.9 1.9h.8a1 1 0 011 1v.5a1 1 0 002 0v-.5a1 1 0 011-1h.8c1 0 1.9-.9 1.9-1.9v-.8a1 1 0 011-1v-.8c0-1 .9-1.9 1.9-1.9h.8a1 1 0 011-1v-.8c0-1 .9-1.9 1.9-1.9h.8a1 1 0 011-1h.5a1 1 0 000-2h-.5a1 1 0 01-1-1v-.8c0-1-.9-1.9-1.9-1.9h-.8a1 1 0 01-1-1v-.8c0-1-.9-1.9-1.9-1.9h-.8a1 1 0 01-1-1V9.4c0-1-.9-1.9-1.9-1.9h-.8a1 1 0 01-1-1V5.7c0-1.1.9-2 2-2a2 2 0 012 2v.8a1 1 0 002 0v-.8c0-1.1.9-2 2-2a2 2 0 012 2v.8a1 1 0 002 0v-.8c0-1.1.9-2 2-2a2 2 0 012 2v.8a1 1 0 002 0v-.8a5.5 5.5 0 00-4.6-4.6c-1.1-.3-2.1.6-2.1 1.7v.8a1 1 0 01-2 0v-.8c0-1.1-.9-2-2-2a2 2 0 00-2 2v.8a1 1 0 01-2 0v-.8c0-1.1-.9-2-2-2a2 2 0 00-2 2v.8a1 1 0 01-2 0v-.8a5.5 5.5 0 00-4.6-4.6C4.3 3.4 3.4 4.3 3.4 5.3v.8a1 1 0 01-2 0v-.8c0-1.1-.9-2-2-2a2 2 0 00-2 2v.8a1 1 0 01-2 0v-.8c0-1.1-.9-2-2-2S.1 4.2.1 5.3v.8a1 1 0 01-2 0v-.8a5.5 5.5 0 014.6-4.6c1.1-.3 2.1.6 2.1 1.7v.8a1 1 0 002 0v-.8c0-1.1.9-2 2-2s2 .9 2 2v.8a1 1 0 002 0v-.8c0-1.1.9-2 2-2s2 .9 2 2v.8a1 1 0 002 0v-.8a5.5 5.5 0 014.6-4.6c1.1-.3 2.1.6 2.1 1.7v.8a1 1 0 002 0v-.8a5.5 5.5 0 00-4.6-4.6z"></path></svg>
);
