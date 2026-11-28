// TODO: replace with confirmed portfolio copy and final section URLs.
import ownerPortrait from '../assets/me.webp';

const site = {
  owner: 'Samyak',
  homeTitle: 'Samyak Jain | Software developer',
  homeDescription: 'Samyak Jain | Software developer',
  about: {
    name: 'Samyak Jain', // TODO: confirm preferred display name.
    photo: ownerPortrait,
    photoAlt: 'Samyak Jain',
    bio: 'I’m a Computer Science student at Gyan Ganga Institute of Technology & Sciences in Jabalpur, graduating in June 2027. I build full-stack products, contribute to open source, and have earned national-level hackathon placements. I’m looking for an off-campus role where I can help a product team turn useful ideas into thoughtful software.',
    facts: [
      { label: 'Studying', value: 'CSE · GGITS, Jabalpur' },
      { label: 'Graduating · Current GPA', value: 'Jun 2027 · 7.97 / 10.00' },
      { label: 'Looking for', value: 'Product & startup roles' },
    ],
    currently: 'Building for the web, contributing in the open, and exploring product teams to grow with.', // TODO: update current focus.
    currentlyLabel: 'Currently',
    projectsPath: '/projects',
    projectsCta: 'See my projects',
    resumeCta: 'Download résumé',
  },
  landingTitle: "Samyak's room. Knock to enter.",
  landingNote: 'A small place for ideas, experiments, and the things I make.',
  resumeUrl: '/resume.pdf',
  contact: {
    email: 'jainsamyak0805@gmail.com', // TODO: confirm preferred contact email.
    linkedin: 'https://www.linkedin.com/in/hellosamyak',
    github: 'https://github.com/hellosamyak', // TODO: confirm profile URL.
    githubHandle: '@hellosamyak', // TODO: confirm preferred GitHub handle display.
    phone: '+918103403619',
    phoneLabel: '+91 81034 03619',
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hellosamyak' },
      { label: 'X', href: 'https://x.com/hellosamyak' },
      { label: 'GitHub', href: 'https://github.com/hellosamyak' },
      { label: 'Medium', href: 'https://medium.com/@jainsamyak0805' },
      { label: 'Hashnode', href: 'https://hashnode.com/@hellosamyak' },
    ],
    formUnavailable: 'The message form is not connected yet. You can reach Samyak directly by email.',
    formSuccess: 'Thanks for reaching out. Your message has been sent.',
    formError: 'Your message could not be sent. Please try again or use the email link.',
    formLabels: { name: 'Your name', email: 'Email address', message: 'Message', submit: 'Send message', sending: 'Sending…' },
    validation: {
      name: 'Please enter at least two characters for your name.',
      email: 'Enter a valid email address.',
      message: 'Please write a message of at least 15 characters.',
    },
  },
  footer: {
    credit: 'Made using Claude & Codex.',
    copyright: '© 2026 Samyak Jain. All rights reserved.',
  },
  projectSection: {
    selectedTitle: 'Current case studies',
    moreTitle: 'More projects',
    moreNote: 'A few more projects from earlier versions of the portfolio.',
  },
  notFound: {
    eyebrow: 'A wrong turn in the hallway',
    title: 'Wrong door.',
    body: 'This room is not on the floor plan. Head back to the landing and find another way in.',
    returnLabel: 'Back to Samyak’s room',
  },
  sections: [
    { label: 'About', path: '/about', title: 'About', description: 'About Samyak Jain, a computer science student at GGITS, Jabalpur.' },
    { label: 'Projects', path: '/projects', title: 'Projects', description: 'Selected web development projects by Samyak Jain.' },
    { label: 'Experience', path: '/experience', title: 'Experience', description: 'Internship, freelance, and hackathon experience.' },
    { label: 'Skills', path: '/skills', title: 'Skills', description: 'Frontend, backend, database, tools, and problem-solving skills.' },
    { label: 'Open source', path: '/open-source', title: 'Open source', description: 'Open source contributions and their impact.' },
    { label: 'Contact', path: '/contact', title: 'Contact', description: 'Contact Samyak about product and startup opportunities.' },
  ],
};
export default site;
