// ✏️ Everything about you lives here. Add new services/projects/skills by adding items to the arrays.
export const profile = {
  name: 'Mohamed Affan A',
  short: 'Affan',
  role: 'Python & Frontend Developer',
  tagline: 'I build practical, efficient and user-friendly digital products.',
  about:
    "I'm a Python and Frontend Developer focused on building practical, efficient web solutions. I learn continuously through AI-driven learning and real-world projects, enjoy solving problems through code, and like working in teams to reach project goals.",
  email: 'mohamedaffan082@gmail.com',
  phone: '+91 63805 29748',
  location: 'Tenkasi, India',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mr-affan-hub' },
    { label: 'Email', href: 'mailto:mohamedaffan082@gmail.com' },
    { label: 'Call', href: 'tel:+916380529748' },
  ],
}

export const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    text: 'Fast, responsive and modern websites and web apps: landing pages, portfolios, dashboards and business sites.',
  },
  {
    icon: '📱',
    title: 'App Development',
    text: 'Clean, smooth mobile and cross-platform apps designed around how real people use them.',
  },
  {
    icon: '💻',
    title: 'Software Development',
    text: 'Custom software, automation and AI-powered tools built with Python, from idea to working product.',
  },
  // ➕ More services coming: add { icon, title, text } here.
]

export const education = {
  degree: 'B.Tech — Artificial Intelligence & Data Science',
  school: 'M.A.M School of Engineering',
  years: '2023 – 2027',
  score: 'CGPA 8.16',
}

export const internship = {
  title: 'AI & ML Intern',
  org: 'EDU TANTR',
  period: 'Dec – Jan',
  points: [
    'Learned core theory of Artificial Intelligence and Machine Learning.',
    'Completed mini projects on supervised, unsupervised and reinforcement learning.',
    'Built a basic AI chatbot using NLP integrated with HTML.',
    'Final month focused on practical training and placement preparation.',
  ],
}

export const projects = [

  {
  title: 'Compressly – File Compressor',
  tag: 'HTML · CSS · JavaScript · FFmpeg',
  text: 'All-in-one file compression website that helps users reduce video, image and PDF file sizes directly in their browser. Features quality controls, compression settings and easy downloads.',
  href: 'https://videocompresso.netlify.app/#video',
  github: 'https://github.com/mr-affan082/compressly',
 },


  
  {
    title: 'AFUU AI Chatbot',
    tag: 'HTML · CSS · Python · NLP',
    text: 'Web-based chatbot with Python API integration. NLP understands and replies to user queries, wrapped in a simple, responsive interface.',
    href: 'https://mr-affan-hub.github.io/afu-bot/',
  },

  
  {
    title: 'Editor Portfolio',
    tag: 'HTML ·',
    text: 'A creative video editing portfolio showcasing cinematic edits, motion graphics, and professional video projects, where clients can explore my work and contact me for editing services.',
    href: 'https://greens-editz-portfolio-2q89.onrender.com/'
  },

  
  // ➕ More projects coming: add { title, tag, text, href } here.
]

export const skills = ['Python', 'HTML', 'CSS', 'DSA', 'NLP', 'Machine Learning', 'Responsive UI']

// Camera/model choreography: ONE entry per section in Overlay.jsx (same order).
// pos = model position, rotY = model Y rotation (radians), scale = multiplier, cam = camera position
export const keyframes = [
  { pos: [1.3, 0, 0], rotY: -2.4, scale: 1, cam: [0, 0.4, 6] }, // hero (faces the text)
  { pos: [-1.6, -0.1, 0], rotY: -1.2, scale: 1.05, cam: [0, 0.2, 5.4] }, // about
  { pos: [1.7, 0.1, -0.3], rotY: 3.88, scale: 0.95, cam: [0.4, 0.8, 6.4] }, // services (full spin)
  { pos: [-1.5, -0.2, 0.2], rotY: 5.08, scale: 1.0, cam: [0, -0.2, 5.6] }, // journey
  { pos: [1.5, 0.1, 0], rotY: 3.88, scale: 1.05, cam: [-0.3, 0.3, 5.8] }, // projects
  { pos: [-1.3, 0, 0.2], rotY: 5.08, scale: 1.0, cam: [0, 0.5, 6] }, // skills
  { pos: [1.5, 0.05, 0], rotY: 4.9, scale: 1.2, cam: [0, 0.3, 6.4] }, // contact
]
