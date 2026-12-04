const resumeContent = {
  identity: {
    name: "Denisse Suárez",
    title: "Senior Product Engineer",
    specialization: "Full-Stack · System Design · Cloud · Security",
    introduction:
      "I turn complex product and platform challenges into reliable, accessible experiences, combining hands-on engineering with automation, architecture and measurable delivery."
  },
  contact: {
    location: "Barcelona, Spain",
    links: [
      { type: "email", label: "den.sua.j@gmail.com", href: "mailto:den.sua.j@gmail.com" },
      { type: "github", label: "github.com/Dsuarezj", href: "https://github.com/Dsuarezj" },
      {
        type: "linkedin",
        label: "linkedin.com/in/denisse-suarez",
        href: "https://www.linkedin.com/in/denisse-suarez/"
      }
    ]
  },
  summary:
    "Product Engineer with over 10 years of experience across frontend and backend development, designing secure, scalable web applications that are reliable and easy to use. I lead technical decisions from proof of concept to production, choose the architecture that fits the context, and build automation without compromising quality. I use AI efficiently to amplify my skills, pick the right tools for the job, and bring in innovation where it actually pays off. I work with relational and non-relational databases, and I set the good practices and ways of working that make a team a high-performance one.",
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Java", "Kotlin", "Scala"]
    },
    {
      category: "Data",
      items: ["PostgreSQL", "DynamoDB", "SQL"]
    },
    {
      category: "Frameworks & CMS",
      items: ["React", "Astro", "Spring Boot", "Node.js", "Storyblok", "Sitecore"]
    },
    {
      category: "Architecture & cloud",
      items: [
        "System design",
        "Microservices",
        "Distributed systems",
        "Docker",
        "Kubernetes",
        "AWS",
        "Vercel",
        "CDN",
        "REST APIs",
        "Domain-driven design",
        "Application security"
      ]
    },
    {
      category: "Quality & delivery",
      items: [
        "Playwright",
        "Vitest",
        "JUnit",
        "TDD",
        "CI/CD",
        "Visual regression testing",
        "Observability",
        "Refactoring"
      ]
    }
  ],
  experience: [
    {
      role: "Product Engineer",
      company: "Porsche Digital",
      location: "Barcelona, Spain",
      startDate: "2022-08",
      endDate: "Present",
      achievements: [
        "Delivered Porsche’s Digital Journey Builder, a content platform serving 85 markets and 14 languages, while maintaining 100% live operations throughout a migration of more than 20,000 website pages from Sitecore to Storyblok.",
        "Took the subscription platform from proof of concept to production in Germany, its largest market, cutting operating time by more than 80% (Java, microservices, DynamoDB).",
        "Transformed the experience for content editors by automating and optimizing multi-market page launches, enabling them to publish without technical intervention.",
        "Helped complete the migration in 8 months versus an expected 11 months, 27% faster, by building AI-assisted migration tools, reusable automation and production-safe workflows.",
        "Achieved 99.9% migration quality and reduced migration testing from 40 hours to 2 hours through automated content and visual comparison.",
        "Optimized image-rich pages with Incremental Static Regeneration (ISR) and modern rendering techniques, reducing page delivery from seconds to milliseconds.",
        "Built an end-to-end Sitecore-to-Storyblok migration platform and TypeScript tooling covering transformation, assets, localization, publishing, validation and reporting.",
        "Delivered production Astro, React and Node.js experiences, Storyblok schemas and migration strategies, including accessible content and media modules used across global markets.",
        "Served as a security champion and contributed architecture decisions for compliant China-market delivery, secure backend integrations, CDN (content delivery network) behavior and abuse protection."
      ]
    },
    {
      role: "Senior Software Developer",
      company: "Thoughtworks",
      location: "Barcelona, Spain & Quito, Ecuador",
      startDate: "2016-08",
      endDate: "2022-07",
      achievements: [
        "Used A/B tests on a leading European automotive marketplace to improve user conversion and satisfaction, partnering across product, design and engineering.",
        "Made architecture decisions and refactored the marketplace for reuse across new markets, reducing time to market and increasing development speed by 300%.",
        "Led integration of a new authentication solution across a mobile application and dependent services for a South American airline serving more than 1 million users, contributing to a 70% reduction in negative app-store reviews. The services were built as microservices running in Docker.",
        "Built an automated testing system for an asynchronous fintech platform, reducing reported defects by 80% and increasing confidence in production releases. The platform ran as microservices in Docker and Kubernetes.",
        "Worked across React, Vue, TypeScript, Java, Kotlin and Scala, applying TDD, CI/CD, clean code, domain-driven design and evolutionary architecture, and worked with PostgreSQL in every project.",
        "Created and led Prototype.lab(), an internal program connecting available consultants with entrepreneurs and artists to validate ideas through rapid, user-centered prototypes."
      ]
    }
  ],
  entrepreneurship: {
    role: "Founder & Product Owner",
    company: "Mi Bus UIO",
    location: "Quito, Ecuador",
    startDate: "2015",
    endDate: "2016",
    achievements: [
      "Defined product strategy and led delivery of a public-transport trip-planning platform for Quito, including a prototype for collecting and displaying real-time bus data.",
      "Coordinated more than 500 community volunteers to map public bus routes using a purpose-built application.",
      "Earned first place in both the 2015 Quito App Challenge and the 2015 Innova Quito Social Innovation competition."
    ]
  },
  education: {
    qualification: "Electronics and Control Engineering",
    institution: "Escuela Politécnica Nacional",
    location: "Quito, Ecuador",
    graduationDate: "2016"
  },
  languages: [
    { language: "Spanish", proficiency: "Native" },
    { language: "English", proficiency: "Professional proficiency" }
  ]
};

export { resumeContent };
