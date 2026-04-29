export const portfolio = {
  name: 'Purushottam',
  title: 'Full Stack Web Developer',
  tagline: 'I build powerful web applications & modern digital experiences',
  github: 'https://github.com/purushottamofficial',
  email: 'rajsonu315@gmail.com',
  heroTyping: ['React.js Experiences', 'Node.js APIs', 'Admin Panels', 'Scalable Products'],
  counters: [
    { label: 'Projects Shipped', value: 24, suffix: '+' },
    { label: 'APIs Delivered', value: 60, suffix: '+' },
    { label: 'Performance Focus', value: 100, suffix: '%' },
  ],
  about: [
    'Passionate developer from India who loves turning ideas into polished web products.',
    'Skilled in frontend + backend development with a strong focus on performance, accessibility, and maintainability.',
    'I enjoy building scalable systems, clean admin workflows, and modern UI experiences that convert.',
  ],
  skills: {
    Frontend: [
      { name: 'HTML', level: 92 },
      { name: 'CSS', level: 90 },
      { name: 'JavaScript', level: 92 },
      { name: 'React.js', level: 90 },
    ],
    Backend: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 86 },
      { name: 'PHP', level: 80 },
      { name: 'CodeIgniter', level: 78 },
    ],
    Database: [
      { name: 'MySQL', level: 84 },
      { name: 'MongoDB', level: 80 },
    ],
    Tools: [
      { name: 'GitHub', level: 86 },
      { name: 'VS Code', level: 92 },
      { name: 'Postman', level: 84 },
    ],
  },
  projects: [
    {
      title: 'E-Commerce Platform',
      description: 'High-conversion storefront with product search, cart flows, and admin-ready architecture.',
      tech: ['React', 'Node', 'REST', 'Payments'],
    },
    {
      title: 'Food Delivery Platform',
      description: 'Fast browsing + ordering UX with role-based flows for customers, restaurants, and admins.',
      tech: ['React', 'Express', 'Maps', 'Realtime'],
    },
    {
      title: 'Hospital Management System',
      description: 'Operational dashboard for appointments, patient records, and secure admin workflows.',
      tech: ['Admin UI', 'Auth', 'Reports', 'MySQL'],
    },
    {
      title: 'Node CRUD App',
      description: 'Clean CRUD foundation with validation, pagination, and structured API patterns.',
      tech: ['Node', 'Express', 'MongoDB', 'Swagger'],
    },
  ],
  services: [
    { title: 'Website Development', detail: 'Pixel-perfect UI with modern motion and performance-first delivery.' },
    { title: 'Admin Panel', detail: 'Role-based dashboards and workflows that are fast, clean, and scalable.' },
    { title: 'API Integration', detail: 'Secure integrations for payments, maps, auth providers, and custom services.' },
    { title: 'SEO Friendly Websites', detail: 'Semantics, metadata, performance, and clean structure for rankings.' },
    { title: 'Responsive Design', detail: 'Touch-optimized layouts that look premium on every screen size.' },
  ],
  whyHire: [
    { title: 'Fast Delivery', detail: 'Efficient execution with clear milestones and consistent momentum.' },
    { title: 'Clean Code', detail: 'Readable architecture that scales and stays easy to maintain.' },
    { title: 'Professional Design', detail: 'Premium UI polish with details that build trust instantly.' },
    { title: 'Affordable Pricing', detail: 'Strong value with quality that feels enterprise-ready.' },
  ],
  testimonials: [
    {
      name: 'Amit K.',
      role: 'Startup Founder',
      quote: 'Purushottam delivered a polished product fast. Communication was clear and the UI quality was premium.',
    },
    {
      name: 'Neha S.',
      role: 'Product Manager',
      quote: 'Great structure and clean code. The admin workflows were thoughtfully implemented end-to-end.',
    },
    {
      name: 'Rohit P.',
      role: 'Agency Owner',
      quote: 'Reliable full-stack developer. Smooth animations, responsive layout, and excellent attention to detail.',
    },
  ],
  contact: {
    whatsappText: "Hi Purushottam! I'm interested in hiring you for a project.",
  },
} as const

