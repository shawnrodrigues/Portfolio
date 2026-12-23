import { Profile, Education, Certification, Project, Skill, Experience, YouTubeChannel, ExtracurricularActivity } from '../types/portfolio';

/*
===============================================================================
                        EXPERIENCE DATE OPTIONS
===============================================================================

Date Options (choose ONE):
- startDate + endDate: '2020-08' to '2022-06' (date range)
- fixedDate: '2024' or 'Current' (single date)

Badge Options:
- isCurrent: true (shows "Current" badge)
- badges: ['Side Hustle', 'Part-time', 'Internship'] (custom badges)

===============================================================================
*/

export const profile: Profile = {
  name: 'Shawn Ignace Rodrigues',
  title: 'Computer Engineer',
  bio: "I'm a Computer Engineering student passionate about technology, software development, and creative digital projects. With a strong foundation in programming, networking, and cybersecurity from my Diploma and B.E. in Computer Engineering, I love building tools that make digital workflows smarter, a program designed to make searching inside images and PDFs effortless. Alongside my technical journey, I also create content on YouTube under the name Coconut Gamer, where I explore gaming, tech reviews, and tutorials.",
  email: 'shawn.rodrigues3308@gmail.com',
  github: 'https://github.com/shawnrodrigues',
  linkedin: 'https://www.linkedin.com/in/shawn3308/',
  discord: 'coconutplayz', // Update with your actual Discord username
  avatarUrl: ''
};

export const education: Education[] = [
  {
    id: '1',
    institution: 'Agnel Polytechnic Verna-Goa',
    degree: 'Diploma in Computer Engineering',
    location: 'India, Goa',
    startDate: '2019',
    endDate: '2022',
    description: 'Focused on the fundamentals of computer science, software development, and networking. Gained hands-on experience in programming, database management, hardware systems, and project-based learning to build a strong technical foundation for real-world applications.'
  },
  {
    id: '2',
    institution: 'Fr. Agnel Multipurpose High School',
    degree: 'SSC Grade X',
    location: 'India, Goa',
    startDate: '2018',
    endDate: '2019',
    description: 'Completed schooling with a solid academic base and active involvement in various school activities and projects.'
  },
  {
    id: '3',
    institution: 'Padre Conceição College of Engineering',
    degree: 'Bachelor of Engineering in Computer Engineering',
    location: 'India, Goa',
    startDate: '2022',
    endDate: '2026',
    description: 'Developed strong technical expertise in software development, computer networks, and system design. Gained hands-on experience through academic projects, teamwork, and practical learning in emerging technologies.'
  },
];

export const certifications: Certification[] = [
  {
    id: '1',
    title: 'Fortinet Certified Fundamentals in Cybersecurity',
    issuer: 'Fortinet',
    issueDate: '2025-09',
    credentialId: '3320757142SR'
  },
  {
    id: '2',
    title: 'Fortinet Certified Associate in Cybersecurity',
    issuer: 'Fortinet',
    issueDate: '2025-09',
    credentialId: '2950813004SR'
  },
  {
    id: '3',
    title: 'FCA - FortiGate 7.6 Operator Self-Paced',
    issuer: 'Fortinet',
    issueDate: '2025-09',
  },
  {
    id: '4',
    title: 'FCF - Technical Introduction to Cybersecurity 2.0',
    issuer: 'Fortinet',
    issueDate: '2025-09',
  },
  {
    id: '5',
    title: 'FCF - Getting Started in Cybersecurity 3.0',
    issuer: 'Fortinet',
    issueDate: '2025-09',
  },
  {
    id: '6',
    title: 'Industry Internship Program “TechStatic 2024”',
    issuer: 'Fluxatic™ Global',
    issueDate: '2024',
  },
  {
    id: '7',
    title: 'Introduction to Internet of Things (IoT)',
    issuer: 'NPTEL',
    issueDate: '2024',
  },
  {
    id: '8',
    title: 'Introduction to DevOps',
    issuer: 'Great Learning',
    issueDate: '2026',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Promply V2',
    description: 'Promply-V2 is an intelligent search and extraction program that allows users to easily find and analyze information from image and PDF files. Using OCR (Optical Character Recognition) and natural language processing, the program converts non-searchable documents into searchable data, making it simpler to locate text, keywords, or topics within visual or scanned content.',
    technologies: ['Python', 'OCR (Optical Character Recognition)', 'PDF Processing Libraries', 'Text Search & Indexing'],
    featured: true,
    githubUrl: 'https://github.com/shawnrodrigues/Promply-V2'
  },
  {
    id: '2',
    title: 'Goan Traders',
    description: 'Goan Traders is a full-stack web application designed to provide a seamless online shopping experience for building materials and cement. The platform enables customers to browse products, place orders, and get in touch with support effortlessly. The project emphasizes usability, secure transactions, and efficient product management for local businesses in the construction industry.',
    technologies: ['Astro', 'JavaScript'],
    featured: false,
    liveUrl: 'https://goantraders.com/',
    githubUrl: 'https://github.com/shawnrodrigues/Goan-Traders'
  },
  {
    id: '3',
    title: 'LIFI (Light Fidelity) Communication System',
    description: 'A proof-of-concept hardware project demonstrating LiFi (Light Fidelity), a wireless communication technology that uses visible light to transmit high-speed, bi-directional data. The system is built around an **Arduino Uno**, utilizing LEDs and a Light Dependent Resistor (LDR) for signal modulation and detection. The project showcases how light intensity modulation can be used to send and receive data.',
    technologies: ['C++', 'Arduino Uno', 'LDR/LED', 'SD Library'],
    featured: true,
    liveUrl: 'https://www.youtube.com/watch?v=2KlDNONzeZ8',
    githubUrl: 'https://github.com/shawnrodrigues/LIFI'
  },
  {
  id: '4',
  title: 'Dual-ISP Home Network Infrastructure with Load Balancing',
  description: 'A self-designed and implemented home network infrastructure project focused on reliability, performance, and scalability. The setup includes a dual-ISP load balancer for automatic failover and bandwidth distribution, along with a TP-Link Deco Mesh Wi-Fi system deployed across multiple floors to ensure seamless wireless coverage.',
  technologies: [
    'Dual ISP Load Balancing',
    'Router & Switch Configuration',
    'DHCP / NAT / Port Forwarding',
    'QoS & Traffic Management',
  ],
  featured: false,
  liveUrl: '',
  githubUrl: ''
  },
];

export const skills: Skill[] = [
  { id: '1', name: 'VMware Workstation', category: 'Tools & Platforms', proficiency: 90 },
  { id: '2', name: 'Docker', category: 'Tools & Platforms', proficiency: 85 },
  { id: '3', name: 'VirtualBox', category: 'Tools & Platforms', proficiency: 88 },
  { id: '4', name: 'VS Code', category: 'Tools & Platforms', proficiency: 80 },
  { id: '5', name: 'NGINX / Apache', category: 'Tools & Platforms', proficiency: 75 },


  { id: '6', name: 'System Administration', category: 'Other Technical Areas', proficiency: 70 },
  { id: '7', name: 'IoT fundamentals', category: 'Other Technical Areas', proficiency: 82 },
  { id: '8', name: 'Cloud basics (AWS/Azure)', category: 'Other Technical Areas', proficiency: 65 },


  { id: '9', name: 'PostgreSQL/MongoDB', category: 'Database', proficiency: 78 },
  { id: '10', name: 'MongoDB', category: 'Database', proficiency: 72 },
  { id: '11', name: 'SQLite', category: 'Database', proficiency: 80 },


  { id: '12', name: 'AWS', category: 'Cloud Platforms', proficiency: 75 },
  { id: '13', name: 'Azure', category: 'Cloud Platforms', proficiency: 70 },
  { id: '22', name: 'Google Cloud (basic deployment)', category: 'Cloud Platforms', proficiency: 70 },



  { id: '14', name: 'Network Configuration', category: 'Networking', proficiency: 68 },
  { id: '15', name: 'TCP/IP', category: 'Networking', proficiency: 68 },
  { id: '16', name: 'Firewalls', category: 'Networking', proficiency: 68 },
  { id: '17', name: 'Load Balancing', category: 'Networking', proficiency: 68 },
  { id: '18', name: 'Network Monitoring', category: 'Networking', proficiency: 68 },

  { id: '19', name: 'Fortinet Certified (FCF, FCA)', category: 'Cybersecurity', proficiency: 68 },
  { id: '20', name: 'Threat Awareness', category: 'Cybersecurity', proficiency: 68 },
  { id: '21', name: 'VPNs', category: 'Cybersecurity', proficiency: 68 }
];

export const experience: Experience[] = [
  {
    id: '1',
    company: 'BHUMISETU HOLIDAYS PRIVATE LIMITED',
    position: 'Network Support & Operations Intern',
    location: 'Remote',
    fixedDate: '2025 - 2026',
    isCurrent: false,
    badges: ['Internship'],
    description: 'Assisted with basic network infrastructure monitoring, maintenance and troubleshooting, gaining practical exposure to LAN/WAN networking, network connectivity, system administration and IT infrastructure management.',
    achievements: [
      'Assisted with basic network infrastructure monitoring and maintenance.',
      'Gained practical knowledge of LAN/WAN configuration, routers, switches and network connectivity.',
      'Worked with IP addressing, DHCP, DNS and basic network troubleshooting.',
      'Assisted in identifying and resolving internet connectivity, hardware and software issues.',
      'Gained exposure to network monitoring tools, system administration and Linux fundamentals.',
      'Developed an understanding of network security, firewall basics and IT infrastructure management.'
    ]
  },
  {
    id: '2',
    company: 'ZAP-Hosting',
    position: 'Official Brand Content Creator (YouTube & Social Media)',
    location: 'Remote',
    fixedDate: '2019 - Present',
    isCurrent: true, // Shows "Current" badge
    badges: ['Side Hustle'], // Custom badges
    description: 'Served as a Brand Ambassador and content expert, producing educational and engaging video content to promote ZAP-Hosting range of products, including game servers, dedicated servers, and hosting infrastructure.',
    achievements: [
      'Produced over 100+ high-quality video tutorials and product reviews, significantly increasing brand awareness and product understanding',
      'Drove measurable traffic and sign-ups to ZAP-Hosting services via dedicated affiliate links and clear calls-to-action in video descriptions',
      'Monitored audience feedback and engagement to provide direct, actionable insights to the marketing and product development teams'
    ]
  },
  {
    id: '3',
    company: 'Goan Traders',
    position: 'IT Support Associate & Sales',
    location: 'Goa, India', // <<-- EDIT THIS LOCATION IF NEEDED
    fixedDate: '2023 - 2025', // <<-- EDIT THESE DATES
    isCurrent: false,
    badges: ['Part-time'], // Custom badges
    description: 'Managed frontline sales operations while providing essential technical support to ensure seamless functioning of internal IT systems, inventory management, and point-of-sale (POS) equipment.',
    achievements: [
      'Successfully managed end-to-end sales processes, consistently achieving and exceeding monthly sales targets',
      'Provided first-line IT support, diagnosing and resolving hardware and software issues for staff, minimizing operational downtime',
      'Maintained and configured Point-of-Sale (POS) systems and inventory management software, ensuring accurate transaction processing',
      'Trained new employees on sales protocols, product knowledge, and basic IT troubleshooting procedures'
    ]
  },
  {
    id: '4',
    company: 'Fluxatic Global UI/UX',
    position: 'Intern UI/UX Designer',
    location: 'India',
    fixedDate: '2021',
    badges: ['Internship'],
    isCurrent: false, // Past internship, no badge
    description: 'Collaborated with the design team to create intuitive user interfaces for web and mobile applications. Focused on enhancing user experience through research, wireframing, and prototyping.',
    achievements: [
        'Assisted in designing user-friendly interfaces for mobile applications',
        'Conducted user research to understand pain points and improve product interactions',
        'Created wireframes, prototypes, and high-fidelity designs using industry-standard tools',
        'Worked closely with developers to ensure seamless implementation of UI components',
        'Participated in design reviews, iterating based on feedback and usability testing',
        'Explored trends in UI/UX to bring fresh perspectives to the design team'
    ]
  },
  {
    id: '5',
    company: 'Gamerscord',
    position: 'Content Writer & Tech Blogger (Side Project)',
    location: 'Chandigarh Remote', // <<-- EDIT THIS LOCATION IF NEEDED
    fixedDate: '2021', // <<-- EDIT THESE DATES
    isCurrent: false,
    badges: ['Side Hustle'],
    description: 'Contributed as a founding team member and Content Writer for a collaborative side project, creating engaging blog content focused on technology, gaming news, hardware reviews, and general industry trends.',
    achievements: [
      'Authored and edited 30+ blog posts and articles, maintaining a consistent publication schedule across diverse topics in tech and gaming',
      'Conducted research on emerging hardware and software to provide readers with well-informed reviews and analysis',
      'Utilized SEO best practices in content creation to improve visibility and organic traffic for blog posts',
      'Collaborated with fellow team members on content strategy, editing cycles, and blog promotion across social media platforms'
    ]
  },
  {
    id: '6',
    company: 'Zap-Hosting',
    position: 'Support Intern',
    location: 'Germany (Remote)',
    fixedDate: '2020',
    isCurrent: false, // Past internship, no badge
    badges: ['Internship'], // Custom badges
    description: 'Assisted over 150 individuals in setting up Linux servers. Provided technical support and troubleshooting for hosting services.',
    achievements: [
        'Led a team of 5 members',
        'Provided guidance on Linux server operations (Adding Swap, ssh)',
        'Learned about Linux firewalls during the process'
    ]
  },
  {
    id: '7',
    company: 'Internship At Hexcoders',
    position: 'Web Development Intern',
    location: 'Goa, India',
    fixedDate: '2022',
    badges: ['Internship'],
    isCurrent: false, // Past internship, no badge
    description: 'Worked on web development projects, contributing to both front-end and back-end tasks. Gained experience in building responsive websites and collaborating with a development team.',
    achievements: [
        'Developing UI and interface using Figma',
        'Development in PHP, Bootstrap',
        'Designing a website',
        'Digital designs'
    ]
  },
  {
    id: '8',
    company: 'Residential Network & Surveillance Infrastructure',
    position: 'Network & Security Systems Engineer',
    location: 'Goa, India',
    fixedDate: '2026',
    badges: ['Home Project'],
    isCurrent: false,
    description: 'Designed, deployed, and commissioned a full end-to-end IP network and physical security infrastructure for a residential property. The project encompassed structured network planning, managed switching, mesh wireless distribution, and a dedicated IP camera surveillance system with centralised NVR recording — delivering enterprise-grade reliability in a residential environment.',
    achievements: [
      'Architected and implemented a layered network topology, configuring a managed network switch with VLAN segmentation to logically isolate the IoT surveillance traffic from the primary LAN, reducing broadcast domain congestion and mitigating lateral movement risks',
      'Deployed and configured a TP-Link Deco mesh Wi-Fi system across multiple nodes, performing channel planning and band steering optimisation to ensure seamless roaming coverage with minimal interference throughout the entire property',
      'Planned and executed structured cabling runs for the surveillance sub-network, performing cable terminations and continuity testing to guarantee signal integrity across all PoE (Power over Ethernet) drops',
      'Installed and commissioned 8 high-resolution IP cameras, configuring individual stream parameters (resolution, frame rate, bitrate), motion detection zones, and RTSP endpoints for each unit within the NVR management interface',
      'Configured the Network Video Recorder (NVR) for centralised video management, setting up continuous and motion-triggered recording schedules, storage retention policies, and remote viewing access via secure credentials',
      'Conducted end-to-end system validation including network throughput testing, camera feed latency checks, NVR playback verification, and failover behaviour assessment to confirm stable 24/7 operational readiness'
    ]
  },
];

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
  };
}

const youtubeChannel: YouTubeChannel = {
  id: '1',
  channelName: 'Coconut Gamer',
  channelUrl: 'http://youtube.com/coconutgamer', // Update with your actual channel URL
  logoUrl: 'https://yt3.googleusercontent.com/hGtINWDVh5Dp3qachWh7tO5HD7I9l3PAxDevKNbHhWu3yBvzms1AqWzmG6wfrykY0pyAJZpXHA=s160-c-k-c0x00ffffff-no-rj', // Update with your actual channel logo URL
  description: 'Welcome to Coconut Gamer! Join me as I explore the latest games, share tech reviews, and create tutorials. From gaming adventures to tech insights, this channel is all about discovering and sharing the digital world together.',
  subscriberCount: '1K+', // Update with actual numbers
  totalViews: '50K+', // Update with actual numbers
  videoCount: '25+', // Update with actual numbers
  featuredVideos: [
    {
      id: '1',
      title: 'How To Migrate Pterodactyl Panel From One Machine To Other Machine | Latest Tutorial!!',
      description: 'A comprehensive guide to starting your journey in game development',
      videoUrl: 'https://www.youtube.com/watch?v=7HYf7b8vagY', // Update with actual video URLs
      thumbnailUrl: 'https://img.youtube.com/vi/7HYf7b8vagY/maxresdefault.jpg', // Update with actual thumbnail
      views: '2.2K',
      publishedDate: '2024-08'
    },
    {
      id: '2',
      title: 'How To Install Pterodactyl Panel : No Domain Needed! | 2024 Tutorial',
      description: 'The process of installing the Pterodactyl panel without the need for a domain.',
      videoUrl: 'https://www.youtube.com/watch?v=Rcsd7AmFnAc',
      thumbnailUrl: 'https://img.youtube.com/vi/Rcsd7AmFnAc/maxresdefault.jpg',
      views: '20K',
      publishedDate: 'Feb 8, 2024'
    },
    {
      id: '3',
      title: 'How to set up a database in Pterodactyl ',
      description: 'Step-by-step tutorial on creating a simple game from scratch',
      videoUrl: 'https://www.youtube.com/watch?v=BJdS_jIYxEM&t=17s', // Update with actual video URLs
      thumbnailUrl: 'https://img.youtube.com/vi/BJdS_jIYxEM/maxresdefault.jpg', // Update with actual thumbnail
      views: '17K',
      publishedDate: 'Feb 15, 2024'
    }
  ]
};

export const extracurricularActivities: ExtracurricularActivity[] = [
  {
    id: '1',
    title: 'YouTube Content Creator',
    type: 'youtube',
    description: 'Creating educational and entertaining content about gaming, technology, and tutorials',
    startDate: '2020',
    endDate: null,
    status: 'active',
    details: youtubeChannel,
    achievements: [
      'Built a community of 1K+ subscribers',
      'Generated 50K+ total views across all content',
      'Created 25+ educational and gaming videos',
      'Established consistent content creation schedule'
    ]
  },
  {
    id: '2',
    title: 'ZAP-Hosting Official Channel Partner',
    type: 'other',
    description: 'Exclusive channel partnership with ZAP-Hosting, Europe\'s leading game server and web hosting provider. Creating engaging content, tutorials, and promoting cutting-edge hosting solutions to empower the gaming community worldwide.',
    startDate: '2024',
    endDate: null,
    status: 'active',
    details: {
      partnershipType: 'Official Channel Partner',
      company: 'ZAP-Hosting',
      website: 'https://zap-hosting.com/dedicatedservers',
      logoUrl: 'https://cdn.brandfetch.io/idcW9twIpb/w/800/h/908/theme/light/symbol.png?c=1bxid64Mup7aczewSAYMX&t=1741944027918', // You can replace this with any logo URL
      description: 'Europe\'s #1 Game Server & Web Hosting Provider',
      specialties: ['Game Server Hosting', 'Web Hosting', 'VPS Solutions', 'Dedicated Servers'],
      partnerBenefits: ['Exclusive Content Creation', 'Technical Support', 'Community Engagement', 'Product Innovation'],
      established: '2010',
      reach: 'Global Gaming Community'
    },
    achievements: [
      '🎮 Established exclusive partnership with Europe\'s leading hosting provider',
      '📈 Created high-impact promotional content for gaming server solutions',
      '🎯 Delivered hosting recommendations to 50K+ gaming community members',
      '🚀 Collaborated on innovative technical content and tutorials',
      '⚡ Promoted cutting-edge ZAP-Hosting infrastructure solutions',
      '🏆 Contributed to ZAP-Hosting\'s community growth and engagement'
    ]
  }
  // Add more extracurricular activities here in the future
];

export const themes: Theme[] = [
  {
    id: 'default',
    name: 'Default Blue',
    colors: {
      primary: '#3b82f6',
      secondary: '#1e40af',
      accent: '#06b6d4',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e5e7eb'
    }
  },
  {
    id: 'dark',
    name: 'Dark Mode',
    colors: {
      primary: '#60a5fa',
      secondary: '#3b82f6',
      accent: '#22d3ee',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
      border: '#334155'
    }
  },
  {
    id: 'green',
    name: 'Nature Green',
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      background: '#ffffff',
      surface: '#f0fdf4',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#d1fae5'
    }
  },
  {
    id: 'orange',
    name: 'Sunset Orange',
    colors: {
      primary: '#f97316',
      secondary: '#ea580c',
      accent: '#fb923c',
      background: '#ffffff',
      surface: '#fffbeb',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fed7aa'
    }
  },
  {
    id: 'pink',
    name: 'Rose Pink',
    colors: {
      primary: '#ec4899',
      secondary: '#be185d',
      accent: '#f472b6',
      background: '#ffffff',
      surface: '#fdf2f8',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fce7f3'
    }
  },
  {
    id: 'red',
    name: 'Fire Red',
    colors: {
      primary: '#ef4444',
      secondary: '#dc2626',
      accent: '#f87171',
      background: '#ffffff',
      surface: '#fef2f2',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fecaca'
    }
  },
  {
    id: 'indigo',
    name: 'Deep Indigo',
    colors: {
      primary: '#6366f1',
      secondary: '#4f46e5',
      accent: '#818cf8',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e0e7ff'
    }
  },
  {
    id: 'teal',
    name: 'Ocean Teal',
    colors: {
      primary: '#14b8a6',
      secondary: '#0f766e',
      accent: '#5eead4',
      background: '#ffffff',
      surface: '#f0fdfa',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#99f6e4'
    }
  },
  {
    id: 'yellow',
    name: 'Golden Yellow',
    colors: {
      primary: '#eab308',
      secondary: '#ca8a04',
      accent: '#fde047',
      background: '#ffffff',
      surface: '#fefce8',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fef3c7'
    }
  },
  {
    id: 'emerald',
    name: 'Emerald Green',
    colors: {
      primary: '#10b981',
      secondary: '#047857',
      accent: '#6ee7b7',
      background: '#ffffff',
      surface: '#ecfdf5',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#a7f3d0'
    }
  },
  {
    id: 'violet',
    name: 'Electric Violet',
    colors: {
      primary: '#8b5cf6',
      secondary: '#7c3aed',
      accent: '#c4b5fd',
      background: '#ffffff',
      surface: '#faf5ff',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e9d5ff'
    }
  },
  {
    id: 'cyan',
    name: 'Bright Cyan',
    colors: {
      primary: '#06b6d4',
      secondary: '#0891b2',
      accent: '#67e8f9',
      background: '#ffffff',
      surface: '#ecfeff',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#a5f3fc'
    }
  },
  {
    id: 'lime',
    name: 'Electric Lime',
    colors: {
      primary: '#65a30d',
      secondary: '#4d7c0f',
      accent: '#a3e635',
      background: '#ffffff',
      surface: '#f7fee7',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#d9f99d'
    }
  },
  {
    id: 'amber',
    name: 'Warm Amber',
    colors: {
      primary: '#d97706',
      secondary: '#b45309',
      accent: '#fbbf24',
      background: '#ffffff',
      surface: '#fffbeb',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fde68a'
    }
  },
  {
    id: 'slate',
    name: 'Cool Slate',
    colors: {
      primary: '#64748b',
      secondary: '#475569',
      accent: '#94a3b8',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e2e8f0'
    }
  },
  {
    id: 'rose',
    name: 'Romantic Rose',
    colors: {
      primary: '#f43f5e',
      secondary: '#e11d48',
      accent: '#fb7185',
      background: '#ffffff',
      surface: '#fff1f2',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fda4af'
    }
  },
  {
    id: 'fuchsia',
    name: 'Neon Fuchsia',
    colors: {
      primary: '#d946ef',
      secondary: '#c026d3',
      accent: '#e879f9',
      background: '#ffffff',
      surface: '#fdf4ff',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#f0abfc'
    }
  },
  {
    id: 'darkRed',
    name: 'Dark Crimson',
    colors: {
      primary: '#f87171',
      secondary: '#ef4444',
      accent: '#fca5a5',
      background: '#0c0a09',
      surface: '#1c1917',
      text: '#f5f5f4',
      textSecondary: '#a8a29e',
      border: '#44403c'
    }
  },
  {
    id: 'midnight',
    name: 'Midnight Blue',
    colors: {
      primary: '#60a5fa',
      secondary: '#3b82f6',
      accent: '#93c5fd',
      background: '#030712',
      surface: '#111827',
      text: '#f9fafb',
      textSecondary: '#9ca3af',
      border: '#374151'
    }
  },
  {
    id: 'neon',
    name: 'Neon Glow',
    colors: {
      primary: '#00ff88',
      secondary: '#00cc6a',
      accent: '#44ffaa',
      background: '#0a0a0a',
      surface: '#1a1a1a',
      text: '#ffffff',
      textSecondary: '#cccccc',
      border: '#333333'
    }
  },
  {
    id: 'sunset',
    name: 'Tropical Sunset',
    colors: {
      primary: '#ff6b35',
      secondary: '#ff5722',
      accent: '#ff8a50',
      background: '#fff8f5',
      surface: '#fff0e6',
      text: '#2d1b69',
      textSecondary: '#5a4fcf',
      border: '#ffcc99'
    }
  }
];
