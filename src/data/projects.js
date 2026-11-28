// Current case studies are based on Samyak’s resume; earlier projects remain secondary below.
const projects = [
  {
    id: 'mern-content-sharing',
    title: 'Content Sharing Platform',
    summary: 'A MERN publishing platform with paginated content, secure sessions, and Cloudinary media uploads.',
    problem: 'Creators need a reliable way to publish and share media while keeping protected actions secure.',
    role: 'Full-stack development',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Postman', 'JWT', 'bcrypt', 'Multer', 'Cloudinary'],
    highlights: ['Built 15+ REST endpoints with MongoDB aggregation and pagination under 300 ms.', 'Implemented JWT access and refresh rotation with HTTP-only cookies and bcrypt.', 'Added a Multer-to-Cloudinary upload flow with temporary-file cleanup.'],
    liveUrl: 'https://useventiq.vercel.app',
    repoUrl: 'https://github.com/hellosamyak/Ventiq-Application',
    image: null, // TODO: add an optimized WebP project screenshot.
  },
  {
    id: 'technical-documentation-qa',
    title: 'Technical Documentation Q&A',
    summary: 'A documentation assistant that retrieves, ranks, and cites relevant source material before answering.',
    problem: 'Finding grounded answers across long technical documents requires useful retrieval and visible source context.',
    role: 'Full-stack development',
    stack: ['Qdrant', 'Gemini', 'LangChain.js', 'Cohere'],
    highlights: ['Built a 5-stage pipeline combining vector search, BM25, reciprocal-rank fusion, reranking, and grounded generation.', 'Benchmarked three retrieval modes across 30 queries using Recall@K, MRR, and latency.', 'Added source traceability down to documents, pages, and excerpts.'],
    liveUrl: 'https://chatatlas.vercel.app',
    repoUrl: 'https://github.com/hellosamyak/AtlasRAG',
    image: null, // TODO: add an optimized WebP project screenshot.
  },
  {
    id: 'appwrite-blog',
    title: 'Blogging Platform',
    summary: 'A full-stack React blog with authenticated publishing, persistent sessions, and a rich-text editor.',
    problem: 'Writers need a smooth way to create, manage, and publish rich blog posts.',
    role: 'Full-stack React and Appwrite development',
    stack: ['React', 'Redux Toolkit', 'Appwrite', 'TinyMCE'],
    highlights: ['Shipped authenticated CRUD with persistent sessions.', 'Tested more than 10 API endpoints and authentication flows in Postman.', 'Deployed on Vercel with automatic deploys from GitHub.'],
    liveUrl: 'https://pubspot.vercel.app',
    repoUrl: 'https://github.com/hellosamyak/The-PUB-Blog-Application',
    image: null, // TODO: add an optimized WebP project screenshot.
  },
  {
    id: 'gaiaos',
    title: 'GaiaOS: The Energy Internet',
    summary: 'A hackathon-winning concept for making energy visible, tradable, and rewarding for citizens.',
    problem: 'People need clearer ways to understand and participate in local energy exchange.', // TODO: verify the case-study framing.
    role: 'Full-stack development: user-facing frontend and core backend API.',
    stack: ['Energy', 'Hackathon', 'Node.js', 'three.js'],
    highlights: ['Developed the user-facing experience.', 'Built the core backend API.', 'Designed an energy exchange concept inspired by UPI.'],
    liveUrl: 'https://gaia-os-frontend.vercel.app/',
    repoUrl: '', // TODO: add the source repository URL.
    image: '/images/gaiaos.webp',
    priority: 'secondary',
  },
  {
    id: 'aq-pulse',
    title: 'AQ-Pulse',
    summary: 'An IoT air-quality dashboard that displays CO₂, temperature, and humidity readings.',
    problem: 'The project makes live environmental readings easier to inspect in one place.',
    role: 'Project team contributor.', // TODO: replace with Samyak’s confirmed role.
    stack: ['AQI', 'MQTT', 'IoT'],
    highlights: ['Collects sensor readings.', 'Presents air-quality data in an online dashboard.', 'Deployed for use at college.'],
    liveUrl: 'https://aq-pulse.vercel.app/',
    repoUrl: '', // TODO: add the source repository URL.
    image: '/images/aq-pulse.webp',
    priority: 'secondary',
  },
  {
    id: 'fastype',
    title: 'Fastype',
    summary: 'A minimal typing test for checking speed and accuracy in the browser.',
    problem: 'A typing test should start quickly and keep attention on practice and results.',
    role: 'Independent project.',
    stack: ['JavaScript', 'HTML', 'Tailwind CSS'],
    highlights: ['Runs fully client-side.', 'Measures typing speed and accuracy.', 'Built with vanilla JavaScript.'],
    liveUrl: 'https://hellosamyak.github.io/Fastype/',
    repoUrl: '', // TODO: add the source repository URL.
    image: '/images/fastype.webp',
    priority: 'secondary',
  },
  {
    id: 'nextgen-ide',
    title: 'NextGen IDE',
    summary: 'A web IDE that compiles and executes code in more than 40 languages without local setup.',
    problem: 'Trying code across languages often requires installing and configuring local tools.',
    role: 'Project contributor.', // TODO: replace with Samyak’s confirmed role.
    stack: ['React', 'Code editor', 'IDE'],
    highlights: ['Runs code in 40+ languages.', 'Removes the need for a local compiler setup.'],
    liveUrl: 'https://next-gen-ide.vercel.app/',
    repoUrl: '', // TODO: add the source repository URL.
    image: null, // TODO: add an optimized WebP project screenshot.
    priority: 'secondary',
  },
  {
    id: 'currency-converter',
    title: 'Currency Converter',
    summary: 'A React app for converting currencies with exchange data refreshed every 24 hours.',
    problem: 'People need a quick way to check an approximate conversion between currencies.',
    role: 'Independent project.',
    stack: ['React', 'Exchange API', 'Currency'],
    highlights: ['Updates exchange data every 24 hours.', 'Keeps the conversion flow simple.'],
    liveUrl: 'https://currency-converter-nine-henna.vercel.app/',
    repoUrl: '', // TODO: add the source repository URL.
    image: null, // TODO: add an optimized WebP project screenshot.
    priority: 'secondary',
  },
];

export default projects;
