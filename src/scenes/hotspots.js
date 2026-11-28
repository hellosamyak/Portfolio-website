// Coordinates are percentages of the 1600 × 900 room viewBox.
const hotspots = [
  { id: 'about', label: 'About', route: '/about', ariaLabel: 'Open the About section', x: 48, y: 40, width: 12, height: 16 },
  { id: 'projects', label: 'Projects', route: '/projects', ariaLabel: 'Open the Projects section', x: 42, y: 52, width: 25, height: 21 },
  { id: 'skills', label: 'Skills', route: '/skills', ariaLabel: 'Open the Skills section', x: 5, y: 38, width: 20, height: 25 },
  { id: 'experience', label: 'Experience', route: '/experience', ariaLabel: 'Open the Experience section', x: 80, y: 36, width: 17, height: 16 },
  { id: 'open-source', label: 'Open source', route: '/open-source', ariaLabel: 'Open the Open source section', x: 63, y: 13, width: 21, height: 24 },
  { id: 'contact', label: 'Contact', route: '/contact', ariaLabel: 'Open the Contact section', x: 35, y: 70, width: 15, height: 13 },
];

export default hotspots;
