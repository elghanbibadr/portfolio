import { getPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
}

export function Projects({ range, exclude }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;
 const displayedProjects2 = [

{
  slug: "Askora",
  metadata: {
    title: "Askora AI",
    summary:
      "Askora is an AI-powered document assistant that lets users upload PDF documents and ask questions about their content. Built with Next.js, TypeScript, Supabase, n8n, and Gemini, it uses Retrieval-Augmented Generation (RAG), vector embeddings, and semantic search to deliver context-aware answers.",
        images: ['/images/projects/project-01/askora2.png'],

    team: [
      { avatar: "/images/avatars/badr.png" },
    ],
    link: "https://atlas-ai-rho-one.vercel.app/",
    technologies: [
      "nextjs",
      "typescript",
      "supabase",
      "n8n",
      "gemini",
      "ai",
      "rag",
      "vector-search",
      "tailwind",
      "aws"
    ],
  },
  content:
    "I built Askora, an AI-powered knowledge assistant that transforms PDF documents into searchable knowledge bases. Users can upload documents and ask natural-language questions, receiving answers grounded in the uploaded content. I implemented a Retrieval-Augmented Generation (RAG) pipeline using n8n to orchestrate document processing, text extraction, chunking, Gemini embeddings, and storage in Supabase with vector search. The application retrieves relevant document chunks based on semantic similarity and uses them as context to generate answers. I also integrated the Next.js frontend with n8n webhooks and Supabase to handle document uploads, user sessions, and chat interactions. The backend is deployed on AWS EC2 using Docker, with Caddy providing HTTPS through a custom DuckDNS subdomain."
},

 
    {
  slug: "HireBoost AI",
  metadata: {
    title: "HireBoost",
    summary: "Built an AI-powered resume analyzer that evaluates how well a resume matches a specific job description. The tool identifies missing keywords, calculates a match score, and suggests improved bullet points. Designed to help job seekers optimize their resumes and increase their chances of getting interviews.",
    images: ['/images/projects/project-01/hireboost.png'],
    team: [
      { avatar: "/images/avatars/badr.png" },
    ],
    link: "https://hireboost-one.vercel.app/",
     technologies: [
  "nextjs",
  "supabase",
  "stripe", // ✅ FIXED
  "tailwind",
],
  },
  content: "Built with Laravel 12, Livewire 3, Alpine.js, and Tailwind CSS. Features include role-based access control, file/photo management with S3 storage, campaign creation, supplier document management, idea sharing between stores and central teams, and a fully responsive mobile-first interface.",
},
  {
  slug: "MailFrog AI",
  metadata: {
    title: "MailFrog AI",
    summary: "MailFrog AI is an AI-powered SaaS that helps businesses generate personalized cold emails from lead information and context. I built the application with Next.js, Supabase, and AI integration, including authentication, user management, email generation, templates, and usage tracking.",
    images: ["/images/projects/project-01/mailfrogai2.png"],
    team: [
      { avatar: "/images/avatars/badr.png" },
    ],
    link: "https://mailfrogai.vercel.app",
    technologies: [
      "nextjs",
      "typescript",
      "supabase",
      "ai",
      "stripe",
      "tailwind",
    ],
  },
  content: "I built MailFrog AI, an AI-powered cold email generation SaaS. Users can provide lead information, company details, and additional context to generate personalized outreach emails. The platform includes Supabase authentication, user profiles, reusable email templates, AI-powered generation, and usage management."
},
 {
  slug: "CareerFinder",
  metadata: {
    title: "CareerFinder",
    summary: "CareerFinder helps job seekers automatically discover company careers pages, hiring platforms, open positions, and recruitment emails from up to 10 URLs. Built with Next.js, TypeScript, and Cheerio using web scraping, HTML parsing, and sitemap analysis.",
    images: ["/images/projects/project-01/image.png"],
    team: [
      { avatar: "/images/avatars/badr.png" },
    ],
    link: "https://carrerfinder.vercel.app/",
    technologies: [
      "nextjs",
      "typescript",
      "ai",
      "web-scraping",
      "tailwind",
      "api-integration",
    ],
  },
  content: "I built CareerFinder to simplify the process of finding job opportunities through direct company applications. Users can submit multiple company websites, and the application automatically scans their homepages, navigation links, common URL patterns, and XML sitemaps to discover careers pages. It also detects external applicant tracking systems such as Greenhouse, Lever, Workable, Ashby, BambooHR, and Recruitee. The application analyzes careers page content to identify potential open positions, extracts publicly available recruitment contact emails, and returns structured results with discovery sources and verification statuses. I also implemented URL validation, request timeouts, and DNS-based private IP protection to improve scanning security."
},

  {
  slug: "MyMiLOME",
  metadata: {
    title: "MyMiLOME",
    summary: "A full-stack store management platform built for retail franchise networks. Manage content, ideas, campaigns, suppliers, and documents — all in one centralized platform tailored for store owners and central teams.",
    images: ['/images/projects/project-01/mymilome.png'],
    team: [
      { avatar: "/images/avatars/badr.png" },
    ],
    link: "https://mymilome.developpement.io/",
     technologies: [
  "laravel",
  "php",
  "livewire", // ✅ FIXED
  "tailwind",
  "sql",
],
  },
  content: "Built with Laravel 12, Livewire 3, Alpine.js, and Tailwind CSS. Features include role-based access control, file/photo management with S3 storage, campaign creation, supplier document management, idea sharing between stores and central teams, and a fully responsive mobile-first interface.",
},
 {
    slug: "Playroom platform",
    metadata: {
      title: "Playroom platform",
      summary: "Playroom is a platform provides scalable multiplayer backend and cross-platform integrations for web-based games. Build effortlessly with zero server setup. and I was the only developper that have created all the front end with React js and tailwind css for the platform",
      images: ["/images/projects/project-01/playroom.png"],
      team: [
        { avatar: "/images/avatars/badr.png" },
      ],
      link: "https://playroom-www-v2.pages.dev/",
        technologies: [
        "react",
        "tailwind",
      ],
    },
    content: "I built a leads database SaaS with Supabase, Next.js, and Stripe integration for payments. Admins can upload leads and manage users, while customers can search, filter, and export data using credits.",
  },
  {
    slug: "Nuvia",
    metadata: {
      title: "Nüvia – AI-Powered Travel Planning Landing Page",
      summary: "Nüvia is a concept for a next-generation AI travel platform that simplifies trip planning by creating fully personalized itineraries. The current implementation is a static, multi-language landing page showcasing the platform’s vision and allowing users to join the waitlist for early access.",
      images: [
"/images/projects/project-01/nuvia1.png"       
      ],
      team: [
        { avatar: "/images/projects/project-01/nuvia1.png" }
      ],
      link: "https://www.nuvia.me/",
      technologies: [
        "nextjs",
        "tailwind",
        "i18n"
      ],
    },
    content: `
Nüvia is a concept for a next-generation AI travel platform that simplifies the way people plan trips. The current version is a static landing page with multi-language support and a waitlist form for early access.

**Key Features Highlighted:**
- AI Travel Concierge Concept: Demonstrates AI-driven personalized trip planning
- Unified Travel Platform: Visualizes integration of flights, hotels, transfers, activities, and insurance
- One-Click Booking & Smart Itinerary: Illustrates fully coordinated travel plans
- Dynamic Price Monitoring & Personalized Recommendations: Highlights AI optimization and real-time suggestions
- Waitlist Form: Captures early users’ interest for exclusive access, discounts, and testing opportunities
- Multi-Language Support: Content available in multiple languages for a global audience

    `
  },
   {
    slug: "SolarLocal",
    metadata: {
      title: "SolarLocal – Find the Best Solar Energy Deals",
      summary: "SolarLocal helps homeowners across Australia find the best solar and battery storage deals effortlessly. The platform connects users with trusted local suppliers and includes a location search using the Google Maps Geolocation API.",
      images: [
        "/images/projects/project-01/solarlocal.png",
      ],
      team: [
        { avatar: "/images/projects/project-01/solarlocal.png" }
      ],
      link: "https://www.solarlocalenergy.com/",
      technologies: [
        "nextjs",
        "tailwind",
        "recaptcha"
      ]
    },
    content: `
SolarLocal simplifies finding solar and battery deals across Australia. The platform features a **Google Maps geolocation search** to connect users with local installers quickly and efficiently.
    `
  },
   {
    slug: "LaGriffe.io",
    metadata: {
      title: "LaGriffe.io",
      summary: "LaGriffe.io is a hybrid agency that combines conversational AI (LLM) with premium creative talent. The platform evaluates each brief, assembles the ideal team, and delivers solutions through flexible subscriptions, turnkey packages, or one-shot assets. Built with a Strapi backend and integrated chatbot,",
      images: ["/images/projects/project-01/lagriffe.png"],
      team: [
        { avatar: "/images/avatars/badr.png" },
      ],
      link: "https://lagriffe.io/",
        technologies: [
        "laravel",
        "php",
        "tailwind",
        "inertia",
        "react"
      ],
    },
    content: "Designed and developed my personal portfolio using Next.js, Tailwind, and Framer Motion animations for smooth transitions.",
  },

  {
    slug: "Pursit Portal",
    metadata: {
      title: "Pursit Portal",
      summary: "Pursit Portal is a user-friendly platform designed to assist Pursit startup users in managing their subscriptions. With this portal, users can easily change their plans, reset their passwords or email addresses, and upgrade or downgrade their plans.",
      images: ["/images/projects/project-01/purist.png"],
      team: [
        { avatar: "/images/projects/project-01/purist.png" },
      ],
      link: "https://purist-olive.vercel.app/",
        technologies: [
        "nextjs",
        "supabase",
        "tailwind",
        "stripe"
      ],
    },
    content: "I developed a platform for auto dealerships using Next.js, Supabase, and Tailwind. Admins can manage dealers, upload invoices, and define buying rules. Dealers can track cars purchased and download invoices.",
  },
 
  // {
  //   slug: "Dispo Depot",
  //   metadata: {
  //     title: "Dispo Depot",
  //     summary: " powerful CRM built for real estate professionals. Analyze deals, estimate repairs and max allowable offers (MAO), and send properties to the right buyer tags — all in one streamlined platform.",
  //     images: ["/images/projects/project-01/p7.GIF", "/images/projects/trip-2.webp"],
  //     team: [
  //       { avatar: "/images/avatars/badr.png" },
  //     ],
  //     link: "https://dispo-depot.vercel.app/",
  //       technologies: [
  //       "nextjs",
  //       "supabase",
  //       "tailwind",
  //       "stripe"
  //     ],
  //   },
  //   content: "Built with Next.js, Supabase, and Google Maps API, this app allows users to create trips, calculate stay durations, and manage locations seamlessly.",
  // },
 
 
];

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects2.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
            technologies={post.metadata.technologies}

          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
        />
      ))}
    </Column>
  );
}
