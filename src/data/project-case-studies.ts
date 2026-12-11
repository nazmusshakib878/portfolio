export interface CaseStudyChallenge {
  challenge: string
  solution: string
}

export interface CaseStudyTechStack {
  backend: string[]
  frontend: string[]
  database: string[]
  integrations: string[]
}

export interface CaseStudyScreenshot {
  id: string
  title: string
  subtitle?: string
  description: string
  src: string
  alt: string
  badge?: string
  route?: string
}

export interface CaseStudyDetail {
  editorialIntro?: {
    title: string
    description: string
    bengaliDescription: string
  }
  slug: string
  shortTitle: string
  subtitle: string
  problemStatement: string
  solutionStatement: string
  myRoleDescription: string
  myContributions: string[]
  techStackGrouped: CaseStudyTechStack
  screenshots?: {
    gallery?: CaseStudyScreenshot[]
    platformShowcase?: CaseStudyScreenshot
    dashboards?: CaseStudyScreenshot[]
    aiIntelligence?: CaseStudyScreenshot[]
    mobileExperience?: CaseStudyScreenshot
    technicalArchitecture?: CaseStudyScreenshot
    authShowcase?: CaseStudyScreenshot
    workflowShowcase?: CaseStudyScreenshot
  }
  databaseArchitecture: {
    overview: string
    keyEntities: string[]
    schemaPrinciples: string[]
  }
  apiArchitecture: {
    overview: string
    dataFlowSteps: string[]
    authMethod: string
  }
  challenges: CaseStudyChallenge[]
  finalResult: {
    summary: string
    achievements: string[]
  }
}

export const projectCaseStudies: Record<string, CaseStudyDetail> = {
  'halal-sheba-natural-and-traditional-food-e-commerce': {
  screenshots: {
    gallery: [
      {
        id: 'halal-sheba-storefront-home',
        title: 'Storefront & Combo Offers',
        description: 'The customer homepage presents the honey combo offer, free-delivery promotion, product navigation, and entry point to the custom combo builder.',
        src: '/projects/halal-sheba/storefront-home.png',
        alt: 'Halal Sheba homepage showing the litchi and black seed honey combo offer and custom jaggery combo section',
        badge: 'Customer Storefront',
      },
      {
        id: 'halal-sheba-product-detail',
        title: 'Product Details & Variant Selection',
        description: 'Product photography, pack-size options, pricing, quantity controls, wishlist, and cart actions support the customer shopping experience.',
        src: '/projects/halal-sheba/product-detail.png',
        alt: 'Halal Sheba Sundarbans honey product page showing pack sizes, quantity selector, wishlist and purchase buttons',
        badge: 'Product Experience',
      },
      {
        id: 'halal-sheba-checkout',
        title: 'Checkout & Payment Choices',
        description: 'Order review and customer information sit alongside full-payment, 50% payment, and Cash on Delivery choices, with a clear pay-now and due-at-delivery summary. bKash uses manual Send Money and transaction verification.',
        src: '/projects/halal-sheba/checkout.png',
        alt: 'Halal Sheba checkout showing order review, empty customer fields, payment options and manual bKash payment summary',
        badge: 'Checkout Workflow',
      },
      {
        id: 'halal-sheba-admin-orders',
        title: 'Administrative Order Management',
        description: 'Order status, payment status, risk indicators, and operational actions in the administration workspace. Customer names, phone numbers, and order references have been redacted for privacy.',
        src: '/projects/halal-sheba/admin-orders-redacted.webp',
        alt: 'Halal Sheba administration order list with customer details and order references redacted',
        badge: 'Administration',
      },
    ],
  },
  "slug": "halal-sheba-natural-and-traditional-food-e-commerce",
  "shortTitle": "Halal Sheba",
  "subtitle": "Built, migrated, and maintained end to end for a live Bangladeshi food business.",
  "editorialIntro": {
    "title": "Halal Sheba — Traditional Foods, Modern Commerce",
    "description": "Halal Sheba is a live e-commerce store bringing natural and organic Bangladeshi foods—including Sundarban honey, date jaggery, ghee, cold-pressed oils, dry foods, and dates—to customers across Bangladesh. I built, migrated, and maintain the entire platform, connecting a Next.js storefront with a Laravel API, MySQL, flexible promotions, and a full administrative workspace.",
    "bengaliDescription": "হালাল সেবা বাংলাদেশের প্রাকৃতিক ও অর্গানিক খাবারের একটি সচল ই-কমার্স প্ল্যাটফর্ম। Next.js, Laravel ও MySQL ব্যবহার করে আমি পুরো প্ল্যাটফর্ম তৈরি, মাইগ্রেশন ও নিয়মিত রক্ষণাবেক্ষণ করি। এতে বিকাশ ও ক্যাশ অন ডেলিভারি, কাস্টম কম্বো, ডেলিভারি অফার, বাংলা PDF ইনভয়েস এবং পূর্ণাঙ্গ অ্যাডমিন প্যানেল রয়েছে।"
  },
  "problemStatement": "A live food business needed dependable shopping, payment, delivery, and administrative workflows while its hosting and database were being migrated. New promotions also had to work alongside existing products and fixed combos, with accurate checkout pricing and protected customer information.",
  "solutionStatement": "I developed and maintain a headless platform with a Next.js storefront on Vercel and a Laravel 12 REST API backed by MySQL on Nameflint cPanel hosting. The application combines flexible combos, district-based delivery pricing, manual bKash and COD payment workflows, order notifications with Bengali PDF invoices, and administrative tools for products, orders, couriers, and reports.",
  "myRoleDescription": "Full-Stack Developer responsible for building, migrating, and maintaining the entire platform end to end: frontend, backend, database, deployment, live fixes, and ongoing feature development.",
  "myContributions": [
    "Built and maintain the Next.js storefront and Laravel 12 REST API, including frontend/backend integration and database operations.",
    "Migrated the live backend from Render to Nameflint and PostgreSQL to MySQL with zero downtime, managing data migration, DNS cutover, SSL, and end-to-end verification. At cutover, 31 products, 10 categories, and combo offers were verified identical.",
    "Built the Choose Any 3 KG Jaggery combo builder with live progress, eligible-variant rules, server-side weight checks, and delivery rules for combo-only and mixed carts.",
    "Implemented configurable free-delivery promotions, stock controls, single-product combos, courier selection, and reporting fixes.",
    "Delivered Gmail SMTP order alerts with Bengali mPDF invoices and fixed the silent checkout-notification failure.",
    "Secured order tracking with phone and order reference together, added email password resets, and removed personal data from code and database.",
    "Improved checkout payment summaries, responsive navigation, mobile search, language attributes, payment-method pages, and admin date filters.",
    "Maintain catalogue images, frontend auto-deployment, backend releases, and API-level quote/checkout verification without disturbing real orders."
  ],
  "techStackGrouped": {
    "frontend": [
      "Next.js",
      "React",
      "Vercel"
    ],
    "backend": [
      "Laravel 12",
      "PHP 8.3",
      "REST API",
      "Session Authentication",
      "CSRF Protection"
    ],
    "database": [
      "MySQL",
      "PostgreSQL → MySQL Migration"
    ],
    "integrations": [
      "Nameflint cPanel",
      "LiteSpeed",
      "Domain & SSL",
      "Gmail SMTP",
      "mPDF",
      "Bengali Fonts",
      "GitHub",
      "Frontend Auto-Deploy"
    ]
  },
  "databaseArchitecture": {
    "overview": "The live data layer was migrated from PostgreSQL on the previous Render setup to MySQL on Nameflint cPanel hosting. Cutover verification confirmed that 31 products, 10 categories, and combo offers matched the source data; this is a migration checkpoint, rather than a claim about the current catalogue size.",
    "keyEntities": [
      "Products, categories, and eligible product variants",
      "Fixed, single-product, and flexible combo offers",
      "Orders, payment selections, and delivery pricing",
      "Courier selections and administrative reports"
    ],
    "schemaPrinciples": [
      "Verify migrated catalogue and combo data before completing cutover.",
      "Validate combo weight and variant eligibility on the server.",
      "Keep checkout pricing consistent with promotions and cart composition.",
      "Maintain frontend deployment on Vercel and backend deployment on Nameflint cPanel with domain and SSL management."
    ]
  },
  "apiArchitecture": {
    "overview": "The Next.js storefront communicates with a Laravel 12 REST API running PHP 8.3. The backend handles catalogue access, quote and checkout logic, combo eligibility, delivery pricing, order operations, and administrative workflows, using MySQL for persistence.",
    "dataFlowSteps": [
      "Customers select products or build an eligible 3 KG jaggery combo with live progress.",
      "The backend validates variants and exact combo weight, then calculates district delivery fees and applicable promotions.",
      "Checkout presents the amount payable now and the balance due at delivery for the selected payment method.",
      "Order notifications use Gmail SMTP with a Bengali-font PDF invoice generated by mPDF.",
      "Customers track orders using both their phone number and order reference; administrators manage orders, couriers, and reports."
    ],
    "authMethod": "Laravel session authentication with CSRF protection. Email-based password resets support account recovery; order tracking requires both phone number and order reference."
  },
  "challenges": [
    {
      "challenge": "Move a live backend and database across providers without interrupting the store.",
      "solution": "Migrated Render to Nameflint and PostgreSQL to MySQL with zero downtime, including DNS and SSL setup. Verified 31 products, 10 categories, and combo offers after cutover."
    },
    {
      "challenge": "Support mix-and-match jaggery bundles without breaking existing fixed combos or delivery pricing.",
      "solution": "Implemented exact 3 KG server-side validation, eligible-variant rules, live builder progress, and free delivery for combo-only orders with standard delivery fees for mixed carts. Existing fixed combos continued working."
    },
    {
      "challenge": "Make free-delivery promotions flexible while keeping order and profit calculations accurate.",
      "solution": "Added admin controls for activation, minimum spend, and product scope, connected them to checkout, and corrected courier-cost estimation for free-delivery orders."
    },
    {
      "challenge": "Checkout notifications were silently failing, leaving order emails unsent.",
      "solution": "Fixed the notification trigger and delivered professional Gmail SMTP order alerts with attached mPDF invoices supporting Bengali typography."
    },
    {
      "challenge": "Protect customer information while preserving useful tracking and account-recovery flows.",
      "solution": "Required phone and order reference together for tracking, added password-reset emails, and removed personal data from code and database."
    },
    {
      "challenge": "Release and verify ongoing changes safely on a live store.",
      "solution": "Maintain Vercel frontend auto-deployment and cPanel backend releases, with API-level quote and checkout testing that avoids disturbing real orders."
    }
  ],
  "finalResult": {
    "summary": "Halal Sheba is a live, revenue-generating food store supported by a modern headless architecture. The delivered platform combines reliable order notifications and Bengali PDF invoices, flexible promotions designed to support larger baskets, accurate delivery workflows, and a more secure customer experience. I continue to maintain and extend it across frontend, backend, database, and deployment.",
    "achievements": [
      "Zero-downtime backend and database migration with verified catalogue parity at cutover.",
      "Flexible 3 KG combos and configurable free-delivery promotions alongside existing fixed combos.",
      "Reliable order alerts with Bengali PDF invoice attachments.",
      "Customer tracking protected by phone and order reference verification.",
      "Operational tools for stock, 10 courier options, reports, and ongoing platform maintenance."
    ]
  }
},
  'ghorer-bazar-online-marketplace': {
    slug: 'ghorer-bazar-online-marketplace',
    shortTitle: 'Ghorer Bazar',
    subtitle:
      'A grocery e-commerce storefront with category discovery, product catalogues, product details, and cart-oriented purchase actions.',
    problemStatement:
      'A grocery storefront needs to make a broad range of everyday products easy to discover while keeping product details and purchase actions clear.',
    solutionStatement:
      'The supplied captures show category navigation, search, featured categories, product collections, individual product pages, quantity control, and cart or direct-order actions in one storefront experience.',
    myRoleDescription:
      'Grocery e-commerce project presented in this portfolio with its supplied live-site captures.',
    myContributions: [
      'Presented categories and product collections for browsing.',
      'Organized product cards with pricing and purchase actions.',
      'Included a detailed product view with quantity and ordering controls.',
    ],
    techStackGrouped: {
      backend: [],
      frontend: ['E-Commerce Interface', 'Product Catalogue', 'Cart Experience'],
      database: [],
      integrations: ['Vercel deployment'],
    },
    screenshots: {
      platformShowcase: {
        id: 'ghorer-bazar-storefront-showcase',
        title: 'Ghorer Bazar Storefront',
        subtitle: 'Grocery catalogue, product detail, and purchase actions',
        description:
          'Portfolio showcase composed from the supplied Ghorer Bazar captures: storefront hero, product listings, product detail, and cooking-essentials collection.',
        src: '/projects/ghorer-bazar/landing-showcase.png',
        alt: 'Ghorer Bazar grocery storefront showing category navigation, product catalogue, product detail and cooking essentials',
        badge: 'Live E-Commerce Site',
        route: 'https://ghorerbazar-phi.vercel.app/',
      },
    },
    databaseArchitecture: {
      overview:
        'No database architecture is claimed for this storefront showcase.',
      keyEntities: [],
      schemaPrinciples: [],
    },
    apiArchitecture: {
      overview:
        'No API architecture is claimed for this storefront showcase.',
      dataFlowSteps: [],
      authMethod: 'No authentication flow is presented in the supplied captures.',
    },
    challenges: [
      {
        challenge:
          'Helping visitors browse a broad grocery catalogue while retaining clear purchase actions.',
        solution:
          'The storefront separates category discovery, product collections, and product-detail information while keeping add-to-cart and buy-now controls visible.',
      },
    ],
    finalResult: {
      summary:
        'The live Ghorer Bazar site presents a grocery e-commerce experience with product discovery, category browsing, product details, and cart or direct-order actions. No commercial-performance claims are made.',
      achievements: [
        'Live storefront linked for review',
        'Category, catalogue, and product-detail presentation',
        'Cart-oriented purchase interface',
      ],
    },
  },
  'dialed-coffee-coffee-landing-page': {
    slug: 'dialed-coffee-coffee-landing-page',
    shortTitle: 'Dialed Coffee',
    subtitle:
      'A product-led cold-brew coffee storefront with bold visual merchandising and detailed product presentation.',
    problemStatement:
      'A coffee brand storefront needs to make a product immediately recognizable while giving visitors a clear path to explore flavour options and product details.',
    solutionStatement:
      'The supplied captures show a high-impact Original Black hero, a product catalogue with multiple can variants, and a dedicated cold-brew ingredients section.',
    myRoleDescription:
      'Coffee landing-page project presented in this portfolio with its supplied live-site captures.',
    myContributions: [
      'Presented the Original Black cold-brew product as the primary visual focus.',
      'Organized product variants in a visual catalogue layout.',
      'Included a product-detail view and ingredients-focused cold-brew presentation.',
    ],
    techStackGrouped: {
      backend: [],
      frontend: ['Product Landing Page', 'E-Commerce Interface', 'Visual Merchandising'],
      database: [],
      integrations: ['Vercel deployment'],
    },
    screenshots: {
      platformShowcase: {
        id: 'dialed-coffee-landing-showcase',
        title: 'Dialed Coffee Product Experience',
        subtitle: 'Original Black cold brew and flavour catalogue',
        description:
          'Portfolio showcase composed from the supplied Dialed Coffee captures: Original Black product hero, product catalogue, and functional-ingredients section.',
        src: '/projects/dialed-coffee/landing-showcase.png',
        alt: 'Dialed Coffee Original Black cold brew product hero with product variants and a cold brew ingredients section',
        badge: 'Live Product Site',
        route: 'https://dialed-coffee-eight.vercel.app/',
      },
    },
    databaseArchitecture: {
      overview:
        'No database architecture is claimed for this storefront showcase.',
      keyEntities: [],
      schemaPrinciples: [],
    },
    apiArchitecture: {
      overview:
        'No API architecture is claimed for this storefront showcase.',
      dataFlowSteps: [],
      authMethod: 'No authentication flow is presented in the supplied captures.',
    },
    challenges: [
      {
        challenge:
          'Keeping the product identity prominent while also exposing product variants and detailed information.',
        solution:
          'The supplied design pairs an oversized product hero with a clear catalogue view and a separate ingredients-focused composition.',
      },
    ],
    finalResult: {
      summary:
        'The live Dialed Coffee site presents Original Black cold brew alongside product variants and product-focused visual storytelling. No commercial-performance claims are made.',
      achievements: [
        'Live site linked for review',
        'Product hero, catalogue, and detail presentation',
        'Cold-brew ingredients storytelling',
      ],
    },
  },
  'sera-gur-date-palm-jaggery-landing-page': {
    slug: 'sera-gur-date-palm-jaggery-landing-page',
    shortTitle: 'Sera Gur',
    subtitle:
      'A Bengali Next.js and Express.js landing-page design that introduces a date-palm jaggery theme with illustrated storytelling.',
    problemStatement:
      'The product needed a focused web presentation that could introduce Sera Gur in Bengali, lead visitors toward ordering, and communicate the origin story visually.',
    solutionStatement:
      'The Next.js and Express.js landing page uses a product-forward hero and a scroll-led illustrated journey. The supplied captures show the path from collecting date-palm sap through preparing jaggery, alongside an order call to action.',
    myRoleDescription:
      'Landing-page project presented in this portfolio with its supplied live-site captures.',
    myContributions: [
      'Presented the Bengali product hero and call to action.',
      'Organized the date-palm jaggery origin story as a visual scroll experience.',
      'Used custom illustrated scenes to support the product narrative.',
    ],
    techStackGrouped: {
      backend: [],
      frontend: ['Next.js', 'Bengali Content', 'Illustrated Storytelling'],
      database: [],
      integrations: ['Express.js', 'Vercel deployment'],
    },
    screenshots: {
      platformShowcase: {
        id: 'sera-gur-landing-showcase',
        title: 'Sera Gur Landing Page',
        subtitle: 'Date-palm jaggery product story',
        description:
          'Portfolio showcase composed from the supplied Sera Gur live-site captures: the Bengali product hero and the illustrated production journey.',
        src: '/projects/sera-gur/landing-showcase.png',
        alt: 'Sera Gur Bengali date-palm jaggery landing page with illustrated product hero and production story scenes',
        badge: 'Live Landing Page',
        route: 'https://guur-nine.vercel.app/',
      },
    },
    databaseArchitecture: {
      overview:
        'No database architecture is claimed for this landing-page showcase.',
      keyEntities: [],
      schemaPrinciples: [],
    },
    apiArchitecture: {
      overview:
        'No API architecture is claimed for this landing-page showcase.',
      dataFlowSteps: [],
      authMethod: 'No authentication flow is presented in the supplied captures.',
    },
    challenges: [
      {
        challenge:
          'Communicating product heritage and the preparation journey in a compact landing-page experience.',
        solution:
          'The page combines a clear product hero with a scroll-led visual route, using illustrated scenes for each step of the story.',
      },
    ],
    finalResult: {
      summary:
        'The deployed Sera Gur site presents a Bengali date-palm jaggery product story with a clear order path and illustrative visual identity. No business-performance claims are made.',
      achievements: [
        'Live site linked for review',
        'Bengali product landing-page experience',
        'Illustrated origin-story presentation',
      ],
    },
  },
  'ns-erp-enterprise-resource-planning-system': {
    slug: 'ns-erp-enterprise-resource-planning-system',
    shortTitle: 'NS ERP',
    subtitle:
      'A modular enterprise resource planning platform for sales, purchasing, inventory, finance, and workforce operations.',
    problemStatement:
      'Business workflows across sales, stock, procurement, customer records, accounting, and employee operations can become difficult to coordinate when they are spread across separate tools. Teams also need role-appropriate access to the information and actions in those workflows.',
    solutionStatement:
      'NS ERP brings these workflows into a Next.js and React application connected to a Laravel REST API. The codebase includes sales, purchasing, inventory, customer, employee, attendance, leave, payroll, finance, analytics, settings, audit, and self-service modules. Laravel Sanctum authenticates API access, and role middleware applies role and configurable Staff permission checks.',
    myRoleDescription:
      'Full-Stack Developer working across the ERP interface, Laravel API, data models, and business workflow modules.',
    myContributions: [
      'Built the Next.js 16 and React 19 ERP interface with module navigation and interactive business dashboards.',
      'Implemented Laravel 12 REST API resources and controller workflows for sales, products, customers, purchases, invoices, employees, attendance, leave, payroll, and finance.',
      'Connected authenticated frontend requests to the backend using Laravel Sanctum bearer tokens.',
      'Implemented role middleware for Super Admin, Company Admin, Manager, Accountant, Staff, and Employee access patterns.',
      'Added configurable Staff module and action permissions, role management, and audit-log workflows.',
    ],
    techStackGrouped: {
      backend: ['PHP 8.2', 'Laravel 12', 'REST API', 'Eloquent ORM'],
      frontend: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'Recharts',
        'Lucide React',
      ],
      database: ['SQLite', 'MySQL'],
      integrations: ['Laravel Sanctum', 'Docker', 'Vercel'],
    },
    screenshots: {
      dashboards: [
        {
          id: 'ns-erp-sign-in',
          title: 'NS ERP Sign-in Screen',
          description:
            'The sign-in experience for the NS ERP workspace, with role-based demo access options.',
          src: '/projects/ns-erp/1.png',
          alt: 'NS ERP sign-in screen with corporate email and password fields and demo role options',
          badge: 'Authentication',
          route: 'ERP Sign-in Screen',
        },
        {
          id: 'ns-erp-executive-dashboard',
          title: 'Executive Dashboard',
          description:
            'Executive overview with revenue, order, customer, and inventory metrics, charts, and recent orders.',
          src: '/projects/ns-erp/2.png',
          alt: 'NS ERP executive dashboard showing revenue and order metrics, charts, and recent orders',
          badge: 'Company Admin',
          route: 'Executive Dashboard',
        },
      ],
    },
    databaseArchitecture: {
      overview:
        'Laravel models and migrations define the ERP data layer using Eloquent ORM. The schema includes operational records for products, customers, employees, sales, purchases, invoices, warehouses, attendance, leave, payroll, finance, roles, permissions, and audit logs. Project configuration documents SQLite and MySQL database options.',
      keyEntities: [
        'products, warehouses: Product catalog, stock, and warehouse operations',
        'customers, sales, sale_items: Customer and sales records',
        'purchases, invoices: Procurement, goods receiving, and billing records',
        'employees, attendances, leave_requests, payrolls: Workforce and self-service records',
        'bank_accounts, finance_transactions, journal_entries: Finance and accounting records',
        'roles, permissions, role_permissions: Role and permission definitions',
        'audit_logs: Recorded operational and administration events',
      ],
      schemaPrinciples: [
        'Laravel migrations define the relational tables and constraints.',
        'Eloquent models provide the application data access layer.',
        'SQLite and MySQL are documented configuration options; the case study does not claim isolated tenant databases.',
      ],
    },
    apiArchitecture: {
      overview:
        'The Next.js frontend calls a Laravel 12 REST API through a shared API client. Login returns a Laravel Sanctum token used for authenticated requests. Protected routes pass through auth:sanctum and role middleware before controller actions use Eloquent models and return JSON responses.',
      dataFlowSteps: [
        'The frontend sends a request through its shared API client.',
        'Laravel authenticates protected requests with Sanctum bearer tokens.',
        'Role middleware checks the user role and, for Staff, configured module and action permissions.',
        'Laravel controllers validate and process business operations through Eloquent models.',
        'The API returns JSON data to the Next.js interface for dashboard and module views.',
      ],
      authMethod:
        'Laravel Sanctum personal access tokens with role-based middleware and configurable Staff permissions.',
    },
    challenges: [
      {
        challenge:
          'Bringing multiple business workflows into a consistent interface while keeping each module’s data and actions organized.',
        solution:
          'Structured navigation and API endpoints around business modules including sales, inventory, purchases, customers, employees, finance, and settings.',
      },
      {
        challenge:
          'Enforcing different access boundaries for platform administration, company roles, Staff, and Employee self-service.',
        solution:
          'Applied Sanctum authentication and role middleware, with additional module and action permission checks for Staff and path restrictions for Employee requests.',
      },
      {
        challenge:
          'Keeping financial and stock workflows connected to their corresponding operational records.',
        solution:
          'Implemented Laravel controller workflows and Eloquent relationships for sales, purchases, invoices, inventory, payments, and finance records.',
      },
    ],
    finalResult: {
      summary:
        'NS ERP presents a multi-module business management application with a Next.js and React frontend and Laravel 12 API. The source includes dashboard analytics, sales and inventory workflows, procurement, customer management, finance, HR and payroll, employee self-service, and backend role checks. The supplied live demo and repository links are included for review; the live application could not be reached in this environment.',
      achievements: [
        'Sales, procurement, inventory, customer, finance, HR, and payroll modules in one application',
        'Sanctum-authenticated REST API with role middleware and configurable Staff permissions',
        'Dashboard visualizations built with Recharts',
      ],
    },
  },
  'primeor-solutions-internship-program-website': {
    slug: 'primeor-solutions-internship-program-website',
    shortTitle: 'Primeor Internship',
    subtitle:
      'A responsive internship program website presenting Primeor Solutions’ curriculum, services, interactive demonstrations, project gallery, and application experience.',
    problemStatement:
      'An internship program needs a clear public experience that explains its learning path, introduces professional services, gives visitors ways to explore interactive examples, and supports project discovery and applications.',
    solutionStatement:
      'Built a responsive React and TypeScript frontend with dedicated sections for the internship program, three curriculum levels, professional services, interactive demonstrations, student projects, contact, and applications. The repository also includes a Laravel 12 API for application and contact submissions and program, service, and project content.',
    myRoleDescription:
      'Web Developer Intern contributing to the Primeor Solutions internship program website.',
    myContributions: [
      'Built a modern responsive landing page and navigation for the internship program.',
      'Presented the learning curriculum in three levels and organized the professional services showcase.',
      'Added interactive examples including a color-changing button, greeting generator, and addition calculator.',
      'Created a featured project gallery with an image slider.',
      'Implemented contact and internship application experiences connected to the Laravel API.',
    ],
    techStackGrouped: {
      backend: ['Laravel 12', 'PHP', 'REST API'],
      frontend: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS 3'],
      database: ['Application and contact migrations'],
      integrations: ['Lucide React'],
    },
    screenshots: {
      dashboards: [
        {
          id: 'primeor-about-program',
          title: 'About the Internship Program',
          description:
            'Overview of the internship program and its learning approach.',
          src: '/projects/internship/Screenshot%20(354).png',
          alt: 'Primeor Solutions internship program overview and benefits',
          badge: 'About Program',
        },
        {
          id: 'primeor-learning-programs',
          title: 'Structured Learning Program',
          description:
            'Three-level curriculum covering web development learning tracks.',
          src: '/projects/internship/Screenshot%20(356).png',
          alt: 'Primeor Solutions three-level web development curriculum',
          badge: 'Learning Programs',
        },
        {
          id: 'primeor-services',
          title: 'Web Development Services',
          description:
            'Service cards covering web development, frontend, responsive design, UI/UX, JavaScript, and website optimization.',
          src: '/projects/internship/Screenshot%20(357).png',
          alt: 'Primeor Solutions professional web development services showcase',
          badge: 'Services',
        },
        {
          id: 'primeor-interactive-components',
          title: 'Interactive Components',
          description:
            'Contact form and interactive color, greeting, and calculator demonstrations.',
          src: '/projects/internship/Screenshot%20(358).png',
          alt: 'Primeor Solutions interactive contact form, color button, greeting generator, and calculator',
          badge: 'Interactive Demos',
        },
        {
          id: 'primeor-project-gallery',
          title: 'Featured Project Gallery',
          description:
            'Project gallery with a featured project and image slider controls.',
          src: '/projects/internship/Screenshot%20(359).png',
          alt: 'Primeor Solutions featured work gallery and project image slider',
          badge: 'Project Gallery',
        },
        {
          id: 'primeor-contact-application',
          title: 'Contact & Internship Application',
          description:
            'Contact information, internship application form, and footer navigation.',
          src: '/projects/internship/Screenshot%202026-11-02%20221539.png',
          alt: 'Primeor Solutions internship application form, contact information, and website footer',
          badge: 'Contact & Apply',
        },
      ],
    },
    databaseArchitecture: {
      overview:
        'The repository includes a Laravel 12 backend with application and contact API endpoints and content endpoints for programs, services, and projects. The frontend connects to the API through its API service module.',
      keyEntities: [
        'Applications: Internship application submissions handled by ApplicationController',
        'Contacts: Contact form submissions handled by ContactController',
        'Programs: Curriculum content exposed by ContentController',
        'Services: Professional services content exposed by ContentController',
        'Projects: Gallery project content exposed by ContentController',
      ],
      schemaPrinciples: [
        'Application and contact submissions use separate API resources.',
        'Program, service, and project content is exposed through dedicated read endpoints.',
        'The repository includes application and contact migrations; no database engine is claimed here.',
      ],
    },
    apiArchitecture: {
      overview:
        'The React frontend uses a dedicated API service module to communicate with a Laravel 12 REST API. The API exposes application and contact resources and program, service, and project content endpoints.',
      dataFlowSteps: [
        'Visitors explore the React and TypeScript internship website.',
        'The frontend API service requests program, service, and project content from Laravel.',
        'The application form submits internship application data to the applications endpoint.',
        'The contact form submits messages to the contact endpoint and displays an in-page completion state.',
        'Laravel controllers handle the API requests and return responses to the frontend.',
      ],
      authMethod: 'Not applicable to the public program and submission flows described here.',
    },
    challenges: [
      {
        challenge:
          'Presenting curriculum, services, interactive examples, projects, and application information in one clear responsive experience.',
        solution:
          'Organized the website into focused sections with responsive navigation and dedicated UI components for each program area.',
      },
      {
        challenge:
          'Connecting public-facing forms and content sections to application data and managed program content.',
        solution:
          'Used the frontend API service with Laravel endpoints for applications, contact messages, programs, services, and projects; the contact UI also handles unavailable API responses locally.',
      },
    ],
    finalResult: {
      summary:
        'The Primeor Solutions internship website combines a responsive React frontend with a Laravel API for program content and visitor submissions.',
      achievements: [
        'Responsive internship program website linked to its live demo and repository',
        'Curriculum, services, interactive examples, and student project gallery',
        'Laravel API endpoints for applications, contact messages, and site content',
      ],
    },
  },
  'resumate-ai-conversational-ai-resume-builder-and-ats-optimization-platform': {
    slug: 'resumate-ai-conversational-ai-resume-builder-and-ats-optimization-platform',
    shortTitle: 'Resumate AI',
    subtitle: 'Conversational AI resume builder, document ingestion, and ATS optimization platform with real-time A4 preview and server-side PDF export.',
    problemStatement:
      'Traditional form-based resume builders overwhelm job seekers by requiring manual formatting, complex section organization, manual ATS keyword adjustment, and regional convention knowledge. Non-technical candidates struggle to translate their career history into modern, recruiter-ready formats, while static editors fail to provide instant feedback or context-aware rewriting.',
    solutionStatement:
      'Engineered Resumate AI, a conversational full-stack SaaS platform built with Next.js 16, Google Gemini AI, Supabase PostgreSQL, and Playwright. Users can converse in Bangla, Banglish, or English or upload existing resumes (PDF, DOCX, TXT, scanned images), and the system extracts, rewrites, and renders the data across 8 regional templates in real time, backed by server-side headless Chromium A4 PDF export.',
    myRoleDescription:
      'Full-Stack Developer and AI Systems Engineer responsible for the complete application architecture, multi-model Google Gemini integration, real-time React state synchronization, Supabase PostgreSQL schema with Row Level Security (RLS), Playwright server-side PDF rendering, and production Docker deployment on Render.',
    myContributions: [
      'Engineered a trilingual conversational AI pipeline powered by Google Gemini supporting natural-language CV editing in Bengali, Banglish, and English.',
      'Built a multimodal resume ingestion engine parsing PDF, DOCX, TXT, and scanned image documents into normalized, type-safe JSON schema.',
      'Designed and implemented 8 market-specific CV templates tailored for Bangladesh, Global ATS, International, MNC, DACH, Nordic, Australia/NZ, and Europass markets.',
      'Developed real-time A4 preview with algorithmic vertical whitespace balancing, dynamic typography scaling, and atomic undo/redo history.',
      'Architected Supabase PostgreSQL database models with Row Level Security (RLS), HMAC-SHA256 signed guest sessions, and seamless account migration.',
      'Configured a production-grade Dockerized Chromium runner using Playwright for server-side, zero-margin A4 PDF generation gated by server-verified payments.',
    ],
    techStackGrouped: {
      backend: ['Next.js 16 API Routes', 'Node.js', 'Playwright Chromium', 'JWT Auth'],
      frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
      database: ['Supabase', 'PostgreSQL', 'Row Level Security (RLS)', 'Schema Migrations'],
      integrations: ['Google Gemini API', 'Gemini Multimodal Vision', 'OpenAI API (Fallback)', 'bKash Gateway Architecture', 'Docker / Render'],
    },
    screenshots: {
      platformShowcase: {
        id: 'resumate-landing-showcase',
        title: 'Conversational Resume Platform Gateway & Onboarding',
        subtitle: 'Fast Multilingual Document Creation & AI Transformation Flow',
        description:
          'Modern full-stack web application landing interface welcoming job seekers with options to upload existing CV documents (PDF, DOCX, TXT, images) or start interactive conversational creation with trilingual AI assistance.',
        src: '/projects/resumate-ai/landing-showcase.webp',
        alt: 'Resumate AI Conversational AI Resume Platform Desktop Showcase',
        badge: 'Platform Showcase',
        route: 'https://ai-cv-builder-sli4.onrender.com',
      },
      dashboards: [
        {
          id: 'resumate-multimodal-ingestion',
          title: 'Multimodal Ingestion & Modern Layout',
          subtitle: 'Instant AI Document Parsing into Two-Column National Pro Layout',
          description:
            'Initial AI conversion gateway formatting candidate career history, contact details, and core skills into a structured two-column layout.',
          src: '/projects/resumate-ai/01-multimodal-ingestion-v2.webp',
          alt: 'Resumate AI Multimodal Ingestion and National Pro Two-Column Layout',
          badge: 'Onboarding & Parsing',
          route: 'https://ai-cv-builder-sli4.onrender.com',
        },
        {
          id: 'resumate-conversational-editing',
          title: 'Conversational Experience Tuning in Banglish',
          subtitle: 'Natural Language Prompt: "Experience ta aro strong koro"',
          description:
            'Interactive split-screen interface where users converse in Banglish or Bengali to enhance bullet points with action-driven metrics and impact.',
          src: '/projects/resumate-ai/02-conversational-editing-v2.webp',
          alt: 'Resumate AI Conversational AI Editing in Banglish with Live Preview',
          badge: 'Trilingual AI Chat',
          route: 'https://ai-cv-builder-sli4.onrender.com/workspace',
        },
        {
          id: 'resumate-ats-optimizer',
          title: 'Global ATS Layout Optimization',
          subtitle: 'Natural Language Prompt: "Make it ATS friendly"',
          description:
            'Deterministic conversion into an ATS-compliant single-column layout engineered for applicant tracking system parseability and typography clarity.',
          src: '/projects/resumate-ai/03-ats-optimization-v2.webp',
          alt: 'Resumate AI Global ATS Single-Column Layout and Polished Resume Output',
          badge: 'ATS Optimizer',
          route: 'https://ai-cv-builder-sli4.onrender.com/templates',
        },
        {
          id: 'resumate-one-page-fit',
          title: '1-Page Fit Active & Polished A4 Output',
          subtitle: 'Natural Language Prompt: "EDUCATION ay section ta r ektu sundor kore like dao"',
          description:
            'Algorithmic vertical whitespace balancing maintaining strict 1-page fit alongside server-side Playwright PDF download authorization.',
          src: '/projects/resumate-ai/04-one-page-fit-export-v2.webp',
          alt: 'Resumate AI 1-Page Fit Active and Polished A4 Resume Output',
          badge: '1-Page Fit & Export',
          route: 'https://ai-cv-builder-sli4.onrender.com/render-cv',
        },
      ],
    },
    databaseArchitecture: {
      overview:
        'Engineered on Supabase PostgreSQL with strict Row Level Security (RLS) policies, providing secure multi-tenant resume isolation, atomic version snapshots, and guest-to-user account migration.',
      keyEntities: [
        'users: Registered user credentials, profile metadata, and password hashes',
        'resumes: Master CV documents storing JSONB resume data, design configs, and payment states',
        'resume_versions: Historical state snapshots for rollback, undo/redo, and change tracking',
        'conversations & chat_messages: Multi-turn AI interaction logs and diff previews per CV',
        'payments: Server-verified transaction records strictly tied to verified resume IDs',
      ],
      schemaPrinciples: [
        'PostgreSQL Row Level Security (RLS) isolating user records and HMAC-signed guest sessions',
        'JSONB document columns enabling agile schema evolution without breaking data integrity',
        'Automated foreign key cascading ensuring clean lifecycle management on CV deletion',
      ],
    },
    apiArchitecture: {
      overview:
        'A robust 8-stage data pipeline transforming raw inputs into validated JSON resume data, dynamic React views, and pixel-perfect server-side PDF streams.',
      dataFlowSteps: [
        'User submits prompt or uploads document (PDF, DOCX, TXT, scanned image)',
        'Document / Vision parser extracts text streams or processes image base64 via Gemini Vision',
        'Google Gemini AI parses and restructures career facts against strict JSON schema',
        'Runtime Normalizer validates schema, strips hallucinations, and sanitizes fields',
        'ResumeContext dispatches atomic update and saves version snapshot to database',
        'Regional Template Engine renders dynamic A4 layout with selected fonts and colors',
        'WYSIWYG preview updates in real time with interactive zoom and balancing',
        'Playwright Headless Chromium generates zero-margin A4 PDF stream on authorized request',
      ],
      authMethod: 'HMAC-SHA256 Signed Guest Sessions (HttpOnly) & 30-Day User JWTs',
    },
    challenges: [
      {
        challenge:
          'Preventing LLM hallucination and schema drift during multi-turn conversational edits.',
        solution:
          'Enforced structured JSON MIME outputs with Google Gemini, backed by an automated 2-stage retry validator and custom runtime normalizers that discard invalid fields.',
      },
      {
        challenge:
          'Processing mixed-script and colloquial Bengali/Banglish commands for resume modifications.',
        solution:
          'Designed a dual-layer prompt architecture paired with regex-assisted NLP heuristics to accurately interpret requests like "CV ta one page koro" or "photo bad dao".',
      },
      {
        challenge:
          'Unifying multi-format resume ingestion across PDFs, Word documents, and scanned physical CVs.',
        solution:
          'Built a unified parsing pipeline combining pdf-parse, mammoth, and Gemini Multimodal Vision to extract up to 25,000 characters without losing career milestones.',
      },
      {
        challenge:
          'Eliminating awkward whitespace and pagination overflow on standard A4 outputs.',
        solution:
          'Engineered a smart vertical balancing algorithm that dynamically modulates section margins, line heights, and font scaling without altering candidate facts.',
      },
      {
        challenge:
          'Preserving guest progress and enabling friction-free migration upon account registration.',
        solution:
          'Implemented HMAC-SHA256 signed guest sessions and an atomic database claim procedure (claimGuestResumes) that transfers all draft CVs and version history to the newly registered account.',
      },
      {
        challenge:
          'Rendering consistent, pixel-perfect A4 PDFs on Linux production containers without layout shifts.',
        solution:
          'Configured headless Chromium with Playwright inside a Debian Docker container with pre-installed typography libraries and zero-margin print stylesheets.',
      },
    ],
    finalResult: {
      summary:
        'Successfully engineered and deployed Resumate AI to production on Render, delivering a high-performance conversational resume builder tested across multi-turn multilingual scenarios.',
      achievements: [
        'Live production deployment on Render Cloud',
        '8 verified regional CV templates with A4 PDF export',
        'Open-source codebase maintained on GitHub',
      ],
    },
  },

  'securex-cctv-and-security-service-management-system': {
    slug: 'securex-cctv-and-security-service-management-system',
    shortTitle: 'SecureX',
    subtitle: 'End-to-end security service booking, slot conflict prevention, and invoice generation system.',
    problemStatement:
      'Local security and CCTV service providers frequently face operational friction caused by manual phone reservations, technician double-booking conflicts, handwritten receipts, and delayed billing cycles. Without a centralized digital platform, clients experience scheduling uncertainty and businesses suffer revenue leakage.',
    solutionStatement:
      'Engineered a full-stack Laravel MVC platform with MySQL relational schema design. The platform introduces an algorithmic conflict-aware time-slot booking engine that eliminates overlapping reservations, pairs client self-service with administrative oversight, and automates transactional email delivery and dynamic PDF invoice generation.',
    myRoleDescription:
      'Full Stack Developer responsible for end-to-end system architecture, relational database design, Laravel MVC backend implementation, Google OAuth 2.0 authentication, conflict detection algorithms, and automated PDF invoice generation.',
    myContributions: [
      'Designed the normalized MySQL relational schema for users, roles, services, bookings, and invoices.',
      'Implemented full-stack Laravel MVC architecture with Eloquent ORM relationships and query optimization.',
      'Engineered conflict-aware time-slot validation logic that detects overlaps and suggests open slots.',
      'Integrated Google OAuth 2.0 (Socialite) alongside traditional email/password authentication with RBAC.',
      'Built automated transactional email notifications via SMTP and dynamic PDF invoice generation.',
    ],
    techStackGrouped: {
      backend: ['Laravel', 'PHP', 'Laravel MVC', 'Laravel Sanctum'],
      frontend: ['Blade Templates', 'Tailwind CSS', 'JavaScript', 'HTML5'],
      database: ['MySQL', 'Eloquent ORM', 'Relational Schema (3NF)'],
      integrations: ['Google OAuth 2.0', 'SMTP Mailer', 'PDF Generation', 'Git & GitHub'],
    },
    screenshots: {
      platformShowcase: {
        id: 'securex-landing',
        title: 'Securex CCTV & Security Platform Showcase',
        subtitle: 'Centralized Client Booking & Service Catalog Gateway',
        description:
          'Public-facing product showcase offering direct access to security services, booking consultations, and customer quote requests.',
        src: '/projects/securex/landing-showcase.webp',
        alt: 'Securex CCTV and Security Platform Landing Page and Product Showcase',
        badge: 'Product Showcase',
        route: 'https://securex-vgh6.onrender.com/',
      },
      dashboards: [
        {
          id: 'securex-admin-control-room',
          title: 'Securex Control Room & Service Admin Panel',
          subtitle: 'Central Administrative Workspace & Real-Time Booking Oversight',
          description:
            'Comprehensive administrator control center displaying live booking review queues (8 pending reviews), active service metrics (16 active services), and customer inbox communications.',
          src: '/projects/securex/admin-dashboard.webp',
          alt: 'Securex Admin Control Room Dashboard and Security Service Management Panel',
          badge: 'Admin Control Room',
          route: 'https://securex-vgh6.onrender.com/admin/dashboard',
        },
      ],
      workflowShowcase: {
        id: 'securex-service-workflow',
        title: 'Security Service Management & Operational Workflow',
        subtitle: 'Service Catalog Administration & Inventory Lifecycle',
        description:
          'Administrative operations interface for configuring security service offerings (CC Camera, Video Surveillance, Fingerprint Access Control, Fire Alarm), updating pricing, and managing lifecycle statuses.',
        src: '/projects/securex/service-workflow.webp',
        alt: 'Securex Service Management Workflow and Admin Operations Interface',
        badge: 'Service Operations',
        route: 'https://securex-vgh6.onrender.com/admin/services',
      },
    },
    databaseArchitecture: {
      overview:
        'Structured around a normalized 3NF relational schema that maintains strict referential integrity across users, roles, services, time-slots, bookings, and transactional invoices.',
      keyEntities: [
        'users: Stores client and administrative accounts with role identification',
        'services: Catalogs security service types, standard pricing, and durations',
        'time_slots: Manages available technician scheduling windows',
        'bookings: Links clients, services, and time-slots with status workflows',
        'invoices: Generates immutable billing records linked to completed bookings',
      ],
      schemaPrinciples: [
        'Foreign key constraints ensuring automatic cascade integrity',
        'Indexed lookup columns on booking_date and service_id for instant slot queries',
        'Transactional database operations to prevent partial or duplicate reservations',
      ],
    },
    apiArchitecture: {
      overview:
        'Follows a structured controller-service pattern where all booking requests pass through middleware validation, concurrency checks, and automated notification triggers.',
      dataFlowSteps: [
        'Client Submits Booking Request with desired service and time slot',
        'Route Middleware verifies authentication status and role permissions',
        'BookingService runs conflict detection against existing active reservations in MySQL',
        'Database Transaction commits booking and creates linked invoice record',
        'MailService dispatches confirmation email with dynamic PDF invoice attached',
      ],
      authMethod: 'Google OAuth 2.0 (Socialite) & Session-Based RBAC (Admin / Client)',
    },
    challenges: [
      {
        challenge:
          'Handling simultaneous booking attempts for the same technician time slot without creating duplicate reservations.',
        solution:
          'Implemented database-level transaction locks (DB::transaction) and pre-commit conflict queries that verify slot availability before committing booking records.',
      },
      {
        challenge:
          'Providing frictionless client onboarding while maintaining secure role-based administrative control.',
        solution:
          'Integrated Google OAuth 2.0 single sign-on alongside email authentication, paired with middleware that automatically assigns and routes roles upon login.',
      },
    ],
    finalResult: {
      summary:
        'Successfully completed and verified during industrial field work under university faculty supervision. Published as a formal technical report on Zenodo with registered DOI.',
      achievements: [
        'Verified in industrial training project evaluation',
        'Published technical report on Zenodo (DOI: 10.5281/zenodo.21893082)',
        'Open-source codebase maintained on GitHub',
      ],
    },
  },

  'ai-smart-campus-system': {
    slug: 'ai-smart-campus-system',
    shortTitle: 'AI Smart Campus System',
    subtitle: 'Decoupled campus management platform combining a React frontend, Laravel 12 API, and AI integrations.',
    problemStatement:
      'University students and faculty often navigate fragmented web portals for academic information, administrative requests, and campus notices. Manual query handling creates administrative bottlenecks and delays critical support for students.',
    solutionStatement:
      'Architected a modern decoupled full-stack platform featuring a responsive React & Vite Single Page Application connected to a high-performance Laravel 12 REST API with Sanctum token authentication. Integrated OpenAI and Gemini APIs to deliver intelligent, automated student assistance workflows.',
    myRoleDescription:
      'Team Leader and Database Lead responsible for coordinating project milestones, designing the MySQL data layer, building the Laravel 12 RESTful API with Sanctum, integrating AI APIs, and connecting the React frontend.',
    myContributions: [
      'Led the academic project team, coordinated task distribution, and maintained repository workflow.',
      'Designed and optimized the relational MySQL database schema for students, departments, and AI logs.',
      'Engineered the secure Laravel 12 RESTful API backend protected by Laravel Sanctum token authentication.',
      'Integrated OpenAI and Gemini API endpoints for intelligent student queries and campus assistance.',
      'Coordinated the integration between the React/Vite client interface and the Laravel API layer.',
    ],
    techStackGrouped: {
      backend: ['Laravel 12', 'PHP 8.3', 'RESTful API', 'Laravel Sanctum'],
      frontend: ['React 19', 'Next.js / Vite', 'TypeScript', 'Tailwind CSS'],
      database: ['MySQL', 'Relational Schema Design', 'Query Optimization'],
      integrations: ['OpenAI API', 'Gemini API', 'Render Cloud', 'Postman'],
    },
    screenshots: {
      platformShowcase: {
        id: 'platform-showcase',
        title: 'Northern University of Business & Technology Khulna Portal',
        subtitle: 'Unified Public Landing & Institutional Gateway',
        description:
          'Institutional landing page for NUBTK featuring integrated navigation, student indicators (8,400+ active students), and 24/7 AI-assisted academic support.',
        src: '/projects/ai-smart-campus/landing-showcase.webp',
        alt: 'Northern University of Business and Technology Khulna Smart Campus Portal Landing Page',
        badge: 'Platform Showcase',
        route: 'http://localhost:5173/',
      },
      dashboards: [
        {
          id: 'faculty-dashboard',
          title: 'Faculty & Admin Teaching Workspace',
          subtitle: 'Academic Oversight & Live Class Analytics',
          description:
            'Instructor dashboard offering high-level academic tracking across enrolled students, class schedules, weekly agendas, attendance benchmarks (69% average), and at-risk student alerts.',
          src: '/projects/ai-smart-campus/faculty-dashboard.webp',
          alt: 'Faculty and Admin Teaching Workspace Dashboard Interface',
          badge: 'Faculty Workspace',
          route: 'localhost:5173/faculty-dashboard',
        },
        {
          id: 'student-dashboard',
          title: 'Student Learning & Course Progress Hub',
          subtitle: 'Personalized Academic Schedule & CGPA History',
          description:
            'Comprehensive student portal displaying registered courses (Mobile Computing, Introduction to Computers, Structured Programming), upcoming lecture schedules, and historical CGPA tracking across semesters (3.51 - 3.61).',
          src: '/projects/ai-smart-campus/student-dashboard.webp',
          alt: 'Student Learning and Course Progress Dashboard with CGPA History',
          badge: 'Student Portal',
          route: 'localhost:5173/dashboard',
        },
      ],
      aiIntelligence: [
        {
          id: 'risk-alerts',
          title: 'AI Risk Alert & Early Warning System',
          subtitle: 'Automated Academic Diagnostics & Advisory',
          description:
            'Database-backed academic diagnostic engine calculating attendance thresholds and CGPA trajectories to categorize student risks (Critical, Medium, On Track) with tailored recovery recommendations.',
          src: '/projects/ai-smart-campus/risk-alerts.webp',
          alt: 'Database-backed academic early warnings and AI risk analysis interface',
          badge: 'Risk Diagnostics',
          route: 'localhost:5173/risk-alerts',
        },
        {
          id: 'ai-assistant',
          title: 'AI Assistant Conversational Workspace',
          subtitle: 'Contextual Academic Inquiries & Lesson Planning',
          description:
            'Interactive AI chat workspace powered by Gemini and OpenAI models, enabling instructors and students to generate lesson plans, analyze student performance, and query campus schedules with authenticated account context.',
          src: '/projects/ai-smart-campus/ai-assistant.webp',
          alt: 'AI Assistant Interactive Workspace for lesson planning and queries',
          badge: 'Gemini / OpenAI API',
          route: 'localhost:5173/ai-assistant',
        },
      ],
      mobileExperience: {
        id: 'mobile-showcase',
        title: 'Responsive Mobile-First Experience',
        subtitle: 'Touch-Optimized Adaptive Interface',
        description:
          'Fully responsive mobile application interface running on Render cloud (system-ce9i.onrender.com), providing instantaneous access to campus tools, authentication, and academic status across mobile viewports.',
        src: '/projects/ai-smart-campus/mobile-experience.webp',
        alt: 'AI Smart Campus System Responsive Mobile Interface on Render Cloud',
        badge: 'Mobile Viewport',
        route: 'system-ce9i.onrender.com',
      },
      technicalArchitecture: {
        id: 'database-architecture',
        title: 'MySQL Relational Schema & Storage Engine',
        subtitle: 'Normalized Database Tables & Performance Indices',
        description:
          'Production InnoDB relational database schema tracking academic events, attendance records, users, AI conversation history, and course enrollments with foreign key referential integrity.',
        src: '/projects/ai-smart-campus/database-architecture.webp',
        alt: 'phpMyAdmin Relational Database Schema Structure and Tables',
        badge: 'MySQL InnoDB',
        route: 'localhost/phpmyadmin',
      },
    },
    databaseArchitecture: {
      overview:
        'Relational data layer engineered to support high-concurrency API requests, student profiles, departmental hierarchies, and AI interaction logging.',
      keyEntities: [
        'users & students: Manages authenticated credentials and academic profiles',
        'departments & courses: Houses institutional curriculum and program mapping',
        'academic_queries: Tracks student submissions and resolution statuses',
        'ai_conversations: Logs AI prompts and responses for auditability and session continuity',
      ],
      schemaPrinciples: [
        'Optimized composite indexing for fast student and course lookups',
        'Foreign key cascades maintaining data consistency across department transfers',
        'Encrypted token storage via Laravel Sanctum personal access tokens',
      ],
    },
    apiArchitecture: {
      overview:
        'Stateless RESTful API architecture connecting the React SPA client to the Laravel backend and third-party AI models.',
      dataFlowSteps: [
        'React SPA sends authenticated HTTP request with Bearer Token in headers',
        'Laravel Sanctum Middleware authenticates token and resolves user model',
        'API Controller validates request body via FormRequest classes',
        'Backend service formats prompt context and dispatches request to Gemini/OpenAI API',
        'Eloquent ORM writes interaction log to MySQL and returns structured JSON payload to React state',
      ],
      authMethod: 'Laravel Sanctum Token-Based Bearer Authentication',
    },
    challenges: [
      {
        challenge:
          'Protecting sensitive third-party AI provider API keys while enabling client-side interactive campus queries.',
        solution:
          'Created secure server-side controller proxies in Laravel 12 that securely manage API keys in environment variables, ensuring zero exposure to the client application.',
      },
      {
        challenge:
          'Ensuring responsive user experience during asynchronous AI model inference.',
        solution:
          'Implemented animated loading skeletons, optimistic state management in React, and robust server-side error fallbacks.',
      },
    ],
    finalResult: {
      summary:
        'Delivered a fully functioning full-stack AI-integrated academic platform with a live hosted demonstration and complete source code repository.',
      achievements: [
        'Live demonstration hosted online on Render',
        'Successful team leadership and database architecture execution',
        'Published open-source repository on GitHub',
      ],
    },
  },

  'library-management-project': {
    slug: 'library-management-project',
    shortTitle: 'Library Management System',
    subtitle: 'Database-driven management application built on normalized relational schema design (1NF–3NF).',
    problemStatement:
      'Manual book cataloging and paper checkout logs cause inventory discrepancies, unrecorded overdue fines, and redundant data storage across multi-entity academic records.',
    solutionStatement:
      'Developed a database-driven Laravel MVC management system designed around a strictly normalized (1NF–3NF) MySQL relational schema. Provides role-based access control for librarians and students, automated inventory tracking, and full CRUD record administration.',
    myRoleDescription:
      'Full Stack Developer responsible for relational database schema normalization (1NF–3NF), Laravel MVC architecture, Eloquent ORM configuration, role-based authentication, and inventory checkout workflows.',
    myContributions: [
      'Designed and implemented a normalized MySQL schema eliminating transitive and partial dependencies.',
      'Constructed structured Laravel MVC controllers, models, and responsive Blade views.',
      'Implemented role-based access control separating administrative functions from student catalog search.',
      'Configured Eloquent ORM relationships with eager loading to prevent N+1 query overhead.',
      'Engineered inventory quantity tracking with automatic status updates upon book checkout/return.',
    ],
    techStackGrouped: {
      backend: ['Laravel', 'PHP', 'MVC Architecture', 'Eloquent ORM'],
      frontend: ['Blade Templates', 'HTML5', 'CSS3', 'JavaScript'],
      database: ['MySQL', 'Relational Normalization (1NF–3NF)', 'SQL Indexing'],
      integrations: ['Git', 'GitHub', 'MySQL Workbench'],
    },
    screenshots: {
      platformShowcase: {
        id: 'library-catalog-showcase',
        title: 'Library Management Public Catalog & Book Search Portal',
        subtitle: 'Multi-Category Filtered Book Discovery & Instant Borrowing Interface',
        description:
          'Public catalog interface featuring instant category filtering, keyword and ISBN search, real-time availability counters, and direct student borrowing interactions.',
        src: '/projects/library-management/catalog-showcase.webp',
        alt: 'Library Management System Public Catalog, Search, and Book Borrowing Portal',
        badge: 'Public Catalog & Borrowing',
        route: '127.0.0.1:8000/books',
      },
      dashboards: [
        {
          id: 'library-admin-book-list',
          title: 'Librarian Administrative Control & Book Inventory Management',
          subtitle: 'Centralized Book Catalog CRUD & Stock Status Ledger',
          description:
            'Comprehensive administrative book ledger showcasing relational data records with cover thumbnails, ISBN codes, author mappings, categorization, publication years, real-time availability statuses, and full CRUD control actions (View, Edit, Delete).',
          src: '/projects/library-management/admin-book-list.webp',
          alt: 'Library Management System Admin Book List and Inventory Management CRUD Table',
          badge: 'Admin Book Inventory',
          route: '127.0.0.1:8000/admin/books',
        },
      ],
    },
    databaseArchitecture: {
      overview:
        'Strictly normalized relational schema eliminating redundancy and anomalies across multi-table book, author, category, and borrowing records.',
      keyEntities: [
        'books: Central catalog records with ISBN, title, total copies, and available copies',
        'authors & categories: Normalized lookup tables preventing duplicate string storage',
        'students: Student member registry with borrowing privileges and limits',
        'borrow_records: Transactional ledger tracking checkout dates, due dates, and return statuses',
      ],
      schemaPrinciples: [
        'Full 3NF normalization eliminating duplicate author/category attributes',
        'Composite foreign keys on borrow_records linking student_id and book_id',
        'Referential integrity rules preventing deletion of books currently on loan',
      ],
    },
    apiArchitecture: {
      overview:
        'Standard Laravel MVC request-response lifecycle with session-based security and transactional database mutations.',
      dataFlowSteps: [
        'User initiates book checkout or catalog search from Blade interface',
        'Authentication Middleware verifies active session and role permissions',
        'Controller executes Eloquent query with eager loading (Book::with(["author", "category"]))',
        'Database Transaction updates available copy count and inserts borrow_record',
        'View renders updated inventory status with contextual flash alert',
      ],
      authMethod: 'Session-Based Authentication with Role-Based Access Control (Librarian / Student)',
    },
    challenges: [
      {
        challenge:
          'Preventing N+1 query performance degradation when listing multi-author and categorized book catalogs.',
        solution:
          'Utilized Eloquent eager loading (with()) across related author and category models, minimizing query overhead to a single efficient join.',
      },
      {
        challenge:
          'Maintaining exact available inventory count during concurrent student checkouts.',
        solution:
          'Enforced atomic quantity checks and database transaction wrapping before checkout records are saved.',
      },
    ],
    finalResult: {
      summary:
        'Successfully demonstrated database normalization principles, clean Laravel MVC separation of concerns, and reliable CRUD administration.',
      achievements: [
        'Demonstrated 1NF–3NF normalized relational schema design',
        'Robust multi-role CRUD catalog and checkout tracking',
        'Public repository maintained on GitHub',
      ],
    },
  },

  logistica: {
    slug: 'logistica',
    shortTitle: 'Logistica Transport & Courier System',
    subtitle: 'Enterprise shipment, transport, and courier management system developed during internship at Appstick.',
    problemStatement:
      'International and country-to-country transport operations require strict server-side validation, reliable consignment tracking across transit stages, and high database integrity in collaborative team environments.',
    solutionStatement:
      'Contributed to the development of a comprehensive transport and courier management platform using Laravel, PHP, and MySQL. Supported reusable backend logic, performed schema integrity checks, and participated in Agile Git workflows.',
    myRoleDescription:
      'Backend Developer Intern at Appstick Tech Firm responsible for supporting Laravel and PHP feature implementations, database integrity checks, consignment tracking logic, and team Git workflows.',
    myContributions: [
      'Supported Laravel and PHP application implementation in an Agile team setting.',
      'Worked with reusable business logic for multi-stage transport consignment tracking.',
      'Performed database integrity checks and relational schema validation.',
      'Assisted in debugging, troubleshooting, and code quality verification.',
      'Collaborated using Git branching, commit discipline, and peer code reviews.',
    ],
    techStackGrouped: {
      backend: ['PHP', 'Laravel', 'Reusable Services', 'MVC'],
      frontend: ['Blade', 'CSS3', 'JavaScript'],
      database: ['MySQL', 'Database Integrity Checks', 'Schema Migrations'],
      integrations: ['Git', 'GitHub Team Workflow', 'Postman'],
    },
    screenshots: {
      platformShowcase: {
        id: 'logistica-home-hero',
        title: 'Logistica Transport & Logistics Platform Showcase',
        subtitle: 'Public Freight & Courier Solution Gateway',
        description:
          'Public hero interface introducing transport services, freight solutions, direct quote actions, and online consignment booking.',
        src: '/projects/logistica/logistica-home-hero.webp',
        alt: 'Logistica Transport and Logistics Solution Home Page and Hero Section',
        badge: 'Platform Showcase',
        route: 'localhost:8000',
      },
      dashboards: [
        {
          id: 'logistica-admin-control-center',
          title: 'Operations Control Center & Admin Dashboard',
          subtitle: 'Consignment Management & Real-Time Operational Activity',
          description:
            'Administrative control panel displaying operational metrics across registered customer accounts (3 users), active services (6 services), pending bookings (2 bookings), and real-time activity logs.',
          src: '/projects/logistica/logistica-admin-dashboard.webp',
          alt: 'Logistica Operations Control Center and Admin Dashboard Interface',
          badge: 'Operations Control Center',
          route: 'localhost:8000/admin/dashboard',
        },
      ],
    },
    databaseArchitecture: {
      overview:
        'Relational schema engineered to track multi-leg shipment consignments, transport routes, branch nodes, and dispatch logs.',
      keyEntities: [
        'consignments: Core shipment records with tracking codes and weight/dimension metrics',
        'branches: Regional transit hubs and destination checkpoints',
        'tracking_logs: Chronological, immutable state transitions for each parcel',
        'couriers & customers: Dispatch personnel and sender/recipient accounts',
      ],
      schemaPrinciples: [
        'Immutable tracking log design ensuring historical auditability',
        'Relational foreign keys maintaining connection across consignment waypoints',
        'Strict schema integrity checks preventing orphaned shipment records',
      ],
    },
    apiArchitecture: {
      overview:
        'Modular server-side service architecture handling shipment creation, status transitions, and tracking lookups.',
      dataFlowSteps: [
        'Consignment entry submitted by branch staff',
        'Validation layer checks payload integrity and parcel parameters',
        'Service Layer creates shipment record and generates initial tracking log',
        'Database commits state and updates branch inventory ledger',
        'Tracking query returns chronological milestone history',
      ],
      authMethod: 'Role-Based Authentication (Branch Staff, Dispatcher, Admin)',
    },
    challenges: [
      {
        challenge:
          'Adapting quickly to an active enterprise codebase and adhering to team code standards.',
        solution:
          'Systematically verified database migrations, used Postman for endpoint testing, and maintained disciplined Git branch conventions.',
      },
      {
        challenge:
          'Ensuring data consistency across multi-stage parcel consignment status updates.',
        solution:
          'Assisted with validating business rules and database constraints that prevent invalid status state jumps.',
      },
    ],
    finalResult: {
      summary:
        'Successfully contributed to real enterprise client project deliverables during practical internship at Appstick Tech Firm.',
      achievements: [
        'Completed real-world software firm internship contribution',
        'Gained collaborative team Git and code review experience',
        'Published project repository on GitHub',
      ],
    },
  },

  'nur-foodes-restaurant-pos-and-store-erp-system': {
    slug: 'nur-foodes-restaurant-pos-and-store-erp-system',
    shortTitle: 'Nur Foodes POS',
    subtitle: 'A touch-optimized restaurant POS and operations platform connecting cashier ordering, kitchen workflows, inventory controls, payments, Saudi VAT invoicing and shift reporting.',
    problemStatement: 'Restaurant operations can become fragmented when cashier ordering, kitchen communication, product availability, payments, invoice generation, returns and shift reporting are handled independently. The system needed to provide a fast interface suitable for counter staff while also maintaining structured order lifecycle management, bilingual operation, tax calculations and administrative control.',
    solutionStatement: 'Engineered Nur Foodes, a modular browser-based POS application. The POS, payment, receipt, reports, administration, and printer logic are separated into dedicated modules. The system integrates the complete workflow from Catalog to Cart, Order to Kitchen, and Payment to VAT Invoice and Reports, providing a unified operational platform.',
    myRoleDescription: 'Application Developer & System Designer responsible for the POS interaction model, modular JavaScript application structure, cashier workflows, payment logic, tax invoice generation, reporting interfaces, bilingual UI behavior, responsive design and operational workflow integration.',
    myContributions: [
      'Designed the touch-oriented POS product discovery and ordering workflow.',
      'Implemented modular JavaScript architecture separating POS, payment, receipt, reporting, administration and printing responsibilities.',
      'Built Arabic/English localization behavior including RTL/LTR presentation.',
      'Implemented payment totals, VAT calculations and cash change workflows.',
      'Developed tax receipt generation and ZATCA TLV QR logic.',
      'Built responsive layouts for commercial desktop POS, tablet and mobile use.',
      'Implemented restaurant order lifecycle and operational reporting.',
      'Added test/verification utilities for important POS calculations and workflows.',
    ],
    techStackGrouped: {
      backend: [
        'Modular JavaScript Application Logic',
        'Vite Build System',
        'POS / Payment / Receipt Modules',
      ],
      frontend: [
        'HTML5',
        'CSS3',
        'JavaScript ES6+',
        'Responsive UI',
        'RTL / LTR Localization',
      ],
      database: [
        'Browser Local Persistence',
        'Client-Side State Store',
        'Inventory / Order State',
      ],
      integrations: [
        'PWA Manifest',
        'ZATCA TLV QR Logic',
        'Thermal Print Workflow',
        'Vercel',
        'Puppeteer / jsdom Testing',
      ],
    },
    screenshots: {
      platformShowcase: {
        id: 'nur-foodes-pos-terminal',
        title: 'Nur Foodes Restaurant POS Terminal',
        subtitle: 'Touch-Optimized Counter Ordering & Product Catalog',
        description: 'A high-density commercial POS interface combining visual item discovery, category filtering, search, pricing and fast order entry while keeping the main restaurant actions immediately accessible.',
        src: '/projects/nur-foodes/pos-terminal-v3.png',
        alt: 'Nur Foodes Restaurant POS Terminal Interface',
        badge: 'POS Terminal',
        route: 'https://food-software.onrender.com/',
      },
      mobileExperience: {
        id: 'nur-foodes-mobile-pos',
        title: 'Responsive Mobile-First POS Experience',
        subtitle: 'Touch-Optimized Adaptive Interface for Tablets and Phones',
        description: 'Fully responsive mobile application interface for ordering, catalog browsing, and receipt generation optimized for smaller viewports.',
        src: '/projects/nur-foodes/mobile-pos-v3.png',
        alt: 'Nur Foodes Responsive Mobile POS Interface',
        badge: 'Mobile Viewport',
        route: 'https://food-software.onrender.com/',
      },
    },
    databaseArchitecture: {
      overview: 'Engineered as a highly responsive client-side application utilizing persistent browser storage to maintain restaurant operational state across sessions without a remote server dependency.',
      keyEntities: [
        'menu items: Product catalog with prices, categories, and bilingual descriptions',
        'categories: Menu categorization for filtering and UI structure',
        'orders: Transactional records encompassing order items, notes, and payment status',
        'payments: Financial ledger tracking subtotal, discounts, VAT, and tendered cash',
        'inventory: Product availability states synchronizing across the POS interface',
        'settings: Application configuration including active language, currency, and tax rates',
      ],
      schemaPrinciples: [
        'Centralized application state (store.js) for POS operational consistency',
        'Persistent browser storage ensuring reload resilience and offline capability',
        'Separate application modules consuming shared state for UI synchronization',
      ],
    },
    apiArchitecture: {
      overview: 'A modular browser application where a shared store coordinates POS, payment, receipt, reporting, and administrative modules, allowing each workflow to remain separated while sharing consistent restaurant operational state.',
      dataFlowSteps: [
        'Cashier searches or selects menu item from the visual catalog',
        'POS module updates active cart/order state in the central store',
        'Payment module calculates payable amount, applying discount and VAT rules',
        'Receipt module creates invoice and generates ZATCA TLV QR data',
        'Completed transaction is recorded in persistent browser state',
        'Reporting modules aggregate saved transaction records for shift analysis',
      ],
      authMethod: 'PIN-Based Local Authorization',
    },
    challenges: [
      {
        challenge: 'High-speed product discovery in a large touch interface.',
        solution: 'Implemented a visual catalog with category filters, live search, product codes, and compact quick-add interactions to accelerate order entry.',
      },
      {
        challenge: 'Keeping cashier and kitchen workflows synchronized conceptually.',
        solution: 'Designed a structured order lifecycle and dedicated operational views, ensuring order states are cleanly managed.',
      },
      {
        challenge: 'Reliable monetary calculation.',
        solution: 'Centralized subtotal calculation, discount application, 15% VAT computation, tendered amount, and cash change logic into a dedicated payment module.',
      },
      {
        challenge: 'Supporting Arabic and English without mixed-language interface pollution.',
        solution: 'Built comprehensive localization dictionaries with dynamic RTL/LTR layout handling and localized numeral formatting where implemented.',
      },
      {
        challenge: 'Printing tax/customer receipts across varying hardware environments.',
        solution: 'Developed dedicated receipt and printer modules featuring thermal-optimized formatting and reliable browser print fallbacks.',
      },
      {
        challenge: 'Keeping a commercial POS usable on different display sizes.',
        solution: 'Applied dedicated responsive CSS and adaptive layouts ensuring the POS terminal, tablet, and mobile navigation remain functional and legible.',
      },
    ],
    finalResult: {
      summary: 'Built and deployed a comprehensive restaurant operations application that demonstrates practical POS engineering across cashier ordering, client-side operational state, payment calculation, Saudi VAT invoice generation, bilingual interfaces and restaurant reporting.',
      achievements: [
        'Live POS application deployed publicly',
        'Modular JavaScript operational architecture',
        'Arabic (RTL) and English (LTR) UI support',
        'Saudi 15% VAT invoice workflow & ZATCA TLV QR implementation',
        'Responsive POS interface across devices',
      ],
    },
  },
  'cv-payment-reminder-automation': {
    slug: 'cv-payment-reminder-automation',
    shortTitle: 'CV Payment Reminder',
    subtitle: 'Scheduled client payment reminder automation pipeline integrating n8n, Google Sheets, and Telegram Bot API in a containerized Docker environment.',
    problemStatement:
      'Managing client billing cycles and sending timely payment reminders manually is time-consuming, prone to human error, and inconsistent. Without an automated scheduler, freelancers and service agencies frequently experience delayed cash flows, missed follow-ups, and repetitive copy-pasting of payment notices across chat applications.',
    solutionStatement:
      'Architected and deployed a containerized n8n automation workflow that polls client payment ledgers in Google Sheets, evaluates payment status using conditional IF logic, dispatches personalized Telegram notifications via Telegram Bot API, and updates spreadsheet records with confirmation timestamps to prevent duplicate reminders.',
    myRoleDescription:
      'Workflow Automation Developer responsible for end-to-end pipeline architecture, n8n Docker container setup, Google Cloud OAuth2 credentials configuration, Telegram Bot API token setup, conditional routing logic, and spreadsheet row status tracking.',
    myContributions: [
      'Configured a self-hosted n8n automation instance running in a containerized Docker environment with persistent volume storage.',
      'Integrated Google Cloud Console API credentials with OAuth2 authentication to securely read and update Google Sheets ledgers.',
      'Configured Telegram Bot via BotFather, setting up automated messaging endpoints with Markdown-formatted notifications.',
      'Designed a 5-stage sequential automation flow: Schedule Trigger → Google Sheets Read → Conditional IF Filter → Telegram Message Dispatch → Google Sheets Row Update.',
      'Implemented idempotent status tracking by updating the spreadsheet with notification timestamps to prevent redundant reminder delivery.',
      'Tested edge cases including empty rows, partial payments, and API rate limits to ensure dependable execution.',
    ],
    techStackGrouped: {
      backend: ['n8n Workflow Automation', 'Docker Container', 'Node.js Runtime', 'Cron Scheduler'],
      frontend: ['n8n Visual Workflow Canvas', 'Google Sheets Spreadsheet UI', 'Telegram Mobile & Desktop Apps'],
      database: ['Google Sheets API v4', 'Tabular Client Ledger Schema', 'Row Status Tracking'],
      integrations: ['Telegram Bot API', 'Google Cloud Platform (GCP)', 'OAuth2 Service Connection', 'HTTP Request / Webhooks'],
    },
    screenshots: {
      platformShowcase: {
        id: 'n8n-workflow-showcase',
        title: 'n8n Automation Architecture & Canvas Overview',
        subtitle: 'Scheduled Multi-Node Automation Pipeline',
        description:
          'Complete n8n automation canvas demonstrating the 5-node workflow connecting Schedule Trigger, Google Sheets ingestion, conditional IF decision logic, Telegram Bot dispatch, and spreadsheet record updates.',
        src: '/images/n8n-workflow-architecture.png',
        alt: 'CV Payment Reminder Automation n8n Editor Workflow Screenshot',
        badge: 'n8n Workflow Canvas',
        route: 'localhost:5678/workflow/cv-payment-reminder',
      },
      workflowShowcase: {
        id: 'n8n-full-banner',
        title: 'CV Payment Reminder System Map & Cover Visual',
        subtitle: 'Google Sheets & Telegram Notification Flow',
        description:
          'Architectural presentation showcasing the end-to-end scheduled automation that monitors client dues and triggers instantaneous chat alerts.',
        src: '/projects/cv-payment-reminder-cover.webp',
        alt: 'CV Payment Reminder Automation Designed Cover and Node Map',
        badge: 'System Architecture',
        route: 'Docker: n8n Container',
      },
    },
    databaseArchitecture: {
      overview:
        'Utilizes Google Sheets as a structured, lightweight tabular database accessible via Google Sheets API v4. Each row represents an individual client transaction with strict column definitions.',
      keyEntities: [
        'Client ID & Name: Unique client identifier and customer contact name',
        'Due Amount & Currency: Pending balance and service fee',
        'Payment Due Date: Scheduled date threshold used by conditional IF logic',
        'Telegram Chat ID: Recipient destination ID for targeted bot delivery',
        'Reminder Status & Timestamp: Status flag and dispatch timestamp preventing duplicate alerts',
      ],
      schemaPrinciples: [
        'Tabular normalization ensuring distinct rows for each billing transaction',
        'Explicit status column ("Pending", "Sent", "Paid") ensuring idempotency',
        'Audit timestamp logging recording exactly when the reminder was dispatched',
      ],
    },
    apiArchitecture: {
      overview:
        'Orchestrates RESTful API requests between Google Cloud Sheets API v4 and Telegram Bot API using n8n pre-built credential handlers and secure environment variables in Docker.',
      dataFlowSteps: [
        'Schedule Trigger fires on configured interval (e.g., daily at 09:00 AM)',
        'Google Sheets node retrieves active client rows using OAuth2 credentials',
        'IF node evaluates payment status (e.g., status == "Pending" && dueDate <= today)',
        'Telegram node dispatches formatted message to specific client Chat ID',
        'Google Sheets Update node writes "Reminder Sent" with current ISO timestamp',
      ],
      authMethod: 'Google Cloud OAuth2 & Telegram Bot Token',
    },
    challenges: [
      {
        challenge: 'Preventing duplicate reminder notifications on consecutive automated schedule runs.',
        solution:
          'Engineered a state-tracking update step: after Telegram successfully dispatches the message, the workflow immediately writes back to the Google Sheet row, updating the status to "Sent" and logging the timestamp so subsequent runs skip already-notified clients.',
      },
      {
        challenge: 'Handling rate limits and connection retries when contacting Telegram Bot API.',
        solution:
          'Configured built-in n8n retry-on-failure settings and error output paths to capture transient network blips without crashing the container.',
      },
      {
        challenge: 'Managing secure credentials in a self-hosted Dockerized environment.',
        solution:
          'Created an isolated Docker environment with persistent volume storage for n8n configuration, storing sensitive tokens and API keys securely in n8n encrypted credentials storage.',
      },
    ],
    finalResult: {
      summary:
        'Successfully engineered and tested a production-ready automated payment reminder pipeline using n8n, Google Sheets, and Telegram Bot API. The workflow eliminates manual tracking, guarantees timely client communication, and demonstrates practical API integration and workflow automation capabilities.',
      achievements: [
        '100% automated scheduled payment verification',
        'Zero manual copy-pasting for payment notices',
        'Containerized Docker deployment with persistent state',
        'Idempotent row updates preventing duplicate notifications',
        'Reliable Google Cloud and Telegram Bot API integration',
      ],
    },
  },
  'aurelia-maison-paris-luxury-e-commerce-platform': {
    slug: 'aurelia-maison-paris-luxury-e-commerce-platform',
    shortTitle: 'Aurélia Maison Paris',
    subtitle:
      'Luxury e-commerce storefront and administration application with optional Supabase connectivity and local browser persistence.',
    problemStatement:
      'A premium retail experience needs to make product discovery, shopping actions, customer account workflows, appointments, and store administration feel coherent across a storefront and a separate admin area. The application also needs predictable behavior when a live Supabase connection is not configured.',
    solutionStatement:
      'Built as a React 19 and TypeScript single-page application with Vite, React Router, Tailwind CSS, and a shared ShopContext for customer and store state. Supabase JavaScript services connect directly to PostgreSQL when valid credentials are configured; curated local catalog data and browser storage provide the fallback. The checkout presents payment method selection and order confirmation interfaces, while no external payment processor integration is verified.',
    myRoleDescription:
      'Web Application Developer. The public repository documents a React storefront, customer flows, Supabase data services, PostgreSQL schema, and a dedicated administration interface. The project entry describes the application without attributing unverified team ownership or business outcomes.',
    myContributions: [
      'Implemented a storefront structure for collection browsing, product search, and product quick view.',
      'Coordinated cart, wishlist, order, and appointment state through a shared React context with localStorage persistence.',
      'Connected product, order, account, and appointment services directly to Supabase when credentials are configured.',
      'Maintained local catalog and browser-state fallbacks for offline or unconfigured Supabase use.',
      'Organized customer-facing shopping flows and a standalone admin interface for catalog and order operations.',
    ],
    techStackGrouped: {
      backend: ['Supabase JavaScript Client (direct data access)', 'No separate REST server'],
      frontend: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS 4',
        'React Router',
        'React Context',
      ],
      database: ['Supabase', 'PostgreSQL', 'Row Level Security policies'],
      integrations: ['Supabase Auth (when configured)', 'Netlify hosting'],
    },
    screenshots: {
      platformShowcase: {
        id: 'aurelia-collection-showcase',
        title: 'Collection Discovery',
        subtitle: 'Storefront collection presentation',
        description:
          'The collection page presents the store’s featured categories and product discovery experience in the deployed storefront.',
        src: '/projects/aurelia-maison-paris/product-collections.png',
        alt: 'Aurelia Maison Paris storefront collection showcase with featured bags, fragrance, and fashion imagery',
        badge: 'Storefront',
        route: 'https://luxuryshopbd.netlify.app/#shop',
      },
      dashboards: [
        {
          id: 'aurelia-admin-dashboard',
          title: 'Administration Dashboard',
          subtitle: 'Catalog, orders, and inventory overview',
          description:
            'The administration view brings catalog navigation, order status summaries, inventory alerts, and dashboard analytics into one workspace. The displayed order data is part of the supplied demo capture.',
          src: '/projects/aurelia-maison-paris/admin-dashboard.png',
          alt: 'Aurelia Maison Paris admin dashboard showing analytics panels, order status summaries, and inventory alerts',
          badge: 'Admin Dashboard',
          route: 'https://luxuryshopbd.netlify.app/atelier-admin',
        },
      ],
    },
    databaseArchitecture: {
      overview:
        'The repository contains a Supabase PostgreSQL schema used through the Supabase JavaScript client. Core tables define the product catalog, customer profiles, orders and order items, and salon appointments. The app checks for configured Supabase credentials and otherwise uses local catalog data and browser storage for supported flows.',
      keyEntities: [
        'categories: Product collection identifiers, labels, and images',
        'products: Catalog details, category references, prices, images, and stock status',
        'profiles: Customer records linked to Supabase Auth users, with customer or admin roles',
        'orders: Customer, shipping, total, status, and payment method/status fields',
        'order_items: Product snapshots and quantities linked to an order',
        'appointments: Salon booking details, preferred visit time, advisor, and status',
        'coupons, product_reviews, inventory_logs, store_settings: Additional admin and store modules',
      ],
      schemaPrinciples: [
        'Foreign keys connect products to categories, order items to orders, and profiles to auth.users.',
        'Row Level Security is enabled for the core catalog, profile, order, order item, and appointment tables.',
        'Catalog reads are public; profile and order reads are scoped to the owning user or an admin by policy.',
        'Order creation policies allow inserts; the schema does not establish that a payment has been processed.',
      ],
    },
    apiArchitecture: {
      overview:
        'The browser application calls Supabase directly through the JavaScript client; there is no separate application REST server in the repository. Shared context coordinates interface state, browser persistence, and optional database service calls.',
      dataFlowSteps: [
        'The storefront initializes product and category state from curated local data.',
        'When valid Supabase URL and anon-key configuration is present, product and category services query PostgreSQL and retain local data as a fallback.',
        'Cart and wishlist interactions update shared ShopContext state and persist to localStorage.',
        'Checkout collects shipping details, presents payment method options, creates an order in local application state, and clears the cart.',
        'When Supabase is configured, the order and line items are submitted to the orders and order_items tables in a background request.',
        'Customer and admin data services query Supabase when configured; local state and sample catalog/order data support fallback mode.',
      ],
      authMethod:
        'Supabase Auth sessions and profile roles when configured; local demo profile behavior is used in fallback mode.',
    },
    challenges: [
      {
        challenge:
          'Keeping cart and wishlist actions consistent across storefront components and route changes.',
        solution:
          'The shared ShopContext exposes product actions and state to the storefront, and persists cart and wishlist values in localStorage for browser-session continuity.',
      },
      {
        challenge:
          'Allowing catalog and shopping interfaces to render when a Supabase project is not configured or reachable.',
        solution:
          'The Supabase client checks for valid URL and anon-key configuration; product and category services fall back to curated local data, while cart, wishlist, orders, and appointments use localStorage-backed state.',
      },
      {
        challenge:
          'Supporting customer shopping interactions alongside a broad administration interface in one client application.',
        solution:
          'The code separates customer components, admin routes and pages, data services, and shared state. Database reads and writes are routed through focused Supabase service modules rather than a separate REST backend.',
      },
      {
        challenge:
          'Representing payment selection without an evidenced external transaction processor.',
        solution:
          'The checkout UI models shipping, payment selection, and confirmation states. The case study describes these as interface workflows and does not claim verified gateway processing or successful real transactions.',
      },
    ],
    finalResult: {
      summary:
        'The public repository and deployed Netlify demo present a luxury storefront and administration application with product discovery, cart and wishlist workflows, checkout interfaces, account and appointment flows, and catalog and order management. Supabase persistence is conditional on configuration, and the repository includes a local fallback path. No business performance figures or processed payment results are claimed.',
      achievements: [
        'Deployed demo and source repository linked for review',
        'React storefront and standalone administration interfaces',
        'Optional Supabase PostgreSQL data services with local fallback behavior',
        'Checkout UI with payment method selection; no gateway transaction verified',
      ],
    },
  },
}
