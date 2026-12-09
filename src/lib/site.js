// Central site configuration: navigation, footer, contact details and copy that
// is shared across pages. Every destination here is an existing route.

export const SITE = {
  name: "Team Automatons",
  tagline: "Rising to the challenge raised by dreams.",
  url: "https://teamautomatons.in",
  email: "automatons.robotics@gmail.com",
  phone: "+91 9561014589",
  phoneHref: "tel:+919561014589",
  address: "Innovation Centre, Sector No. 26, Nigdi, Pune, Maharashtra 411044",
  github: "https://github.com/TeamAutomatonsPCCOE/team-automatons-website",
  rulebook: "https://roverchallenge.org/wp-content/uploads/2025/10/IRC-2026-Rulebook.pdf",
};

export const NAV_PRIMARY = [
  { label: "Robocon", href: "/robocon", note: "ABU Robocon" },
  { label: "IRC", href: "/irc", note: "International Rover Challenge" },
  { label: "Achievement", href: "/achievement", note: "Legacy archive" },
  { label: "Gallery", href: "/gallery", note: "Photographs & robots" },
  { label: "Our Team", href: "/team", note: "People by year" },
];

export const NAV_SECONDARY = [{ label: "Sponsors", href: "/sponsors", note: "Partners by tier" }];

export const NAV_ACTIVITIES = {
  label: "Activities",
  items: [
    {
      label: "Workshops & Exhibitions",
      href: "/activities/workshops",
      note: "Exhibitions and workshops",
    },
    {
      label: "Recruitment",
      href: "/activities/recruitment",
      note: "Aptitude test to selection",
    },
  ],
};

export const CONTACT_LINK = { label: "Contact Us", href: "/contact" };

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/team_automatons/" },
  { label: "Facebook", href: "https://www.facebook.com/teamautomatons" },
  { label: "YouTube", href: "https://www.youtube.com/c/TeamAutomatonsPCCOE" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/team-automatons/posts/?feedView=all",
  },
];

export const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Robocon", href: "/robocon" },
      { label: "IRC", href: "/irc" },
      { label: "Achievement", href: "/achievement" },
      { label: "Gallery", href: "/gallery" },
      { label: "Our Team", href: "/team" },
    ],
  },
  {
    title: "Activities",
    links: [
      { label: "Workshops & Exhibitions", href: "/activities/workshops" },
      { label: "Recruitment", href: "/activities/recruitment" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/#identity" },
      { label: "Sponsors", href: "/sponsors" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export const VISION =
  "To become a team that builds robots with capabilities of solving problems of our society and thus creating a better tomorrow.";

export const MISSION =
  "To make India a Global representative in the field of robotics by working relentlessly as a team and taking every effort that counts in making this aim come true.";

export const WHAT_WE_DO =
  "We are Team Automatons, the robotics research and development team of Pimpri Chinchwad College of Engineering, Pune, India. Our team is run by undergraduate students coming from different disciplines of Engineering. Our team participates in International Robotics Competition ABU ROBOCON and International Rover Challenge (IRC) annually, apart from this we conduct various workshops for students to help them explore the field of robotics.";

export function isActivePath(pathname, href) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
