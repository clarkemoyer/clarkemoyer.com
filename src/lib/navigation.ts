// Site menu: one branch per part of Clarke's work. Shared by the header
// navigation and the homepage footer so the two never drift apart.
// `group` splits a dropdown into labelled columns (used by Education).
export type NavChild = { id: string; href: string; label: string; group?: string }
export type NavLink = {
  id: string
  label: string
  href?: string
  featured?: boolean
  children?: NavChild[]
}

// One branch per part of Clarke's work. Walk and Talk is the only paid offer,
// so it is a top-level featured link rather than a child of a dropdown.
export const navLinks: NavLink[] = [
  { id: 'walk-and-talk', href: '/walk-and-talk/', label: 'WALK AND TALK', featured: true },
  { id: 'pricing', href: '/pricing/', label: 'PRICING' },
  {
    id: 'education',
    label: 'EDUCATION',
    children: [
      {
        id: 'cert-guides',
        href: '/certification/',
        label: 'ALL PASSING GUIDES',
        group: 'CERTIFICATIONS',
      },
      {
        id: 'cert-cissp',
        href: '/clarke-moyer-cissp-certification-passing-guide/',
        label: 'CISSP PASSING GUIDE',
        group: 'CERTIFICATIONS',
      },
      {
        id: 'cert-comptia-ce',
        href: '/comptia-ce/',
        label: 'COMPTIA CONTINUING EDUCATION',
        group: 'CERTIFICATIONS',
      },
      {
        id: 'cert-professional-development',
        href: '/professional-development/',
        label: 'PROFESSIONAL DEVELOPMENT',
        group: 'CERTIFICATIONS',
      },
      {
        id: 'cert-conferences',
        href: '/industry-conferences/',
        label: 'INDUSTRY CONFERENCES',
        group: 'CERTIFICATIONS',
      },
      { id: 'edu-overview', href: '/education/', label: 'DEGREES OVERVIEW', group: 'DEGREES' },
      {
        id: 'edu-smeal',
        href: '/education/smeal-dba/',
        label: 'PENN STATE SMEAL eDBA',
        group: 'DEGREES',
      },
      { id: 'edu-wgu', href: '/education/wgu/', label: 'WGU: BS-IT & MBA', group: 'DEGREES' },
      { id: 'edu-umuc', href: '/education/umuc/', label: 'UMUC', group: 'DEGREES' },
      {
        id: 'edu-cochise',
        href: '/education/cochise-college/',
        label: 'COCHISE COLLEGE',
        group: 'DEGREES',
      },
      { id: 'edu-wgu-referral', href: '/wgu-referral/', label: 'WGU REFERRAL', group: 'DEGREES' },
    ],
  },
  { id: 'tabs', href: '/tabs/', label: 'TABS' },
  {
    id: 'charity',
    label: 'CHARITY',
    children: [
      { id: 'charity-ffc', href: '/charity/', label: 'FREE FOR CHARITY' },
      { id: 'charity-learn', href: '/learn-free-charity/', label: 'ABOUT FREE FOR CHARITY' },
    ],
  },
  {
    id: 'about',
    label: 'ABOUT',
    children: [
      { id: 'about-who-i-am', href: '/who-i-am/', label: 'WHO I AM' },
      { id: 'about-resume', href: '/resume/', label: 'RESUME' },
      { id: 'about-speaking', href: '/speaking/', label: 'SPEAKING' },
      { id: 'about-family', href: '/family/', label: 'FAMILY' },
      {
        id: 'about-psu-arl-referral',
        href: '/psu-arl-referral/',
        label: 'PSU-ARL EMPLOYEE REFERRAL',
      },
    ],
  },
  {
    id: 'fun',
    label: 'FUN',
    children: [
      { id: 'fun-books', href: '/books/', label: 'BOOKS & READING' },
      { id: 'fun-cooking', href: '/cooking/', label: 'COOKING' },
      { id: 'fun-quotes', href: '/quotes/', label: 'QUOTES' },
      { id: 'fun-more', href: '/fun/', label: 'MORE FUN' },
    ],
  },
  { id: 'contact', href: '/contact/', label: 'CONTACT' },
]

// Split a branch's children into consecutive groups, keeping their order.
export function groupChildren(children: NavChild[]): { group?: string; items: NavChild[] }[] {
  const groups: { group?: string; items: NavChild[] }[] = []
  for (const child of children) {
    const last = groups[groups.length - 1]
    if (last && last.group === child.group) last.items.push(child)
    else groups.push({ group: child.group, items: [child] })
  }
  return groups
}
