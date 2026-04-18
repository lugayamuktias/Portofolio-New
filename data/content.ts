// ============================================================
// EDIT THIS FILE TO CUSTOMIZE YOUR PORTFOLIO CONTENT
// ============================================================

export const personal = {
  name: 'Lugaya Mukti Arwasaputra',
  role: 'Full Stack Programmer',
  tagline: 'I build things like an App.',
  bio: `A passionate developer based in Bandung, Indonesia. I specialize in develop web applications with a strong focus on business flow and user experience. Currently open to new side project opportunities.`,
  location: 'Bandung, Indonesia',
  email: 'lugayamuktias@gmail.com',
  availableForWork: true,
  resumeUrl: 'https://www.linkedin.com/in/lugaya-mukti-arwasaputra/overlay/1776523892091/single-media-viewer/?profileId=ACoAAD565fYBwcvcGg25AV8K_M5-JI7UhWj6ZGo',
  currentlyLearning: 'TypeScript Framework Environment, Deep Dive Amazon Web Services, and Integration Systems.',
}

export const socials = [
  { label: 'GitHub', url: 'https://github.com/lugayamuktias', handle: '@lugayamuktias' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/lugaya-mukti-arwasaputra', handle: 'lugaya-mukti-arwasaputra' },
  { label: 'Instagram', url: 'https://instagram.com/lugayamuktias', handle: '@lugayamuktias' },
  { label: 'Medium', url: 'https://medium.com/@lugayamuktias', handle: '@lugayamuktias' },
]

export const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'CSS Bootstrap', 'Figma'] },
  { category: 'Backend', items: ['Node.js', 'Nest.js', 'PostgreSQL', 'DynamoDB', 'REST API'] },
  { category: 'Tools', items: ['Git', 'Amazon Web Services', 'Figma', 'VS Code', 'Claude Code'] },
]

export const experiences = [
  {
    company: 'Ganeca Environmental Services',
    role: 'IT Programmer',
    period: '2025 — Present',
    description: 'Develop the main product Monitoring dashboard. Planned and executed the implementation with Research and Innovation Division',
    tags: ['React', 'TypeScript', 'Amazon Web Services'],
  },
    {
    company: 'Upwork',
    role: 'Freelance Software Engineer',
    period: '2024 — Present',
    description: 'Developed custom websites and business solutions for small businesses. Managed client relationships from brief to delivery.',
    tags: ['TypeScript', 'PHP', 'JavaScript'],
  },
  {
    company: 'Khatulistiwa Nusantara Indonesia',
    role: 'Junior Web Developer Intern',
    period: '2023',
    description: 'Built Microsite and Integrated it with main website via API. Collaborated with cross-functional teams to gather requirements and deliver a seamless user experience.',
    tags: ['CodeIgniter 4', 'PHP', 'JQuery'],
  },
]

// ============================================================
// PROJECTS — Add your projects here
// Each project needs: title, description, tags, and optionally
// a link (live URL) and repo (GitHub URL)
// ============================================================
export const projects = [
  {
    id: 1,
    title: 'GanecaLink Remote Access',
    description: 'Create Dashboard that can control IoT Devices, remotely.',
    tags: ['Next.js', 'TypeScript', 'Amazon Web Services'],
    // link: 'https://project-one.vercel.app',
    // repo: 'https://github.com/yourusername/project-one',
    featured: true,
    year: '2025',
    // Place screenshot in public/assets/projects/project-1.webp (recommended: 800x500px)
    image: '/assets/projects/project1.webp',
  },
  {
    id: 2,
    title: 'Eraversary 27 for Erajaya Group',
    description: 'Gamification website for Erajaya Group to celebrate 27th Anniversary Campaign.',
    tags: ['CodeIgniter 4', 'JQuery', 'PostgreSQL'],
    // link: 'https://project-two.vercel.app',
    // repo: 'https://github.com/yourusername/project-two',
    featured: true,
    year: '2024',
    image: '/assets/projects/project2.webp',
  },
  {
    id: 3,
    title: 'Computer Part Introduction Desktop App',
    description: 'Interactive application to introduce computer parts and their functions.',
    tags: ['Javascript', 'Adobe Animate', 'Figma'],
    // link: '',
    // repo: 'https://github.com/yourusername/project-three',
    featured: true,
    year: '2023',
    image: '/assets/projects/project3.webp',
  },
  {
    id: 4,
    title: 'BarberBross Desktop App',
    description: 'Desktop application for managing barber shop appointments and customer data.',
    tags: ['Java'],
    // link: '',
    // repo: 'https://github.com/yourusername/project-four',
    featured: true,
    year: '2023',
    image: '/assets/projects/project4.webp',
  },
  // {
  //   id: 5,
  //   title: 'Project Five',
  //   description: 'Mobile app, design system, open source contribution — whatever it is, describe it clearly.',
  //   tags: ['React Native', 'Expo', 'TypeScript'],
  //   // link: 'https://project-five.vercel.app',
  //   repo: '',
  //   // featured: false,
  //   year: '2022',
  //   image: '/assets/projects/project-5.webp',
  // },
]
// ============================================================
// RESEARCH / PAPERS
// Place PDF files in public/assets/papers/
// ============================================================
export const papers = [
  {
    id: 1,
    title: 'Multi-layer Hiding Scheme for Image Data using Crypto-Stego with Compression Technique',
    authors: 'Lugaya Mukti Arwasaputra, Asep Id Hadiana, Fajri Rakhmat Umbara',
    venue: '11th International Conference on Electrical Engineering, Computer Science and Informatics (EECSI)',
    year: '2024',
    abstract: 'This paper proposes a Crypto-Stego technique to enhance image data security and reduce data size using compression technique. The size of image data is reduced using Discrete Wavelet Transform (DWT) compression. Then, the compressed secret image will be encrypted with Advanced Encryption Standard using Cipher Block Chaining (AES-CBC). Lastly, the Least Significant Bit technique is used to embed the encrypted secret image inside the cover image',
    tags: ['Machine Learning', 'Image Processing', 'Steganography', 'Cryptography', 'Compression'],
    // External PDF link (Google Drive, ArXiv PDF, ResearchGate, etc.)
    pdfUrl: 'https://drive.google.com/file/d/1orBY0ApKyoipdIJwXaq16Q-556vBCgkw/view?usp=sharing',
    // External link (e.g. ArXiv, DOI, ACL Anthology)
    externalUrl: 'https://ieeexplore.ieee.org/document/10776073/',
    featured: true,
  },
]
