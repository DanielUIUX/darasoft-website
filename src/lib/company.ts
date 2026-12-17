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
