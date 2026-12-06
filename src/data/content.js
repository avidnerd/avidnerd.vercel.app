

export const profile = {
  name: "Subhi Stephan",
  short: "Subhi",
  mission: "Welcome! I'm an engineering student at Duke whose goal is to build technology in the service of humanity.",
  standfirst:
    "Right now I'm interested in entrepreneurship, robotics, physical AI, and medtech.",
  meta: [],
  photoCredit: "A photo I took at Haleakalā, Maui, redrawn as 53,410 dots.",
  email: "sks111@duke.edu",
  github: "https://github.com/avidnerd",
  linkedin: "https://www.linkedin.com/in/subhiksha-stephan",
  discord: "@avidnerd5258",
  resume: "/subhiksha-stephan-resume.pdf",
  portrait: "/img/portrait.jpg",
};

export const about = [
  "I am a Duke student in double-majoring in Electrical & Computer Engineering and Biomedical Engineering, with a certificate in Innovation & Entrepreneurship. I am interested in physical intelligence, health tech, robotics, and new AI innovation.",
];

export const work = [
  {
    id: "4track",
    name: "4-Track",
    role: "AI vocal harmony & group practice",
    period: "Nov 2026",
    blurb:
      "Judge's Choice Award at the Cube Buildathon. A browser-based app that turns any song or voice recording into harmony parts sung in the singer's own voice, so a choir, a cappella group or worship team can learn their parts from one shared link. The AI does the listening; the harmonies come from an explainable optimiser the singer can steer, built to help people make music rather than replace them.",
    bullets: [
      "Built an audio pipeline that separates the voice from the music with Demucs (htdemucs_ft vocals model), raising vocal separation quality from 9.4 to 10.2 dB SDR on MUSDB18, then finds the beat, melody, chords and key.",
      "Generated harmony parts by re-pitching the singer's own recording (PSOLA), keeping their exact timing and words so every part sounds like one continuous human voice.",
      "Implemented a harmony writer that picks the lowest-cost arrangement using measured dissonance against what is actually playing, across close harmony, four-part SATB, rounds, canons, echoes and riffs.",
      "Trained a harmony model on 2,165 real arrangements that matched the reference note exactly 38% of the time on a 357-piece, 18,000-note benchmark, against 13% for the rule-based approach.",
      "Used Whisper to transcribe lyrics with word timestamps and line each syllable up with the note being sung, powering a karaoke view for every part.",
      "Built shareable practice links on Vercel Blob that open in any browser with no account, plus a benchmark suite (pitch, key, chords, harmony, rendering) that measures every change against a saved baseline.",
    ],
    badge: {
      text: "Judge's Choice Award, Cube Buildathon",
    },
    tags: ["demucs", "whisper", "psola", "vercel"],
    links: [{ label: "live demo", href: "https://4track-harmony.vercel.app" }],
    image: "/img/work/4-track.jpg",
    imageAlt:
      "The four members of the 4-Track team standing together, holding the Judge's Choice certificate from the Cube Buildathon.",
    imageCaption: "My team and me receiving the Judge's Choice Award at the Cube Buildathon.",
  },
    {
    id: "scrubplus",
    name: "Scrub+",
    role: "Touchless 3D medical imaging & surgical planning",
    period: "Oct 2026 — present",
    blurb:
      "First place winner at HackNC 2026. A browser-based spatial computing platform for touchless interaction with real 3D CT scans through hand gestures and natural-language voice commands, built to take the friction out of reaching and navigating medical imaging in a sterile operating room.",
    bullets: [
      "Wrote a GPU-accelerated volumetric ray-marching renderer in Three.js and GLSL, with anatomical segmentation overlays and interactive cross-sections.",
      "Built a voxel-based geometry engine that measures tumor margins, anatomical distances, vessel intersections and remaining organ volume straight from the segmented CT.",
      "Implemented a constraint-aware optimizer that runs a coarse-to-fine search over candidate cutting planes, balancing tumor clearance, liver preservation and vascular intersections.",
      "Used Gemini to translate spoken requests into deterministic anatomical queries, measurements and 3D navigation.",
      "Built a gesture pipeline on MediaPipe with adaptive smoothing, gesture-state logic and an experimental neural classifier for partially occluded hand landmarks.",
      "Built on real data from the Medical Segmentation Decathlon, with extra segmentation from TotalSegmentator.",
    ],
    badge: {
      text: "First place, HackNC 2026",
    },
    tags: ["three.js", "glsl", "mediapipe", "gemini api"],
    links: [
      { label: "live demo", href: "https://scrubplus.vercel.app/" },
      { label: "devpost", href: "https://devpost.com/software/scrub-d67fm5" },
    ],
    image: "/img/work/scrubplus.jpg",
    imageAlt:
      "Demoing Scrub+ at HackNC 2026: pointing at a 3D CT rendering on a laptop set up on crates in a crowded gym.",
    imageCaption: "Demoing Scrub+ at HackNC 2026. Photo: UNC Computer Science.",
  },
  {
    id: "inoki",
    name: "Inoki Labs",
    role: "Co-founder & CTO",
    period: "May 2026 — present",
    blurb:
      "Built an LLM-guided adversarial search engine that discovers rare failure modes in learned robot locomotion policies and automatically retrains against them, outperforming open-source SOTA policies in reducing failure rates.",
    detail:
      "Scaled the pipeline across a 16-dimensional perturbation space and five robot platforms (Unitree Go1/G1, Boston Dynamics Spot, Google Barkour, Booster T1) in MuJoCo MJX, at roughly one day of unattended GPU time per robot. Selected for Antler's VC program, unlocking $2.1M in compute credits and partner benefits across 150+ companies.",
    badge: {
      src: "/img/antler.svg",
      alt: "Antler",
      text: "Selected for Antler's VC program",
    },
    stats: [

    ],
    note: {
      label: "paper",
      text: "Discrimination and Calibration Decouple in Runtime Failure Monitors Under Distribution Shift",
      after:
        "Vihan Aggarwal and Subhiksha Stephan. Accepted to IEEE MIT URTC 2026, pending publication in IEEE Xplore.",
      href: "/urtc-paper.pdf",
      hrefLabel: "read the paper",
    },
    tags: [],
    links: [],
    image: "/img/work/inoki.jpg",
    imageAlt:
      "Two MuJoCo simulations side by side under identical payload overload. The frozen policy has fallen; the retrained policy is still upright.",
    imageCaption:
      "An example of the original policy (collapsed at 2.04s), versus the same policy after retraining against the failure that our search found.",
  },
  
  {
    id: "aeroflux",
    name: "AeroFlux",
    role: "Independent",
    period: "2025",
    blurb:
      "Developed a smart inhaler spacer to predict the percentage of delivered inhaler dose and diagnose technique errors to improve quality of life for asthma patients. Won the IEEE Young Engineer Award.",
    stats: [],
    tags: [],
    links: [],
    image: "/img/work/aeroflux.jpg",
    imageAlt:
      "CAD assembly of the smart spacer joined to a simulated mouth, throat, airways and filter holder.",
    imageCaption:
      "CAD models of spacer and throat and lung setup for experimentation, produced on Autodesk Fusion.",
  },
  {
    id: "compass",
    name: "Compass",
    role: "Personal project",
    period: "2026",
    blurb:
      "A local-first study planner manages all your tasks and verifies that you are actually doing your work. Compass breaks a goal into subgoals and checks each one against the student's own Google Workspace, GitHub and Canvas accounts. Compass hosts live focus sessions, measures your task output, asnd evaluates your productivity.",
    detail: "",
    stats: [
      
    ],
    tags: ["python", "fastapi", "react", "sqlite", "local-first"],
    links: [{ label: "source", href: "https://github.com/avidnerd/compass" }],
    image: "/img/work/compass.jpg",
    imageAlt:
      "Compass evidence card after a focus session, showing the percentage of time doing focused work and the output it detected during the focus session.",
    imageCaption:
      "",
  },
  {
    id: "njsrs",
    name: "New Jersey Science Research Symposium",
    role: "Co-founder, Administrative Manager",
    period: "Nov 2025 — present",
    blurb:
      "Developed the public website and registration portal for judges, students, and advisors. Helped secure 81 participants and 21 schools, and organized fair rules and logistics.",
    detail:
      "In charge of managing fair day tech logistics and tech support throughout the registration process. Also assisted in social media marketing for fair promotion and judging outreach.",
    stats: [
      ["81", "participants"],
      ["21", "schools"],
    ],
    tags: ["next.js", "typescript", "tailwind css", "firebase", "sendgrid"],
    links: [{ label: "njsrs.org", href: "https://njsrs.org" }],
    image: "/img/work/njsrs.jpg",
    imageAlt: "The New Jersey Science Research Symposium homepage",
  },

  {
    id: "apidrift",
    name: "apidrift",
    role: "Ongoing personal project",
    period: "Fall 2026",
    blurb:
      "Most breaking API changes are easy to catch. Your client stops compiling, or something throws and lands in your error tracker. The ones that cause real damage are the ones where nothing fails at all. A field goes from always present to present 94% of the time, your code reads it, gets an empty string 6% of the time, and carries on, and nobody notices for weeks. That is what this targets.",
    detail:
      "A basic version of YC's Self-Maintaining APIs request for startups. The RFS is written provider-side, where the provider pushes fixes out to its customers. I built the consumer side, since the reason the problem exists is that providers mostly do not do this. Two detection surfaces: spec diffing against the copy cached on the previous run, which needs no infrastructure and runs as a scheduled GitHub Action, and a reverse proxy that groups raw paths into endpoints with a prefix trie and accumulates per-path statistics into hourly buckets.",
    stats: [
    ],
    tags: ["go", "statistics", "openapi", "developer tools"],
    links: [{ label: "source", href: "https://github.com/avidnerd/apidrift" }],
  },
 
  {
    id: "ecophm",
    name: "ECOPHM Assistant",
    role: "Volunteer Software Lead, Essex County Office of Public Health",
    period: "Jun — Nov 2025",
    blurb:
      "Built a retrieval-augmented chatbot that answers resident questions about county healthcare services, using ChromaDB and Sentence Transformers over 500 pages of county program documentation with LangGraph orchestrating retrieval and response.",
    detail:
      "Led ~10 student volunteers through the build, splitting the work across ingestion, retrieval, and frontend, and reviewing contributions into a working system. Deployed to the county's WordPress site via a React widget on a Python/FastAPI backend.",
    stats: [
    ],
    tags: [],
    links: [
      { label: "source", href: "https://github.com/avidnerd/ECOPHMChatbot" },
    ],
    image: "/img/work/ecophm.jpg",
    imageAlt: "The Essex County public health assistant in use",
  },
];

export const research = [
  {
    org: "Massachusetts Institute of Technology",
    lab: "Collins Lab, with Dr. Aarti Krishnan",
    text: "An LLM-guided methodology for designing de novo antibiotics.",
  },
  {
    org: "Mount Sinai Hospital",
    lab: "With Dr. Charles Mobbs",
    text: "Using AI to design drug candidates protective against Alzheimer's disease and age-related disease.",
  },
  {
    org: "Kessler Foundation",
    lab: "Under Dr. Selvan",
    text: "An AI tool that detects fatigue in cancer patients from EEG signals, now in active use evaluating whether rehabilitation therapy is working.",
  },
];

export const honors = [
  {
    title: "Cube Buildathon 2026",
    detail: "Judge's Choice Award for 4-Track, an AI vocal harmony and group practice app.",
  },
  {
    title: "HackNC 2026",
    detail: "First place for Scrub+, a touchless 3D medical imaging and surgical planning platform.",
  },
  {
    title: "IEEE MIT URTC 2026",
    detail: "First-author paper accepted, pending publication in IEEE Xplore.",
  },
  {
    title: "Terra North Jersey Science Fair",
    detail:
      "Second place in Bioinformatics and Computational Biology, plus the Association for Computing Machinery Award and the IEEE Young Engineer Award.",
  },
  {
    title: "Blue Ocean Student Entrepreneurship Competition",
    detail: "Top 10 finalist out of roughly 13,000 entrants.",
  },
  {
    title: "Genes in Space",
    detail: "Semifinalist, top 37 teams out of roughly 1,000.",
  },
  {
    title: "Penn EcoVenture Challenge",
    detail:
      "Second place for a blockchain-based green certification platform with a consumer extension that detects greenwashing.",
  },
];

export const facets = [
  {
    id: "background",
    color: "#1e5f9e",
    icon: "GraduationCap",
    label: "background",
    title: "About Me",
    text: "I study Biomedical Engineering and Electrical & Computer Engineering at Duke, with a certificate in Innovation & Entrepreneurship. I am currently a freshman coming from Millburn High School (New Jersey). I started out doing machine learning research in high school, focusing on computational biology projects (see more on research below). However, towards the end of high school, I developed a keen interest for spatial intelligence, robotics, and hardware, after the advent of LeWorldModel and the new push for physical intelligence. Now, I am doing research/startups in that area and am excited to see what is to come in the tech world!",
  },

  {
    id: "entrepreneurship",
    color: "#c65a20",
    icon: "Rocket",
    label: "entrepreneurship",
    title: "Entrepreneurship",
    text: "I have always been fascinated by the thought of creating things. In high school, I participated in a lot of pitch competitions, achieving a top 10 finish at the world's largest student entrepreneurship pitch competition (Blue Ocean), and 2nd place at the UPenn EcoVentures Challenge. This past summer, I attended YC startup school and co-founded Inoki Labs (see more below) and I am its CTO. We were recently selected for Antler's founder program!",
  },
  {
    id: "tech-for-good",
    color: "#c2436b",
    icon: "HeartHandshake",
    label: "tech for good",
    title: "Tech For Good",
    text: "I care a lot about using tech for good and helping other people using tech. As a result, I have been extensively involved with community service through tech. I started the STEM Outreach Club, where we did various tech service projects. Some highlights include: hosting a tech drive that distributed 150+ laptops, iPhones and tech accessories to families in need; building apps and website for local organizations tailored to their needs",
    photos: [
      { src: "/img/hobbies/tech-drive.jpg", cap: "sorting donations from the tech drive" },
    ],
  },
  {
    id: "values",
    color: "#4f46b8",
    icon: "Scale",
    label: "values",
    title: "My Philosophy",
    text: "I believe that everyone has a duty to help as many other people as they can. I am particularly interested in effective altruism (I run the Duke Effective Altruism Club)! A quote I frequently admire is 'I cannot do all the good that the world needs; but the world needs all the good that I can do.'",
  },
  {
    id: "research",
    color: "#0f7d6b",
    icon: "Microscope",
    label: "research & life sciences",
    title: "Research & The Life Sciences",
    text: "Ever since eighth grade, I have loved studying biology and neuroscience. This was the basis for almost all the research that I conducted in high school, along with other fun activities like New Jersey Science League and the International Psychology Olympiad (top 5% in both).",
  },
  {
    id: "photography",
    color: "#a8791b",
    icon: "Camera",
    label: "photography",
    title: "Views",
    text: "I am a sunset FIEND and a general lover of all things beautiful in nature. here are some cool flicks i've taken over the years :)",
    photos: [
      { src: "/img/hobbies/sunrise-train.jpg", cap: "the 6am train, pink the whole way" },
      { src: "/img/hobbies/rainbow.jpg", cap: "rainbow OVER MY HOUSE OH MY DAYS" },
      { src: "/img/hobbies/lbi-dawn.jpg", cap: "long beach island!!" },
      { src: "/img/hobbies/dream-sunset.jpg", cap: "sunset over the american dream mall" },
      { src: "/img/hobbies/ocean-sunset.jpg", cap: "beach sunrise :))))" },
      { src: "/img/hobbies/marina-sunset.jpg", cap: "golden hour before my senior cruise" },
      { src: "/img/hobbies/city-dusk.jpg", cap: "twin peaks, san francisco for YC startup school" },
      { src: "/img/hobbies/purple-sky.jpg", cap: "duke sunset <3" },
    ],
  },
  {
    id: "outdoors",
    color: "#2d7a45",
    icon: "Mountain",
    label: "nature",
    title: "Hiking",
    text: "I've recently got into hiking this past summer, these are some pretty cool views I've seen so far, but there's more to come in North Carolina!",
    photos: [
      { src: "/img/hobbies/kilauea.jpg", cap: "kīlauea iki crater floor, big island hawa'ii" },
      { src: "/img/hobbies/ithaca.jpg", cap: "cornell, ithaca" },
      { src: "/img/hobbies/south-mountain.jpg", cap: "south mountain" },
      { src: "/img/hobbies/lake-overlook.jpg", cap: "wyanokie high point" },
      { src: "/img/hobbies/valley-overlook.jpg", cap: "allamuchy state park" },
      { src: "/img/hobbies/sutro-cliffs.jpg", cap: "cliffs at lands end, san francisco" },
      { src: "/img/hobbies/trail-bridge.jpg", cap: "eagle rock reservation" },
      { src: "/img/hobbies/grass-trail.jpg", cap: "lewis morris county park" },
    ],
  },
  {
    id: "oboe",
    color: "#8340ad",
    icon: "Music",
    label: "oboe",
    title: "Oboe and Music",
    text: "I have played the oboe for six years and have enjoyed participating in multiple ensembles across the years. I also have a youtube channel where I occasionally post covers, check them out @subhi_k_steph!",
    photos: [
      { src: "/img/hobbies/oboe.jpg", cap: "playing at a christmas service" },
      { src: "/img/hobbies/wind-symphony.jpg", cap: "my folder, duke wind symphony" },
    ],
  },
  {
    id: "building",
    color: "#b03a8f",
    icon: "PencilRuler",
    label: "building",
    title: "Making things!",
    text: "I came into Duke as a CS major and mainly had a software background. Since I have been an engineer, I have come to learn how to build my own physical products vis CAD. Below are some of the projects I've made so far.",
    photos: [
      { src: "/img/hobbies/pivotl.jpg", cap: "the pivotl sole, and the edge team after placing first" },
      { src: "/img/hobbies/sole-render.jpg", cap: "the pivotl sole in cad" },
      { src: "/img/hobbies/matcha-lamp.jpg", cap: "matcha whisk lamp, printed and wired" },
    ],
  },
  {
    id: "food",
    color: "#b8443a",
    icon: "Utensils",
    label: "food",
    title: "Food :)",
    text: "I took up the hobby of cafe-hopping and trying new restaurants about a year ago. Since then, I've tried over 100 new restaurants/cafes and enjoy writing reviews on my Beli (drop a follow @subhiii)! My favorite thing to try is matcha :). Here are some of my top-ranked eats!",
    photos: [
      { src: "/img/hobbies/naro.jpg", cap: "naro, third course" },
      { src: "/img/hobbies/tatte.jpg", cap: "tatte, boston" },
      { src: "/img/hobbies/arsicault.jpg", cap: "arsicault, best bakery in the us" },
      { src: "/img/hobbies/state-bird.jpg", cap: "fried quail, state bird provisions" },
      { src: "/img/hobbies/juju.jpg", cap: "lamb chops, juju durham" },
      { src: "/img/hobbies/tadaima.jpg", cap: "strawberry sando + matcha, tadaima" },
      { src: "/img/hobbies/twelve-matcha.jpg", cap: "iced matcha, 12 matcha" },
    ],
  },
];
