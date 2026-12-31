export const icpcId = 'EDDQBADH7378';

export const links = {
  LinkedIn: 'https://www.linkedin.com/in/vishwanath-barve-151146323/',
  GitHub: 'https://github.com/CoderOggy78?tab=repositories',
  Instagram: 'https://www.instagram.com/ofc._oggy/',
  Medium: 'https://medium.com/@vishwanathbarve1',
  Email: 'mailto:vishwanathbarve1@gmail.com',
  Mentorship: 'https://topmate.io/vishwanath_barve',
  'ICPC profile': 'https://icpc.global/ICPCID/' + icpcId,
};

const oscodeRole = ['OSCode', 'Program Manager · Pune', 'Coordinates open-source programs, campus outreach, and student chapter development.', 'https://www.linkedin.com/company/oscode/'];

export const currentRoles = [
  ['IIT Gandhinagar · C4 Lab', 'ML Research Intern · Since Oct 2026', 'Applies machine learning to green chemistry.'],
  oscodeRole,
];

export const careerHighlights = [
  ['4', 'Global rank', 'ICPC RSU Invitational 2026'],
  ['2', 'Regional runner-up', 'ICPC GRCPC 2026 online'],
  ['500+', 'Students and developers mentored'],
  ['4,000+', 'Community members', 'Across 5 communities I lead'],
];

const kamakotiMoment = {
  title: 'Meeting Prof. V. Kamakoti',
  description: 'It was a pleasure to meet the IIT Madras director and 2026 Padma Shri recipient.',
  src: '/photos/vishwanath-kamakoti.jpg',
  alt: 'Vishwanath Barve with Prof. V. Kamakoti in front of a Cloudflare sign',
  width: 1600,
  height: 1414,
};

export const homeMoments = [
  kamakotiMoment,
  {
    title: 'Meeting Prof. Prakash C. Ghosh',
    description: 'A moment with one of my inspirations.',
    src: '/photos/vishwanath-prakash-ghosh.jpg',
    alt: 'Vishwanath Barve with Prof. Prakash C. Ghosh',
    width: 995,
    height: 1140,
  },
  {
    id: 'icts',
    title: 'Visiting ICTS',
    description: 'My visit to the International Centre for Theoretical Sciences.',
    src: '/photos/vishwanath-icts.jpg',
    alt: 'Vishwanath Barve outside the International Centre for Theoretical Sciences',
    width: 1280,
    height: 1085,
  },
  {
    title: 'My first in-person hackathon',
    description: 'My first in-person hackathon at Google Cloud’s Agentic AI Day.',
    src: '/photos/agentic-ai-day.jpg',
    alt: 'Vishwanath Barve beside the Google Cloud Agentic AI Day backdrop',
    width: 1080,
    height: 1065,
  },
  {
    title: 'My first guest session',
    description: 'I introduced students to Google Cloud Arcade.',
    src: '/photos/first-guest-session.jpg',
    alt: 'Vishwanath Barve presenting a Google Cloud Arcade slide',
    width: 960,
    height: 1280,
  },
  {
    id: 'iit-bombay',
    title: 'My first visit to IIT Bombay',
    description: 'A photo from my first time on campus in Mumbai.',
    src: '/photos/vishwanath-iit-bombay.jpg',
    alt: 'Vishwanath Barve beside the IIT Bombay emblem',
    width: 1200,
    height: 1600,
  },
];

const github = 'https://github.com/CoderOggy78/';

export const projects = [
  {
    name: 'Winter Research Desk',
    area: 'Developer tools',
    description: 'Research internship planner for Indian undergraduates, with a searchable directory of 1,400+ IIT faculty, application and follow-up tracking, and CSV/JSON import and export.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    code: github + 'winter-research-desk',
  },
  {
    name: 'The Shape of Neural Space',
    area: 'Scientific computing',
    description: 'Interactive exhibition and benchmark for clusterless Bayesian decoding of position from unsorted hippocampal spikes.',
    tools: ['Python', 'NumPy', 'SciPy'],
    code: github + 'the-shape-of-neural-space',
    demo: 'https://coderoggy78.github.io/the-shape-of-neural-space/',
  },
  {
    name: 'ICPC Codex',
    area: 'Competitive programming',
    description: 'Open-source archive maintained by ICPC rank holders and active contestants, with lectures, problem sets, and a roadmap from beginner to 2400 rating.',
    tools: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    name: 'TensorArcade',
    area: 'Machine learning education',
    description: 'Open-access curriculum from the mathematics of ML through deep learning, generative AI, and MLOps, with project blueprints and reference sheets.',
    code: github + 'TensorArcade',
  },
  {
    name: 'EvoBrain',
    area: 'Machine learning',
    description: 'Experimental neuroevolution framework that expands hidden layers when training plateaus and retrieves previous activations from a vector index.',
    tools: ['PyTorch', 'FAISS'],
    code: github + 'SelfEvolvingModel',
  },
  {
    name: 'TrafficEye',
    area: 'Computer vision',
    description: 'Browser-based detection on camera feeds, images, and video, with traffic counts and congestion trends computed on the client.',
    tools: ['TensorFlow.js', 'COCO-SSD'],
    code: github + 'TrafficEye',
  },
  {
    name: 'NeuroLens-AI',
    area: 'Computer vision',
    description: 'Four-class brain MRI classifier with per-class evaluation, confidence scores, and visual explanations. It achieved approximately 97% validation accuracy on the project dataset.',
    tools: ['Python', 'EfficientNetB0'],
  },
  {
    name: 'VirionLens',
    area: 'Computer vision',
    description: 'Explainable classification of electron microscopy images, with per-class evaluation and visual explanations.',
    tools: ['Python', 'PyTorch'],
  },
  {
    name: 'Neural Latent-Space Dynamics',
    area: 'Scientific computing',
    description: 'Research code for aligning neural recordings across modalities using cross-attention and modeling latent trajectories.',
    tools: ['Python', 'PyTorch'],
    code: github + 'NeuroScience-ML1',
  },
];

export const research = [
  ['IIT Ropar · VLED Lab', 'Research Intern · Oct 2026'],
  ['IIT Roorkee', 'ML Research Intern · Jun–Oct 2026', 'Modeled Ganga River water quality and worked on geospatial analysis.'],
  ['NASA AI/ML Analysis Working Group', 'Researcher · Oct 2025–May 2026'],
  ['IIT (BHU) Varanasi', 'Summer Research Intern · 2026'],
  ['IIIT Pune', 'Summer Research Intern · 2026', 'Worked on post-quantum cryptography for IoT.'],
  ['Pune Institute of Computer Technology', 'Cybersecurity Research Intern · 2026', 'Focused on network security and vulnerability assessment.'],
  ['National Student Research Institution', 'AI Researcher · Sep–Nov 2026', 'Ran model experiments and benchmarking.'],
  ['Vicharanashala · Lab for Education Design', 'Research Intern · Oct–Nov 2026'],
  ['India Space Week', 'Research Intern · 2026'],
  ['Agnirva Space Community', 'Trainee · 2025'],
  ['International Journal of Innovative Research in Technology', 'Reviewer · 2025–26'],
];

export const engineering = [
  ['Dreamians', 'Software Engineer · Nov–Dec 2026', 'Part-time software engineering and design.'],
  ['Outlier', 'Freelance AI Engineer · Mar–Jun 2026', 'Evaluated 1,000+ LLM responses, built 50+ prompting and evaluation workflows, and analyzed errors across 10+ domains.'],
  ['StudyMart', 'Software Engineer · Jan 2023–Feb 2025', 'Shipped 15+ full-stack features and worked on 10+ REST APIs for a platform serving 4,000+ users.'],
  ['FlyRank AI', 'ML Intern'],
  ['Grabit', 'Founding Technical Team Lead'],
  ['Midnight', 'Nightforce Ambassador'],
];

export const contests = [
  ['ICPC RSU Oklahoma Intercontinental Invitational 2026', 'Global Rank 4'],
  ['ICPC Greece Regional Collegiate Programming Contest 2026 (online)', 'Rank 2 · Regional Runner-Up · Highest Honors'],
  ['ICPC Russian Far East Qualification Round 2026', 'Rank 8'],
  ['Huawei UCSOC 2026', 'Global Rank 177'],
  ['빼빼로컵 2026', 'Rank 27'],
  ['Codeforces', 'Expert'],
  ['CodeChef', '4★ competitive programming · 2,000+ DSA rating · Global Top 50 DSA peak'],
  ['HackerRank', '5★ Gold in C++, Java, and Python · Project Euler Top 1%'],
];

export const community = [
  oscodeRole,
  ['AWS Student Builders Group · IIT Jodhpur', 'Organizer & Club Lead', 'Helped grow the group to 500+ members in its first three days by setting up the leadership team, outreach, and community channels.', 'https://builder.aws.com/content/3NODfmC8u8J722cf2Ch9FwBy02c/the-story-behind-aws-student-builder-group-at-iit-jodhpur'],
  ['Swift Coding Club · IIT Jodhpur', 'Organizer & Club Lead', 'Leads a student community focused on Swift, SwiftUI, and iOS.'],
  ['Kotlin User Group Pune', 'Community Organizer', 'Helps developers and students connect through talks, workshops, and technical discussions.', 'https://kugpune.vercel.app/'],
  ['Google for Education', 'ELP Circle Facilitator · Pune Division', 'Pune circle facilitation and applied computer science workshops on AI and cloud tools.'],
  ['ICPC AsiaWest Amritapuri', 'Former Campus Ambassador · Student Mentor & Coach', 'Helped contestants prepare for competitions and develop problem-solving skills.'],
];

export const recognition = [
  ['Hackathons', '3 wins · 10+ finalist finishes · 3 jury roles', 'Won Best Use of Gemma 4 at Hacktoberfest HackFest ACES. Served as a juror and mentor at the Innovate India National Hackathon.'],
  ['Programming & open source', 'Okinawa CodeRace 2026 champion', 'Google Big Code 2026 national finalist, Nexus Spring of Code 2026 Top 50 contributor, and #1 at IIT Jodhpur by Codolio C Score.'],
  ['Microsoft', 'Elevate Educator Expert 2026–27', 'India Excel Championship 2026 national finalist and Rank 4 in Qualifier Round 3.'],
  ['Research & security', 'Young Researchers Award', 'Techneon 2026 poster presentation runner-up and PortSwigger Burp Champion 2026.'],
  ['Programs & awards', 'WorldQuant BRAIN Gold Tier', 'AWS AI & ML Scholar, Google GEAR mentee, and Aspire Leaders Program 2026.'],
];

export const tech = [
  ['Languages', 'C++, C, Python, Java, JavaScript, TypeScript, Kotlin, Swift, Go, Rust, Bash, Ruby, MATLAB'],
  ['ML & scientific computing', 'PyTorch, TensorFlow, OpenCV, scikit-learn, NumPy, pandas, SciPy, Jupyter, FAISS'],
  ['Frontend', 'React, Next.js, Tailwind CSS'],
  ['Backend & databases', 'Node.js, Express, FastAPI, Django, Flask, PostgreSQL, MySQL, MongoDB, Redis, Firebase'],
  ['Cloud, DevOps & tooling', 'AWS, Google Cloud, Docker, Kubernetes, Git, GitHub Actions, Linux'],
];

export const education = [
  ['IIT Jodhpur', 'B.Sc. Applied Artificial Intelligence & Data Science · 2026–present', 'Class of 2029. Organizer and club lead for the AWS Student Builders Group and Swift Coding Club.'],
  ['Yashwantrao Chavan Maharashtra Open University', 'B.A. studies in Psychology · 2025–present'],
  ['Pimpri Chinchwad University', 'B.Tech. studies in Computer Science & Engineering · Aug 2025–Mar 2026'],
  ['University of Oxford', 'COMPOS mathematics enrichment programme · 2024–25'],
];

export const credentials = [
  ['Google', 'MLOps for Generative AI · Machine Learning'],
  ['Anthropic', 'Introduction to Model Context Protocol · AI Fluency for Builders · Claude 101'],
  ['AWS', 'AWS Cloud Practitioner Essentials · AWS Educate ML Foundations · AWS Knowledge: Serverless'],
  ['Oracle, Fortinet & Meta', 'Oracle Agentic AI Foundations Associate · Fortinet Certified Cybersecurity Associate · Meta Full Stack'],
];

export const languages = [
  ['Native or bilingual', 'Marathi, Hindi'],
  ['Full professional', 'English'],
  ['Professional working', 'Mandarin, Konkani'],
  ['Limited working', 'Spanish, Sanskrit'],
  ['Elementary', 'Russian, Bhojpuri, Gujarati'],
];
