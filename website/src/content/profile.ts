// Profile content for jossuema.tech. Keep it in step with the public CV
// (cv/cv.pdf, the same file as website/public/cv.pdf).

export const profile = {
  name: 'Manuel Josue Malla Campoverde',
  shortName: 'Josue Malla',
  handle: 'jossuema',
  role: 'Machine Learning · Computer Vision',
  location: 'Machala, Ecuador',
  email: 'mmalla1@outlook.com',
  github: 'https://github.com/jossuema',
  linkedin: 'https://www.linkedin.com/in/manuel-josue-malla/',
  tagline:
    'I adapt pretrained models into efficient systems that work outside ' +
    'the lab, such as segmentation models that run on phones for shrimp ' +
    'farming, and I study when their evaluations can be trusted.',
  about: [
    'I am an Information Technology Engineering student at Universidad ' +
      'Técnica de Machala (2022–2027) and a part-time ML/CV systems ' +
      'programmer at LarvIA, where I train and deploy instance segmentation ' +
      'models that count and measure shrimp in smartphone photos. These ' +
      'models run on mobile CPUs, and LarvIA’s app is used by more than ' +
      '5,000 people at 700+ companies in 17 countries.',
    'On the research side, my paper on incorporation bias, presented as an ' +
      'oral at the LatinX in AI workshop at NeurIPS 2026, shows that an ' +
      'evaluation can hide a pipeline’s error when the reference uses the ' +
      'same kind of estimator as the method. My thesis compares pretrained ' +
      '3-D networks with tuned classical methods for individual tree ' +
      'detection in airborne LiDAR. The full study is submitted to ' +
      'Geomatics, and a letter on point density is in preparation for IEEE ' +
      'GRSL. Before that, I was a research intern at CNPEM in ' +
      'Brazil, working on machine learning for ultra-dense electrochemical ' +
      'sensors.',
  ],
  highlights: [
    { label: 'Workshop oral · LatinX in AI @ NeurIPS 2026' },
    { label: 'Poster · LAMIR 2026' },
    { label: 'Best presentation · LatinX in CV @ CVPR 2024' },
    { label: 'Research intern · CNPEM, Brazil' },
  ],
};

export const experience = [
  {
    role: 'Systems Programmer, ML/CV',
    org: 'LarvIA',
    kind: 'Part-time · intern May–Oct 2025',
    where: 'Machala, Ecuador',
    when: 'May 2025 — Present',
    points: [
      'Instance segmentation of hundreds of densely packed, overlapping shrimp in a single smartphone photo, with OpenCV photogrammetry to recover metric sizes.',
      'Lightweight models for mobile CPUs that replace legacy segmentation models, deployed in the cloud and on phones.',
      'Data-science models on top of the vision outputs: weight estimation, larval-stage classification and population-growth prediction.',
      'LLM and VLM pipelines: OCR with LLMs to turn documents into data, VLM descriptions of sample images, and embeddings of individual shrimp.',
    ],
  },
  {
    role: 'Research Intern, Summer Scholarship Programme (PBV33)',
    org: 'CNPEM — Brazilian Nanotechnology National Laboratory',
    kind: 'Fully funded',
    where: 'Campinas, Brazil',
    when: 'Jan — Feb 2026',
    points: [
      'Analysis pipeline for impedance and cyclic-voltammetry signals from ultra-dense electrochemical chips.',
      'PCA “sensory” latent space built from six basic tastes, which separated specialty from conventional coffees.',
      'Unsupervised clustering of electrochemical signals and multi-label classifiers for sensor-related patterns.',
    ],
  },
  {
    role: 'Full-Stack and ML Developer',
    org: 'Freelance — WhatsApp appointment booking',
    kind: 'Part-time · two-person team',
    where: 'Machala, Ecuador',
    when: 'Feb 2025 — Oct 2026',
    points: [
      'Fine-tuned the conversational LLM on real chats I labelled, so it tells apart chatting, booking and asking for information.',
      'In beta with about 20 businesses that take bookings through it every day.',
      'Business administration dashboard (Next.js, Azure AD) and CRUD backend (NestJS, PostgreSQL, TypeORM).',
    ],
  },
  {
    role: 'Software Developer Intern',
    org: 'UTMACH — IT Department',
    kind: 'Internship',
    where: 'Machala, Ecuador',
    when: 'Oct 2024 — Feb 2025',
    points: [
      'Architecture of SISCA, an intelligent access-control system for university classrooms.',
      'ESP32 firmware over BLE, Android and iOS apps with on-device face recognition, and a FastAPI backend.',
      'Reduced the cost of real-time facial authentication so it runs on the phone.',
    ],
  },
];

export const research = [
  {
    title:
      'Your ground truth is running the same biased estimator as your method',
    venue: 'LatinX in AI workshop @ NeurIPS 2026 · oral and poster',
    description:
      'When a reference measures a shape with the same kind of estimator as ' +
      'the method under test, a standard grid-refinement study cannot detect ' +
      'the shared bias. In our leaf-segmentation pipeline it hid a +4.55% ' +
      'perimeter error behind a reported −0.01%. Every number in the paper ' +
      'is regenerated by automated checks.',
    link: 'https://github.com/jossuema/foliar-fem',
    linkLabel: 'Code',
  },
  {
    title: 'Cross-domain evaluation of pretrained 3-D tree detectors',
    venue: 'Geomatics (MDPI) · submitted',
    description:
      'Three public pretrained 3-D networks against tuned classical methods ' +
      'on 22 alpine airborne LiDAR plots and 1,437 field-measured stems, with ' +
      'a chance floor for the matching rule and a comparison of the ' +
      'evaluation rules used in earlier studies. With INRAE (France) and ' +
      'Fondazione Edmund Mach (Italy).',
    link: 'https://github.com/jossuema/pretrained-tree-detectors-als',
    linkLabel: 'Code',
  },
  {
    title: 'Point density and tree detection in airborne LiDAR',
    venue: 'IEEE GRSL · letter in preparation',
    description:
      'A thinning experiment that changes point density while site, sensor ' +
      'and stand stay fixed, to separate the effect of density from domain ' +
      'shift for the same pretrained networks and classical methods.',
    link: 'https://github.com/jossuema/treelearn-density-transfer',
    linkLabel: 'Code',
  },
  {
    title: 'Is microtiming a genre fingerprint?',
    venue: 'LAMIR 2026 · poster · Belo Horizonte',
    description:
      'Timing discriminability in candombe and samba drumming: measurement ' +
      'pipeline, statistics and derived data.',
    link: 'https://github.com/jossuema/lamir26-microtiming',
    linkLabel: 'Code',
  },
  {
    title: 'Do vision-language models see height from above?',
    venue: 'Ongoing · UTMACH',
    description:
      'A test with exact ground truth that asks VLMs the height of objects ' +
      'seen from above and from the side. In preliminary results, standing ' +
      'objects seen from above and not named get 13–59% of their true ' +
      'height from four current VLMs.',
    link: '',
    linkLabel: '',
  },
  {
    title: 'Machine learning for ultra-dense electrochemical sensors',
    venue: 'CNPEM · Campinas, Brazil · 2026',
    description:
      'Signal normalisation, scaling studies, a PCA “sensory” space and ' +
      'unsupervised clustering, during the CNPEM Summer Scholarship Programme.',
    link: '',
    linkLabel: '',
  },
  {
    title: 'MangroveNet — mangrove mapping from satellite imagery',
    venue: 'LatinX in CV @ CVPR 2024 · extended abstract',
    description:
      'U²-Net segmentation of mangroves in Landsat and Sentinel-2 imagery. ' +
      'Presented remotely at the undergraduate consortium, where it received ' +
      'the best presentation award, with a Computer Vision Foundation grant.',
    link: '',
    linkLabel: '',
  },
];

export const education = [
  {
    degree: 'B.Sc. Information Technology Engineering',
    org: 'Universidad Técnica de Machala',
    where: 'Machala, Ecuador',
    when: '2022 — 2027',
  },
  {
    degree: 'Summer Program 2027 (study grant)',
    org: 'FGV EMAp',
    where: 'Rio de Janeiro, Brazil',
    when: '2027',
  },
  {
    degree: 'EPIC VI School: Computational Physics Meets AI',
    org: 'ICTP Physics Without Frontiers',
    where: 'Quito, Ecuador',
    when: '2026',
  },
  {
    degree: 'Data-Driven Decision Specialist (scholarship)',
    org: 'ESPOL',
    where: 'Guayaquil, Ecuador',
    when: '2025 — 2026',
  },
  {
    degree: 'Summer School on Data Science (full scholarship)',
    org: 'FGV EMAp',
    where: 'Rio de Janeiro, Brazil',
    when: '2025',
  },
];

export const awards = [
  { what: 'Oral presentation and travel grant — LatinX in AI workshop @ NeurIPS', year: '2026' },
  { what: 'Travel grant — LAMIR 2026, Belo Horizonte', year: '2026' },
  { what: 'Finalist — I National IoT Contest, ULEAM (AquaSentinel)', year: '2026' },
  { what: 'Study grant — FGV EMAp Summer Program 2027', year: '2026' },
  { what: 'Best presentation — EPIC VI hackathon, ICTP-PWF, Quito', year: '2026' },
  { what: 'Honorable mention — SALA hackathon, USFQ (AquaLens, team of seven)', year: '2026' },
  { what: 'Fully funded fellowship — CNPEM Summer Scholarship Programme', year: '2026' },
  { what: 'Participation scholarship — KHIPU 2025, Santiago', year: '2025' },
  { what: 'Full scholarship — FGV EMAp Summer School on Data Science', year: '2025' },
  { what: 'Best presentation — undergraduate consortium, LatinX in CV @ CVPR', year: '2024' },
  { what: 'Grant — Computer Vision Foundation, CVPR 2024', year: '2024' },
  { what: '1st place — MLSA Fall AI Project Competition; 1st place — UTMACH Challenge', year: '2024' },
  { what: 'Selected research proposal — TaReCDa / ReWARDS', year: '2023' },
];

export const skills = [
  {
    group: 'ML / Computer Vision',
    items: [
      'PyTorch',
      'TensorFlow · TFLite',
      'JAX',
      'scikit-learn',
      'OpenCV',
      'YOLO · SAHI',
      'LLM fine-tuning (LoRA)',
      'RAG',
      'Point clouds',
      'Edge deployment',
    ],
  },
  {
    group: 'Languages',
    items: ['Python', 'C', 'Java', 'TypeScript', 'Kotlin', 'SQL', 'Julia'],
  },
  {
    group: 'Backend / Web',
    items: ['FastAPI', 'NestJS', 'Next.js', 'PostgreSQL'],
  },
  {
    group: 'Mobile / IoT',
    items: ['Jetpack Compose', 'SwiftUI', 'ESP32 · BLE', 'PlatformIO'],
  },
  {
    group: 'Tools',
    items: ['Linux', 'Git', 'Docker', 'GitHub Actions', 'Azure', 'Modal'],
  },
];

export const community = [
  { what: 'Student Representative, Higher Education Assembly — UTMACH; launched INNOVA UTMACH 2026', when: '2025 — Present' },
  { what: 'Organising team — Machala AI Week (SIAM 2026)', when: '2026' },
  { what: 'Speaker — FLISOL 2026 (YOLO + SAHI)', when: '2026' },
  { what: 'Microsoft Learn Student Ambassador, Projects Team Lead', when: '2024 — 2026' },
  { what: 'Organising staff — PhawAI + TaReCDa 2025, Arequipa; volunteer — Somos NLP', when: '2025' },
  { what: 'Python instructor — Municipality of Huaquillas', when: '2025' },
  { what: 'Academic support tutor, Advanced Programming — UTMACH', when: '2024 — 2025' },
  { what: 'Founder — REINTE, student research and innovation club, UTMACH', when: '2023' },
];

export const languages = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'C1' },
  { name: 'Portuguese', level: 'B1' },
];
