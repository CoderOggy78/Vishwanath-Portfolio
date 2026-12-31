export const routes = [
  { path: '/', label: 'Home', title: 'Vishwanath Barve' },
  { path: '/projects/', label: 'Projects', title: 'Featured projects', description: 'Developer tools, scientific computing, and machine learning', tone: 'blue', agent: 'Forge' },
  { path: '/experience/', label: 'Experience', title: 'Experience', description: 'Research labs and software engineering teams', tone: 'mint', agent: 'Catalyst' },
  { path: '/competitive-programming/', label: 'Contests', title: 'Competitive programming', description: 'ICPC results, rated contests, and coaching', tone: 'gold', agent: 'Proof' },
  { path: '/community/', label: 'Community', title: 'Open source & mentorship', description: 'Student chapters, open source, and mentorship', tone: 'pink', agent: 'Relay' },
  { path: '/tech-stack/', label: 'Tech stack', title: 'Tech stack', description: 'Languages, frameworks, and infrastructure', tone: 'lavender', agent: 'Type' },
  { path: '/education/', label: 'Education', title: 'Education & credentials', description: 'Degree studies, courses, and certifications', tone: 'mint', agent: 'Check' },
  { path: '/blog/', label: 'Blog', title: 'Blog', description: 'Writing on contests, research, and building software', tone: 'gold', agent: 'Atlas' },
  { path: '/contact/', label: 'Contact', title: 'Let’s connect' },
];

const legacyPaths = {
  '#projects': '/projects/',
  '#experience': '/experience/',
  '#contests': '/competitive-programming/',
  '#leadership': '/community/',
  '#skills': '/tech-stack/',
  '#certifications': '/education/',
  '#education': '/education/',
  '#contact': '/contact/',
};

export function getCurrentRoute() {
  const { pathname, hash, search } = window.location;
  const legacyPath = pathname === '/' ? legacyPaths[hash] : undefined;
  if (legacyPath) window.history.replaceState(null, '', legacyPath + search);
  const path = legacyPath || pathname.replace(/\/*$/, '/');
  return routes.find(route => route.path === path);
}
