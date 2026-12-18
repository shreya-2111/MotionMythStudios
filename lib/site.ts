export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  title: string;
  description: string;
  url: string;
  isConfiguredDomain: boolean;
  businessType: string;
  location: {
    city: string;
    state: string;
    country: string;
    formatted: string;
    geo: {
      latitude: number;
      longitude: number;
    };
  };
  founders: TeamMember[];
  contact: {
    email: string;
    phones: string[];
    instagram: string;
    linkedin: string;
  };
  services: ServiceItem[];
}

function resolveSiteUrl(): { url: string; isConfiguredDomain: boolean } {
  const candidates: Array<{ value?: string; isExplicit: boolean }> = [
    { value: process.env.NEXT_PUBLIC_SITE_URL, isExplicit: true },
    {
      value: process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : undefined,
      isExplicit: true,
    },
  ];

  for (const candidate of candidates) {
    if (!candidate.value) continue;
    try {
      const normalizedInput = /^https?:\/\//i.test(candidate.value.trim())
        ? candidate.value.trim()
        : `https://${candidate.value.trim()}`;
      const parsed = new URL(normalizedInput);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return { url: parsed.origin, isConfiguredDomain: candidate.isExplicit };
      }
    } catch {
      // Ignore malformed candidate and fall through to next safe value
    }
  }

  return { url: "http://localhost:3000", isConfiguredDomain: false };
}

const resolvedSite = resolveSiteUrl();

export const siteConfig: SiteConfig = {
  name: "MotionMyth Studios",
  tagline: "Where Creativity Never Sleeps.",
  title: "MotionMyth Studios | Creative Visual & Motion Studio in Ahmedabad",
  description:
    "MotionMyth Studios is a creative visual studio in Ahmedabad specializing in 3D visualisation, motion graphics, video editing, VFX, social content, and design.",
  url: resolvedSite.url,
  isConfiguredDomain: resolvedSite.isConfiguredDomain,
  businessType: "Creative Visual Studio",
  location: {
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    formatted: "Ahmedabad, Gujarat, India",
    geo: {
      latitude: 23.0225,
      longitude: 72.5714,
    },
  },
  founders: [
    {
      name: "Rahul Sharma",
      role: "Founder & CEO",
    },
    {
      name: "Sumit Tirmare",
      role: "Co-Founder & CTO",
    },
  ],
  contact: {
    email: "motionmythstudios6@gmail.com",
    phones: ["9725874339", "9428885411"],
    instagram: "https://www.instagram.com/motion_myth/",
    linkedin: "https://www.linkedin.com/company/motionmyth-studios/",
  },
  services: [
    {
      id: "3d-visualisation",
      title: "3D Visualisation",
      description:
        "Transform concepts into immersive 3D experiences through detailed modelling, environments, lighting and rendering.",
      iconName: "Box",
    },
    {
      id: "motion-graphics",
      title: "Motion Graphics",
      description:
        "Bring ideas to life through engaging animation, typography, transitions and dynamic visual storytelling.",
      iconName: "Sparkles",
    },
    {
      id: "video-editing",
      title: "Video Editing",
      description:
        "Turn raw footage into polished stories through professional editing, pacing, transitions, sound and visual treatment.",
      iconName: "Film",
    },
    {
      id: "vfx",
      title: "VFX",
      description:
        "Create visual experiences beyond reality through compositing, effects and cinematic visual enhancements.",
      iconName: "Flame",
    },
    {
      id: "social-media-content",
      title: "Social Media Content",
      description:
        "Create engaging visual content designed for modern social platforms and digital audiences.",
      iconName: "Share2",
    },
    {
      id: "graphic-design",
      title: "Graphic Design",
      description:
        "Create thoughtful visual communication through digital graphics, promotional creatives and brand-focused design.",
      iconName: "Palette",
    },
  ],
};

