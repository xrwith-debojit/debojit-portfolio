export const myProjects = [
  {
    id: 0,
    title: "EngineeringVR | Engine Learning and Visualization Platform for IIT",
    description: "A VR-based engine visualization and interaction platform designed to provide immersive learning and simulation experiences for complex engine systems.",
    subDescription: [
      "Developed interactive features such as X-Ray Vision, Separated View, Do-It-Yourself (manual assembly), and Show Working mode with animated workflows like airflow in jet engines and oil flow in diesel engines.",
      "Built automation tools for one-click engine integration, including automatic layer assignment, script setup, and feature integration, reducing setup time to 2–3 seconds.",
      "Created an AI-powered workflow using the Groq API and LLMs to analyze engine meshes, materials, and structures to automatically generate engine part names, descriptions, and audio integration.",
      "Developed additional optimization tools that reduced complete engine setup and configuration time from nearly 3 hours to approximately 3 minutes.",
    ],
    href: "https://drive.google.com/file/d/1jm9W2GjYiJyRqeArd4O7V4HdogQ-eCNI/view?usp=sharing",
    extraLinks: [
      {
        title: "Automated Unity Tools",
        href: "https://drive.google.com/file/d/1CltHXg4Jja4NTEKZUJrE6vRVYkeRFyvj/view?usp=sharing",
      },
    ],
    logo: "",
    image: "/assets/projects/EngineVR.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/EngineVR.jpg",
    tags: [
      {
        id: 1,
        name: "Unity VR",
        path: "/assets/logos/unity.png",
      },
      {
        id: 2,
        name: "C#",
        path: "/assets/logos/csharp.svg",
      },
      {
        id: 3,
        name: "AI Integration",
        path: "/assets/logos/react.svg",
      },
      {
        id: 4,
        name: "Automation",
        path: "/assets/logos/vitejs.svg",
      },
    ],
    hidden: true,
  },
  {
    id: 1,
    title: "DefenceVR | Multi-Device Radar Simulation for Indian Armed Forces",
    description: "A VR-based defence training simulator built for the Indian Armed Forces, featuring real-time multi-device synchronization over LAN.",
    subDescription: [
      "Developed a VR-based aircraft simulation in Unity with dual radar systems using client-server architecture.",
      "Implemented real-time LAN communication using Mirror TCP for persistent multi-device synchronization.",
      "Transmitted and visualized live aircraft data including coordinates, distance metrics, and positional tracking.",
      "Solved low-latency synchronization challenges to maintain real-time interaction across devices.",
      "Supported both same-system and cross-system deployment with stable client-server connection via IP address.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/VRDefenceSim.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/VRDefenceSim.jpg",
    tags: [
      {
        id: 1,
        name: "Unity VR",
        path: "/assets/logos/unity.png",
      },
      {
        id: 2,
        name: "Mirror TCP",
        path: "/assets/logos/csharp.svg",
      },
      {
        id: 3,
        name: "C#",
        path: "/assets/logos/csharp-pink.png",
      },
      {
        id: 4,
        name: "Networking",
        path: "/assets/logos/git.svg",
      },
    ],
    hidden: true,
  },
  {
    id: 2,
    title: "RealityDrop | Search Any 3D Model in AR",
    description:
      "One search box, millions of 3D models: find anything from furniture to Ferraris to animated characters and place it in your own space in AR.",
    subDescription: [
      "Search Sketchfab's library of millions of 3D models in the app and load any result into AR at runtime.",
      "Built markerless placement with AR Foundation, using plane detection and surface tracking.",
      "Move, scale, rotate and anchor objects with XR Interaction Toolkit, including animated models.",
      "Capture snapshots of the AR scene and share them straight from the app.",
    ],
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7529112311895117824/",
    logo: "",
    image: "/assets/projects/RealityDropShowcase.webp",
    // show the banner uncovered in the popup, with the name and description below it
    cleanBanner: true,
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/RealityDropShowcase.jpg",
    tags: [
      {
        id: 1,
        name: "C#",
        path: "/assets/logos/csharp.svg",
      },
      {
        id: 2,
        name: "ARFoundation",
        path: "/assets/logos/unity.png",
      },
      {
        id: 3,
        name: "Sketchfab API",
        path: "/assets/logos/cube.png",
      },
      {
        id: 4,
        name: "XR Toolkit",
        path: "/assets/logos/unity.png",
      },
    ],
  },
  {
    id: 3,
    title: "FurniSpace | Real-Time AR Furniture Try-On for Mobile",
    description:
      "A virtual furniture try-on mobile application that enables users to preview furniture in their own space using AR.",
    subDescription: [
      "Developed a real-time AR furniture placement app using Unity AR Foundation.",
      "Implemented plane detection, surface tracking, and accurate object scaling.",
      "Designed modular scenes and reusable UI components for category-based browsing.",
      "Focused on realistic placement and smooth user interactions.",
    ],
    href: "https://www.linkedin.com/posts/connectwith-debojitghosh_augmentedreality-unity3d-arfoundation-activity-7415061945059475457-pWuB?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEksQLgByly_V2bEFLZBNGq6fGTZybbLQKc",
    logo: "",
    image: "/assets/projects/TryMyFurnitureImg.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/TryMyFurnitureImg.jpg",
    tags: [
      {
        id: 1,
        name: "Unity",
        path: "/assets/logos/auth0.svg",
      },
      {
        id: 2,
        name: "ArFoundation",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "ARCore",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "C#",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 4,
    title: "TurbineAR | Interactive Jet Engine Visualization Simulator",
    description:
      "An educational AR simulator that visualizes a jet turbine with interactive internal components.",
    subDescription: [
      "Built an AR-based jet turbine visualization using Unity.",
      "Implemented component-level integration and disintegration of turbine parts.",
      "Used UI controls to explore internal structures like pipes and hulls.",
      "Designed for educational and training-based visualization.",
    ],
    href: "https://www.linkedin.com/posts/connectwith-debojitghosh_augmentedreality-unity3d-arcore-activity-7353015614275276800-9z8W?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEksQLgByly_V2bEFLZBNGq6fGTZybbLQKc",
    logo: "",
    image: "/assets/projects/JetTurbine.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/JetTurbine.jpg",
    tags: [
      {
        id: 1,
        name: "Vuforia",
        path: "/assets/logos/blazor.svg",
      },
      {
        id: 2,
        name: "AR Foundation",
        path: "/assets/logos/dotnetcore.svg",
      },
      {
        id: 3,
        name: "C#",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "Blender",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 5,
    title: "SpaceQuest | Progressive 2D Space Shooter with Particle Systems",
    description:
      "A space-themed 2D game featuring progressive difficulty and custom gameplay mechanics.",
    subDescription: [
      "Developed a complete 2D game using Unity.",
      "Implemented particle effects, scoring systems, and interactive UI.",
      "Designed progressive difficulty to enhance player engagement.",
      "Optimized performance for smooth gameplay.",
    ],
    href: "https://www.linkedin.com/posts/connectwith-debojitghosh_gamedevelopment-unity-unity2d-activity-7352317725932752896-G-II?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEksQLgByly_V2bEFLZBNGq6fGTZybbLQKc",
    logo: "",
    image: "/assets/projects/SpaceQuest2D.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/SpaceQuest2D.jpg",
    tags: [
      {
        id: 1,
        name: "2D-Physics",
        path: "/assets/logos/cplusplus.svg",
      },
      {
        id: 2,
        name: "C#",
        path: "/assets/logos/csharp.svg",
      },
      {
        id: 3,
        name: "Resource Pooling",
        path: "/assets/logos/git.svg",
      },
      {
        id: 4,
        name: "Game Design",
        path: "/assets/logos/microsoft.svg",
      },
    ],
  },
  {
    id: 6,
    title: "ARCompare | Research Study on Marker vs Markerless AR Techniques",
    description:
      "A research-focused AR application comparing marker-based and markerless AR techniques.",
    subDescription: [
      "Developed an application supporting both AR techniques in one system.",
      "Collected real-time statistics for performance comparison.",
      "Analyzed accuracy, stability, and usability for research purposes.",
      "Used results to evaluate real-world AR use cases.",
    ],
    href: "https://www.linkedin.com/posts/connectwith-debojitghosh_augmentedreality-unity3d-arfoundation-activity-7407703639550496768-oeOK?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEksQLgByly_V2bEFLZBNGq6fGTZybbLQKc",
    logo: "",
    image: "/assets/projects/ComparisonAppImg.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/ComparisonAppImg.jpg",
    tags: [
      {
        id: 1,
        name: "Unity",
        path: "/assets/logos/wordpress.svg",
      },
      {
        id: 2,
        name: "Vuforia",
        path: "/assets/logos/html5.svg",
      },
      {
        id: 3,
        name: "Markerbased",
        path: "/assets/logos/css3.svg",
      },
      {
        id: 4,
        name: "Markerless",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
  {
    id: 7,
    title: "Progressify | Agentic AI Adaptive Learning Platform with LLaMA 3.3",
    description: "",
    subDescription: [
      "LangGraph + Groq LLaMA 3.3-70B orchestrates a multi-step AI pipeline that generates checkpoints, study material, and MCQs for any topic via a FastAPI backend.",
      "Adaptive 70% mastery threshold with Feynman Teaching fallback — re-explains failed concepts using the LLM before regenerating harder assessments.",
      "React 18 custom UI with dark mode, real-time timer, mobile drawer sidebar, and bottom nav — zero UI frameworks.",
      "FastAPI + ChromaDB handles auth, score tracking, badges, and full session persistence across refreshes.",
    ],
    href: "https://agentic-ai-1-z3sp.onrender.com/",
    logo: "",
    image: "/assets/projects/AdaptiveLearning.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/AdaptiveLearning.jpg",
    tags: [
      {
        id: 1,
        name: "LangGraph",
        path: "/assets/logos/git.svg",
      },
      {
        id: 2,
        name: "Groq LLaMA",
        path: "/assets/logos/vitejs.svg",
      },
      {
        id: 3,
        name: "FastAPI",
        path: "/assets/logos/react.svg",
      },
      {
        id: 4,
        name: "ChromaDB",
        path: "/assets/logos/sqlite.svg",
      },
    ],
  },
  {
    id: 8,
  title: "BookWorm | Full-Stack Mobile App for Social Book Recommendations",
  description:
    "A full-stack mobile application for sharing book recommendations with images, ratings, and captions.",
  subDescription: [
    "Built a complete MERN-based backend using Express and MongoDB for scalable APIs.",
    "Implemented secure authentication using JWT for protected user actions.",
    "Integrated Cloudinary with Base64 uploads for efficient image handling.",
    "Developed a smooth, high-performance mobile UI using React Native (Expo).",
    "Used Zustand for state management and implemented infinite scrolling for better UX.",
  ],
    href: "",
    noLink: true,
    logo: "",
    image: "/assets/projects/bookworm.webp",
    // JPG link preview for the project page (WebP previews are unreliable on some platforms)
    ogImage: "/assets/projects/og/bookworm.jpg",
    tags: [
      {
        id: 1,
        name: "React Native",
        path: "/assets/logos/blazor.svg",
      },
      {
        id: 2,
        name: "MERN",
        path: "/assets/logos/azure.svg",
      },
      {
        id: 3,
        name: "MongoDB",
        path: "/assets/logos/stripe.svg",
      },
      {
        id: 4,
        name: "JWT",
        path: "/assets/logos/tailwindcss.svg",
      },
      { 
        id: 5, 
        name: "Cloudinary", 
        // path: "/assets/logos/cloudinary.svg" 
      },
    ],
  },
];

export const mySocials = [
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/connectwith-debojitghosh/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/debb_o__/",
    icon: "/assets/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "Associate Interactive Developer",
    summary: "WebAR & 3D brand campaigns for HDFC Bank, Tsingtao and The Collective; 60 FPS on mobile.",
    points: ["Fixed AR placement drift with 3-layer world anchoring.", "Built the company CMS with Groq LLM drafting and PR previews."],
    job: "Wavelaps · New Delhi",
    date: "Sep 2026 – Present",
    current: true,
    contents: [
      "Shipped 3 WebAR/3D brand campaigns (HDFC Bank Festive Treats, Tsingtao Lunar New Year AR and The Collective's Pass the Spark) with Three.js and 8th Wall.",
      "Fixed AR placement drift with 3-layer world anchoring while holding 60 FPS on mobile.",
      "Cut 3D model payloads from 17 MB to ~6 MB with Draco and gzip, and JS bundles from 350 KB to 235 KB.",
      "Built the company CMS (React, Cloudflare Workers, R2) with Groq LLM drafting and PR-based preview publishing.",
    ],
  },
  {
    title: "Unity Developer Intern",
    summary: "VR defence training simulator and EngineeringVR for IIT Roorkee; setup cut from ~3 hrs to ~3 min.",
    points: ["Real-time multi-device sync over LAN on a client-server setup.", "X-Ray, DIY Assembly and Show Working modes for engine training."],
    job: "Volga Infosys · Ludhiana",
    date: "Mar 2026 – Sep 2026",
    contents: [
      "Built a VR aircraft training simulator for Indian Defence with 2 synced radar stations on a client-server architecture.",
      "Developed EngineeringVR for IIT Roorkee with X-Ray, Separated View, DIY Assembly and Show Working modes.",
      "Automated engine setup with a Groq LLM tool, cutting it from ~3 hours to ~3 minutes.",
      "Synced live aircraft coordinates, distance and positional tracking across LAN devices in real time.",
    ],
  },
  {
    title: "AI Developer Intern",
    summary: "AI-powered apps, LLM agents and multi-step agentic workflows.",
    points: ["LLM agents with reasoning, memory and tool usage.", "Prototyped multi-agent systems for real-world integrations."],
    job: "GITCS · Guwahati",
    date: "Dec 2025 – Apr 2026",
    contents: [
      "Developed AI-powered applications and multi-step agentic workflows using LLMs and tool-calling.",
      "Built LLM-based agents with reasoning, memory and tool usage.",
      "Prototyped multi-agent systems for real-world integrations.",
    ],
  },
];

export const reviews = [
  {
    name: "Guitar",
    username: "@guitarist",
    body: "Self-taught musician with a passion for creating and performing music.",
    img: "https://robohash.org/jack",
  },
  {
    name: "Painting",
    username: "@artist",
    body: "8 years of formal painting training, exploring colors, forms, and visual storytelling.",
    img: "https://robohash.org/jill",
  },
  {
    name: "Calisthenics",
    username: "@calisthenics",
    body: "Dedicated to bodyweight training, improving strength, mobility, and balance.",
    img: "https://robohash.org/john",
  },
  {
    name: "Gym & Fitness",
    username: "@fitness",
    body: "Regularly lifting and training to stay healthy, disciplined, and energetic.",
    img: "https://robohash.org/alice",
  },
  {
    name: "Poetry",
    username: "@poet",
    body: "Writing poems to express thoughts, emotions, and creative ideas.",
    img: "https://robohash.org/bob",
  },
  {
    name: "Badminton",
    username: "@badminton",
    body: "Passionate player focused on agility, strategy, and competitive play.",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Reading",
    username: "@reader",
    body: "Enjoys books on psychology, personal growth, and financial education.",
    img: "https://robohash.org/dave",
  },
  {
    name: "Stock Market",
    username: "@investor",
    body: "Exploring stock markets, investments, and financial trends with curiosity.",
    img: "https://robohash.org/eve",
  },
];
