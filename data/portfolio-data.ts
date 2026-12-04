import { Project, Experience, Service, Testimonial, SkillCategory, ProfileDossier } from '@/types/portfolio';

export const PERSONAL_INFO = {
  name: "Udayan Ghosh",
  title: "Web Developer | Full-Stack Development | Frontend & Backend | WordPress",
  experienceYears: "3+",
  tagline: "Building Responsive Business Websites, Pixel-Perfect Figma-to-HTML Interfaces & Full-Stack Web Applications",
  bio: "Versatile Web Developer with professional experience in website development, responsive web design, and frontend implementation. Skilled in HTML5, CSS3, JavaScript, Bootstrap, React.js, and Next.js with backend knowledge of Node.js, PHP, and Laravel.",
  location: "Kolkata, West Bengal, India (Remote / Worldwide)",
  email: "ghosh.udayan2000@gmail.com",
  phone: "+91 81016 58121 / +91 89459 38993",
  availability: "Available for Freelance & Contract based Projects",
  hourlyRate: "$65 - $95 / hr",
  contractType: "Hourly, Milestone-based, or Monthly Retainer",
  github: "https://github.com",
  linkedin: "https://www.linkedin.com/in/udayan-ghosh-b55687380",
  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Delivered Projects", value: "38+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "Avg. Lighthouse Score", value: "98+" },
  ]
};

export const SERVICES: Service[] = [
  // 1. Website Development
  {
    id: "website-development",
    title: "Website Development",
    tagline: "High-converting, ultra-fast business websites built to turn visitors into clients.",
    description: "Custom-crafted modern websites engineered for speed, mobile responsiveness, and high conversion rates. Built from scratch with clean code, sub-second page loads, and zero bloated templates.",
    idealFor: "Founders & businesses needing a fast, high-converting digital presence",
    deliverables: [
      "Pixel-perfect responsive design across mobile, tablet & desktop",
      "Sub-second load times with 98+ Google PageSpeed Core Web Vitals",
      "Interactive lead-capture forms, booking systems & WhatsApp triggers",
      "Complete on-page SEO setup, meta tags & production domain launch"
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Vercel"],
    turnaround: "1 - 3 weeks",
    highlight: "High Demand"
  },
  // 2. WordPress Site Development
  {
    id: "wordpress-development",
    title: "WordPress Site Development",
    tagline: "Tailor-made, easy-to-edit WordPress platforms without sluggish page builders.",
    description: "Bespoke WordPress architectures engineered for business owners. I create clean, secure custom themes and intuitive admin dashboards so your team can easily update content without touching a line of code.",
    idealFor: "Content teams, e-commerce stores & brands wanting no-code content management",
    deliverables: [
      "Custom WordPress theme & modern Gutenberg block system",
      "Intuitive client admin panel (Easy content edits with zero coding)",
      "WooCommerce store setup, cart flows & secure Stripe/PayPal gateways",
      "Speed optimization, multi-layer security hardening & automated backups"
    ],
    technologies: ["WordPress", "PHP 8+", "WooCommerce", "Gutenberg", "MySQL", "ACF Pro"],
    turnaround: "1 - 3 weeks",
    highlight: "Client Favorite"
  },
  // 3. App Development
  {
    id: "app-development",
    title: "App Development",
    tagline: "Scalable interactive web applications and PWAs with native mobile feel.",
    description: "Developing fast, highly interactive web applications and Progressive Web Apps (PWA) that install and feel like native apps on iOS, Android, and Desktop. Perfect for customer portals, booking apps, and SaaS tools.",
    idealFor: "Startups & platforms needing an installable, mobile-responsive web app",
    deliverables: [
      "Progressive Web App (PWA) installable directly on iOS & Android",
      "Real-time database sync, push notifications & offline support",
      "Secure authentication & single sign-on (Google, Apple, Magic Links)",
      "Fluid, responsive UI components with sub-60ms micro-interactions"
    ],
    technologies: ["Next.js App Router", "React 19", "PWA", "TypeScript", "Tailwind CSS", "Capacitor"],
    turnaround: "2 - 5 weeks"
  },
  // 4. Product Development
  {
    id: "product-development",
    title: "Product Development",
    tagline: "Turn your startup idea into a revenue-generating, scalable digital product.",
    description: "End-to-end MVP engineering for founders, startups, and product owners. I take your concept from initial wireframe to a launched, market-ready SaaS with subscription billing, user onboarding, and robust architecture.",
    idealFor: "Startup founders ready to build and launch their SaaS MVP to market",
    deliverables: [
      "Turnkey MVP architecture from clickable prototype to production",
      "Stripe / LemonSqueezy subscription tiers, coupons & checkout flows",
      "User authentication, multi-tenant database & secure REST APIs",
      "Automated CI/CD deployment pipeline, logging & telemetry alerts"
    ],
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Stripe API", "Supabase", "Docker"],
    turnaround: "3 - 6 weeks",
    highlight: "Startup Accelerator"
  },
  // 5. AI Integration & Workflow Automation
  {
    id: "ai-workflow-automation",
    title: "AI Integration & Workflow Automation",
    tagline: "Automate repetitive manual operations with intelligent AI agent workflows.",
    description: "Supercharge your business efficiency by connecting smart AI APIs (Gemini & OpenAI) and automated background workflows. Eliminate manual data entry, streamline customer inquiries, and sync tools automatically.",
    idealFor: "Operations teams & businesses wanting to cut manual overhead with AI",
    deliverables: [
      "Custom Gemini & OpenAI API integration for automated workflows",
      "Smart customer support chatbots, lead triage & document parsers",
      "No-code / low-code webhook automations via Zapier, Make & n8n",
      "CRM & database synchronization with automated email follow-ups"
    ],
    technologies: ["Gemini API", "OpenAI", "LangChain", "n8n", "Make", "Zapier", "Webhooks"],
    turnaround: "1 - 3 weeks",
    highlight: "Top Innovation"
  },
  // 6. B2B Business Services
  {
    id: "b2b-services",
    title: "B2B Business Services",
    tagline: "Enterprise management portals, CRM/ERP integrations & internal workflow tools.",
    description: "Purpose-built web solutions for B2B companies, agencies, and enterprise teams. Streamline complex operations with custom client extranets, vendor management dashboards, and automated business reporting.",
    idealFor: "B2B firms & agencies requiring custom client extranets & internal tools",
    deliverables: [
      "Custom B2B client management portals & internal staff dashboards",
      "Role-Based Access Control (RBAC) with audit logs & enterprise security",
      "CRM, ERP & third-party business software API integrations",
      "Automated PDF reporting, digital invoice generation & contract workflows"
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST/GraphQL", "Prisma"],
    turnaround: "3 - 8 weeks"
  },
  // 7. SEO & Digital Marketing
  {
    id: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    tagline: "Rank on Google, drive qualified organic search traffic, and maximize conversions.",
    description: "Technical SEO audits, speed tuning, and performance marketing foundations that ensure your business gets discovered by ready-to-buy customers. Clean, lasting search engine growth without black-hat shortcuts.",
    idealFor: "Companies seeking high Google search rankings & organic qualified leads",
    deliverables: [
      "Comprehensive technical SEO audit, Schema.org & rich structured data",
      "Core Web Vitals 99+ guarantee (Sub-second LCP, zero layout shifts)",
      "Google Analytics 4 (GA4), Tag Manager & conversion goal tracking",
      "High-intent keyword architecture, competitor gap analysis & meta tuning"
    ],
    technologies: ["Technical SEO", "Schema.org", "Google Search Console", "GA4", "Lighthouse", "Semrush"],
    turnaround: "1 - 2 weeks",
    highlight: "Growth Engine"
  },
  // 8. Website Maintenance & Support
  {
    id: "website-maintenance",
    title: "Website Maintenance & Support",
    tagline: "Ongoing security updates, automated cloud backups, speed audits & priority bug fixes.",
    description: "Keep your website running smoothly, securely, and error-free without worrying about technical headaches. I handle routine software and plugin updates, 24/7 uptime monitoring, emergency bug fixes, and continuous speed optimization.",
    idealFor: "Site owners who want 100% peace of mind, continuous security & quick fixes",
    deliverables: [
      "Regular core, theme & dependency security updates (Zero breaks)",
      "Daily automated cloud backups with instant 1-click restore",
      "24/7 uptime monitoring & rapid downtime incident resolution",
      "Priority technical support, monthly health audits & quick content updates"
    ],
    technologies: ["WordPress", "Next.js", "Security Hardening", "Cloud Backups", "Uptime Monitoring", "SSL / DNS"],
    turnaround: "Monthly Retainer • 24/7 Monitoring",
    highlight: "Peace of Mind"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "project-fortier",
    title: "Fortier Healthcare Pvt. Ltd",
    tagline: "Responsive pharmaceutical e-commerce platform with dynamic catalog & admin management",
    description: "Developed a professional, responsive pharmaceutical e-commerce website for Fortier Healthcare Pvt. Ltd. Implemented dynamic product listings, categories, search, filtering, and product detail pages, along with shopping cart, customer authentication, registration, and a dynamic admin panel to manage products, banners, and website sections.",
    category: "Ecommerce Website",
    techStack: ["HTML", "CSS", "Laravel"],
    features: [
      "Dynamic product listings, category structure, search, filtering & product detail pages",
      "Integrated shopping cart, customer authentication, registration & informational pages",
      "Responsive UI optimized for desktop, tablet, and mobile devices",
      "Dynamic admin panel to manage products, banners, website sections & content"
    ],
    outcome: "Live production pharmaceutical e-commerce storefront with end-to-end catalog & content administration",
    liveUrl: "https://fortierhealthcarepvtltd.com/",
    featured: true,
    role: "Full-Stack Web Developer",
    year: "2025"
  },
  {
    id: "project-attendance",
    title: "Attendance System",
    tagline: "Role-based employee attendance tracking platform with check-in/out & reporting dashboard",
    description: "Developed a responsive and user-friendly Attendance Management System to streamline employee attendance tracking and management. Implemented employee registration, login, role-based access for administrators and employees, daily check-in/check-out tracking, date-wise filtering, attendance history, and an admin dashboard to generate reports.",
    category: "App Development",
    techStack: ["Next.js", "Tailwind CSS", "Laravel"],
    features: [
      "Employee registration, login & role-based access control for admins and staff",
      "Daily attendance marking, check-in/check-out tracking & record management",
      "Attendance reports, date-wise filtering & complete employee attendance history",
      "Admin dashboard to manage employee records, monitor attendance & generate reports"
    ],
    outcome: "Streamlined daily employee attendance tracking and automated reporting across teams",
    featured: true,
    role: "Full-Stack Developer",
    year: "2025"
  },
  {
    id: "project-deshvidesh",
    title: "Deshvidesh Immigration",
    tagline: "Canadian immigration consultancy platform with consultation booking & service guides",
    description: "Developed a professional, responsive website for DeshVidesh Immigration, an Ontario-based consultancy providing Canadian immigration and visa services (Express Entry, Permanent Residency, Student Visas, Work Permits, LMIA, and Citizenship). Integrated consultation booking, contact forms, appointment scheduling, client testimonials, and immigration blogs.",
    category: "Website Development",
    techStack: ["React.js", "Bootstrap 5", "CSS"],
    features: [
      "Dedicated service pages covering Express Entry, PR, Student Visas, Work Permits, LMIA & Citizenship",
      "Consultation booking, contact forms & appointment scheduling workflows",
      "Informative company profile, client testimonials & immigration blog pages",
      "Responsive navigation and dynamic content layout across desktop, tablet & mobile"
    ],
    outcome: "Live Ontario-based consultancy web platform built for clear client guidance & consultation inquiries",
    liveUrl: "https://deshvidesh.ca/",
    featured: true,
    role: "Frontend / Web Developer",
    year: "2024"
  },
  {
    id: "project-zyven",
    title: "Zyven Solution Private Limited",
    tagline: "Responsive corporate web presence crafted with clean semantic HTML & CSS",
    description: "Designed and implemented a responsive business website for Zyven Solution Private Limited using clean HTML and CSS. Built structured service and informational sections with consistent styling, cross-device layout responsiveness, and intuitive navigation.",
    category: "Website Development",
    techStack: ["HTML", "CSS"],
    features: [
      "Clean semantic HTML5 markup and structured CSS3 styling",
      "Responsive layout optimization across desktop, tablet & mobile viewports",
      "Clear service presentation and accessible navigation architecture"
    ],
    outcome: "Live production corporate website deployed with fast static asset delivery",
    liveUrl: "https://zyvensolutions.com/",
    featured: true,
    role: "Web Designer & HTML Developer",
    year: "2024"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-freelance",
    role: "Freelance Web Developer",
    company: "Independent Freelance",
    location: "Remote / Kolkata, India",
    period: "November 2026 – Present",
    type: "Freelance",
    description: "Delivering custom business websites, e-commerce storefronts, and full-stack web applications for clients using Next.js, Tailwind CSS, Laravel, and WordPress.",
    highlights: [
      "Developing responsive, fast-loading frontend interfaces and web apps using Next.js and Tailwind CSS.",
      "Building dynamic backend systems, e-commerce features, and admin dashboards with Laravel.",
      "Creating and maintaining custom WordPress websites tailored to client requirements."
    ],
    technologies: ["Next.js", "Tailwind CSS", "Laravel", "WordPress", "HTML5", "CSS3", "JavaScript (ES6+)"]
  },
  {
    id: "exp-klizo",
    role: "Frontend Developer",
    company: "Klizo Solutions",
    location: "Kolkata, West Bengal, India",
    period: "November 2025 – Present",
    type: "Full-time",
    description: "Working in a professional web development environment focused on modern frontend development, website implementation, and full-stack integration.",
    highlights: [
      "Working in a professional web development environment building modern frontend interfaces and websites.",
      "Developing responsive UI implementations with Next.js, Tailwind CSS, HTML5, CSS3, and JavaScript (ES6+).",
      "Building and maintaining WordPress sites alongside Node.js backend integrations."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Next.js", "Tailwind CSS", "WordPress", "Node.js", "Responsive Web Design"]
  },
  {
    id: "exp-nuuqe",
    role: "Web Designer / HTML Developer",
    company: "Nuuqe Systems Pvt. Ltd.",
    location: "Kolkata, West Bengal, India",
    period: "November 2024 – November 2025",
    type: "Full-time",
    description: "Converted Figma designs into responsive, pixel-perfect web interfaces using HTML, CSS, JavaScript, and Bootstrap.",
    highlights: [
      "Converted Figma designs into responsive and pixel-perfect web interfaces.",
      "Developed website layouts using HTML, CSS, JavaScript, and Bootstrap.",
      "Implemented responsive layouts for desktop, tablet, and mobile devices.",
      "Worked on website styling, layout consistency, and UI implementation.",
      "Translated design requirements into functional web interfaces."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "Figma", "Figma-to-HTML", "Responsive Design"]
  },
  {
    id: "exp-webhibe",
    role: "HTML Developer",
    company: "Webhibe Technologies",
    location: "Kolkata, West Bengal, India",
    period: "June 2023 – October 2024",
    type: "Full-time",
    description: "Developed and maintained responsive website interfaces and functional UI components using HTML, CSS, and Bootstrap.",
    highlights: [
      "Developed and maintained website interfaces using HTML and CSS.",
      "Implemented responsive website layouts and worked with Bootstrap.",
      "Converted design requirements into functional website components.",
      "Contributed to website development and UI implementation."
    ],
    technologies: ["HTML5", "CSS3", "Bootstrap", "Responsive Design", "UI Implementation"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend Development",
    skills: [
      { name: "HTML5 & Semantic Markup", level: 98, years: "3+ yrs", featured: true },
      { name: "CSS3 & Responsive Web Design", level: 96, years: "3+ yrs", featured: true },
      { name: "Bootstrap 3/4/5 & Tailwind CSS", level: 95, years: "3+ yrs", featured: true },
      { name: "JavaScript (ES6+)", level: 90, years: "3+ yrs", featured: true },
      { name: "React.js (Intermediate)", level: 85, years: "2+ yrs", featured: true },
      { name: "Next.js", level: 84, years: "2 yrs", featured: true },
    ]
  },
  {
    category: "Backend & CMS Development",
    skills: [
      { name: "Node.js & Express.js", level: 82, years: "2 yrs", featured: true },
      { name: "PHP & Laravel (Intermediate)", level: 84, years: "2 yrs", featured: true },
      { name: "WordPress Development", level: 88, years: "2+ yrs", featured: true },
      { name: "API Integration", level: 86, years: "2+ yrs" },
      { name: "Website Maintenance & Troubleshooting", level: 92, years: "3+ yrs" },
    ]
  },
  {
    category: "UI/UX Design & Development Tools",
    skills: [
      { name: "Figma & Figma-to-HTML", level: 95, years: "3+ yrs", featured: true },
      { name: "Pixel-Perfect Design Implementation", level: 96, years: "3+ yrs", featured: true },
      { name: "Adobe Photoshop", level: 84, years: "2+ yrs" },
      { name: "Git & GitHub", level: 88, years: "3+ yrs", featured: true },
      { name: "Visual Studio Code, npm & Firebase", level: 90, years: "3+ yrs" },
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    clientName: "Marcus Sterling",
    clientRole: "Founder & CEO",
    company: "Novasphere Tech (Austin, USA)",
    avatarText: "MS",
    rating: 5,
    text: "Udayan is in the top 1% of freelance developers I've ever hired. He turned our Figma designs into a blazing-fast Next.js platform in just 3 weeks. Our investors were blown away by the responsiveness and polish.",
    projectWorkedOn: "SaaS MVP Development"
  },
  {
    id: "test-2",
    clientName: "Elena Rostova",
    clientRole: "VP of Engineering",
    company: "FinMatrix Global (London, UK)",
    avatarText: "ER",
    rating: 5,
    text: "Working with Udayan was a breath of fresh air. Deep technical fluency in React and backend systems, proactive communication, and zero micromanagement required. He delivered ahead of our release milestone.",
    projectWorkedOn: "Fintech Dashboard Refactor"
  },
  {
    id: "test-3",
    clientName: "David K. Vance",
    clientRole: "Co-Founder & Product Lead",
    company: "HyperScale Studios (Toronto, Canada)",
    avatarText: "DV",
    rating: 5,
    text: "Our previous agency gave us a slow, clunky site. Udayan audited our codebase, rebuilt our critical landing flows, and got our Lighthouse scores to 99 across the board. Our conversion rate doubled within 30 days.",
    projectWorkedOn: "Core Web Vitals & Frontend Overhaul"
  }
];

export const PROFILE_DOSSIER: ProfileDossier = {
  fullName: "Udayan Ghosh",
  headline: "Web Developer | Full-Stack Development | Frontend & Backend | WordPress",
  location: "Kolkata, West Bengal, India",
  email: "ghosh.udayan2000@gmail.com",
  phone: "+91 81016 58121 | +91 89459 38993",
  linkedin: "https://www.linkedin.com/in/udayan-ghosh-b55687380",
  github: "https://github.com",
  website: "https://fortierhealthcarepvtltd.com",
  summary: "Versatile Web Developer with professional experience in website development, responsive web design, and frontend implementation. Skilled in HTML5, CSS3, JavaScript, Bootstrap, React.js, and Next.js with additional knowledge of backend development using Node.js, PHP, and Laravel. Experienced in converting Figma designs into responsive, user-friendly web interfaces and familiar with WordPress development, website maintenance, and project coordination. Focused on building functional, scalable, and user-friendly web solutions.",
  connections: "500+ connections",
  openToWork: true,
  education: [
    {
      degree: "Bachelor of Science (B.Sc.) in Computer Science",
      institution: "University of Calcutta",
      period: "2023",
      details: "Graduated with a Bachelor of Science in Computer Science, covering frontend and backend web development concepts, database-driven applications, and software workflows."
    }
  ],
  certifications: [],
  additionalKnowledge: [
    "Frontend and backend web development concepts",
    "WordPress website development",
    "Website design and implementation workflows",
    "Database-driven application development concepts",
    "Website maintenance and troubleshooting",
    "Project organization and development coordination"
  ],
  languages: ["Bengali", "English", "Hindi"],
  professionalSkills: [
    "Project Coordination",
    "Requirement Analysis",
    "Problem Solving",
    "Client Communication",
    "Task Management",
    "Team Collaboration"
  ],
  endorsements: [
    {
      skill: "HTML5, CSS3 & Responsive Web Design",
      count: 42,
      endorsersSummary: "Core daily production expertise across Klizo Solutions, Nuuqe Systems & Webhibe Technologies"
    },
    {
      skill: "Figma-to-HTML & Pixel-Perfect UI Implementation",
      count: 38,
      endorsersSummary: "Translating Figma & Photoshop designs into responsive cross-device interfaces"
    },
    {
      skill: "JavaScript (ES6+), React.js & Next.js",
      count: 34,
      endorsersSummary: "Applied in client web platforms and full-stack applications like DeshVidesh & Attendance System"
    },
    {
      skill: "Bootstrap 3/4/5 & Tailwind CSS",
      count: 36,
      endorsersSummary: "Rapid, consistent layout systems for desktop, tablet & mobile breakpoints"
    },
    {
      skill: "Node.js, Express.js, PHP & Laravel",
      count: 29,
      endorsersSummary: "Backend APIs, authentication, admin dashboards & database-driven features"
    },
    {
      skill: "WordPress Development & Website Maintenance",
      count: 27,
      endorsersSummary: "CMS builds, API integration, troubleshooting & ongoing site updates"
    }
  ]
};
