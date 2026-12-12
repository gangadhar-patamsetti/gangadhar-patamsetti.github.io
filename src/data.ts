// All the text on the site lives here, taken from the resume.
// Edit this file to update the portfolio; the components read from it.

export const profile = {
  name: 'Gangadhar Patamsetti',
  fullName: 'Patamsetti Naga Manikanta Gangadhar',
  role: 'Java Full Stack Developer',
  location: 'Hyderabad, India',
  intro:
    'I build multi-tenant SaaS applications and business platforms with Java, Spring Boot, React and TypeScript, from secure sign-in and roles to subscription billing.',
  email: 'gangadharpatamsetti@gmail.com',
  github: 'https://github.com/gangadhar-patamsetti',
  linkedin: 'https://www.linkedin.com/in/naga-manikanta-gangadhar-patamsetti-44384720b',
  // Public copy of the resume, without the phone number. Replace public/resume.pdf to update it.
  resume: '/resume.pdf',
  resumeFileName: 'Gangadhar_Patamsetti_Resume.pdf',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  lead:
    'Java full stack developer at PineBlue Software Solutions, building SaaS products used by many companies at once. I like the backend most, and I build the React screens on top too.',
  points: [
    { title: 'Backend and REST APIs', detail: 'Spring Boot services in a Controller–Service–Repository layout, with DTO validation and global exception handling.' },
    { title: 'Security and multi-tenancy', detail: 'JWT authentication, role-based access and tenant-isolated data.' },
    { title: 'Database design', detail: 'Normalised MySQL schemas, tuned queries and indexes, Redis (Valkey) caching.' },
    { title: 'Payments and cloud', detail: 'Razorpay recurring payments with idempotent webhooks; AWS S3 and SES; Docker.' },
  ],
  facts: [
    { label: 'Experience', value: 'Since March 2025' },
    { label: 'Based in', value: 'Hyderabad, India' },
    { label: 'Education', value: 'B.Tech, ECE, 2023' },
  ],
}

export type SkillGroup = { group: string; icon: 'server' | 'layout' | 'database' | 'shield' | 'cloud'; items: string[] }

export const skills: SkillGroup[] = [
  {
    group: 'Backend',
    icon: 'server',
    items: ['Java 17+', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'Hibernate', 'RESTful APIs', 'JDBC', 'Servlets'],
  },
  { group: 'Frontend', icon: 'layout', items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Vite', 'HTML5', 'CSS3'] },
  { group: 'Database and caching', icon: 'database', items: ['MySQL', 'SQL', 'JPA / ORM', 'Redis (Valkey)'] },
  {
    group: 'Security and payments',
    icon: 'shield',
    items: ['JWT', 'RBAC', 'Multi-tenancy', 'Razorpay recurring payments', 'Webhooks', 'Idempotency'],
  },
  {
    group: 'Cloud, DevOps and tools',
    icon: 'cloud',
    items: ['AWS S3', 'AWS SES', 'Docker', 'Git', 'GitHub', 'Swagger / OpenAPI', 'Postman', 'Maven', 'JUnit 5'],
  },
]

export type Project = {
  name: string
  kind: string
  period: string
  description: string
  link?: { label: string; href: string }
  privateNote?: string
  showcaseTitle: string
  showcase: { title: string; detail: string }[]
  contributions: string[]
  stack: string[]
}

export const projects: Project[] = [
  {
    name: 'PinePeople',
    kind: 'Enterprise multi-tenant HRMS SaaS platform',
    period: 'Feb 2026 – Present',
    description:
      'An HR management platform that companies subscribe to. Each company gets its own isolated workspace for its people, attendance, leave, payroll, performance and assets.',
    link: { label: 'Visit PinePeople', href: 'https://pinepeople.com' },
    showcaseTitle: 'Modules I built',
    showcase: [
      { title: 'Employees', detail: 'Employee management' },
      { title: 'Attendance', detail: 'Attendance management' },
      { title: 'Leave', detail: 'Policies, balances, approvals, holiday calendars' },
      { title: 'Payroll', detail: 'Payroll management' },
      { title: 'Performance', detail: 'Goals, competencies, weighted ratings' },
      { title: 'Assets', detail: 'Asset management' },
    ],
    contributions: [
      'Tenant-isolated authentication and RBAC with Spring Security and JWT, including permissions and custom roles.',
      'Razorpay recurring payments for subscriptions with dynamic monthly billing, and idempotent webhooks that prevent duplicate processing.',
      'Redis (Valkey) caching to reduce database calls.',
      'Invoice generation with GST breakdowns, tenant-wise financial reporting and reconciliation.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React', 'TypeScript', 'MySQL', 'Redis (Valkey)', 'Razorpay', 'Docker'],
  },
  {
    name: 'Ziska',
    kind: 'E-commerce greeting card platform',
    period: 'Mar 2025 – Jan 2026',
    description:
      'Lets shoppers attach a personalised greeting card to their order at checkout. Publishers upload card templates, which come together in one catalogue for partner retailers.',
    privateNote: 'Client project, not public yet',
    showcaseTitle: 'Who uses it',
    showcase: [
      { title: 'Shoppers', detail: 'Customise and attach cards' },
      { title: 'Publishers', detail: 'Upload card templates' },
      { title: 'Retailers', detail: 'Sell from one catalogue' },
      { title: 'Admins', detail: 'Manage the platform' },
    ],
    contributions: [
      '"Attach a Greeting Card" checkout feature in React and Vite, with a template-driven customisation UI for many occasions.',
      'JWT authentication for end users, publishers and retailers, and REST APIs for the catalogue, customisation and linking cards to orders.',
      'AWS S3 to store and serve customised card images, and AWS SES for automatic order-confirmation emails.',
      'Multi-tenant catalogue architecture with role-based dashboards for admins, retailers, publishers and users.',
    ],
    stack: ['React', 'Vite', 'Java', 'Spring Boot', 'MySQL', 'JWT', 'AWS S3', 'AWS SES'],
  },
]

export const experience = {
  company: 'PineBlue Software Solutions',
  role: 'Java Full Stack Developer',
  period: 'Mar 2025 – Present',
  location: 'Hyderabad, India',
  note: 'Joined as Java Full Stack Intern (Mar 2025 – May 2025), continuing as Full-Time Developer.',
  responsibilities: [
    'Develop full-stack features for multi-tenant SaaS products using Java 17+, Spring Boot, Hibernate, React, TypeScript and MySQL, with REST APIs documented in Swagger (OpenAPI).',
    'Design normalised database schemas, optimise SQL queries and indexes in MySQL, and follow a Controller–Service–Repository architecture with global exception handling and DTO validation.',
    'Write unit tests with JUnit 5, containerise applications with Docker, use Git, and work in Agile sprints with code reviews and debugging before releases.',
  ],
  tech: ['Java 17+', 'Spring Boot', 'Hibernate', 'React', 'TypeScript', 'MySQL', 'Swagger', 'JUnit 5', 'Docker', 'Git'],
  projects: [
    { name: 'PinePeople', period: 'Feb 2026 – Present' },
    { name: 'Ziska', period: 'Mar 2025 – Jan 2026' },
  ],
}

export const education = {
  degree: 'B.Tech in Electronics and Communication Engineering',
  school: 'Aditya College of Engineering and Technology',
  period: '2019 – 2023',
}
