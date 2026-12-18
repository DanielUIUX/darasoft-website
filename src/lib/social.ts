export type SocialNetwork =
  "linkedin" | "facebook" | "instagram" | "youtube" | "tiktok";

export type SocialLink = { network: SocialNetwork; name: string; href: string };

// Darasoft's public profiles, without tracking parameters.
export const socialLinks: readonly SocialLink[] = [
  {
    network: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/darasoftcompany/",
  },
  {
    network: "facebook",
    name: "Facebook",
    href: "https://www.facebook.com/p/Darasoft-61582243126561/",
  },
  {
    network: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/darasoftcompany/",
  },
  {
    network: "youtube",
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCDHMrKWy1mnibPgyWxrYkcg",
  },
  {
    network: "tiktok",
    name: "TikTok",
    href: "https://www.tiktok.com/@darasoft.transport",
  },
];
