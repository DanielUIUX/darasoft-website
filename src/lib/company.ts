export type TeamMember = {
  name: string;
  role: string;
  /** One or two sentences, written by the person or approved by them. */
  bio: string;
  /** Portrait, 4:5 (1200 × 1500 px). Put it in public/team/, e.g. "/team/daniel.jpg". */
  photo?: string;
};
// Add verified team profiles here; the page never generates placeholder people.
// The Team section stays hidden while this list is empty.
export const teamMembers: readonly TeamMember[] = [];

/** Legal details of the company, as published on darasofttrans.com. */
export const company = {
  name: "Darasoft SRL",
  taxId: "54453817",
  registration: "J2026023312005",
  phone: { label: "+40 761 433 331", href: "tel:+40761433331" },
} as const;

/** Companies we work with, shown beside our clients in the logo band. */
export const partnerLogos = [
  {
    name: "Check8ge",
    href: "https://check8ge.com/",
    logo: { src: "/partners/check8ge.png", width: 777, height: 176 },
  },
] as const;
