// All the text on the site lives here, taken from the resume.
// Edit this file to update the portfolio; the components read from it.

export const profile = {
  name: 'Gangadhar Patamsetti',
  fullName: 'Patamsetti Naga Manikanta Gangadhar',
  role: 'Java Full Stack Developer',
  positioning: 'Java Full Stack Developer | Backend-Focused Engineer',
  // Hero headline; the words in `headlineAccent` get the blue-to-violet gradient
  headlineStart: 'Building ',
  headlineAccent: 'scalable backend systems',
  headlineEnd: ' & modern web applications.',
  location: 'Hyderabad, India',
  intro:
    "I'm a Java Full Stack Developer specialising in Java, Spring Boot, REST API development, database management and cloud-based application deployment. I enjoy building reliable, secure and scalable software solutions.",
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
  { title: 'Multi-tenant sign-in and roles', detail: 'Spring Security, JWT, custom roles and permissions' },
  { title: 'Six HRMS modules', detail: 'Employee, attendance, leave, payroll, performance, assets' },
  { title: 'Subscription billing', detail: 'Razorpay recurring payments with idempotent webhooks' },
  { title: 'Faster data access', detail: 'Redis (Valkey) caching to reduce database calls' },
  { title: 'GST invoicing and reports', detail: 'Invoices, tenant-wise reporting and reconciliation' },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

// Backend-focused strengths shown right under the hero. No made-up numbers.
export type HighlightIcon = 'building' | 'api' | 'lock' | 'database' | 'cloud'
export const highlights: { icon: HighlightIcon; title: string; detail: string }[] = [
  { icon: 'building', title: 'Enterprise applications', detail: 'Multi-tenant SaaS such as the PinePeople HRMS, built in Agile teams.' },
  { icon: 'api', title: 'REST API development', detail: 'Spring Boot APIs in a Controller–Service–Repository layout, documented with Swagger.' },
  { icon: 'lock', title: 'Secure authentication', detail: 'JWT, Spring Security, role-based access and tenant isolation.' },
  { icon: 'database', title: 'Database management', detail: 'Normalised MySQL schemas, query and index tuning, Redis caching.' },
  { icon: 'cloud', title: 'Cloud deployment', detail: 'AWS EC2, RDS, S3, CloudFront and Route53, with Docker, Nginx and Certbot.' },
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

export type SkillIcon = 'server' | 'database' | 'cloud' | 'layout' | 'tools'
export type SkillGroup = { group: string; icon: SkillIcon; summary: string; items: string[] }

// Order matters: Backend is first and shown largest.
export const skills: SkillGroup[] = [
  {
    group: 'Backend development',
    icon: 'server',
    summary: 'Java and Spring services, REST APIs, security and payments.',
    items: [
      'Java 17+',
      'Spring Framework',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Spring Security',
      'Hibernate',
      'JDBC',
      'MyBatis',
      'Servlets',
      'REST APIs',
      'JWT authentication',
      'RBAC',
      'Multi-tenancy',
      'Razorpay webhooks',
    ],
  },
  {
    group: 'Database and data',
    icon: 'database',
    summary: 'Schemas, queries and caching.',
    items: ['MySQL', 'SQL', 'Database design', 'Query optimisation', 'JPA / ORM', 'Redis (Valkey)'],
  },
  {
    group: 'Cloud and DevOps',
    icon: 'cloud',
    summary: 'Deployment and production infrastructure.',
    items: ['AWS EC2', 'AWS RDS', 'AWS S3', 'AWS SES', 'AWS CloudFront', 'AWS Route53', 'Docker', 'Nginx', 'Certbot'],
  },
  {
    group: 'Frontend',
    icon: 'layout',
    summary: 'Screens on top of the APIs.',
    items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    group: 'Development tools',
    icon: 'tools',
    summary: 'Build, test and collaborate.',
    items: ['Git', 'GitHub', 'Postman', 'Swagger / OpenAPI', 'IntelliJ IDEA', 'Maven', 'Gradle', 'JUnit 5', 'MySQL Workbench', 'Android Studio'],
  },
]

export type Project = {
  name: string
  kind: string
  period: string
  description: string
  link?: { label: string; href: string }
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
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate', 'MySQL', 'Redis (Valkey)', 'Razorpay', 'Docker', 'React', 'TypeScript'],
  },
]

export const experience = {
  company: 'PineBlue Software Solutions',
  role: 'Java Full Stack Developer',
  positioning: 'Java Full Stack Developer | Backend-Focused Engineer',
  // Hero headline; the words in `headlineAccent` get the blue-to-violet gradient
  headlineStart: 'Building ',
  headlineAccent: 'scalable backend systems',
  headlineEnd: ' & modern web applications.',
  period: 'Mar 2025 – Present',
  location: 'Hyderabad, India',
  note: 'Joined as Java Full Stack Intern (Mar 2025 – May 2025), continuing as Full-Time Developer.',
  internship: { title: 'Java Full Stack Intern', period: 'Mar 2025 – May 2025', detail: 'Internship at PineBlue Software Solutions, followed by the full-time role above.' },
  responsibilities: [
    'Develop full-stack features for multi-tenant SaaS products using Java 17+, Spring Boot, Hibernate, React, TypeScript and MySQL, with REST APIs documented in Swagger (OpenAPI).',
    'Design normalised database schemas, optimise SQL queries and indexes in MySQL, and follow a Controller–Service–Repository architecture with global exception handling and DTO validation.',
    'Write unit tests with JUnit 5, containerise applications with Docker, use Git, and work in Agile sprints with code reviews and debugging before releases.',
  ],
  tech: ['Java 17+', 'Spring Boot', 'Hibernate', 'MySQL', 'Swagger', 'JUnit 5', 'Docker', 'Git', 'React', 'TypeScript'],
  projects: [
    { name: 'PinePeople', period: 'Feb 2026 – Present' },
  ],
}

export const education = {
  degree: 'B.Tech in Electronics and Communication Engineering',
  school: 'Aditya College of Engineering and Technology',
  period: '2019 – 2023',
}
