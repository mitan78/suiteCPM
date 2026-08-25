export interface NavLink {
  title: string;
  path: string;
}

export const MAIN_NAVIGATION: NavLink[] = [
  {
    title: 'Home',
    path: '/',
  },
  {
    title: 'Services',
    path: '/services',
  },
  {
    title: 'Who we are',
    path: '/about',
  },
  {
    title: 'Contact',
    path: '/contact',
  },
];

export interface FooterColumn {
  heading: string;
  links: { text: string; url: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Quick Links',
    links: [
      { text: 'Home', url: '/' },
      { text: 'Services', url: '/services' },
      { text: 'Contact', url: '/contact' },
    ],
  },
  {
    heading: 'Contact Info',
    links: [
      { text: '3025 TRP Mall, Bopal, Ahmedabad, Gujarat', url: '#' },
      { text: '+91-9737277600', url: 'tel:+919737277600' },
      { text: 'Info@suitecpm.com', url: 'mailto:Info@suitecpm.com' },
    ],
  },
];
