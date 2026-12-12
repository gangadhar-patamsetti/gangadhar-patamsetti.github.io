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
  // Profile photo: put the image in public/ and set its path here, e.g. '/profile.webp'.
  // While this is empty, the hero card shows your initials instead.
  photo: '',
}

// Hero card: the work I delivered, in short. Taken from the resume.
export const delivered = [
  { title: 'Multi-tenant sign-in and roles', detail: 'Spring Security, JWT, custom roles and permissions', project: 'PinePeople' },
  { title: 'Six HRMS modules', detail: 'Employee, attendance, leave, payroll, performance, assets', project: 'PinePeople' },
  { title: 'Subscription billing', detail: 'Razorpay recurring payments with idempotent webhooks', project: 'PinePeople' },
  { title: 'Caching and GST invoicing', detail: 'Redis (Valkey) caching, GST invoices and reports', project: 'PinePeople' },
  { title: 'Greeting card checkout', detail: 'React card editor, AWS S3 images, SES emails', project: 'Ziska' },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

// Short, checkable facts shown right under the hero. No made-up numbers.
export const highlights = [
  { label: 'Experience', value: 'Since March 2025', detail: 'Java full stack developer at PineBlue Software Solutions' },
  { label: 'Products', value: 'PinePeople and Ziska', detail: 'A live multi-tenant HRMS and an e-commerce card platform' },
  { label: 'Core stack', value: 'Java, Spring Boot, React', detail: 'TypeScript, MySQL, Redis, AWS S3 and SES, Docker' },
  { label: 'Strengths', value: 'Secure SaaS backends', detail: 'Multi-tenancy, JWT and RBAC, idempotent payments' },
]

export const about = {
  journey:
    'I joined PineBlue Software Solutions as a Java full stack intern in March 2025 and continued as a full-time developer. I build multi-tenant SaaS products end to end, from MySQL schemas and Spring Boot APIs to React and TypeScript screens.',
  focus: [
    { title: 'Backend architecture and REST APIs', detail: 'Layered Spring Boot services with DTO validation and global exception handling.' },
    { title: 'Database design and caching', detail: 'Normalised MySQL schemas, tuned queries and indexes, Redis (Valkey).' },
    { title: 'Security and payments', detail: 'JWT, role-based access, tenant isolation and Razorpay webhooks.' },
    { title: 'Scalable, maintainable code', detail: 'Clean structure, unit tests with JUnit 5 and Docker-based delivery.' },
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
      'A live HRMS that companies subscribe to, with an isolated workspace for each company.',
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
      'Tenant-isolated sign-in and RBAC with Spring Security and JWT, including custom roles',
      'Razorpay recurring subscriptions with dynamic monthly billing and idempotent webhooks',
      'Redis (Valkey) caching to reduce database calls',
      'GST invoices, tenant-wise financial reports and reconciliation',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React', 'TypeScript', 'MySQL', 'Redis (Valkey)', 'Razorpay', 'Docker'],
  },
  {
    name: 'Ziska',
    kind: 'E-commerce greeting card platform',
    period: 'Mar 2025 – Jan 2026',
    description:
      'Shoppers attach a personalised greeting card to their order at checkout. Publishers’ templates feed one catalogue for partner retailers.',
    privateNote: 'Client project, not public yet',
    showcaseTitle: 'Who uses it',
    showcase: [
      { title: 'Shoppers', detail: 'Customise and attach cards' },
      { title: 'Publishers', detail: 'Upload card templates' },
      { title: 'Retailers', detail: 'Sell from one catalogue' },
      { title: 'Admins', detail: 'Manage the platform' },
    ],
    contributions: [
      '“Attach a Greeting Card” checkout with a template-driven card editor in React and Vite',
      'JWT sign-in for end users, publishers and retailers, with REST APIs for catalogue and orders',
      'Card images on AWS S3 and order-confirmation emails through AWS SES',
      'Multi-tenant catalogue with role-based dashboards for every user type',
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
  internship: { title: 'Java Full Stack Intern', period: 'Mar 2025 – May 2025', detail: 'Internship at PineBlue Software Solutions, followed by the full-time role above.' },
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
