import { ServiceItem, ProjectItem, GalleryItem, ReviewItem, PricingPlan } from '../types';

export const AGENCY_INFO = {
  name: 'PixelCraft Studio',
  tagline: 'Creating Digital Experiences That Inspire, Impress and Grow Businesses.',
  heroHeadline: 'We Build Websites That Turn Visitors Into Customers.',
  heroSubtitle: 'We help ambitious businesses establish an unbeatable online presence through ultra-premium web design, cohesive brand identity, AI-powered media, 3D visualization, presentations and next-gen digital experiences.',
  founder: {
    name: 'Raja Singh Chauhan',
    role: 'Founder & Creative Director',
    bio: 'Visionary design technologist and digital strategist obsessed with crafting Apple-level digital products, high-conversion websites, and 3D web experiences that multiply business revenue.',
    image: 'https://images.pexels.com/photos/7752846/pexels-photo-7752846.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    email: 'raja@pixelcraftstudio.in',
    phone: '+91 98380 12345',
    experience: '8+ Years in Creative Tech & Web Architecture'
  },
  projectManager: {
    name: 'Neha',
    role: 'Project Manager & Client Success Lead',
    bio: 'Agile delivery orchestrator ensuring every PixelCraft client gets white-glove communication, pixel-perfect milestones on time, and relentless post-launch growth support.',
    image: 'https://images.pexels.com/photos/25651531/pexels-photo-25651531.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    email: 'neha@pixelcraftstudio.in',
    phone: '+91 98380 54321',
    experience: '6+ Years in Digital Production & Client Strategy'
  },
  address: {
    street: 'Airforce Road',
    area: 'Bakshi Ka Talab',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226201',
    landmark: 'Near Genius Library',
    fullAddress: 'Airforce Road, Bakshi Ka Talab, Lucknow (Near Genius Library), UP, India'
  },
  contact: {
    phone: '+91 98380 12345',
    whatsapp: '+919838012345',
    email: 'hello@pixelcraftstudio.in',
    workingHours: 'Mon - Sat: 9:00 AM - 8:30 PM IST'
  },
  stats: [
    { label: 'Client Satisfaction', value: '99.8%' },
    { label: 'Completed Digital Builds', value: '160+' },
    { label: 'Average Client ROI Growth', value: '3.8x' },
    { label: 'Google PageSpeed Score', value: '99/100' }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Premium Website Development',
    category: 'Engineering & UI/UX',
    tagline: 'High-speed, conversion-engineered digital flagships',
    description: 'We construct world-class, ultra-responsive websites tailored for maximum conversions, SEO dominance, and Apple-grade visual polish.',
    iconName: 'Globe',
    badge: 'Flagship Service',
    startingPriceINR: 14999,
    startingPriceUSD: 299,
    turnaroundDays: '5 - 12 Days',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
    features: [
      'Core Web Vitals 99+ Performance Guarantee',
      'Apple-inspired Smooth Micro-interactions',
      'Integrated WhatsApp & Direct Inquiry Automation',
      '100% Mobile & Retina Screen Optimization'
    ],
    subServices: [
      'Landing Pages',
      'Business Websites',
      'Restaurant Websites',
      'Hotel & Resort Websites',
      'Library Websites',
      'Salon Websites',
      'Portfolio Websites'
    ]
  },
  {
    id: 'branding',
    title: 'Logo Design & Brand Identity',
    category: 'Brand Architecture',
    tagline: 'Distinctive visual identities that command authority',
    description: 'From memorable vector logos to complete typography systems and brand books that make your company unmistakable in any market.',
    iconName: 'Sparkles',
    badge: 'High Impact',
    startingPriceINR: 7999,
    startingPriceUSD: 149,
    turnaroundDays: '3 - 7 Days',
    gradient: 'from-fuchsia-600 via-pink-600 to-rose-600',
    features: [
      'Custom Vector Logo Concepts & Iconography',
      'Typography, Color Psychology & Visual Guidelines',
      'Ready-to-Print Business Collateral & Digital Kit',
      'Full Copyright Transfer & Vector Source Files'
    ],
    subServices: [
      'Logo Design',
      'Complete Brand Identity',
      'Visual Style Guidelines',
      'Packaging & Signage',
      'Social Media Brand Kit'
    ]
  },
  {
    id: '3d-viz',
    title: '3D Product Models & Architecture',
    category: 'Spatial Visualization',
    tagline: 'Hyper-realistic 3D experiences in the browser',
    description: 'Breathtaking 3D product renders, spatial architectural walkthroughs, and interactive WebGL elements that amaze your prospects.',
    iconName: 'Box',
    badge: 'Award Tech',
    startingPriceINR: 19999,
    startingPriceUSD: 399,
    turnaroundDays: '7 - 14 Days',
    gradient: 'from-cyan-500 via-blue-600 to-indigo-700',
    features: [
      'Hyper-Realistic Texturing & Ray-traced Lighting',
      'Interactive 360° Browser Product Viewers',
      'Architectural Interior & Exterior Walkthroughs',
      '4K Ultra HD Promotional Render Exports'
    ],
    subServices: [
      '3D Product Models',
      '3D Architecture',
      'Interactive WebGL 3D',
      'Spatial Showcases',
      'Augmented Reality Ready Assets'
    ]
  },
  {
    id: 'data-viz',
    title: 'Data Visualization & Dashboards',
    category: 'Business Intelligence',
    tagline: 'Turn complex company data into clear actionable charts',
    description: 'Custom real-time analytical dashboards, interactive business reports, and KPI trackers built for seamless decision making.',
    iconName: 'BarChart3',
    badge: 'Enterprise Grade',
    startingPriceINR: 24999,
    startingPriceUSD: 499,
    turnaroundDays: '7 - 15 Days',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    features: [
      'Live Real-Time Data Feeds & API Sync',
      'Executive KPI Summary Visuals',
      'Export to PDF & Excel with 1-Click',
      'Granular Role-based Access Control'
    ],
    subServices: [
      'Interactive Dashboards',
      'Business Reports',
      'Sales & Revenue Metrics',
      'Financial Modeling Renders'
    ]
  },
  {
    id: 'presentations',
    title: 'Presentation & Pitch Deck Design',
    category: 'Strategic Storytelling',
    tagline: 'Investor-ready pitch decks that win multi-million deals',
    description: 'Stunning slide presentations in PowerPoint, Google Slides, and Keynote crafted to captivate investors and clients instantly.',
    iconName: 'Presentation',
    badge: 'Fundraising Ready',
    startingPriceINR: 8999,
    startingPriceUSD: 179,
    turnaroundDays: '3 - 6 Days',
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    features: [
      'Compelling Narrative Flow & Story Arc',
      'Custom Infographics & Visual Data Tables',
      'Master Template for Infinite Reusability',
      'Native PowerPoint & Google Slides Files'
    ],
    subServices: [
      'PowerPoint',
      'Google Slides',
      'Business Pitch Decks',
      'Keynote Corporate Overviews'
    ]
  },
  {
    id: 'ai-media',
    title: 'AI Video & Graphics Creation',
    category: 'Next-Gen Generative Media',
    tagline: 'Cinematic AI video production and dynamic brand graphics',
    description: 'Leveraging cutting-edge AI generative models to craft cinematic promo clips, AI avatar presenters, and high-engagement visuals.',
    iconName: 'Film',
    badge: 'AI Powered',
    startingPriceINR: 11999,
    startingPriceUSD: 239,
    turnaroundDays: '2 - 5 Days',
    gradient: 'from-violet-600 via-purple-600 to-pink-600',
    features: [
      'Studio Quality AI Avatars & Voiceovers',
      'Dynamic Cinematic Product Teaser Videos',
      'Automated Multi-Format Social Video Cuts',
      'Ultra High-Resolution Generative Assets'
    ],
    subServices: [
      'AI Video Creation',
      'AI Graphics',
      'Automated Social Reels',
      'Generative Visual Art'
    ]
  },
  {
    id: 'seo-perf',
    title: 'SEO Optimization & Growth',
    category: 'Search Dominance',
    tagline: 'Rank #1 on Google search results & dominate your local area',
    description: 'Data-driven on-page SEO, rich schema markup, local Lucknow Google Maps SEO, and blazing Core Web Vitals acceleration.',
    iconName: 'TrendingUp',
    badge: 'Top ROI',
    startingPriceINR: 9999,
    startingPriceUSD: 199,
    turnaroundDays: 'Ongoing / 7 Days',
    gradient: 'from-green-500 via-emerald-600 to-teal-700',
    features: [
      'Local Business Schema & Google Map Pack SEO',
      'Zero-Layout Shift & Sub-Second Page Loads',
      'Targeted Commercial Keyword Optimization',
      'Competitor Gap Analysis & Backlink Strategy'
    ],
    subServices: [
      'SEO Optimization',
      'Local Search Domination',
      'PageSpeed Acceleration',
      'Google Analytics 4 & Search Console Setup'
    ]
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance & 24/7 Care',
    category: 'Managed Cloud & Security',
    tagline: 'Flawless uptime, automated backups, and instant updates',
    description: 'Complete peace of mind. Neha and our technical support team handle hosting, security firewalls, speed monitoring, and content updates.',
    iconName: 'ShieldCheck',
    badge: 'Peace of Mind',
    startingPriceINR: 4999,
    startingPriceUSD: 99,
    turnaroundDays: 'Continuous',
    gradient: 'from-slate-700 via-slate-800 to-slate-900',
    features: [
      '24/7 Uptime & SSL Security Monitoring',
      'Daily Automated Cloud Snapshots',
      'Priority Turnaround WhatsApp Support Line',
      'Monthly Performance & Analytics Digest'
    ],
    subServices: [
      'Website Maintenance',
      'Cloud Server Management',
      'Security Patching',
      'On-Demand Content Updates'
    ]
  }
];

export const PORTFOLIO_DATA: ProjectItem[] = [
  {
    id: 'luxe-resort',
    title: 'The Royal Avadh Heritage Resort & Suites',
    category: 'Hospitality',
    client: 'Avadh Hospitality Group',
    location: 'Lucknow & Varanasi',
    year: '2025',
    image: 'https://images.pexels.com/photos/8312027/pexels-photo-8312027.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    summary: 'Luxury 5-star resort website with online suite booking, 360-degree virtual room tours, and multilingual concierge integration.',
    challenge: 'High bounce rate on legacy booking engine with slow 4.5s load times on mobile.',
    solution: 'Engineered custom Next.js frontend with Apple-inspired visual hierarchy, sub-second loads, and 1-click WhatsApp reservation.',
    metrics: [
      { label: 'Direct Bookings', value: '+310%' },
      { label: 'Mobile PageSpeed', value: '99/100' },
      { label: 'Booking Conversion', value: '4.8%' }
    ],
    tags: ['React 19', 'Luxury UI', 'Room Booking', 'WhatsApp API']
  },
  {
    id: 'aura-salon',
    title: 'Aura Luxe Aesthetics & Medical Spa',
    category: 'Salon & Wellness',
    client: 'Aura Skin & Hair Clinic',
    location: 'Lucknow',
    year: '2025',
    image: 'https://images.pexels.com/photos/6899538/pexels-photo-6899538.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    summary: 'High-end aesthetic clinic website with interactive treatment selector, automated client slot booking, and verified before/after showcase.',
    challenge: 'Clinic was relying on manual phone calls causing 40% abandoned inquiries during non-business hours.',
    solution: 'Designed a soothing minimalist website with automated 24/7 calendar appointment booking and WhatsApp confirmation.',
    metrics: [
      { label: 'Online Appointments', value: '+420%' },
      { label: 'Inquiry Response Time', value: 'Instant' },
      { label: 'Google Local Rank', value: '#1 in City' }
    ],
    tags: ['Web Design', 'Automated Booking', 'Local SEO', 'CRM Sync']
  },
  {
    id: 'genius-lib',
    title: 'Genius Study Hub & Digital Knowledge Library',
    category: 'Library & Edu',
    client: 'Genius Academy & Library',
    location: 'Bakshi Ka Talab, Lucknow',
    year: '2025',
    image: 'https://images.pexels.com/photos/35378714/pexels-photo-35378714.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    summary: 'Modern digital library portal with interactive seat booking, catalog search, student membership dashboard, and fee gateway.',
    challenge: 'Manual student seat registration and paper records leading to double bookings and lost student inquiries.',
    solution: 'Built an elegant dark/light theme web portal with live seat availability grid, digital ID passes, and automated renewal alerts.',
    metrics: [
      { label: 'Student Registrations', value: '1,200+' },
      { label: 'Seat Occupancy Rate', value: '98%' },
      { label: 'Admin Work Saved', value: '15 hrs/wk' }
    ],
    tags: ['Next.js', 'Seat Booking UI', 'Student Portal', 'Payment Gateway']
  },
  {
    id: 'velvet-dining',
    title: 'Velvet & Oak Fine Dining & Lounge',
    category: 'Hospitality',
    client: 'Velvet Gastronomy Group',
    location: 'Lucknow & Delhi NCR',
    year: '2024',
    image: 'https://images.pexels.com/photos/5676266/pexels-photo-5676266.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    summary: 'Cinematic restaurant website with interactive visual menu, chef table reservation system, and dynamic cocktail pairing guide.',
    challenge: 'Lost weekend table bookings due to static PDF menus and lack of mobile reservation flow.',
    solution: 'Crafted a dark-mode luxury culinary experience with 1-click table reservations and food photography animations.',
    metrics: [
      { label: 'Weekend Table Bookings', value: '+260%' },
      { label: 'Menu Dwell Time', value: '3m 42s' },
      { label: 'Customer Rating', value: '4.9 ★' }
    ],
    tags: ['Fine Dining UI', 'Visual Menu', 'Instant Booking', 'Motion Design']
  },
  {
    id: 'apex-saas',
    title: 'Apex Intelligence Analytics Platform',
    category: '3D & AI',
    client: 'Apex Global Tech',
    location: 'Global / Singapore',
    year: '2025',
    image: 'https://images.pexels.com/photos/17279854/pexels-photo-17279854.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    summary: 'B2B SaaS landing page & interactive dashboard with 3D product renders, real-time KPI metrics, and seamless Stripe billing.',
    challenge: 'High customer acquisition cost due to complex technical explanations on their old landing page.',
    solution: 'Revamped the entire design language with Apple-style feature bento grids and interactive live dashboard demos.',
    metrics: [
      { label: 'Trial Signups', value: '+380%' },
      { label: 'Conversion Rate', value: '8.4%' },
      { label: 'CAC Reduction', value: '-42%' }
    ],
    tags: ['B2B SaaS', '3D WebGL', 'Tailwind', 'Interactive Charts']
  },
  {
    id: 'zenith-brand',
    title: 'Zenith Architecture & Urban Planning',
    category: 'Branding',
    client: 'Zenith Studio',
    location: 'Lucknow & Mumbai',
    year: '2025',
    image: 'https://images.pexels.com/photos/16199067/pexels-photo-16199067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    summary: 'Complete brand identity, 3D architectural renders, luxury portfolio presentation decks, and bespoke web architecture.',
    challenge: 'Brand looked generic and struggled to win ₹50L+ high-ticket commercial architectural contracts.',
    solution: 'Executed full luxury rebranding, 3D architectural renders, and an Awwwards-worthy portfolio showcase.',
    metrics: [
      { label: 'Deal Size Growth', value: '3.4x' },
      { label: 'Pitch Deck Win Rate', value: '85%' },
      { label: 'Brand Recognition', value: 'Top 5 in Region' }
    ],
    tags: ['Complete Branding', '3D Architecture', 'Pitch Deck', 'Portfolio']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Apple-Grade Minimalist Workspace & Tech Stack',
    category: 'Websites & Engineering',
    image: 'https://images.pexels.com/photos/16323586/pexels-photo-16323586.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'wide',
    caption: 'Crafted with precision engineering and sleek aesthetics for high-growth digital companies.',
    client: 'PixelCraft Flagship Lab',
    tags: ['Web Design', 'Minimalism', 'Glassmorphism']
  },
  {
    id: 'g-2',
    title: 'Interactive Real-Time Analytics UI',
    category: 'Interactive Dashboards',
    image: 'https://images.pexels.com/photos/17279854/pexels-photo-17279854.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'square',
    caption: 'Dynamic color grading and live KPI tracking for modern executive teams.',
    client: 'Vibrant Data Corp',
    tags: ['Dashboard', 'Data Viz', 'SaaS UI']
  },
  {
    id: 'g-3',
    title: 'AI Generative Core & Dark Mode Interface',
    category: 'AI & 3D Solutions',
    image: 'https://images.pexels.com/photos/30530414/pexels-photo-30530414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'tall',
    caption: 'Next-generation AI conversational UI with sleek typography and ambient dark mode glow.',
    client: 'Cognitive AI Labs',
    tags: ['AI Interface', 'Dark Mode', 'Generative']
  },
  {
    id: 'g-4',
    title: 'Grand Marble Luxury Hotel Architecture',
    category: 'Hospitality & Resorts',
    image: 'https://images.pexels.com/photos/8312027/pexels-photo-8312027.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'wide',
    caption: 'Opulent hospitality website layout with marble columns, ambient lighting and direct booking.',
    client: 'Avadh Grand Palace',
    tags: ['Hospitality', 'Resort', 'Architecture']
  },
  {
    id: 'g-5',
    title: 'Modern Library & Quiet Study Hub',
    category: 'Library & Education',
    image: 'https://images.pexels.com/photos/35378714/pexels-photo-35378714.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'square',
    caption: 'Inspired by modern learning spaces near Genius Library, Bakshi Ka Talab Lucknow.',
    client: 'Genius Study Hub',
    tags: ['Education', 'Library', 'Clean Layout']
  },
  {
    id: 'g-6',
    title: 'Luxury Beauty & Medical Aesthetics Spa',
    category: 'Salon & Wellness',
    image: 'https://images.pexels.com/photos/6899538/pexels-photo-6899538.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'tall',
    caption: 'Serene wellness salon aesthetic with pastel accents, appointment scheduler and treatment cards.',
    client: 'Aura Skin Clinic',
    tags: ['Salon', 'Aesthetics', 'Wellness']
  },
  {
    id: 'g-7',
    title: 'Gourmet Mixology & Fine Dining Bar Experience',
    category: 'Hospitality & Resorts',
    image: 'https://images.pexels.com/photos/14133592/pexels-photo-14133592.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'square',
    caption: 'Ultra-luxurious cocktail & dining digital menu with vibrant food photography and table bookings.',
    client: 'Velvet Dining Lounge',
    tags: ['Restaurant', 'Fine Dining', 'Menu UI']
  },
  {
    id: 'g-8',
    title: 'Classical Mezzanine Architectural Corridor',
    category: 'AI & 3D Solutions',
    image: 'https://images.pexels.com/photos/16199067/pexels-photo-16199067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    aspect: 'wide',
    caption: 'High-fidelity 3D spatial renders showcasing architectural symmetry and depth.',
    client: 'Zenith Studio',
    tags: ['3D Modeling', 'Spatial', 'Architecture']
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    clientName: 'Vikramaditya Verma',
    role: 'Managing Director',
    company: 'Avadh Grand Resorts',
    avatar: 'https://images.pexels.com/photos/3156341/pexels-photo-3156341.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    quote: 'Raja Singh Chauhan and Neha transformed our resort website completely. Our direct WhatsApp bookings skyrocketed by over 300% within the first month. The luxury aesthetic is on par with international hotel chains.',
    metric: '+310% Direct Bookings',
    servicePurchased: 'Resort Website & 3D Tour',
    verified: true
  },
  {
    id: 'rev-2',
    clientName: 'Dr. Priya Singhania',
    role: 'Founder & Chief Aesthetician',
    company: 'Aura Luxe Skin Clinic',
    avatar: 'https://images.pexels.com/photos/7752788/pexels-photo-7752788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    quote: 'PixelCraft Studio is by far the most professional digital agency in Lucknow. Neha managed our project flawlessly with daily updates, and Raja delivered a website that looks like it belongs in Vogue. We rank #1 on Google Maps now!',
    metric: '#1 Local Google Rank',
    servicePurchased: 'Salon Website & Local SEO',
    verified: true
  },
  {
    id: 'rev-3',
    clientName: 'Anil Kumar Tiwari',
    role: 'Director',
    company: 'Genius Academy & Library Hub',
    avatar: 'https://images.pexels.com/photos/7752820/pexels-photo-7752820.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    quote: 'Being located near Genius Library in Bakshi Ka Talab, we needed a modern online seat registration portal. PixelCraft Studio built our system in under a week. Over 1,200 students registered seamlessly without any hiccups.',
    metric: '1,200+ Active Students',
    servicePurchased: 'Library Web App & Portal',
    verified: true
  },
  {
    id: 'rev-4',
    clientName: 'Siddharth Malhotra',
    role: 'Co-Founder & CEO',
    company: 'Nova SaaS Platforms',
    avatar: 'https://images.pexels.com/photos/7752822/pexels-photo-7752822.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    quote: 'Their presentation deck and 3D product visuals helped us close our seed funding round of ₹3.5 Crore. The attention to detail, micro-animations, and speed of delivery were beyond world-class.',
    metric: '₹3.5Cr Seed Round Funded',
    servicePurchased: 'Pitch Deck & 3D Visuals',
    verified: true
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Ideal for local businesses, salons, cafes & professionals launching their online presence.',
    priceINR: 14999,
    priceUSD: 299,
    deliveryTime: '4 - 7 Business Days',
    revisions: '3 Rounds of Revisions',
    ctaText: 'Choose Starter Plan',
    features: [
      'Custom 3 to 5 Page High-Speed Website',
      '100% Mobile & Retina Screen Responsive',
      'Direct WhatsApp & Call Click-to-Chat Integration',
      'Google Maps & Local SEO Schema Setup',
      'Fast SSL Certificate & Supercharged Hosting Setup',
      'Standard Contact Form & Email Alerts',
      '30 Days Free Post-Launch Support'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'Best for growing businesses, restaurants, resorts & clinics wanting maximum customer conversions.',
    priceINR: 29999,
    priceUSD: 599,
    popular: true,
    deliveryTime: '7 - 12 Business Days',
    revisions: 'Unlimited Revisions',
    ctaText: 'Claim Most Popular Plan',
    features: [
      'Up to 10 Ultra-Premium Custom Pages',
      'Apple-Style Micro-Interactions & Glassmorphism',
      'Online Appointment / Table / Seat Booking Engine',
      'Complete Logo & Brand Identity Color Kit',
      'Advanced On-Page SEO + Google PageSpeed 99+',
      'AI Generative Graphics & Stock Media Pack',
      'Interactive Fullscreen Gallery / Visual Menu',
      '60 Days Dedicated VIP Maintenance by Neha'
    ]
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Engineered for scaling enterprises needing 3D models, custom dashboards & marketing dominance.',
    priceINR: 54999,
    priceUSD: 1099,
    deliveryTime: '12 - 18 Business Days',
    revisions: 'Unlimited Revisions',
    ctaText: 'Supercharge My Business',
    features: [
      'Everything in Professional Plan',
      'Interactive 3D Product or Architectural Renders',
      'Custom Real-Time KPI Analytics Dashboard',
      'Investor-Ready PowerPoint & Google Slides Deck',
      'AI Promo Cinematic Teaser Video Production',
      'Payment Gateway Integration (Razorpay/Stripe)',
      'Multi-Language & High-Volume Server Setup',
      '90 Days Priority WhatsApp Support with Raja & Neha'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Tailored for large corporations, luxury hotel chains, and multi-branch institutions.',
    priceINR: 99999,
    priceUSD: 1999,
    deliveryTime: '18 - 30 Business Days',
    revisions: 'Bespoke / Continuous',
    ctaText: 'Request VIP Enterprise Scope',
    features: [
      'Bespoke Full-Stack Web Application / Multi-Portal',
      'Full WebGL 3D Spatial Walkthroughs',
      'Custom AI Chatbot trained on your business data',
      'Complete Omnichannel Brand System & Guidelines',
      'Dedicated Full-Time Senior Developer & PM Allocation',
      '99.99% Guaranteed SLA Uptime & Server Hardening',
      '1 Full Year 24/7 Managed Cloud Maintenance',
      'Direct On-Site & Executive Strategy Meetings'
    ]
  }
];

export const FAQS_DATA = [
  {
    q: 'How fast can PixelCraft Studio build and launch my website?',
    a: 'For our Starter and Professional plans, we typically design, build, and deploy your live website within 5 to 10 business days. For larger custom platforms with 3D elements or booking dashboards, our turnaround is 12 to 18 days. We work in rapid agile sprints led by our Project Manager Neha.'
  },
  {
    q: 'Why should local businesses in Lucknow choose PixelCraft Studio over cheap templates?',
    a: 'Generic WordPress templates are slow, vulnerable to hacks, and look identical to your competitors. PixelCraft Studio builds custom, hand-crafted digital flagships optimized for instant sub-second loading, local Google Maps ranking (#1 SEO), and WhatsApp direct conversions. Our websites turn visitors into paying customers immediately.'
  },
  {
    q: 'Can you build websites for restaurants, resorts, salons, or libraries?',
    a: 'Yes! We specialize in tailored sector experiences: online table bookings and QR menus for restaurants, luxury room showcases for resorts, automated slot scheduling for salons, and digital seat booking portals for libraries like our work near Genius Library in Bakshi Ka Talab.'
  },
  {
    q: 'Who will manage my project, and how do we communicate?',
    a: 'You will have direct access to our Founder Raja Singh Chauhan (for creative direction and strategy) and Project Manager Neha (for milestone tracking and updates) via a dedicated VIP WhatsApp group, phone calls, and video syncs.'
  },
  {
    q: 'Will my website work perfectly on smartphones and load fast?',
    a: 'Guaranteed. Every single PixelCraft Studio build is engineered with mobile-first responsiveness and passes Google Core Web Vitals with a 95-100 PageSpeed score.'
  },
  {
    q: 'Do you offer ongoing website maintenance and updates after launch?',
    a: 'Absolutely. Every plan includes free post-launch support, and we offer monthly maintenance plans where Neha and our team handle security updates, cloud backups, and content updates 24/7.'
  }
];
