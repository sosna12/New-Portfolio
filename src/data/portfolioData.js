import {
  BriefcaseBusiness,
  Code2,
  Database,
  FileCode2,
  Globe,
  ServerCog,
  Shield,
  Settings,
  CheckCircle2,
} from 'lucide-react'

export const personalInfo = {
  name: 'Sosna Adugna',
  role: 'Software Engineering Student | Aspiring Full-Stack Developer',
  location: 'Ethiopia',
  objective: 'Secure an internship and become a professional software engineer.',
  summary:
    "I build responsive websites and practical software solutions that solve real problems. I'm passionate about technology, continuous learning, and creating meaningful digital experiences.",
  about:
    'I am a Software Engineering student with a strong interest in building practical digital products, learning by doing, and solving real-world problems through code. I enjoy exploring the full software lifecycle, from understanding user needs and designing clean interfaces to implementing reliable functionality and improving user experience. My goal is to contribute to meaningful projects, keep growing as a developer, and secure an internship opportunity that helps me transition into professional software engineering.',
  promise:
    'I bring curiosity, discipline, and a problem-solving mindset to every project. I value clean code, thoughtful design, and continuous improvement as I work toward becoming a dependable full-stack developer.',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = {
  github: 'https://github.com/sosna12/',
  linkedin: 'https://linkedin.com/in/sosna-adugna',
  email: 'mailto:sosadu3@gmail.com',
  instagram: 'https://instagram.com/sosnaadu',
}

export const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code2,
    items: [
      { name: 'HTML', description: 'Semantic markup and structured web content.' },
      { name: 'CSS', description: 'Styling and responsive layouts.' },
      { name: 'JavaScript', description: 'Interactive client-side applications.' },
      { name: 'React', description: 'Component-based UI development.' },
      { name: 'Next.js 16', description: 'Server-side rendered React applications.' },
      { name: 'TypeScript', description: 'Type-safe JavaScript development.' },
      { name: 'Tailwind CSS', description: 'Utility-first CSS framework.' },
      { name: 'shadcn/ui', description: 'Accessible UI component primitives.' },
      { name: 'Lucide React', description: 'Clean, consistent iconography.' },
      { name: 'Bootstrap', description: 'Responsive front-end component library.' },
      { name: 'UI/UX fundamentals', description: 'User-centered design principles.' },
      { name: 'Graphic design', description: 'Visual design and asset creation.' },
    ],
  },
  {
    title: 'Backend Development',
    icon: ServerCog,
    items: [
      { name: 'Node.js 24', description: 'Server-side JavaScript runtime.' },
      { name: 'NestJS', description: 'TypeScript backend framework.' },
      { name: 'Python', description: 'General-purpose programming.' },
      { name: 'Django', description: 'Python web framework.' },
      { name: 'Flask', description: 'Lightweight Python web framework.' },
      { name: 'Java Servlets', description: 'Java server-side components.' },
      { name: 'JSP', description: 'JavaServer Pages for web apps.' },
      { name: 'C++', description: 'Compiled systems programming.' },
      { name: 'Java', description: 'Object-oriented programming.' },
      { name: 'PHP', description: 'Server-side scripting language.' },
      { name: 'C#', description: 'Managed code development.' },
      { name: 'REST API', description: 'RESTful API design and development.' },
      { name: 'Zod', description: 'TypeScript schema validation.' },
      { name: 'Drizzle ORM', description: 'TypeScript ORM for databases.' },
    ],
  },
  {
    title: 'Database & Storage',
    icon: Database,
    items: [
      { name: 'MySQL', description: 'Relational database management.' },
      { name: 'PostgreSQL', description: 'Advanced open-source database.' },
      { name: 'SQLite', description: 'Embedded SQL database.' },
      { name: 'MongoDB', description: 'Document-oriented database.' },
      { name: 'Valkey', description: 'Key-value store and caching.' },
      { name: 'SeaweedFS', description: 'Distributed object storage.' },
    ],
  },
  {
    title: 'Authentication & Security',
    icon: Shield,
    items: [
      { name: 'Keycloak 26', description: 'Identity and access management.' },
      { name: 'Auth.js / NextAuth.js', description: 'Authentication for Next.js.' },
      { name: 'JWT', description: 'JSON Web Token authentication.' },
      { name: 'Role-Based Access Control', description: 'Permission-controlled features.' },
      { name: 'Multi-tenant Architecture', description: 'Isolated tenant environments.' },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: Settings,
    items: [
      { name: 'Docker', description: 'Containerized application deployment.' },
      { name: 'Docker Compose', description: 'Multi-container orchestration.' },
      { name: 'pnpm', description: 'Fast, disk-efficient package manager.' },
      { name: 'Turborepo', description: 'High-performance monorepo tooling.' },
      { name: 'Git', description: 'Distributed version control.' },
      { name: 'GitHub', description: 'Code hosting and collaboration.' },
      { name: 'VS Code', description: 'Source code editor.' },
      { name: 'Apache NetBeans', description: 'Integrated development environment.' },
    ],
  },
  {
    title: 'Testing & Project Management',
    icon: CheckCircle2,
    items: [
      { name: 'Playwright', description: 'End-to-end testing framework.' },
      { name: 'ESLint', description: 'JavaScript/TypeScript linting.' },
      { name: 'Jira', description: 'Agile project and issue tracking.' },
      { name: 'Scrum / Agile', description: 'Iterative development workflow.' },
    ],
  },
];

export const projects = [
  {
    title: 'Role-Based Authentication System',
    image: `${import.meta.env.BASE_URL}images/project-authentication.png`,
    problem: 'Needed a secure way to authenticate users and control access to application features based on their roles.',
    features: ['JWT-based authentication', 'Protected routes and API endpoints', 'Separate Admin, Manager, and User dashboards'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    demo: 'https://role-basedauthentication.vercel.app/',
    source: 'https://github.com/sosna12/RoleBasedAuthentication',
  },
  {
    title: 'Task Management System',
    image: `${import.meta.env.BASE_URL}images/project-task-management.png`,
    problem: 'Needed a central workspace to organize projects, track task ownership, and make team progress visible.',
    features: ['Interactive Kanban task board', 'Role-based team workflows', 'Project progress and deadline tracking'],
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    demo: 'https://taskmanagementsystem-ebon.vercel.app/',
    source: 'https://github.com/sosna12/TaskManagementSystem',
  },
  {
    title: 'Personal Developer Portfolio',
    image: `${import.meta.env.BASE_URL}images/project-portfolio.png`,
    problem: 'Needed a clean digital presence that clearly communicates my technical skills and project work to recruiters and potential clients.',
    features: ['Responsive portfolio layout', 'Section-based storytelling', 'Strong call-to-action design'],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://sosna12.github.io/MyPortfolio/',
    source: 'https://github.com/sosna12/MyPortfolio',
  },
  {
    title: 'Weather Forecast Application',
    image: `${import.meta.env.BASE_URL}images/project-weather.png`,
    problem: 'Wanted a simple interface to check current weather and forecast conditions using live data from an external API.',
    features: ['Live weather lookup', 'City-based search', 'Clean dashboard presentation'],
    technologies: ['Python', 'Flask', 'OpenWeather API'],
    demo: 'https://weatherappsosna.onrender.com/',
    source: 'https://github.com/sosna12/weather_app',
  },
  {
    title: 'Smart Electronics E-Commerce Web Application',
    image: `${import.meta.env.BASE_URL}images/project-ecommerce.png`,
    problem: 'Needed a functional e-commerce experience for electronic products with a database-driven product flow and user-friendly browsing.',
    features: ['Product catalog', 'Database-backed listings', 'Web application structure'],
    technologies: ['Java Servlets', 'JSP', 'MySQL'],
    demo: 'https://github.com/sosna12/SmartElectronics',
    source: 'https://github.com/sosna12/SmartElectronics',
  },
  {
    title: 'Consulting Company Website',
    image: `${import.meta.env.BASE_URL}images/project-consulting.png`,
    problem: 'Required a modern business web presence for presenting services, trust-building content, and clear contact points.',
    features: ['Professional layout', 'Responsive design', 'Service-focused presentation'],
    technologies: ['React', 'JavaScript', 'CSS'],
    demo: 'https://3a-consulting.vercel.app/',
    source: 'https://github.com/sosna12/3a-consulting',
  },
]

export const services = [
  {
    title: 'Responsive Website Development',
    description: 'Building mobile-friendly, accessible websites that provide a polished experience across screen sizes.',
    icon: Globe,
  },
  {
    title: 'Frontend Development',
    description: 'Crafting intuitive interfaces with attention to usability, visual design, and responsive behavior.',
    icon: FileCode2,
  },
  {
    title: 'Backend Development',
    description: 'Implementing server-side logic, data handling, and application workflows to support web projects.',
    icon: ServerCog,
  },
  {
    title: 'Database-Driven Web Applications',
    description: 'Creating data-aware systems that store, retrieve, and present information efficiently and securely.',
    icon: Database,
  },
  {
    title: 'Portfolio and Business Website Design',
    description: 'Designing professional online presences that help individuals and small businesses communicate value clearly.',
    icon: BriefcaseBusiness,
  },
]

export const education = {
  degree: 'Bachelor of Science in Software Engineering',
  university: 'Debre Markos University, Ethiopia',
  status: 'Currently pursuing the degree',
  expectedGraduation: 'Expected graduation year: 2027',
  note: 'Academic focus includes software development, systems design, and practical problem solving.',
}


export const contactDetails = {
  phone: '+251962541317',
  email: 'sosadu3@gmail.com',
  location: 'Ethiopia',
  availability: 'Open to internships, collaborations, and freelance opportunities',
  whatsapp: 'sosme1221',
  telegram: '@ANsos1221',
}
