export const PROJECT_CATEGORIES = [
  'All',
  'DevOps & Cloud',
  'Full-Stack & Mobile',
  'AI & Systems',
];

export const STARTER_PROJECTS = [
  {
    id: 'starter-wimalasooriya-farms',
    slug: 'wimalasooriya-farms',
    title: 'Wimalasooriya Farms Digital Ecosystem',
    shortTitle: 'Wimalasooriya Farms',
    category: 'Full-Stack & Mobile',
    badge: 'Production System',
    role: 'Lead Architect & Full-Stack / Flutter Engineer',
    year: '2026',
    featured: true,
    order: 1,
    imageUrl: '',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Flutter', 'Firebase', 'GitHub Actions'],
    summary:
      'Full-stack business digitization comprising a live web portal (wimalasooriya-farms.web.app) with tiered Bronze/Silver/Gold/Platinum loyalty rewards and 3 Flutter mobile apps (Customer Wholesale, Admin Console, Stakeholder Analytics) deployed via automated GitHub Actions CI/CD.',
    challenge:
      'Wholesale agricultural supply operations relied on fragmented spreadsheets, manual phone orders, and paper-based loyalty tracking. Customers lacked visibility into order status and tier rewards, while administrators and farm stakeholders had no unified view of inventory turnover or recurring wholesale demand.',
    solution:
      'Architected a unified Firebase-backed platform splitting the mobile footprint into 3 purpose-built Flutter apps (Customer Wholesale, Admin Console, Stakeholder Analytics) alongside a React + Vite web portal with atomic Firestore loyalty transactions and GitHub Actions CI/CD.',
    outcomes: [
      '200 OK live production portal hosted at wimalasooriya-farms.web.app',
      '4 production surfaces: 1 React web portal + 3 role-scoped Flutter apps',
      'Automated Bronze, Silver, Gold & Platinum wholesale rewards ledger',
      'Zero-downtime build & release pipeline via GitHub Actions',
    ],
    liveUrl: 'https://wimalasooriya-farms.web.app',
    githubUrl: 'https://github.com/deshanWimalasooriya',
    architectureNodes: [
      {
        layer: 'Client Surfaces',
        tech: 'React + Vite Web Portal',
        detail: 'Public storefront & Bronze–Platinum loyalty portal',
      },
      {
        layer: 'Client Surfaces',
        tech: 'Customer & Admin Flutter Apps',
        detail: '3 dedicated iOS/Android apps sharing core domain models',
      },
      {
        layer: 'Cloud & Data Plane',
        tech: 'Firebase Auth & Cloud Firestore',
        detail: 'Role-scoped claims, atomic loyalty ledger & real-time order state',
      },
      {
        layer: 'Delivery Automation',
        tech: 'GitHub Actions + Firebase Hosting',
        detail: 'Automated lint, Vite production build & live channel CDN deploy',
      },
    ],
  },
  {
    id: 'starter-openshift-tekton-cicd',
    slug: 'openshift-tekton-cicd',
    title: 'OpenShift & Tekton CI/CD Pipeline',
    shortTitle: 'OpenShift & Tekton CI/CD',
    category: 'DevOps & Cloud',
    badge: 'DevOps Pipeline',
    role: 'DevOps Engineer',
    year: '2026',
    featured: true,
    order: 2,
    imageUrl: '',
    techStack: ['OpenShift', 'Tekton', 'Linux', 'Python', 'Buildah', 'GitHub'],
    summary:
      'Automated end-to-end delivery pipeline (ci-cd-final-project) automating source checkout, Flake8 linting, Nose unit testing, container image building, and OpenShift cluster deployment.',
    challenge:
      'Manual testing and ad-hoc container builds introduce configuration drift and broken deployments. The goal was to engineer a reproducible, Kubernetes-native CI/CD pipeline in Red Hat OpenShift that enforces code quality and unit test verification before any container image reaches the cluster.',
    solution:
      'Authored declarative Tekton Task, Pipeline, and Trigger manifests sharing an immutable PersistentVolumeClaim workspace across git-clone, Flake8 linting, Nose unit testing, Buildah OCI image builds, and OpenShift rollouts.',
    outcomes: [
      '5 automated stages: Clone → Lint → Test → Build → Deploy',
      '100% of container builds gated on Flake8 style & Nose test pass',
      'Zero-touch repeatable OpenShift cluster rollouts from Git commits',
      'Completed as Coursera CI/CD engineering capstone project',
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/deshanWimalasooriya/ci-cd-final-project',
    architectureNodes: [
      {
        layer: 'Trigger & Source Stage',
        tech: 'Tekton git-clone Task',
        detail: 'Fetches target revision into shared PVC workspace',
      },
      {
        layer: 'Verification Gates',
        tech: 'Flake8 Linter & Nose Unit Tests',
        detail: 'Static PEP8 enforcement and automated test suite fail-fast exit',
      },
      {
        layer: 'Build & Cluster Rollout',
        tech: 'Buildah / S2I + OpenShift Deployment',
        detail: 'Builds immutable OCI container image and verifies healthy pod rollout',
      },
    ],
  },
  {
    id: 'starter-bookgrid-library-system',
    slug: 'bookgrid-library-system',
    title: 'BookGrid — Concurrent Library Management System',
    shortTitle: 'BookGrid Concurrent System',
    category: 'AI & Systems',
    badge: 'Concurrent Architecture',
    role: 'Project Manager & Systems Engineer (Team PrimeCoders)',
    year: '2026',
    featured: true,
    order: 3,
    imageUrl: '',
    techStack: ['React', 'Flutter', 'REST API', 'Concurrency Control'],
    summary:
      'Cross-platform web and mobile system built with Team PrimeCoders (EC6060) handling concurrent book reservations and role-based workflows across Student Members, Priority Staff, Librarians, and Administrators.',
    challenge:
      'University library workflows suffer from race conditions when multiple users request the last copy of high-demand textbooks simultaneously, compounded by different borrowing privileges across students, priority faculty/staff, librarians, and system administrators.',
    solution:
      'Implemented a hybrid optimistic/pessimistic reservation locking layer behind a unified REST API, enforcing an explicit 4-role state machine across synchronized React web and Flutter mobile clients.',
    outcomes: [
      '4 role workflows unified: Student, Priority Staff, Librarian & Admin',
      '0 race conditions via deterministic atomic reservation arbitration',
      '2 synchronized clients (React web portal + Flutter mobile app)',
      'Engineered and managed for University EC6060 Software Engineering module',
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/deshanWimalasooriya',
    architectureNodes: [
      {
        layer: 'Multi-Platform Clients',
        tech: 'React Web Portal & Flutter Mobile App',
        detail: 'Catalog search, QR check-in, reservation queue & admin console',
      },
      {
        layer: 'Concurrency & Domain API',
        tech: 'REST API + Atomic Locking Layer',
        detail: 'Role-verified endpoints with short-lived reservation locks',
      },
      {
        layer: 'Operational Roles',
        tech: '4-Persona State Machine',
        detail: 'Tiered loan windows, waitlist promotion & circulation audit logs',
      },
    ],
  },
  {
    id: 'starter-sri-lanka-travel-planner',
    slug: 'sri-lanka-travel-planner',
    title: 'Sri Lanka Smart Travel Planner',
    shortTitle: 'Sri Lanka Travel Planner',
    category: 'AI & Systems',
    badge: 'Data & ML Architecture',
    role: 'Full-Stack & Database Engineer',
    year: '2026',
    featured: false,
    order: 4,
    imageUrl: '',
    techStack: ['React', 'MySQL', 'ML Itinerary Architecture'],
    summary:
      'Travel planning web platform backed by a structured MySQL database of Sri Lankan locations engineered to power machine-learning surprise itinerary generation.',
    challenge:
      'Travelers exploring Sri Lanka often struggle to balance regional travel times, seasonal weather, budget constraints, and diverse interests without spending hours stitching together disconnected blog recommendations.',
    solution:
      'Structured a normalized geo-tagged MySQL destination graph with interest vectors, seasonal weights, and transit-time edges feeding a low-friction React surprise itinerary interface.',
    outcomes: [
      'Curated relational MySQL destination catalog across Sri Lankan provinces',
      'ML-ready feature schema engineered for multi-constraint itinerary scoring',
      'Fast preference intake to day-by-day route output',
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/deshanWimalasooriya',
    architectureNodes: [
      {
        layer: 'Interactive Web UI',
        tech: 'React Frontend & Timeline View',
        detail: 'Preference capture, surprise mode & day-by-day route visualization',
      },
      {
        layer: 'Recommendation & Data Layer',
        tech: 'ML Itinerary Scoring + MySQL Graph',
        detail: 'Scores destinations by interest vectors, proximity & seasonal weights',
      },
    ],
  },
];

// Backward-compatible exports if referenced directly
export const PROJECTS = STARTER_PROJECTS;
export const PROJECT_FILTERS = PROJECT_CATEGORIES;
