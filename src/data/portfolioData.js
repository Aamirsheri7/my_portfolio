export const personalInfo = {
  name: "Mohammad Aamir",
  title: "React Native & React.js Developer",
  experienceYears: "4+ Years",
  experienceSummary: "4+ years across React Native, React.js & Next.js",
  location: "Noida Sector-62, India",
  email: "moaamir845@gmail.com",
  phone: "+91 6395682862",
  whatsappUrl: "https://wa.me/916395682862?text=Hi%20Mohammad%20Aamir,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect!",
  linkedin: "https://linkedin.com/in/aamir-react-native",
  linkedinHandle: "in/aamir-react-native",
  github: "https://github.com",
  bio: "Passionate cross-platform mobile and frontend engineer specializing in high-performance React Native (iOS & Android) and modern React.js/Next.js web applications. Proven track record delivering 8+ production apps across e-commerce, fintech, blockchain, logistics, and healthcare with 10K+ Play Store downloads and ultra-responsive real-time architectures.",
  stats: [
    { label: "Production Apps", value: "8+", detail: "Across iOS, Android & Web" },
    { label: "Play Store Downloads", value: "10K+", detail: "On live flagship apps" },
    { label: "Experience", value: "4+ Yrs", detail: "Hands-on engineering" },
    { label: "API Latency Tuning", value: "~80ms", detail: "Optimistic UI & caching" },
  ],
};

export const skillsData = {
  mobile: {
    title: "Mobile Development",
    skills: [
      { name: "React Native", level: 95, highlight: true },
      { name: "iOS Development", level: 85 },
      { name: "Android Development", level: 88 },
      { name: "Cross-Platform Apps", level: 95, highlight: true },
      { name: "WebView & Native Modules", level: 85 },
      { name: "FlatList Virtualization & Tuning", level: 92, highlight: true },
      { name: "App Store & Play Store Deployment", level: 90, highlight: true },
    ],
  },
  web: {
    title: "Web & Frontend",
    skills: [
      { name: "React.js", level: 92, highlight: true },
      { name: "Next.js", level: 85, highlight: true },
      { name: "TypeScript", level: 90, highlight: true },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "HTML5 & CSS3", level: 95 },
      { name: "Responsive UI Architecture", level: 94 },
      { name: "Figma to Code", level: 92 },
    ],
  },
  stateAndRealtime: {
    title: "State & Real-Time Sync",
    skills: [
      { name: "Redux Toolkit", level: 92, highlight: true },
      { name: "Zustand", level: 90, highlight: true },
      { name: "RTK Query", level: 88, highlight: true },
      { name: "WebSockets", level: 88, highlight: true },
      { name: "WebRTC", level: 80 },
      { name: "Context API", level: 90 },
      { name: "Live Data Synchronization", level: 88 },
    ],
  },
  backendAndCloud: {
    title: "APIs, Auth & Cloud",
    skills: [
      { name: "REST APIs & JSON", level: 95, highlight: true },
      { name: "Firebase Auth & Realtime DB", level: 90, highlight: true },
      { name: "HTTP Interceptors & Retry Logic", level: 92 },
      { name: "JWT & Token Management", level: 90 },
      { name: "AWS Integration", level: 82 },
      { name: "Performance Profiling", level: 88 },
    ],
  },
  toolsAndDevOps: {
    title: "Tools & Ecosystem",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "Android Studio & Xcode", level: 88 },
      { name: "Tamagui & Material UI", level: 85 },
      { name: "Linux & macOS", level: 88 },
      { name: "Agile & Scrum Sprints", level: 90 },
      { name: "Staged Rollouts & Versioning", level: 90 },
    ],
  },
};

export const projectsData = [
  {
    id: "gurukul-edtech",
    title: "Gurukul — K-12 EdTech Mobile App",
    subtitle: "Dual-Theme Learning Platform (Classes 7–12, CBSE & State Boards) • Patna, Bihar",
    location: "Patna, Bihar",
    category: "mobile",
    secondaryCategory: "edtech",
    description:
      "Production-structured, dual-theme (Light & Pure OLED Dark) K-12 EdTech mobile platform built with React Native 0.88, Expo SDK 58, TypeScript (Strict Mode), and Tamagui v3 — unifying live interactive classrooms, recorded HD lectures, multimodal AI photo-doubt solving, practice workflows, and UPI-first checkout.",
    overview:
      "Built for Indian K-12 and board exam students (Classes 7–12, CBSE & State Boards) for Gurukul Coaching Centre in Patna, Bihar. Engineered from a Senior Mobile / Full-Stack perspective with strict TypeScript (0 tsc errors), a trimmed 2-theme Tamagui v3 engine for instant Light/OLED Dark switching, hardware-backed JWT security via Keychain/Keystore, landscape live interactive classrooms, a ChatGPT-style AI Doubt Tutor, and a Cashfree UPI-Intent checkout architecture.",
    metrics: [
      "212 → 2 Tamagui Themes",
      "Keychain / Keystore JWT",
      "Landscape Live + Polls",
      "AI Photo Doubt Tutor",
      "Cashfree UPI Intent Flow",
    ],
    technologies: [
      "React Native 0.88",
      "Expo SDK 58",
      "Expo Router",
      "TypeScript",
      "Tamagui v3",
      "Zustand",
      "Reanimated 4",
      "Expo SecureStore (Keychain/Keystore)",
      "Firebase",
      "Cashfree PG Architecture",
    ],
    featured: true,
    highlights: [
      "Trimmed @tamagui/config/v6 from 212 generated themes down to 2 semantic themes (Light & Pure OLED Dark), paired with selector-based Zustand subscriptions (useThemeStore(s => s.isDark)), memoized <AppStack />, and freezeOnBlur for instant zero-lag theme switching",
      "Fixed Tamagui v3 Yoga layout stretch bugs on React Native by enforcing explicit 'px' font line-heights across classroom and AI modules",
      "Implemented hardware-backed JWT & enrolled batch token protection in secureToken.ts using Expo SecureStore (iOS Keychain / Android Keystore TEE) plus android:allowBackup='false' to block ADB extraction",
      "Engineered landscape Live Interactive Classroom (app/classes/live/[id].tsx) with auto-rotated side-drawer mode (expo-screen-orientation), YouTube Iframe player, WebView Live Chat, LivePollDrawer, and Photo Doubt submission (expo-image-picker)",
      "Built hierarchical post-purchase Classroom (Batch -> Subject Grid -> Chapter Accordion -> Recorded Player with 1x–2x speed, progress sync, PDF notes, and 1s ClassroomSkeleton shimmer)",
      "Delivered ChatGPT-style Gurukul AI Tutor (app/ai-chat.tsx) with Class/Board context pill, animated '+' upward Camera/Gallery popover, structured solution cards (Given -> Formula -> Steps -> Final Answer), and Reanimated history drawer (Today / Yesterday / Previous 7 Days)",
      "Architected Cashfree PG Checkout -> Payment -> Enrollment Unlock pipeline (checkout.tsx -> payment.tsx -> success.tsx) prioritizing UPI Intent deep-linking (GPay/PhonePe/Paytm) with server-verified order sessions",
    ],
    architectureFlow: [
      {
        id: "app-shell",
        label: "App Shell",
        icon: "Smartphone",
        title: "Presentation & App Shell",
        subtitle: "Expo Router 58 + Tamagui v3 + Reanimated 4",
        modulePath: "app/_layout.tsx • src/appRoute/AppStack.tsx",
        description:
          "Single root TamaguiProvider (ThemedShell) wrapping a React.memo-isolated 22-screen AppStack with freezeOnBlur: true on bottom tabs and notification deep-link hooks.",
        points: [
          "Trimmed @tamagui/config/v6 from 212 themes to strictly 2 semantic themes: Light (#FFFFFF/#F6F5FF) & Pure OLED Dark (#09090B/#18181B)",
          "5-tab navigation (Home, Classes, Live, Practice, Profile) with GPU-thread Reanimated 4 drawers & animated tab pills",
          "Enforced explicit 'px' line-heights to eliminate Tamagui v3 Yoga stretch bugs on React Native 0.88",
        ],
      },
      {
        id: "zustand-state",
        label: "Zustand State",
        icon: "Database",
        title: "Selector-Based State & Persistence",
        subtitle: "Zustand 5 + AsyncStorage Hydration + RTK",
        modulePath: "store/useAuthStore.ts • useThemeStore.ts • useAiChatStore.ts",
        description:
          "Fine-grained selector subscriptions isolate re-renders across authentication, theme switching, and AI chat thread persistence.",
        points: [
          "useThemeStore(s => s.isDark) prevents full-tree re-renders on Light ↔ OLED Dark switches",
          "useAuthStore persists 5-step Academic Context (Category, Class, Board, Session, Medium) via AsyncStorage",
          "useAiChatStore groups conversation threads by Today, Yesterday, and Previous 7 Days locally",
        ],
      },
      {
        id: "secure-store",
        label: "Keychain/Keystore JWT Security",
        icon: "ShieldCheck",
        title: "Hardware-Backed JWT & Access Security",
        subtitle: "Expo SecureStore (iOS Keychain / Android Keystore TEE)",
        modulePath: "src/services/secureToken.ts • app.json",
        description:
          "Sensitive JWT auth tokens and enrolled batch verification records are encrypted at the hardware security layer rather than plain AsyncStorage.",
        points: [
          "Uses iOS Keychain and Android Keystore Trusted Execution Environment (TEE) via expo-secure-store",
          "Configured android:allowBackup='false' in app.json to prevent ADB backup data extraction",
          "Verifies enrolled batch access before unlocking classroom lectures and PDF study notes",
        ],
      },
      {
        id: "live-player",
        label: "Live Stream/YouTube Player",
        icon: "Video",
        title: "Live & Recorded Classroom Media Engine",
        subtitle: "YouTube Iframe + WebView Live Chat + Orientation Lock",
        modulePath: "app/classes/live/[id].tsx • app/classes/my-batch/[id].tsx",
        description:
          "Adaptive 16:9 Live & Recorded classroom engine supporting seamless portrait tabs and auto-rotated landscape side-drawer interaction.",
        points: [
          "Portrait tab switching + landscape side-drawer mode powered by expo-screen-orientation",
          "Interactive LivePollDrawer, WebView YouTube Live Chat, and LiveDoubtDrawer photo upload (expo-image-picker)",
          "Recorded Lecture Player with 1x–2x playback speed, progress sync, playlist, downloadable PDF notes, and 1s ClassroomSkeleton shimmer",
        ],
      },
      {
        id: "ai-tutor",
        label: "AI Doubt Tutor",
        icon: "Sparkles",
        title: "Gurukul AI Doubt Tutor (Multimodal)",
        subtitle: "Class Context Switcher + Photo Crop + Structured Solutions",
        modulePath: "app/ai-chat.tsx",
        description:
          "ChatGPT-style AI study assistant calibrated to the student's active Class and Board syllabus with photo-doubt capture and step-by-step cards.",
        points: [
          "Class/Board Context Pill injects active syllabus metadata for grade-calibrated explanations",
          "Animated '+' upward popover triggers Camera/Gallery crop for instant math/science photo doubts",
          "Renders structured cards (Given -> Formula -> Steps -> Final Answer) with education-only guardrail UI & Reanimated history drawer",
        ],
      },
      {
        id: "cashfree-checkout",
        label: "Cashfree Checkout Flow",
        icon: "CreditCard",
        title: "Cashfree PG & UPI-Intent Enrollment Pipeline",
        subtitle: "Order Summary -> UPI Intent -> Server Verification -> Classroom Unlock",
        modulePath: "app/classes/checkout.tsx • payment.tsx • success.tsx",
        description:
          "Conversion-focused Indian EdTech checkout pipeline designed around Cashfree Payment Gateway with direct UPI Intent deep-linking.",
        points: [
          "Direct UPI Intent deep-linking to GPay, PhonePe, and Paytm for high student checkout conversion",
          "Server-verified order session architecture keeping Cashfree secret keys completely off the client APK",
          "Unlocks batch access (my-batch/[id]) upon payment confirmation screen (success.tsx)",
        ],
      },
    ],
    flow: [
      {
        step: "01",
        title: "Onboarding & 5-Step Academic Isolation",
        description:
          "Splash -> Onboarding -> OTP / Firebase Auth -> 5-Step Academic Context (Category -> Class -> Board -> Session -> Medium) validated with Formik + Yup and persisted in useAuthStore.",
      },
      {
        step: "02",
        title: "Personalized Student Home Dashboard",
        description:
          "Greets the student with active Batch context, Daily Streak, Today's Live Schedule, Continue Learning cards, Popular Batches, Top Teachers modal, and Daily Quiz entry.",
      },
      {
        step: "03",
        title: "Course Discovery & Cashfree Checkout",
        description:
          "Browse Courses -> Batch Syllabus Preview -> Order Summary (checkout.tsx) -> Cashfree PG / UPI Intent (payment.tsx) -> Enrollment Success (success.tsx) -> Unlocked Batch Classroom.",
      },
      {
        step: "04",
        title: "Daily Study Loop (Live, Recorded, AI & Practice)",
        description:
          "Attend Live Class (Chat, Polls, Photo Doubts) or watch Recorded HD Lectures + PDF notes -> Ask Gurukul AI Tutor with Class context + photo -> Solve Mock Tests, Daily Quizzes & PYQs.",
      },
    ],
    features: [
      {
        title: "Instant Light & Pure OLED Dark Theme Engine",
        description:
          "Trimmed 212 Tamagui v3 themes down to 2 semantic themes with centralized useThemeColors() tokens and selector-based Zustand subscriptions.",
      },
      {
        title: "Hardware-Backed JWT Security (Keychain / Keystore)",
        description:
          "Encrypts JWT tokens and enrolled batch verification via expo-secure-store with android:allowBackup='false' blocking ADB extraction.",
      },
      {
        title: "Landscape Live Classroom with Polls & Photo Doubts",
        description:
          "Supports portrait tabs and auto-rotated landscape side-drawer mode with WebView Live Chat, LivePollDrawer, and camera/gallery doubt uploads.",
      },
      {
        title: "Recorded Lecture Hierarchy & PDF Notes",
        description:
          "Batch Dashboard -> Responsive Subject Grid (3 cols tablet / 2 cols mobile) -> Chapter Accordion -> 1x–2x Video Player, progress sync, and downloadable PDFs.",
      },
      {
        title: "ChatGPT-Style Gurukul AI Doubt Tutor",
        description:
          "Class/Board context switcher, animated '+' camera/gallery crop popover, structured Given -> Formula -> Steps -> Final Answer cards, and Reanimated History Drawer.",
      },
      {
        title: "UPI-First Cashfree Checkout Architecture",
        description:
          "Complete Checkout -> Payment Method -> Enrollment Success UI engineered for Cashfree UPI Intent deep-linking and server-verified order sessions.",
      },
    ],
    techDetails: [
      {
        layer: "Core Mobile & Routing",
        items: ["React Native 0.88.1", "Expo SDK 58", "Expo Router", "React 19.3", "TypeScript (Strict)"],
      },
      {
        layer: "UI System & Animations",
        items: ["Tamagui v3.3", "Reanimated 4.7", "React Native Worklets", "Lucide Icons", "React Native SVG"],
      },
      {
        layer: "State & Hardware Security",
        items: ["Zustand 5", "Redux Toolkit 2.14", "AsyncStorage", "Expo SecureStore (Keychain / Keystore)"],
      },
      {
        layer: "Media, Device & Services",
        items: [
          "YouTube Iframe",
          "React Native WebView",
          "Expo Screen Orientation",
          "Expo Image Picker",
          "Expo Notifications",
          "Firebase Auth & Firestore",
          "Formik & Yup",
          "Cashfree PG Architecture",
        ],
      },
    ],
  },
  {
    id: "annalaxmi",
    title: "AnnaLaxmi E-Commerce Ecosystem",
    subtitle: "3 Connected Production Apps (Customer, Driver & Dark Store) • Solo Mobile Ownership",
    category: "mobile",
    secondaryCategory: "ecommerce",
    description:
      "Self-managed quick-commerce and dark-store ecosystem spanning 3 interconnected React Native CLI apps (Customer, Driver & Dark Store) with offline-first guest cart sync, zero-loader optimistic RTK Query updates, Razorpay SDK checkout, and throttled Google Maps live tracking.",
    overview:
      "Architected and delivered end-to-end with solo mobile ownership (reporting directly to the Engineering Manager and CEO) for AnnaLaxmi's in-house brand and multi-dark-store network. Designed for high reliability and zero perceived latency—combining Amazon/Instagram-style optimistic cart updates, offline guest cart & catalog caching via AsyncStorage, multi-store order acceptance and warehouse restocking/billing, and bandwidth-efficient Google Maps GPS tracking.",
    metrics: [
      "3 Production Apps",
      "Optimistic RTK Cart",
      "Offline Guest Cart Sync",
      "30s / 60s GPS Polling",
      "Razorpay SDK",
      "Live on Google Play",
    ],
    technologies: [
      "React Native CLI",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "AsyncStorage",
      "Google Maps SDK",
      "Geolocation",
      "Razorpay SDK",
      "Push Notifications",
      "REST APIs",
      "Google Play Store",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.iqannalaxmi",
    featured: true,
    highlights: [
      "Owned end-to-end architecture and production delivery of all 3 React Native CLI apps (Customer, Driver, Dark Store), reporting directly to the Manager and CEO",
      "Implemented zero-loader Optimistic UI Cart (Amazon/Flipkart/Instagram pattern) via Redux Toolkit + RTK Query—quantity changes reflect instantly in local state before asynchronous backend confirmation",
      "Built offline-first Guest Mode & catalog caching with AsyncStorage: guest users browse global search, product variants, and build carts offline with zero API calls, automatically batch-syncing their cart to the server upon login token generation",
      "Integrated admin-validated discount coupons and Razorpay Payment SDK for secure, streamlined mobile checkout",
      "Optimized live Google Maps tracking to prevent excessive API hits: Driver app emits geolocation every 1 minute while Customer app polls every 30 seconds, displaying shortcut route polylines and direct Driver ↔ Customer calling",
      "Engineered Dark Store / Warehouse operations supporting real-time stock verification, multi-store order acceptance & driver dispatch, online inventory restocking, tax billing (invoice generation), and returns",
      "Built reusable custom success/error UI components and offline product caching so browsing remains responsive even on unstable networks",
    ],
    architectureFlow: [
      {
        id: "customer-guest-app",
        label: "Customer & Guest App",
        icon: "Smartphone",
        title: "Customer App (Phone Login + Guest Mode)",
        subtitle: "Global Search, Product Varieties & Offline Catalog",
        modulePath: "Customer App • com.iqannalaxmi",
        description:
          "Supports frictionless phone-number login alongside a full Guest/Demo browsing mode with global search, product variants, cached offline listings, and 1-year order history for authenticated users.",
        points: [
          "Home screen pairs Global Search with cached product listings and multi-variety detail views",
          "Guest users can browse products and add items to cart without logging in or hitting backend APIs",
          "Authenticated users unlock 1-year order history, in-progress tracking, and post-delivery feedback",
        ],
      },
      {
        id: "rtk-offline-sync",
        label: "RTK Query & AsyncStorage",
        icon: "Database",
        title: "Optimistic State & Offline-to-Online Cart Sync",
        subtitle: "Redux Toolkit + RTK Query + AsyncStorage",
        modulePath: "Cart Slice • RTK Query Endpoints • Local Cache",
        description:
          "Combines instant optimistic UI mutations with AsyncStorage persistence so cart actions feel instantaneous (0ms loader) and guest carts seamlessly migrate to the server on login.",
        points: [
          "Tapping +/- updates Redux state immediately (Amazon/Instagram-style optimistic UX) while RTK Query syncs in the background",
          "Guest cart items remain in AsyncStorage offline; on checkout login, token issuance triggers an automatic batch sync API call",
          "Caches product catalog and theme preferences locally so products render reliably in low/offline connectivity",
        ],
      },
      {
        id: "razorpay-coupons",
        label: "Coupons & Razorpay SDK",
        icon: "CreditCard",
        title: "Admin Coupons & Razorpay Checkout Flow",
        subtitle: "Coupon Validation + Razorpay Payment SDK",
        modulePath: "Checkout Flow • Razorpay SDK Integration",
        description:
          "Validates admin-configured discount coupons at checkout and completes order placement through the native Razorpay Payment SDK.",
        points: [
          "Prompts guest users for phone login before checkout so cart and order ownership bind cleanly to their auth token",
          "Applies admin-verified coupon codes for instant order discounts prior to payment",
          "Processes online checkout securely via Razorpay SDK and fires real-time store order notifications",
        ],
      },
      {
        id: "dark-store-app",
        label: "Dark Store / Warehouse",
        icon: "Store",
        title: "Dark Store & Warehouse Management App",
        subtitle: "Multi-Store Inventory, Dispatch, Billing & Returns",
        modulePath: "Store / Dark Store App",
        description:
          "Empowers AnnaLaxmi's dark store managers to verify stock, accept incoming orders, dispatch nearby drivers, reorder inventory online, generate tax bills, and manage returns.",
        points: [
          "Receives instant order alerts; store staff verify physical stock before accepting and broadcasting to nearby drivers",
          "Enables store managers to view inventory levels and place online restock orders when stock runs low",
          "Generates formal tax bills (invoices) and handles full customer/order return workflows",
        ],
      },
      {
        id: "driver-dispatch",
        label: "Driver App & GPS",
        icon: "Truck",
        title: "Driver Delivery & Earnings App",
        subtitle: "Multi-Store Routing, Radius Tips & 1-Min Geolocation",
        modulePath: "Driver App • Geolocation Service",
        description:
          "Notifies nearby drivers when a dark store accepts an order, routes them to the exact originating store, and tracks distance, tips, and date-filtered earnings.",
        points: [
          "Displays accepted store location across AnnaLaxmi's multi-store network and guides pickup -> drop via Google Maps shortcut paths",
          "Supports distance/radius-based tip options for longer delivery routes",
          "Emits driver GPS coordinates every 1 minute and tracks monthly/date-filtered earnings and delivered order logs",
        ],
      },
      {
        id: "live-tracking",
        label: "Live Map & 1-Yr History",
        icon: "MapPin",
        title: "Throttled Live Tracking, Calling & Feedback",
        subtitle: "30-Sec Map Polling + Polyline Route + Direct Call",
        modulePath: "Order Tracking • Google Maps Polyline",
        description:
          "Provides real-time visibility from store pickup to doorstep delivery without overloading backend APIs.",
        points: [
          "Notifies the user once the driver picks up from the dark store and activates live map tracking",
          "Customer app polls driver coordinates every 30 seconds and renders a live Google Maps polyline path",
          "Unlocks direct Driver ↔ Customer calling during active delivery, followed by post-delivery feedback and 1-year order history",
        ],
      },
    ],
    flow: [
      {
        step: "01",
        title: "Guest Browsing & Offline Cart Sync",
        description:
          "Users explore via Global Search and product varieties in Phone Login or Guest/Demo mode. Guest cart items save locally in AsyncStorage with zero API calls until checkout, when login generates a token and auto-syncs the entire cart to the server.",
      },
      {
        step: "02",
        title: "Optimistic Cart, Coupons & Razorpay",
        description:
          "RTK Query optimistic updates adjust item quantities instantaneously with no loaders. At checkout, admin-validated coupons apply discounts and Razorpay Payment SDK completes the order.",
      },
      {
        step: "03",
        title: "Dark Store Check & Driver Dispatch",
        description:
          "The originating Dark Store receives a notification, checks live warehouse stock, accepts the order, and dispatches nearby drivers. Store staff can also reorder stock online, generate tax bills, and process returns.",
      },
      {
        step: "04",
        title: "Throttled GPS Tracking & Completion",
        description:
          "Driver app pushes geolocation every 1 min and routes to the exact store then customer via Google Maps shortcuts. Customer app polls every 30s with a live polyline and direct calling, ending with feedback and 1-year order history.",
      },
    ],
    features: [
      {
        title: "Customer App: Offline Guest Cart & Post-Login Sync",
        description:
          "Guest users browse cached products and build carts offline in AsyncStorage; logging in at checkout automatically syncs their local cart to their authenticated server session.",
      },
      {
        title: "Customer App: Zero-Loader Optimistic Cart (RTK Query)",
        description:
          "Instant +/- quantity updates in Redux state inspired by Amazon/Flipkart/Instagram, paired with background API synchronization and cached catalog browsing.",
      },
      {
        title: "Customer App: Global Search, Varieties & Razorpay Checkout",
        description:
          "Home global search, multi-variant product listings, admin-signed discount coupons, Razorpay SDK payments, and 1-year order history.",
      },
      {
        title: "Throttled Google Maps Tracking & In-App Calling",
        description:
          "1-minute driver GPS updates and 30-second customer polling with live route polylines, shortcut navigation, and direct Driver ↔ Customer phone calls.",
      },
      {
        title: "Driver App: Multi-Store Pickup, Radius Tips & Earnings Filter",
        description:
          "Routes drivers to the specific originating dark store, supports distance-based tips, and provides date-range filtered earnings and delivery records.",
      },
      {
        title: "Dark Store App: Inventory, Restocking, Billing & Returns",
        description:
          "Warehouse-grade stock checks before order acceptance, online stock replenishment orders, formal tax billing, and end-to-end return management.",
      },
    ],
    techDetails: [
      {
        layer: "Core Mobile & Architecture",
        items: ["React Native CLI", "TypeScript", "Custom Success/Error UI Components", "Theme Persistence"],
      },
      {
        layer: "State, Caching & Offline",
        items: ["Redux Toolkit", "RTK Query (Optimistic Updates)", "AsyncStorage (Guest Cart & Product Cache)"],
      },
      {
        layer: "Maps, Tracking & Comms",
        items: ["Google Maps SDK", "Geolocation (1-min Driver / 30s Customer)", "Route Polylines", "Driver ↔ Customer Calling"],
      },
      {
        layer: "Payments & Production",
        items: ["Razorpay Payment SDK", "Admin Coupon Validation", "REST APIs", "Google Play Store"],
      },
    ],
  },
  {
    id: "vicard",
    title: "Vicard – Digital Visiting Card & Hyperlocal Discovery",
    subtitle: "Dual-Role Business Discovery, Card Snapshot Maker & Geo-Ad App • 10,000+ Play Store Installs",
    category: "mobile",
    secondaryCategory: "social",
    description:
      "Production React Native CLI platform (launched Nov 2023, 10,000+ Google Play installs) connecting local shopkeepers and nearby customers via digital visiting cards, location-based discovery, Google Maps directions, ₹49 business listings with AI promo videos, and area/district/pan-India push campaigns.",
    overview:
      "Built and scaled from scratch starting November 2023 to 10,000+ organic Google Play Store installs. Vicard solves hyperlocal discovery for new and existing businesses—for example, helping nearby customers immediately locate an imitation/artificial jewelry shop, view its digital visiting card, photos, and short video, get Google Maps directions, and contact the owner directly. Engineered heavily with custom React Native CLI code instead of fragile third-party libraries so upgrades stay stable, backed by Python (FastAPI), MySQL, Firebase Push Notifications, and Google Cloud / Maps APIs.",
    metrics: [
      "10K+ Play Store Installs",
      "Launched Nov 2023",
      "20+ Card Templates",
      "5 Photos + 5s Video",
      "Geo-Targeted Push Ads",
      "Custom-Code Stability",
    ],
    technologies: [
      "React Native CLI",
      "Redux Toolkit",
      "Python (FastAPI)",
      "MySQL",
      "Firebase Push Notifications",
      "Google Maps SDK",
      "Google Cloud APIs",
      "Custom Card Snapshot Engine",
      "AI Video Promo Flow",
      "Google Play Store",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.vicard",
    featured: true,
    highlights: [
      "Engineered a dual-role experience for Businessmen (full showcase, card maker, ads & paid notifications) and Customers (lightweight signup, hyperlocal shop search, directions & direct contact)",
      "Built a custom Visiting Card Snapshot Engine: collecting 4 core fields (Name, Email, Phone, Address), auto-rendering 20+ card templates, and capturing the selected card view as a Base64/image asset bound directly to the profile",
      "Enforced structured shop media showcases with top Home Advertisement Banners, nearby store feeds, and a 5-photo + 5-second video upload limit per business profile",
      "Added ₹49 Business Registration unlocking expanded business descriptions, custom card options, and AI-generated promotional videos tailored to the shop's business model",
      "Implemented paid Geo-Targeted Push Notification Campaigns via Firebase—allowing shopkeepers to notify Vicard's 10,000+ customer base across their local Area, District, or all of India when a new shop opens",
      "Prioritized custom-written React Native CLI modules over heavy third-party packages alongside FastAPI + MySQL backend integration to avoid version-upgrade breakages across production releases",
    ],
    architectureFlow: [
      {
        id: "vicard-onboarding",
        label: "Dual-Role Auth & OTP",
        icon: "Smartphone",
        title: "Customer & Businessman OTP Onboarding",
        subtitle: "Role-Based Flows (Launched Nov 2023)",
        modulePath: "Auth Flow • OTP Verification • Role Router",
        description:
          "Separates lightweight Customer registration from rich Businessman onboarding using OTP verification and Firebase device token registration.",
        points: [
          "Customers complete quick registration to immediately search nearby shops and categories",
          "Businessmen verify via OTP, enter shop details, and unlock the Digital Visiting Card & Ad Studio",
          "Registers FCM device tokens on login to power real-time and geo-targeted push notifications",
        ],
      },
      {
        id: "card-snapshot-engine",
        label: "Card Snapshot Maker",
        icon: "Image",
        title: "20+ Template Builder & Snapshot Image Binding",
        subtitle: "4 Core Fields -> Template Selection -> Image Export",
        modulePath: "Custom Card Renderer • Snapshot Generator",
        description:
          "Auto-populates 20+ visiting card designs from 4 required fields and captures the chosen card as a portable image asset.",
        points: [
          "Collects 4 mandatory fields (Name, Email, Phone Number, Address) to populate 20 static templates cleanly",
          "Captures a live snapshot of the chosen card, converts the encoded payload into an image, and binds it to the shop profile",
          "Enforces profile media quotas of up to 5 business photos and a 5-second promotional video",
        ],
      },
      {
        id: "redux-custom-ui",
        label: "Redux Toolkit & Custom UI",
        icon: "Database",
        title: "Redux Toolkit State & Upgrade-Safe Custom Code",
        subtitle: "React Native CLI + Custom Components",
        modulePath: "Redux Toolkit Store • Custom UI Modules",
        description:
          "Manages profile state, card listings, and search results with Redux Toolkit while minimizing third-party library risk.",
        points: [
          "Uses Redux Toolkit (without RTK Query) for predictable client state across card creation and directory feeds",
          "Built mostly with custom React Native code rather than fragile third-party packages to prevent upgrade breakages",
          "Powers fast offline card previews, top promotional banners, and instant vCard/contact sharing",
        ],
      },
      {
        id: "fastapi-mysql",
        label: "Python FastAPI & MySQL",
        icon: "Layers",
        title: "FastAPI Backend & MySQL Business Directory",
        subtitle: "Python FastAPI + MySQL + 10K+ User Base",
        modulePath: "FastAPI REST Endpoints • MySQL Schema",
        description:
          "Handles business profiles, snapshot card assets, ₹49 registration records, AI promo video jobs, and location-indexed customer records.",
        points: [
          "Stores structured shop details, media references, and 10,000+ installed user profiles in MySQL",
          "Exposes fast Python FastAPI endpoints for OTP auth, card saving, category search, and paid campaign triggers",
          "Tracks ₹49 business upgrades and audience reach tiers (Area, District, Pan-India)",
        ],
      },
      {
        id: "maps-discovery",
        label: "Google Maps Discovery",
        icon: "Search",
        title: "Location-Aware Search & Shop Directions",
        subtitle: "Google Maps SDK + Google Cloud APIs",
        modulePath: "Home Feed • Search • Map Directions",
        description:
          "Surfaces nearby shops to customers based on their live location and guides them directly to the storefront.",
        points: [
          "Displays top promotional ad banners followed by nearby business listings ranked for local discovery",
          "Customers search specific categories (e.g., imitation/artificial jewelry) to discover new shops around them",
          "Provides Google Maps directions and one-tap direct calling/contact to the shopkeeper",
        ],
      },
      {
        id: "monetization-fcm",
        label: "₹49 Plan, AI Video & FCM",
        icon: "Bell",
        title: "AI Business Videos & Geo-Targeted Push Campaigns",
        subtitle: "Firebase Push Notifications + ₹49 Registration",
        modulePath: "FCM Campaigns • AI Video Promo Flow",
        description:
          "Drives shopkeeper monetization and hyperlocal footfall through AI promotional videos and paid push broadcasts.",
        points: [
          "₹49 registration unlocks business description, expanded card options, and AI-generated business promo videos",
          "Businesses choose notification reach (Local Area, District, or India) and pay based on audience size",
          "Broadcasts Firebase Push Notifications to Vicard's 10,000+ users alerting them to newly opened nearby shops",
        ],
      },
    ],
    flow: [
      {
        step: "01",
        title: "Dual-Role Signup & OTP Verification",
        description:
          "Users sign up via OTP either as a Businessman (to advertise their shop and build cards) or as a Customer (lightweight profile focused on searching and contacting nearby stores), registering for Firebase Push Notifications.",
      },
      {
        step: "02",
        title: "Visiting Card Maker & Snapshot Binding",
        description:
          "Businessmen enter 4 core fields (Name, Email, Phone, Address) to preview 20+ card templates, select a card, and save—triggering a custom snapshot capture converted into an image bound to their shop profile alongside up to 5 photos and a 5s video.",
      },
      {
        step: "03",
        title: "Hyperlocal Search, Banners & Directions",
        description:
          "Customers open the Home feed featuring top advertisement banners and nearby business listings, search specific shops (e.g., imitation/artificial jewelry), view cards, get Google Maps directions, and contact owners directly.",
      },
      {
        step: "04",
        title: "₹49 Upgrade, AI Video & Geo-Push Ads",
        description:
          "Businessmen pay ₹49 to unlock expanded descriptions, extra cards, and AI-generated promotional videos, plus run paid Firebase push notification campaigns targeting customers by Area, District, or Pan-India across 10K+ users.",
      },
    ],
    features: [
      {
        title: "Digital Visiting Card Builder & Snapshot Engine",
        description:
          "Transforms 4 fixed inputs (Name, Email, Phone, Address) into 20+ selectable card templates and exports the chosen card via custom snapshot-to-image binding.",
      },
      {
        title: "Hyperlocal Business Discovery & Google Maps Directions",
        description:
          "Shows nearby shops based on user location with category search (e.g., imitation jewelry), top ad banners, one-tap contact, and Google Maps navigation.",
      },
      {
        title: "Shop Media Showcase (5 Photos + 5s Video Limit)",
        description:
          "Enables shopkeepers to showcase up to 5 store photos and a 5-second promotional clip directly on their business profile.",
      },
      {
        title: "₹49 Business Tier & AI Promo Video Generator",
        description:
          "Unlocks business descriptions, additional card designs, and AI-generated promotional videos aligned with the shop's business model.",
      },
      {
        title: "Geo-Targeted Firebase Push Campaigns (Area / District / India)",
        description:
          "Lets businesses pay to broadcast new-shop-opening alerts via Firebase FCM to Vicard's 10,000+ user base by local area, district, or nationwide.",
      },
      {
        title: "Upgrade-Safe Custom React Native CLI Architecture",
        description:
          "Built predominantly with custom React Native code, Redux Toolkit, Python FastAPI, MySQL, and Google Cloud APIs to stay resilient across version updates.",
      },
    ],
    techDetails: [
      {
        layer: "Mobile App & State",
        items: ["React Native CLI", "Redux Toolkit", "Custom UI & Card Snapshot Components"],
      },
      {
        layer: "Backend & Database",
        items: ["Python", "FastAPI", "MySQL", "REST APIs"],
      },
      {
        layer: "Cloud, Location & Notifications",
        items: ["Firebase (FCM Push Notifications)", "Google Cloud APIs", "Google Maps SDK"],
      },
      {
        layer: "Growth, Media & Distribution",
        items: ["AI Promotional Video Flow", "Geo-Targeted Push Campaigns", "Google Play Store (10K+ Installs)"],
      },
    ],
  },
  {
    id: "pouch-news",
    title: "Pouch.news – Vertical Short-News Mobile App",
    subtitle: "Maintainer & 50% Core Developer • Way2News / Reels-Style Reader & Legacy Refactor",
    category: "mobile",
    secondaryCategory: "media",
    description:
      "React Native CLI short-news mobile application delivering Way2SMS/Inshorts-style breaking news banners, personalized interest filters, 30/70 image-to-summary cards, Instagram Reels-style vertical swipe pagination, multi-provider social/OTP auth, and optimistic bookmarking.",
    overview:
      "Joined Pouch.news as both App Maintainer and 50% Core Developer—taking over an unstable single-file monolithic codebase from the previous implementation, decomposing it into modular components, and engineering the remaining core product flows. Built with React Native CLI, TypeScript, Firebase (Phone OTP & Push Notifications), Google/Facebook/Apple Sign-In, and custom upgrade-safe gesture & pagination logic.",
    metrics: [
      "Maintainer + 50% Dev",
      "Reels-Style FlatList Paging",
      "30/70 Reader + Slide-to-More",
      "Optimistic Bookmark Sync",
      "4 Auth Providers",
    ],
    technologies: [
      "React Native CLI",
      "TypeScript",
      "Firebase Phone Auth",
      "Firebase Push Notifications",
      "Google Login",
      "Apple Login (iOS)",
      "Facebook Login",
      "FlatList Paging & Gestures",
      "Custom Upgrade-Safe Code",
    ],
    featured: true,
    highlights: [
      "Worked as App Maintainer & 50% Core Developer: refactored a monolithic single-file legacy screen into clean, modular React Native components",
      "Eliminated scroll jank and redundant function re-creations across vertical news feeds using useMemo, useCallback, and memoized FlatList row components",
      "Fixed responsive full-screen card sizing bugs where vertical news cards failed to cover the bottom viewport across devices using dynamic window dimensions, SafeArea handling, FlatList pagination, and gesture tuning",
      "Resolved slow Bookmark/Favorite API latency by updating local state optimistically on tap and syncing to the backend asynchronously—making bookmarking instantaneous",
      "Integrated 4 authentication methods: Firebase Phone OTP (Name + Email + Mobile), Google Login, Facebook Login, and Apple Sign-In for iOS, alongside Firebase Push Notifications",
      "Relied primarily on custom React Native CLI code instead of fragile third-party packages to keep the app resilient against future React Native version upgrades",
    ],
    architectureFlow: [
      {
        id: "pouch-auth",
        label: "Multi-Auth & OTP",
        icon: "ShieldCheck",
        title: "Signup, Social Logins & Firebase Phone OTP",
        subtitle: "Mobile/Email/Name + Google + Facebook + Apple (iOS)",
        modulePath: "Auth Flow • Firebase Phone Auth • Social SDKs",
        description:
          "Streamlined Way2SMS-style onboarding allowing users to sign up with Name, Email, and Mobile Number verified via Firebase Phone Auth, or sign in via Google, Facebook, or Apple Login (iOS).",
        points: [
          "Verifies phone numbers securely using Firebase Phone Authentication OTP",
          "Supports Google Sign-In, Facebook Login, and Apple Login for iOS compliance",
          "Registers Firebase Push Notification tokens for breaking news alerts",
        ],
      },
      {
        id: "pouch-interests",
        label: "Interest Onboarding",
        icon: "Sparkles",
        title: "Post-Signup Category & Interest Selector",
        subtitle: "Personalized News Feed Seeding",
        modulePath: "Interest Selector • Category Filter Store",
        description:
          "Captures user reading preferences right after signup so the home feed and filter chips are personalized from session one.",
        points: [
          "Users pick topics such as Technology, Hospitality Management, Cricket, and Sports",
          "Seeds home feed queries and bottom/horizontal category filter pills dynamically",
          "Allows instant one-tap switching between selected interests on the Home screen",
        ],
      },
      {
        id: "pouch-home-feed",
        label: "Home Banner & Filters",
        icon: "Newspaper",
        title: "Hot News Banner & Category-Filtered Feed",
        subtitle: "Modular Components + useMemo / useCallback",
        modulePath: "Home Feed • Banner Carousel • Filter Bar",
        description:
          "Refactored from a single-file legacy monolith into modular UI components with memoized selectors and callbacks.",
        points: [
          "Top Hot/Breaking News Banner highlights trending stories above the main listing",
          "Interactive category filters render only the user's chosen topics cleanly",
          "Decomposed legacy single-page code into reusable components with useMemo & useCallback",
        ],
      },
      {
        id: "pouch-reels-reader",
        label: "30/70 Reels Reader",
        icon: "Smartphone",
        title: "30/70 News Card & Reels-Style Vertical Paging",
        subtitle: "FlatList Pagination + Gestures + Responsive Viewport",
        modulePath: "Reader Screen • Custom Gesture & Paging Engine",
        description:
          "Displays a 30% top hero image and 70% headline + 10–15 line short news summary with vertical Instagram Reels-style snap scrolling.",
        points: [
          "30% screen height dedicated to the article image; 70% to headline and 10–15 line summary",
          "Vertical swipe snaps story-to-story via FlatList pagination, getItemLayout, and gesture handlers",
          "Fixed bottom-edge responsive viewport clipping across Android & iOS screen sizes",
        ],
      },
      {
        id: "pouch-slide-source",
        label: "Slide-to-More Source",
        icon: "Search",
        title: "Slide-to-More Full Article Transition",
        subtitle: "Custom Gesture -> Original Publisher Page",
        modulePath: "Slide-to-More Gesture • Source Reader",
        description:
          "Lets readers jump smoothly from the concise 10–15 line summary into the full original source article.",
        points: [
          "Bottom 'Slide to More' gesture opens the original news resource page for deep reading",
          "Built with custom gesture handling to avoid brittle third-party dependency conflicts",
          "Maintains reader scroll position cleanly when returning back to the short-news feed",
        ],
      },
      {
        id: "pouch-bookmarks",
        label: "Optimistic Bookmarks",
        icon: "Bookmark",
        title: "Instant Local Bookmarking & Background Sync",
        subtitle: "Zero-Lag Local State -> Async Backend Persistence",
        modulePath: "Bookmark Action • Bookmarks Screen",
        description:
          "Solved sluggish bookmark/favorite API delays by decoupling instant UI feedback from backend persistence.",
        points: [
          "Right-side Bookmark toggle updates local state instantaneously with zero loader lag",
          "Persists saved articles asynchronously to the backend and syncs the dedicated Bookmarks tab",
          "Keeps user reading flow uninterrupted even on slower mobile networks",
        ],
      },
    ],
    flow: [
      {
        step: "01",
        title: "Signup, Multi-Provider Auth & Interests",
        description:
          "Users sign up with Name, Email, and Mobile Number (verified via Firebase Phone Auth) or via Google, Facebook, or Apple Login (iOS), then pick favorite categories like Technology, Hospitality Management, Cricket, and Sports.",
      },
      {
        step: "02",
        title: "Hot News Banner & Filtered Home Feed",
        description:
          "The Home screen displays a trending Hot News banner at the top and category-filtered news listings below, allowing quick filtering across the user's selected topics.",
      },
      {
        step: "03",
        title: "30/70 Short-News Reader & Reels-Style Swipe",
        description:
          "Tapping a story opens a responsive full-screen card (30% image, 70% headline + 10–15 line summary) with Instagram Reels-style vertical FlatList pagination and a bottom 'Slide to More' gesture to read the full source page.",
      },
      {
        step: "04",
        title: "Optimistic Bookmarking & Modular Performance",
        description:
          "Right-side bookmarking updates local state instantly before background API sync, backed by refactored modular components, useMemo/useCallback optimization, and upgrade-safe custom React Native code.",
      },
    ],
    features: [
      {
        title: "4-Way Auth & Firebase Push Notifications",
        description:
          "Firebase Phone OTP verification alongside Google Login, Facebook Login, Apple Login (iOS), and breaking news Push Notifications.",
      },
      {
        title: "Interest-Based News Personalization",
        description:
          "Post-signup topic selector (Technology, Hospitality Management, Cricket, Sports, etc.) drives tailored Home feeds and category filter chips.",
      },
      {
        title: "30/70 Split Short-News Card & Slide-to-More",
        description:
          "Clean 30% hero image / 70% headline + 10–15 line summary layout with a bottom Slide-to-More gesture opening the full source article.",
      },
      {
        title: "Instagram Reels-Style Vertical Paging (Fixed Responsiveness)",
        description:
          "Full-screen vertical snap scrolling powered by FlatList pagination, dynamic viewport sizing, and gesture handling across device sizes.",
      },
      {
        title: "Optimistic Right-Side Bookmarking",
        description:
          "Instant UI bookmark toggle saved in local state first and synced asynchronously to the backend, feeding a dedicated Bookmarks view.",
      },
      {
        title: "Legacy Monolith Rescue & Upgrade-Safe Custom Code",
        description:
          "Broke down single-file legacy code into modular components optimized with useMemo/useCallback and custom React Native CLI modules for long-term stability.",
      },
    ],
    techDetails: [
      {
        layer: "Core Mobile & Architecture",
        items: ["React Native CLI", "TypeScript", "Modular Component Refactoring", "Custom Upgrade-Safe Code"],
      },
      {
        layer: "Performance & Gestures",
        items: ["FlatList Pagination (Reels-Style)", "Custom Gestures & Slide-to-More", "useMemo & useCallback", "Optimistic Local State"],
      },
      {
        layer: "Authentication & Cloud",
        items: ["Firebase Phone Auth (OTP)", "Firebase Push Notifications", "Google Login", "Apple Login (iOS)", "Facebook Login"],
      },
      {
        layer: "Engagement & Reading UX",
        items: ["Interest Category Filters", "Hot News Banners", "30/70 Short-News Reader", "Bookmarks Sync"],
      },
    ],
  },
  {
    id: "orlla",
    title: "Orlla – Blockchain Mining Rewards Platform",
    subtitle: "Real-Time Token Tracking & Mining Mobile App",
    category: "mobile",
    secondaryCategory: "fintech",
    description:
      "Next-generation mobile platform for cryptocurrency coin mining status, automated reward payouts, wallet balances, and real-time token tracking.",
    metrics: ["Live Token Tracking", "Zustand State", "RTK Query Cache", "High-Security Auth"],
    technologies: ["React Native", "TypeScript", "Zustand", "RTK Query", "WebSockets", "Push Notifications"],
    featured: true,
    highlights: [
      "Implemented Zustand for scalable client-side UI states and RTK Query for intelligent server caching",
      "Integrated secure authentication with biometric/token verification and wallet address validation",
      "Delivered real-time mining state streaming, earning counters, and push notifications",
    ],
  },
  {
    id: "cryptowater",
    title: "CryptoWater – Crypto Trading App",
    subtitle: "Low-Latency Market Data & High-Frequency Streaming",
    category: "mobile",
    secondaryCategory: "fintech",
    description:
      "High-performance cryptocurrency trading mobile application with live order books, real-time WebSocket price tickers, and instant order execution.",
    metrics: ["Sub-second Ticker Feeds", "WebSocket Integration", "Memoized FlatLists"],
    technologies: ["React Native", "WebSockets", "Memoization", "Financial Charts", "REST APIs"],
    featured: false,
    highlights: [
      "Integrated high-throughput WebSockets for real-time cryptocurrency tick updates without frame drops",
      "Optimized rendering pipelines through React memoization and virtualized list tuning",
      "Secured API communication with custom HTTP interceptors and auto-refreshing JWT tokens",
    ],
  },
  {
    id: "motiontss",
    title: "MotionTss – School Transport Management",
    subtitle: "Real-Time GPS Vehicle Tracking & QR Student Security",
    category: "mobile",
    secondaryCategory: "logistics",
    description:
      "Mission-critical school transit safety system connecting school administrators, bus drivers, and parents with live GPS vehicle telematics and QR verification.",
    metrics: ["Live GPS Map Tracking", "QR Code Verification", "Zero-Latency Alerts"],
    technologies: ["React Native", "GPS Geolocation", "QR Code Scanner", "Push Notifications"],
    featured: false,
    highlights: [
      "Developed live driver location tracking on interactive map view with speed and route telemetry",
      "Implemented QR code scanning for instantaneous student boarding and alighting verification",
      "Engineered automated notifications for geofence entry, delay alerts, and emergency beacons",
    ],
  },
  {
    id: "owndata",
    title: "OwnData – Professional Networking Platform",
    subtitle: "LinkedIn-Style Web Platform with Dynamic Job Board",
    category: "web",
    secondaryCategory: "social",
    description:
      "Modern professional networking web application featuring rich user profiles, talent discovery, job listings, application tracking, and post feeds.",
    metrics: ["Figma-to-Code Precision", "Next.js SSR/SSG", "Reusable Component Library"],
    technologies: ["React.js", "Next.js", "TypeScript", "REST APIs", "Modular CSS"],
    featured: true,
    highlights: [
      "Built clean, modular, reusable component design system based on high-fidelity Figma specifications",
      "Engineered job search, advanced multi-parameter filtering, and applicant submission workflows",
      "Optimized page load speed and SEO performance using Next.js hybrid rendering",
    ],
  },
  {
    id: "bietnami",
    title: "Bietnami – NFT & Music Marketplace",
    subtitle: "Digital Audio Assets & Web3 Creator Platform",
    category: "web",
    secondaryCategory: "fintech",
    description:
      "Decentralized digital asset ecosystem allowing musicians, creators, and collectors to buy, sell, and stream exclusive music NFTs with digital rights management.",
    metrics: ["Audio Waveform Streaming", "Web3 Asset Flows", "Cross-Browser Compatible"],
    technologies: ["React.js", "Next.js", "Web Audio API", "REST APIs", "Modern CSS"],
    featured: false,
    highlights: [
      "Engineered smooth in-browser audio preview player with live waveform visualizer",
      "Constructed digital asset catalog with instant search, category filtering, and checkout flows",
      "Ensured rigorous cross-browser compatibility across Safari, Chrome, Edge, and Firefox",
    ],
  },
  {
    id: "drz",
    title: "DRZ – Dental Referral Zone",
    subtitle: "Enterprise Healthcare Referral & Clinic Portal",
    category: "mobile",
    secondaryCategory: "healthcare",
    description:
      "Enterprise healthcare referral solution streamlining patient transfer records and diagnostics between dental clinics and specialist hospitals.",
    metrics: ["Role-Based Access Control", "HIPAA-Friendly REST APIs", "Clinic Network"],
    technologies: ["React Native", "TypeScript", "REST APIs", "Role Management"],
    featured: false,
    highlights: [
      "Engineered multi-role permission systems for clinic staff, consulting dentists, and hospital admins",
      "Implemented secure encrypted patient record transmissions and attachment uploads",
      "Built custom offline draft forms allowing doctors to compile referrals in low-connectivity areas",
    ],
  },
  {
    id: "diaspowire",
    title: "Diaspowire – AWS-Powered Job Platform",
    subtitle: "Cloud-Scale Job Marketplace Connecting Global Talent",
    category: "web",
    secondaryCategory: "recruitment",
    description:
      "Global employment marketplace connecting expatriates and diaspora professionals with international recruiters using AWS cloud infrastructure.",
    metrics: ["AWS S3 Resume Storage", "Elastic Search Filters", "Real-Time Application Tracking"],
    technologies: ["React.js", "AWS Services", "REST APIs", "JWT Auth"],
    featured: false,
    highlights: [
      "Integrated AWS cloud services for resume document storage and high-throughput application intake",
      "Built recruiter analytics dashboard tracking application conversion funnels and interview schedules",
    ],
  },
  {
    id: "callisdiary",
    title: "Calli's Diary – Pet Social Media Platform",
    subtitle: "Community App for Dog & Cat Owners",
    category: "web",
    secondaryCategory: "social",
    description:
      "Delightful photo and story sharing community for pet parents featuring pet profiles, veterinarian Q&A forums, and pet-friendly place recommendations.",
    metrics: ["Interactive Media Feed", "Social Engagement Likes & Comments", "Responsive UI"],
    technologies: ["React.js", "Next.js", "REST APIs", "CSS Modules"],
    featured: false,
    highlights: [
      "Created dynamic visual story feeds with instant photo uploads and comment threading",
      "Implemented responsive card layouts optimized for mobile web and tablet viewports",
    ],
  },
];

export const experienceData = [
  {
    company: "MetaflowX Pvt. Ltd.",
    website: "https://www.metaflowx.com",
    role: "Software Developer – React Native",
    period: "Jun 2025 – Present",
    displayPeriod: "Current Role",
    location: "Sector 15, Noida, India",
    type: "Full-Time",
    description:
      "Leading architecture and feature delivery for flagship e-commerce and blockchain mobile products built with React Native and TypeScript.",
    achievements: [
      "Architected and delivered the Orlla blockchain-based mining rewards mobile app featuring real-time token tracking and secure cryptographic auth",
      "Adopted Zustand for ultra-lean client state management alongside RTK Query for automated cache invalidation and background synchronization",
      "Conducted rigorous peer code reviews enforcing strict TypeScript standards, atomic component design, and zero memory leak patterns",
      "Collaborated closely with cross-functional product leads and backend engineers in fast-paced two-week agile sprints",
    ],
    skills: ["React Native", "TypeScript", "Zustand", "RTK Query", "Blockchain", "WebSockets"],
  },
  {
    company: "Apponward Technologies",
    website: "https://apponward.com",
    role: "Software Developer – React Native",
    period: "Jun 2023 – Apr 2025",
    displayPeriod: "1 Year 11 Months",
    location: "Noida Sector-62, India",
    type: "Full-Time",
    description:
      "Core mobile developer responsible for shipping 6+ production iOS & Android applications across logistics, e-commerce, and enterprise domains.",
    achievements: [
      "Spearheaded end-to-end development of 6+ cross-platform mobile apps using React Native and TypeScript from scratch to store publication",
      "Engineered resilient REST API integration layer with custom Axios HTTP interceptors, automatic retry logic, and centralized error boundaries",
      "Implemented Firebase Authentication, JWT session token auto-renewal, and real-time database listener syncing",
      "Significantly boosted FPS and reduced startup time through FlatList windowing, memoized selectors, and lazy bundle loading",
      "Independently managed Apple App Store and Google Play Store build submission, metadata management, and staged rollout releases",
    ],
    skills: ["React Native", "iOS (Xcode)", "Android (Studio)", "Firebase", "App Store", "Google Play Store", "FlatList Tuning"],
  },
  {
    company: "Mobiloitte Technologies India Pvt. Ltd.",
    website: "https://www.mobiloitte.com",
    role: "Frontend Developer – React.js",
    period: "Jul 2022 – Mar 2023",
    displayPeriod: "9 Months",
    location: "New Delhi, India",
    type: "Full-Time",
    description:
      "Specialized in modern responsive web applications, design system implementations, and high-performance React.js and Next.js interfaces.",
    achievements: [
      "Translated complex Figma design systems into pixel-perfect, accessible, and responsive React.js & Next.js user interfaces",
      "Built standardized, reusable UI component libraries integrated with JSON REST endpoints",
      "Delivered Bietnami (NFT & Music Marketplace with digital asset management) and OwnData (LinkedIn-style professional network)",
      "Guaranteed cross-browser compatibility across desktop and mobile browsers, optimizing Lighthouse performance scores",
    ],
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "Figma to Code", "REST APIs", "CSS3 / Responsive"],
  },
];

export const achievementsData = [
  {
    title: "10,000+ Google Play Store Installs",
    description: "Successfully built and deployed Vicard, scaling to over 10K organic installations on the Google Play Store.",
    icon: "TrendingUp",
    metric: "10K+ Installs",
  },
  {
    title: "8+ Multi-Platform Production Deliveries",
    description: "Shipped and supported 8+ mobile and web platforms spanning e-commerce, fintech, blockchain, healthcare, and logistics.",
    icon: "Award",
    metric: "8+ Apps Live",
  },
  {
    title: "Sub-80ms API Response & Optimistic UX",
    description: "Engineered local state caching and optimistic cart synchronization in AnnaLaxmi, reducing user-perceived latency to near zero.",
    icon: "Zap",
    metric: "~80ms Latency",
  },
  {
    title: "Full App Store & Play Store Lifecycle Ownership",
    description: "Complete ownership from architecture, native configuration, permissions, and certs to staged production rollouts.",
    icon: "ShieldCheck",
    metric: "100% End-to-End",
  },
];

export const educationData = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science and Engineering",
  institution: "Mewat Engineering College",
  affiliation: "Affiliated to Maharshi Dayanand University (MDU), Rohtak, Haryana",
  period: "2018 – 2022",
  status: "Completed",
};

export const interactiveSimulators = [
  {
    id: "annalaxmi",
    appName: "AnnaLaxmi",
    category: "E-Commerce",
    badge: "Live on Play Store",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.iqannalaxmi",
    accentColor: "#10b981", // Emerald
    batteryLevel: "98%",
    signal: "5G",
    screenData: {
      headerTitle: "Fresh Groceries & Essentials",
      headerSub: "Express 15-min delivery • Sector 62",
      activeCartCount: 3,
      items: [
        { name: "Organic Farm Fresh Milk", qty: "2 Packs", price: "₹120", tag: "Fast Delivery" },
        { name: "Cold-Pressed Olive Oil", qty: "1 Litre", price: "₹540", tag: "Best Seller" },
        { name: "Brown Whole Wheat Bread", qty: "1 Loaf", price: "₹45", tag: "Fresh Baked" },
      ],
      totalAmount: "₹705",
      statusMessage: "⚡ Optimistic Cart Update: Saved 80ms server latency",
    },
  },
  {
    id: "vicard",
    appName: "Vicard",
    category: "Digital Business Card",
    badge: "10K+ Installs",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.vicard",
    accentColor: "#06b6d4", // Cyan
    batteryLevel: "100%",
    signal: "5G",
    screenData: {
      headerTitle: "Digital Profile Card",
      headerSub: "NFC & QR Instant Sharing",
      cardName: "Mohammad Aamir",
      cardRole: "React Native & React.js Developer",
      company: "MetaflowX | Apponward",
      quickActions: ["Share via QR", "Export vCard", "Save Contact", "Analytics"],
      statsSummary: "482 card views this week • 98 contacts synced",
      statusMessage: "🚀 10K+ Google Play Store users active",
    },
  },
  {
    id: "orlla",
    appName: "Orlla Mining",
    category: "Blockchain & Fintech",
    badge: "RTK Query + Zustand",
    accentColor: "#8b5cf6", // Purple
    batteryLevel: "94%",
    signal: "Wi-Fi",
    screenData: {
      headerTitle: "Mining Operations Live",
      headerSub: "Hashrate: 142.6 MH/s • Status: Active",
      tokenBalance: "4,289.45 ORL",
      fiatEquivalent: "≈ $1,286.83 USD",
      rewardsToday: "+48.20 ORL (+3.8%)",
      recentMiningBlock: "Block #849,201 validated",
      statusMessage: "🔒 Biometric token session & real-time sync active",
    },
  },
  {
    id: "cryptowater",
    appName: "CryptoWater",
    category: "Real-Time Trading",
    badge: "Sub-Second WebSockets",
    accentColor: "#f59e0b", // Amber
    batteryLevel: "89%",
    signal: "5G",
    screenData: {
      headerTitle: "Spot Trading Market",
      headerSub: "WebSocket Stream: Connected (0ms lag)",
      pairs: [
        { symbol: "BTC/USDT", price: "$64,320.50", change: "+4.12%", up: true },
        { symbol: "ETH/USDT", price: "$3,490.15", change: "+6.85%", up: true },
        { symbol: "SOL/USDT", price: "$152.80", change: "-1.20%", up: false },
      ],
      orderBookSpread: "Spread: 0.01% • 24h Vol: $4.2B",
      statusMessage: "⚡ Memoized FlatList & zero dropped frames",
    },
  },
];
