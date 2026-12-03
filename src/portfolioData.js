// THE ONLY FILE YOU NEED TO EDIT.
// Leave any value as "" to hide it on the site.
// Files you put in the public/ folder are referenced by file name only.

export const profile = {
  name: 'Guruprakaash R P',
  initials: 'GP',
  headline: 'I build web interfaces and I am learning to make them intelligent.',
  intro:
    'Computer Science student (AI and Data Science) at SASTRA University, interested in machine learning and full-stack development.',
  photo: 'profile-photo.jpg', // put this file in public/
  resume: '', // e.g. 'resume.pdf' in public/. Note: your current PDF shows your phone number.
  email: 'guruprakaash2007@gmail.com',
  phone: '', // optional. Anyone can read what you put here.
  location: 'Coimbatore, Tamil Nadu',
  availability: '', // e.g. 'Open to summer 2027 internships' (only if true)
  linkedin: 'https://www.linkedin.com/in/guruprakaash-r-p-b97a1a319/',
  github: 'https://github.com/iamguruprakash',
};

export const about = [
  'I am a Computer Science student specialising in Artificial Intelligence and Data Science, with an interest in full-stack development.',
  'I enjoy building attractive user interfaces, have a strong foundation in problem solving and data structures and algorithms, and am interested in machine learning.',
];

export const education = [
  { years: '2024 – 2028', title: 'B.Tech, Computer Science and Engineering (AI & DS)', place: 'SASTRA University' },
  { years: '2022 – 2024', title: 'Higher Secondary Education (Class 11 and 12)', place: 'Perks Matric Hr Sec School' },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['React.js', 'Node.js', 'Django'] },
  { group: 'Libraries', items: ['Pandas', 'NumPy', 'Scikit-learn', 'Seaborn', 'Matplotlib', 'TensorFlow'] },
  { group: 'Databases', items: ['MySQL', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Vite', 'VS Code'] },
];

// Project fields
//   repo, demo  : full URLs
//   image       : screenshot file name in public/ (shown in the details window)
//   role        : your exact contribution
//   learned     : what was hard, or what you learned
//   sketch      : 'site' | 'crud' | 'pixels' (the small interactive panel)
export const projects = [
  {
    id: 'srb',
    title: 'SRB Finance Limited',
    kind: 'Frontend',
    summary: 'A responsive website for a financial consultancy, designed to be easy to use.',
    built: ['Navigation', 'Content carousel', 'Contact section'],
    stack: ['HTML', 'CSS', 'UI/UX'],
    sketch: 'site',
    repo: '', demo: '', image: '', role: '', learned: '',
  },
  {
    id: 'library',
    title: 'Library Management System',
    kind: 'Full-stack',
    summary: 'A full-stack web application for library management with CRUD operations.',
    built: ['Create, read, update and delete operations', 'Frontend, backend and database integration'],
    stack: ['React 19', 'Django', 'SQLite'],
    sketch: 'crud',
    repo: '', demo: '', image: '', role: '', learned: '',
  },
  {
    id: 'fashion',
    title: 'Fashion Predictor Neural Network',
    kind: 'Machine learning',
    summary: 'A multi-class neural network that takes a 28×28 grayscale image and predicts which fashion category it belongs to.',
    built: ['Preprocessing with scikit-learn', 'Neural network model in TensorFlow', 'Trained on Kaggle datasets'],
    stack: ['TensorFlow', 'Scikit-learn', 'Kaggle datasets'],
    sketch: 'pixels',
    repo: '', demo: '', image: '', role: '', learned: '',
  },
];
