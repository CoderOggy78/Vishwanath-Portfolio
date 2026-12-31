const techIcons = {
  'C++': 'cplusplus', C: 'c', Python: 'python', Java: 'java', JavaScript: 'javascript',
  TypeScript: 'typescript', Kotlin: 'kotlin', Swift: 'swift', Go: 'go', Rust: 'rust',
  Bash: 'bash', Ruby: 'ruby', MATLAB: 'matlab',
  PyTorch: 'pytorch', TensorFlow: 'tensorflow', OpenCV: 'opencv', 'scikit-learn': 'scikitlearn',
  NumPy: 'numpy', pandas: 'pandas', SciPy: 'scipy', Jupyter: 'jupyter',
  React: 'react', 'Next.js': 'nextjs', 'Tailwind CSS': 'tailwindcss',
  'Node.js': 'nodejs', Express: 'express', FastAPI: 'fastapi', Django: 'django', Flask: 'flask',
  PostgreSQL: 'postgresql', MySQL: 'mysql', MongoDB: 'mongodb', Redis: 'redis', Firebase: 'firebase',
  AWS: 'amazonwebservices', 'Google Cloud': 'googlecloud', Docker: 'docker',
  Kubernetes: 'kubernetes', Git: 'git', 'GitHub Actions': 'githubactions', Linux: 'linux',
};

const communityIcons = {
  OSCode: 'oscode-logo.jpg',
  'AWS Student Builders Group · IIT Jodhpur': 'aws-sbg-iitj-logo.png',
  'Swift Coding Club · IIT Jodhpur': 'swift-iitj-logo.png',
  'Kotlin User Group Pune': 'kug-pune.jpeg',
  'Google for Education': 'google-for-education-logo.png',
  'ICPC AsiaWest Amritapuri': 'icpc-logo.png',
};

export function techLogo(name) {
  return techIcons[name] && '/logos/tech/' + techIcons[name] + '.svg';
}

export function communityLogo(name) {
  return communityIcons[name] && '/logos/community/' + communityIcons[name];
}

const organizationIcons = {
  'IIT Jodhpur': 'iit-jodhpur.jpg',
  'Yashwantrao Chavan Maharashtra Open University': 'ycmou.jpg',
  'Pimpri Chinchwad University': 'pimpri-chinchwad.webp',
  'University of Oxford': 'oxford.svg',
  'IIT Gandhinagar · C4 Lab': 'iit-gandhinagar.svg',
  'IIT Ropar · VLED Lab': 'iit-ropar.png',
  'IIT Roorkee': 'iit-roorkee.png',
  'NASA AI/ML Analysis Working Group': 'nasa.png',
  'IIT (BHU) Varanasi': 'iit-bhu.png',
  'IIIT Pune': 'iiit-pune.png',
  'Pune Institute of Computer Technology': 'pict.png',
  'National Student Research Institution': 'nsri.png',
  'Vicharanashala · Lab for Education Design': 'vicharanashala.svg',
  'India Space Week': 'india-space-week.png',
  'Agnirva Space Community': 'agnirva.png',
  'International Journal of Innovative Research in Technology': 'ijirt.png',
  Dreamians: 'dreamians.jpg',
  Outlier: 'outlier.svg',
  StudyMart: 'studymart.png',
  'FlyRank AI': 'flyrank.svg',
  Grabit: 'grabit.jpg',
  Midnight: 'midnight.svg',
};

export function organizationLogo(name) {
  const file = organizationIcons[name];
  return file ? '/logos/organizations/' + file : communityLogo(name);
}

const contestIcons = {
  'Huawei UCSOC 2026': 'huawei',
  '빼빼로컵 2026': 'doj',
  Codeforces: 'codeforces',
  CodeChef: 'codechef',
  HackerRank: 'hackerrank',
};

export function contestLogo(name) {
  if (name.startsWith('ICPC ')) return communityLogo('ICPC AsiaWest Amritapuri');
  const file = contestIcons[name];
  return file && '/logos/contests/' + file + '.svg';
}
