import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Badr",
  lastName: "Ghanbi",
  name: `Badr Ghanbi`,
  role: "Full-Stack Developer & AI Engineer",
  avatar: "/images/badrimg.jpg",
  email: "bghanbi50@gmail.com",
  location: "Africa/Casablanca", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Arabic","French"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Let’s Connect</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/elghanbibadr",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/badr-ghanbi-612a63208/",
  },
  {
    name: "Twitter",
    icon: "x",
    link: "https://www.threads.com/@once_ui",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },

];


const home: Home = {
  path: "/",
  image: "/images/avatar.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio showcasing my work as a Full-Stack Developer and AI Engineer`,
headline: <>Full-Stack Developer & AI Engineer</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">My Upwork</strong>{" "}
        <Line background="accent-alpha-medium" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Showcase
        </Text>
      </Row>
    ),
    href: "https://www.upwork.com/freelancers/~015c5fa1a95af5c54d",
  },
  subline: (
    <>
      I'm Badr, a software engineer  specializing in
      full-stack development and AI-powered applications.

      <br />
      I build scalable web applications, AI agents, and automation
      workflows, turning ideas into practical digital products.
    </>
  ),
};


const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/badr-ghanbi-yeo9b5",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
I build full-stack web applications, SaaS products, and AI-powered solutions. Working with technologies like Next.js, React, TypeScript, Python, and FastAPI, I enjoy turning complex ideas into scalable applications, intelligent AI agents, and practical automation workflows.      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Upwork",
        timeframe: "2022 - Present",
        role: "Top Rated Front-End Developer",
        achievements: [
          <>
      Built modern, responsive web applications with Next.js, React, and Tailwind CSS,Typescript ,Supabase delivering high-performing solutions for global clients.
          </>,
          <>
        Streamlined development workflows and optimized UI/UX, ensuring both scalability and exceptional user experience.
          </>,
          <>
          Achieved Top Rated status on Upwork by consistently exceeding client expectations, with projects spanning SaaS platforms, dashboards, and e-commerce.
          </>,
          <>
Completed 50+ projects with over 500 hours of development, building modern, responsive web applications using Next.js, React, Tailwind CSS, TypeScript, and Supabase, delivering high-performing solutions for clients worldwide.          </>
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
       
        ],
      },
       {
        company: "Green Phoenix Engineering",
        timeframe: "2024 - Present",
        role: "Front-End Developer",
        achievements: [
          <>
Contributing to  a powerful CRM platform for real estate professionals designed to automate and streamline wholesale workflows. Key features include:          </>,
          <>
connect With Buyers Faster: Automate property distribution by buyer tags, analyze deals, estimate repairs and Max Allowable Offers (MAO), all in one unified platform.          </>,
          <>
AI Estimator: Quickly calculate job estimates based on property dimensions, materials, and brief descriptions.          </>,
        
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
       
        ],
      },
      {
        company: "Tajriba",
        timeframe: "2023 - 2024",
        role: "Front-End developer",
        achievements: [
          <>
           Collaborating with a dynamic team to develop Ajyal Academy, a comprehensive school management system, using Next.js, TypeScript, and Strapi.
          </>,
          <>
        Developing robust admin tools for monitoring registrations, generating invoices, analyzing subscription data, and managing activities across multiple locations.
          </>,
          <>
          Streamlining school operations and enhancing user experience for all stakeholders, including parents, administrators, and staff.
          </>
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "EMSI",
        description: <>Studied software engineering and AI.</>,
      },

    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",

skills: [
  {
    title: "Frontend Development",
    description: (
      <>Building responsive, modern web interfaces and user experiences with React and Next.js.</>
    ),
    tags: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend ",
    description: (
      <>Developing full-stack applications, backend services, REST APIs, and database integrations.</>
    ),
    tags: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Supabase", icon: "supabase" },
      { name: "PHP", icon: "php" },
      { name: "Laravel", icon: "laravel" },
    ],
  },
  {
    title: "AI Engineering & Automation",
    description: (
      <>Building AI-powered applications, intelligent agents, RAG systems, and automated workflows.</>
    ),
    tags: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "n8n", icon: "n8n" },
      { name: "AI Agents", icon: "ai" },
      { name: "Google Gemini", icon: "gemini" },
      { name: "RAG", icon: "rag" },
      { name: "Vector Search", icon: "vector-search" },
    ],
  },
  {
    title: "Databases",
    description: (
      <>Designing and integrating relational, NoSQL, and vector databases for modern applications.</>
    ),
    tags: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "sql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    title: "DevOps & Cloud Infrastructure",
    description: (
      <>Containerizing applications and deploying services to cloud infrastructure using modern DevOps tools.</>
    ),
    tags: [
      { name: "Docker", icon: "docker" },
      { name: "AWS", icon: "aws" },
      { name: "Linux", icon: "linux" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
],


  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};
const contact: any = {
  path: "/contact",
  label: "Contact",
  title: `Contact – ${person.name}`,
  description: `Get in touch with ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    // {
    //   src: "/images/gallery/horizontal-1.jpg",
    //   alt: "image",
    //   orientation: "horizontal",
    // },
    // {
    //   src: "/images/gallery/vertical-4.jpg",
    //   alt: "image",
    //   orientation: "vertical",
    // },
    // {
    //   src: "/images/gallery/horizontal-3.jpg",
    //   alt: "image",
    //   orientation: "horizontal",
    // },
    // {
    //   src: "/images/gallery/vertical-1.jpg",
    //   alt: "image",
    //   orientation: "vertical",
    // },
    // {
    //   src: "/images/gallery/vertical-2.jpg",
    //   alt: "image",
    //   orientation: "vertical",
    // },
    // {
    //   src: "/images/gallery/horizontal-2.jpg",
    //   alt: "image",
    //   orientation: "horizontal",
    // },
    // {
    //   src: "/images/gallery/horizontal-4.jpg",
    //   alt: "image",
    //   orientation: "horizontal",
    // },
    // {
    //   src: "/images/gallery/vertical-3.jpg",
    //   alt: "image",
    //   orientation: "vertical",
    // },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery,contact};
