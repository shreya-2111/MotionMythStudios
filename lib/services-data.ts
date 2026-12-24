export type ServiceIconKey =
  | "code"
  | "layers"
  | "cpu"
  | "globe"
  | "appWindow"
  | "users"
  | "building"
  | "cloud"
  | "workflow"
  | "webhook"
  | "figma"
  | "layout"
  | "palette"
  | "sparkles"
  | "megaphone"
  | "box"
  | "film"
  | "video"
  | "flame"
  | "share2";

export type CategoryVisualId =
  | "web-software"
  | "business-software"
  | "uiux-design"
  | "creative-production";

export interface ServiceRoadmapStep {
  step: string;
  title: string;
  description: string;
}

export interface StudioServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  overview: string;
  iconKey: ServiceIconKey;
  tags: string[];
  showToolOverflow?: boolean;
  showAllTags?: boolean;
  capabilities: string[];
  tools: string[];
  timeline: string;
  roadmap: ServiceRoadmapStep[];
}

export interface ServiceCategory {
  id: string;
  number: string;
  code: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  visualId: CategoryVisualId;
  visualCaption: string;
  visualMetrics: string[];
  services: StudioServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "web-software-development",
    number: "01",
    code: "DISCIPLINE 01 // ENGINEERING",
    title: "Web & Software Development",
    shortLabel: "Web & Software",
    tagline: "Modern, responsive & scalable web engineering.",
    description:
      "We build modern, mobile-friendly websites and web software that help your business grow online and work faster.",
    visualId: "web-software",
    visualCaption: "HTML5 • REACT • MERN • WEBGL",
    visualMetrics: ["Responsive UI", "Full-Stack + 3D", "Scalable APIs"],
    services: [
      {
        id: "frontend-development",
        number: "01.1",
        title: "Frontend Development",
        summary:
          "Modern, mobile-friendly website screens that look clean and work smoothly on every device.",
        overview:
          "We build clean website screens that load fast and work well on phones, tablets, and computers.",
        iconKey: "code",
        tags: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5"],
        showToolOverflow: true,
        capabilities: [
          "Clean website pages built with React.js and Next.js",
          "Mobile-friendly layouts using Tailwind CSS and Bootstrap",
          "Smooth animations and buttons with JavaScript and TypeScript",
          "Fast loading and testing across popular browsers",
        ],
        tools: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "TypeScript",
          "React.js",
          "Next.js",
          "Tailwind CSS",
          "Bootstrap",
        ],
        timeline: "Usually 1–3 weeks, depending on page count and features.",
        roadmap: [
          {
            step: "Step 01",
            title: "Plan & Design Review",
            description:
              "We check your designs, page goals, and layout needs.",
          },
          {
            step: "Step 02",
            title: "Layout & Style Setup",
            description:
              "We set up fonts, colours, and mobile-friendly grids.",
          },
          {
            step: "Step 03",
            title: "Page Development",
            description:
              "We build the screens, forms, and smooth animations.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We test on phone and desktop and make the site live.",
          },
        ],
      },
      {
        id: "full-stack-development",
        number: "01.2",
        title: "Full-Stack Development",
        summary:
          "Complete websites with clean screens, working backend features, and database setup.",
        overview:
          "We build complete websites from start to finish, connecting clean user screens with secure backend features and databases.",
        iconKey: "layers",
        tags: ["MERN Stack", "MEAN Stack", "Node.js", "Python", "Django"],
        showToolOverflow: true,
        capabilities: [
          "Complete websites using MERN and MEAN Stack",
          "Backend features with Node.js, Express.js, Python, and Django",
          "Safe data storage using MongoDB and MySQL",
          "User login, permissions, and live website setup",
        ],
        tools: [
          "MERN Stack",
          "MEAN Stack",
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Python",
          "Django",
          "MySQL",
        ],
        timeline: "Usually 3–6 weeks, depending on features and pages.",
        roadmap: [
          {
            step: "Step 01",
            title: "Project Plan",
            description:
              "We plan user accounts, pages, and database needs.",
          },
          {
            step: "Step 02",
            title: "Backend & Database",
            description:
              "We set up the database and secure server features.",
          },
          {
            step: "Step 03",
            title: "Frontend Connection",
            description:
              "We connect the website screens with the backend.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We check everything carefully and take the website live.",
          },
        ],
      },
      {
        id: "3d-website-development",
        number: "01.3",
        title: "3D Website Development",
        summary:
          "Interactive 3D websites with smooth animations and engaging visuals right in the browser.",
        overview:
          "We build interactive 3D websites using Three.js, React Three Fiber, GSAP, and custom Blender 3D models.",
        iconKey: "globe",
        tags: ["Three.js", "React Three Fiber", "WebGL", "GSAP", "Blender (3D Assets)"],
        showToolOverflow: true,
        capabilities: [
          "Interactive 3D web scenes with Three.js and React Three Fiber",
          "Custom 3D models made and prepared in Blender",
          "Smooth scroll animations with GSAP and WebGL",
          "Smooth performance on both desktop and mobile screens",
        ],
        tools: [
          "Three.js",
          "React Three Fiber",
          "WebGL",
          "JavaScript",
          "TypeScript",
          "GSAP",
          "Blender (3D Assets)",
        ],
        timeline: "Usually 2–5 weeks, depending on 3D models and scenes.",
        roadmap: [
          {
            step: "Step 01",
            title: "Concept & Plan",
            description:
              "We discuss your 3D idea, style, and website goals.",
          },
          {
            step: "Step 02",
            title: "3D Model Prep",
            description:
              "We build and optimize lightweight 3D models in Blender.",
          },
          {
            step: "Step 03",
            title: "3D Web Scene",
            description:
              "We add lighting, camera movement, and scroll animations.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We test speed across devices and publish your 3D site.",
          },
        ],
      },
      {
        id: "custom-web-application-development",
        number: "01.4",
        title: "Custom Web Application Development",
        summary:
          "Custom web apps built around your business needs, daily work, and users.",
        overview:
          "We build custom web apps tailored to how your team and customers work, making daily tasks simple and organized.",
        iconKey: "appWindow",
        tags: ["React.js", "Next.js", "Python", "Django", "REST APIs"],
        showToolOverflow: true,
        capabilities: [
          "Custom portals, dashboards, and business web apps",
          "Clean frontend with React.js and Next.js",
          "Reliable backend with Python, Django, Node.js, and REST APIs",
          "Organized MySQL and MongoDB data with user roles",
        ],
        tools: [
          "React.js",
          "Next.js",
          "JavaScript",
          "TypeScript",
          "Python",
          "Django",
          "Node.js",
          "MySQL",
          "MongoDB",
          "REST APIs",
        ],
        timeline: "Usually 3–8 weeks, depending on features and app size.",
        roadmap: [
          {
            step: "Step 01",
            title: "Understand Needs",
            description:
              "We discuss your workflow, users, and app requirements.",
          },
          {
            step: "Step 02",
            title: "Screen & Data Plan",
            description:
              "We plan simple screens and how data is stored.",
          },
          {
            step: "Step 03",
            title: "App Development",
            description:
              "We build features step by step and share progress.",
          },
          {
            step: "Step 04",
            title: "Testing & Handover",
            description:
              "We test everything and hand over the live web app.",
          },
        ],
      },
    ],
  },
  {
    id: "business-software-solutions",
    number: "02",
    code: "DISCIPLINE 02 // SYSTEMS",
    title: "Business Software Solutions",
    shortLabel: "Business Software",
    tagline: "Simple tools to manage your team, clients & daily work.",
    description:
      "We build simple, reliable business software—CRMs, team platforms, SaaS apps, and dashboards—to organize your daily work.",
    visualId: "business-software",
    visualCaption: "CRM • ERP • SAAS • REST & WEBHOOK APIS",
    visualMetrics: ["Role Permissions", "Live Data Sync", "Modular Architecture"],
    services: [
      {
        id: "crm-development",
        number: "02.1",
        title: "CRM Development",
        summary:
          "Custom customer systems to organize leads, track calls, and manage client follow-ups.",
        overview:
          "Stop using messy spreadsheets. We build a simple CRM tailored to how your team tracks leads, notes, and client follow-ups.",
        iconKey: "users",
        tags: ["React.js", "Django", "MySQL"],
        capabilities: [
          "Clear lead lists and deal stage tracking",
          "Client history for notes, calls, and follow-ups",
          "Team assignments and reminder alerts",
          "Simple reports and user access control",
        ],
        tools: ["React.js", "Django", "MySQL"],
        timeline: "Usually 3–6 weeks, depending on team features.",
        roadmap: [
          {
            step: "Step 01",
            title: "Sales Process Check",
            description:
              "We review how you track leads, clients, and reports.",
          },
          {
            step: "Step 02",
            title: "Data & Roles Setup",
            description:
              "We organize client records and team access permissions.",
          },
          {
            step: "Step 03",
            title: "CRM Build",
            description:
              "We build quick search filters, activity logs, and alerts.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We test your data cleanly and get your team started.",
          },
        ],
      },
      {
        id: "business-management-systems",
        number: "02.2",
        title: "Business Management Systems",
        summary:
          "Simple digital platforms to manage employees, projects, tasks, and daily office work.",
        overview:
          "We build one easy platform for your company to track employees, projects, tasks, and daily progress.",
        iconKey: "building",
        tags: ["React.js", "Python", "MySQL"],
        capabilities: [
          "Employee profiles and team role management",
          "Project milestones, tasks, and due dates",
          "Easy search, filters, and approval status",
          "Clear summary views for managers",
        ],
        tools: ["React.js", "Python", "MySQL"],
        timeline: "Usually 4–8 weeks, delivered step by step.",
        roadmap: [
          {
            step: "Step 01",
            title: "Workflow Review",
            description:
              "We understand your team steps and daily tasks.",
          },
          {
            step: "Step 02",
            title: "System Plan",
            description:
              "We plan user roles, modules, and MySQL data tables.",
          },
          {
            step: "Step 03",
            title: "Platform Build",
            description:
              "We build React.js screens and Python backend features.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We test tasks and permissions before going live.",
          },
        ],
      },
      {
        id: "saas-development",
        number: "02.3",
        title: "SaaS Development",
        summary:
          "Online software products with user accounts, dashboards, and helpful business tools.",
        overview:
          "We build online SaaS products with safe user logins, clean dashboards, and reliable backend features.",
        iconKey: "cloud",
        tags: ["React.js", "Node.js", "MongoDB"],
        capabilities: [
          "User signup, login, and account settings",
          "Clean customer dashboards and main features",
          "MongoDB data storage with Node.js APIs",
          "Fast performance ready to grow with users",
        ],
        tools: ["React.js", "Node.js", "MongoDB"],
        timeline: "Usually 4–8 weeks for the first live version.",
        roadmap: [
          {
            step: "Step 01",
            title: "Product Plan",
            description:
              "We finalize core features, user accounts, and goals.",
          },
          {
            step: "Step 02",
            title: "Login & Database",
            description:
              "We set up clean UI screens, user auth, and MongoDB.",
          },
          {
            step: "Step 03",
            title: "Dashboard & Features",
            description:
              "We build the product features and user dashboard.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We check security and speed, then launch the product.",
          },
        ],
      },
      {
        id: "admin-dashboard-development",
        number: "02.4",
        title: "Admin Dashboard Development",
        summary:
          "Easy-to-use admin panels to manage users, business data, activities, and reports.",
        overview:
          "We build clean admin dashboards where you can easily view data, manage users, check activity logs, and export reports.",
        iconKey: "layout",
        tags: ["React.js", "JavaScript", "Tailwind CSS"],
        capabilities: [
          "User and permission control panels",
          "Clean tables with quick search and filters",
          "Live stats cards and activity history",
          "Easy report downloads and mobile support",
        ],
        tools: ["React.js", "JavaScript", "Tailwind CSS"],
        timeline: "Usually 2–4 weeks, depending on dashboard pages.",
        roadmap: [
          {
            step: "Step 01",
            title: "Data & Goals Check",
            description:
              "We list the numbers, user actions, and reports you need.",
          },
          {
            step: "Step 02",
            title: "Layout Plan",
            description:
              "We organize menus, filters, and clean data tables.",
          },
          {
            step: "Step 03",
            title: "Dashboard Build",
            description:
              "We build fast screens in React.js and Tailwind CSS.",
          },
          {
            step: "Step 04",
            title: "Testing & Launch",
            description:
              "We connect live data and deliver your ready admin panel.",
          },
        ],
      },
    ],
  },
  {
    id: "ui-ux-digital-design",
    number: "03",
    code: "DISCIPLINE 03 // DESIGN SYSTEMS",
    title: "UI/UX & Digital Design",
    shortLabel: "UI/UX & Design",
    tagline: "Clean websites, mobile apps, logos & social media graphics.",
    description:
      "We design clean websites, mobile apps, logos, and social media posts that are easy to use and look great.",
    visualId: "uiux-design",
    visualCaption: "FIGMA • DESIGN SYSTEMS • BRANDING",
    visualMetrics: ["Interactive Prototypes", "Design Tokens", "Brand Guidelines"],
    services: [
      {
        id: "ui-ux-design",
        number: "03.1",
        title: "UI/UX Design",
        summary:
          "Simple, user-friendly screen designs, wireframes, and clickable previews for apps and websites.",
        overview:
          "We design clean, easy-to-use screens using wireframes, FigJam user flows, and clickable Figma previews before coding starts.",
        iconKey: "figma",
        tags: ["Figma", "FigJam", "User Flows", "Prototyping"],
        showAllTags: true,
        capabilities: [
          "Simple user flow charts in FigJam",
          "Clean page wireframes and clear layouts",
          "Clickable preview prototypes in Figma",
          "Reusable UI components ready for developers",
        ],
        tools: ["Figma", "FigJam", "User Flows", "Prototyping"],
        timeline: "Usually 1–3 weeks, depending on screen count.",
        roadmap: [
          {
            step: "Step 01",
            title: "User Flow & Goals",
            description:
              "We understand your users and map simple screen steps.",
          },
          {
            step: "Step 02",
            title: "Wireframes",
            description:
              "We plan clean layouts and easy navigation.",
          },
          {
            step: "Step 03",
            title: "UI Screen Design",
            description:
              "We add brand colours, fonts, and Figma components.",
          },
          {
            step: "Step 04",
            title: "Prototype & Handoff",
            description:
              "We share clickable previews and organized Figma files.",
          },
        ],
      },
      {
        id: "website-app-design",
        number: "03.2",
        title: "Website & App Design",
        summary:
          "Modern website layouts, landing pages, and mobile app screens made for easy use.",
        overview:
          "We design attractive websites, landing pages, and mobile app screens in Figma that look clean on every screen size.",
        iconKey: "layout",
        tags: ["Figma", "Responsive Grids", "Auto Layout", "Wireframing"],
        showAllTags: true,
        capabilities: [
          "Modern business websites and landing pages",
          "Clean mobile app screens for iOS and Android",
          "Responsive Figma grids and Auto Layout",
          "Clear buttons, spacing, and readable text",
        ],
        tools: ["Figma", "Responsive Grids", "Auto Layout", "Wireframing"],
        timeline: "Usually 1–3 weeks, depending on pages and screens.",
        roadmap: [
          {
            step: "Step 01",
            title: "Style & Goals",
            description:
              "We review your brand look and website or app goals.",
          },
          {
            step: "Step 02",
            title: "Wireframes",
            description:
              "We plan page structure and mobile screen layouts.",
          },
          {
            step: "Step 03",
            title: "Visual Design",
            description:
              "We create clean screens using Figma Auto Layout.",
          },
          {
            step: "Step 04",
            title: "Final Files Delivery",
            description:
              "We deliver organized Figma files ready to build.",
          },
        ],
      },
      {
        id: "graphic-brand-design",
        number: "03.3",
        title: "Graphic & Brand Design",
        summary:
          "Unique logos, brand colours, fonts, posters, and marketing designs that help your business stand out.",
        overview:
          "We create memorable logos, brand colours, and marketing graphics so your business looks clean and consistent everywhere.",
        iconKey: "palette",
        tags: ["Adobe Photoshop", "Illustrator", "Canva", "Brand Identity"],
        showAllTags: true,
        capabilities: [
          "Custom logo design and brand marks",
          "Brand colours, fonts, and style guide",
          "Posters, flyers, brochures, and business cards",
          "Editable files in Photoshop, Illustrator, and Canva",
        ],
        tools: ["Adobe Photoshop", "Illustrator", "Canva", "Brand Identity"],
        timeline: "Usually 1–2 weeks, depending on design items.",
        roadmap: [
          {
            step: "Step 01",
            title: "Brand Talk",
            description:
              "We learn about your brand, audience, and style needs.",
          },
          {
            step: "Step 02",
            title: "Logo & Ideas",
            description:
              "We explore logo ideas, colours, and clean fonts.",
          },
          {
            step: "Step 03",
            title: "Design Creation",
            description:
              "We create logos and marketing graphics cleanly.",
          },
          {
            step: "Step 04",
            title: "Feedback & Final Files",
            description:
              "We refine based on feedback and deliver all source files.",
          },
        ],
      },
      {
        id: "social-media-design",
        number: "03.4",
        title: "Social Media Design",
        summary:
          "Eye-catching social media posts, carousels, banners, and ads for Instagram and LinkedIn.",
        overview:
          "We design clean social media posts, carousels, banners, and thumbnails that match your brand and catch attention online.",
        iconKey: "megaphone",
        tags: ["Adobe Photoshop", "Illustrator", "Canva", "Social Media Creatives"],
        showAllTags: true,
        capabilities: [
          "Instagram and LinkedIn carousel posts",
          "Promotional banners and ad creatives",
          "YouTube thumbnails and page covers",
          "Ready-to-post images and Canva templates",
        ],
        tools: ["Adobe Photoshop", "Illustrator", "Canva", "Social Media Creatives"],
        timeline: "Usually 2–5 business days, depending on post count.",
        roadmap: [
          {
            step: "Step 01",
            title: "Brand & Content Check",
            description:
              "We check your brand colours, style, and post topics.",
          },
          {
            step: "Step 02",
            title: "Layout & Style",
            description:
              "We plan clean layouts for each social platform.",
          },
          {
            step: "Step 03",
            title: "Post Designs",
            description:
              "We design posts, carousels, and promotional banners.",
          },
          {
            step: "Step 04",
            title: "Final Exports",
            description:
              "We deliver ready-to-post files and Canva templates.",
          },
        ],
      },
    ],
  },
  {
    id: "creative-production",
    number: "04",
    code: "DISCIPLINE 04 // MOTION & CGI",
    title: "Creative Production",
    shortLabel: "Creative Production",
    tagline: "3D visuals, motion graphics, video edits & visual effects.",
    description:
      "We create realistic 3D visuals, motion graphics, polished video edits, and visual effects that make your brand stand out.",
    visualId: "creative-production",
    visualCaption: "BLENDER • UNREAL • AFTER EFFECTS • PREMIERE",
    visualMetrics: ["4K CGI Renders", "Kinetic Motion", "Color & Sound"],
    services: [
      {
        id: "3d-visualisation",
        number: "04.1",
        title: "3D Visualisation",
        summary:
          "Realistic 3D models, rooms, products, lighting, and renders to bring your ideas to life.",
        overview:
          "We turn your ideas and product designs into realistic 3D images and animations so people can clearly see them before they are made.",
        iconKey: "box",
        tags: ["Blender", "Unreal Engine", "3D Modelling", "Product Rendering"],
        showAllTags: true,
        capabilities: [
          "Realistic 3D product renders",
          "Building and interior 3D visuals",
          "3D modelling, textures, and lighting",
          "3D animations and camera walkthroughs",
        ],
        tools: ["Blender", "Unreal Engine", "3D Modelling", "Product Rendering"],
        timeline: "Usually 1–3 weeks, depending on project size.",
        roadmap: [
          {
            step: "Step 01",
            title: "Understand the Project",
            description:
              "We discuss your ideas, references, and project goals.",
          },
          {
            step: "Step 02",
            title: "3D Modelling & Textures",
            description:
              "We build the 3D shape and add realistic colours and textures.",
          },
          {
            step: "Step 03",
            title: "Lighting & Camera",
            description:
              "We set up lighting, shadows, and clean camera angles.",
          },
          {
            step: "Step 04",
            title: "Final Render & Delivery",
            description:
              "We render high-quality visuals and deliver the final files.",
          },
        ],
      },
      {
        id: "motion-graphics",
        number: "04.2",
        title: "Motion Graphics",
        summary:
          "Animated text, logo animations, explainer videos, and smooth motion design.",
        overview:
          "We bring designs and text to life with smooth movement—creating logo animations, promo videos, and explainer graphics.",
        iconKey: "sparkles",
        tags: ["Adobe After Effects", "Premiere Pro", "Kinetic Typography", "2D Animation"],
        showAllTags: true,
        capabilities: [
          "Animated text and title graphics",
          "Logo animation and brand intros",
          "Promotional and explainer videos",
          "Smooth 2D motion and transitions",
        ],
        tools: ["Adobe After Effects", "Premiere Pro", "Kinetic Typography", "2D Animation"],
        timeline: "Usually 1–2 weeks, depending on video length.",
        roadmap: [
          {
            step: "Step 01",
            title: "Idea & Plan",
            description:
              "We understand your message, style, and goals.",
          },
          {
            step: "Step 02",
            title: "Design & Storyboard",
            description:
              "We plan the scenes, colours, and visual elements.",
          },
          {
            step: "Step 03",
            title: "Animation & Sound",
            description:
              "We animate the graphics and add music and sound effects.",
          },
          {
            step: "Step 04",
            title: "Final Video Delivery",
            description:
              "We review everything and deliver the final video.",
          },
        ],
      },
      {
        id: "video-editing",
        number: "04.3",
        title: "Video Editing",
        summary:
          "Clean video editing with smooth cuts, transitions, colour correction, and sound mixing.",
        overview:
          "We turn raw video clips into clean, engaging stories with smooth cuts, good pacing, balanced colours, and clear audio.",
        iconKey: "video",
        tags: ["Adobe Premiere Pro", "DaVinci Resolve", "Colour Grading", "Sound Design"],
        showAllTags: true,
        capabilities: [
          "Clean video editing and smooth cuts",
          "Brand videos, promos, and social reels",
          "Colour grading in DaVinci Resolve",
          "Music, sound effects, and audio balance",
        ],
        tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Colour Grading", "Sound Design"],
        timeline: "Usually 3–7 business days, depending on video length.",
        roadmap: [
          {
            step: "Step 01",
            title: "Footage Check",
            description:
              "We review your raw clips and pick the best shots.",
          },
          {
            step: "Step 02",
            title: "Rough Edit & Flow",
            description:
              "We arrange clips and add smooth cuts and transitions.",
          },
          {
            step: "Step 03",
            title: "Sound & Colour",
            description:
              "We improve colours in DaVinci Resolve and mix the audio.",
          },
          {
            step: "Step 04",
            title: "Final Export",
            description:
              "We review changes and send your final ready video.",
          },
        ],
      },
      {
        id: "vfx",
        number: "04.4",
        title: "VFX & Visual Effects",
        summary:
          "Green screen editing, object removal, 3D effects, and clean scene enhancements.",
        overview:
          "We add creative visual effects to your videos—from green screen work and cleanup to blending 3D elements seamlessly.",
        iconKey: "flame",
        tags: ["After Effects", "Blender", "Visual Compositing", "VFX"],
        showAllTags: true,
        capabilities: [
          "Green screen removal and new backgrounds",
          "Removing unwanted objects from scenes",
          "Adding 3D elements built in Blender",
          "Matching lighting, shadows, and colours naturally",
        ],
        tools: ["After Effects", "Blender", "Visual Compositing", "VFX"],
        timeline: "Usually 1–4 weeks, depending on shots and effects.",
        roadmap: [
          {
            step: "Step 01",
            title: "Footage Review",
            description:
              "We check your clips and plan the effects needed.",
          },
          {
            step: "Step 02",
            title: "Scene Cleanup",
            description:
              "We remove unwanted parts or key out green screen.",
          },
          {
            step: "Step 03",
            title: "Effects & Matching",
            description:
              "We add 3D elements and match shadows and colours.",
          },
          {
            step: "Step 04",
            title: "Final Delivery",
            description:
              "We combine everything and deliver your completed video.",
          },
        ],
      },
    ],
  },
];

export const ALL_SERVICES: StudioServiceItem[] = SERVICE_CATEGORIES.flatMap(
  (category) => category.services
);

export const CONTACT_SERVICE_OPTIONS: string[] = [
  ...SERVICE_CATEGORIES.map((category) => category.title),
  ...ALL_SERVICES.map((service) => service.title),
  "VFX",
  "Other",
];
