export const PROJECT_FILTERS = ['All', 'DevOps & Cloud', 'Full-Stack & Mobile'];

export const PROJECTS = [
  {
    slug: 'wimalasooriya-farms',
    title: 'Wimalasooriya Farms Digital Ecosystem',
    shortTitle: 'Wimalasooriya Farms',
    badge: 'Production System',
    role: 'Lead Architect & Full-Stack / Flutter Engineer',
    year: '2026',
    categories: ['Full-Stack & Mobile', 'DevOps & Cloud'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Flutter', 'Firebase', 'GitHub Actions'],
    summary:
      'Full-stack business digitization comprising a live web portal (wimalasooriya-farms.web.app) with tiered Bronze/Silver/Gold/Platinum loyalty rewards and 3 Flutter mobile apps (Customer Wholesale, Admin Console, Stakeholder Analytics) deployed via automated GitHub Actions CI/CD.',
    liveUrl: 'https://wimalasooriya-farms.web.app',
    githubUrl: 'https://github.com/deshanWimalasooriya',
    highlights: [
      'Live portal on Firebase Hosting',
      '3 dedicated Flutter apps',
      'Zero-downtime GitHub Actions CD',
    ],
    caseStudy: {
      challenge:
        'Wholesale agricultural supply operations relied on fragmented spreadsheets, manual phone orders, and paper-based loyalty tracking. Customers lacked visibility into order status and tier rewards, while administrators and farm stakeholders had no unified view of inventory turnover or recurring wholesale demand.',
      architecture: [
        {
          layer: 'Client Surfaces',
          nodes: [
            { name: 'React + Vite Web Portal', detail: 'Public storefront & Bronze–Platinum loyalty portal' },
            { name: 'Customer Wholesale App', detail: 'Flutter iOS/Android bulk ordering & rewards' },
            { name: 'Admin & Stakeholder Apps', detail: 'Flutter order dispatch & analytics consoles' },
          ],
        },
        {
          layer: 'Cloud & Data Plane',
          nodes: [
            { name: 'Firebase Authentication', detail: 'Role-scoped claims (Customer / Admin / Stakeholder)' },
            { name: 'Cloud Firestore', detail: 'Real-time order state, inventory & loyalty ledger' },
            { name: 'Firebase Hosting', detail: 'Global CDN edge delivery with SPA routing' },
          ],
        },
        {
          layer: 'Delivery Automation',
          nodes: [
            { name: 'GitHub Actions CI/CD', detail: 'Automated lint, Vite production build & live channel deploy' },
          ],
        },
      ],
      decisions: [
        {
          title: 'Multi-App Role Separation Over Monolithic Mobile App',
          detail:
            'Split the mobile footprint into 3 purpose-built Flutter apps (Customer Wholesale, Admin Console, Stakeholder Analytics) sharing core domain models—eliminating UI bloat and enforcing strict least-privilege navigation.',
        },
        {
          title: 'Deterministic Loyalty Tier Engine in Firestore',
          detail:
            'Modeled Bronze, Silver, Gold, and Platinum progression using atomic Firestore transactions so wholesale volume updates and reward point accruals stay consistent under concurrent orders.',
        },
        {
          title: 'Automated Firebase Hosting Pipeline',
          detail:
            'Configured GitHub Actions workflows on main branch pushes to run build verification and deploy directly to wimalasooriya-farms.web.app, removing manual release friction.',
        },
      ],
      outcomes: [
        { metric: '200 OK', label: 'Live production portal hosted at wimalasooriya-farms.web.app' },
        { metric: '4 Surfaces', label: '1 React web portal + 3 production Flutter mobile applications' },
        { metric: '4 Tiers', label: 'Automated Bronze, Silver, Gold & Platinum wholesale rewards' },
        { metric: 'CI/CD', label: 'Automated build and release pipeline via GitHub Actions' },
      ],
    },
  },
  {
    slug: 'openshift-tekton-cicd',
    title: 'OpenShift & Tekton CI/CD Pipeline',
    shortTitle: 'OpenShift & Tekton CI/CD',
    badge: 'DevOps Pipeline',
    role: 'DevOps Engineer',
    year: '2026',
    categories: ['DevOps & Cloud'],
    stack: ['OpenShift', 'Tekton', 'Linux', 'Python', 'GitHub'],
    summary:
      'Automated end-to-end delivery pipeline (ci-cd-final-project) automating source checkout, Flake8 linting, Nose unit testing, container image building, and OpenShift cluster deployment.',
    liveUrl: null,
    githubUrl: 'https://github.com/deshanWimalasooriya/ci-cd-final-project',
    highlights: [
      'Declarative Tekton PipelineRuns',
      'Automated Flake8 + Nose quality gates',
      'Cluster-native OpenShift rollout',
    ],
    caseStudy: {
      challenge:
        'Manual testing and ad-hoc container builds introduce configuration drift and broken deployments. The goal was to engineer a reproducible, Kubernetes-native CI/CD pipeline in Red Hat OpenShift that enforces code quality and unit test verification before any container image reaches the cluster.',
      architecture: [
        {
          layer: 'Trigger & Source Stage',
          nodes: [
            { name: 'GitHub Repository', detail: 'ci-cd-final-project Python REST service' },
            { name: 'Tekton git-clone Task', detail: 'Fetches target revision into shared PVC workspace' },
          ],
        },
        {
          layer: 'Verification Gates',
          nodes: [
            { name: 'Flake8 Linter Task', detail: 'Static PEP8 & complexity enforcement' },
            { name: 'Nose Unit Test Task', detail: 'Automated test suite execution with fail-fast exit' },
          ],
        },
        {
          layer: 'Build & Cluster Rollout',
          nodes: [
            { name: 'Buildah / S2I Image Build', detail: 'Creates immutable OCI container artifact' },
            { name: 'OpenShift Deployment', detail: 'Applies manifests & verifies healthy pod rollout' },
          ],
        },
      ],
      decisions: [
        {
          title: 'Shared PersistentVolumeClaim Workspace Across Tasks',
          detail:
            'Mounted a shared PVC workspace into sequential Tekton tasks so source checkout, linting, testing, and image packaging operate on an identical, immutable commit snapshot.',
        },
        {
          title: 'Fail-Fast Quality Gates Prior to Container Build',
          detail:
            'Ordered Flake8 linting and Nose unit tests ahead of image compilation to prevent wasted cluster build cycles and ensure broken commits never produce deployable artifacts.',
        },
        {
          title: 'Declarative YAML Pipeline Definitions',
          detail:
            'Version-controlled all Tekton Task, Pipeline, and Trigger manifests alongside application code for full auditability and one-command cluster reproduction.',
        },
      ],
      outcomes: [
        { metric: '5 Stages', label: 'Clone → Lint → Test → Build → Deploy automated end-to-end' },
        { metric: '100%', label: 'Builds gated on Flake8 style compliance & Nose test pass' },
        { metric: 'Zero-Touch', label: 'Repeatable OpenShift cluster rollouts from Git commits' },
        { metric: 'Certified', label: 'Completed as Coursera CI/CD capstone engineering project' },
      ],
    },
  },
  {
    slug: 'bookgrid-library-system',
    title: 'BookGrid — Concurrent Library Management System',
    shortTitle: 'BookGrid Concurrent System',
    badge: 'Concurrent Architecture',
    role: 'Project Manager & Systems Engineer (Team PrimeCoders)',
    year: '2026',
    categories: ['Full-Stack & Mobile'],
    stack: ['React', 'Flutter', 'REST API', 'Concurrency Control'],
    summary:
      'Cross-platform web and mobile system built with Team PrimeCoders (EC6060) handling concurrent book reservations and role-based workflows across Student Members, Priority Staff, Librarians, and Administrators.',
    liveUrl: null,
    githubUrl: 'https://github.com/deshanWimalasooriya',
    highlights: [
      '4-tier role-based access control',
      'Conflict-free reservation locking',
      'Web + Mobile synchronized clients',
    ],
    caseStudy: {
      challenge:
        'University library workflows suffer from race conditions when multiple users request the last copy of high-demand textbooks simultaneously, compounded by different borrowing privileges across students, priority faculty/staff, librarians, and system administrators.',
      architecture: [
        {
          layer: 'Multi-Platform Clients',
          nodes: [
            { name: 'React Web Portal', detail: 'Catalog search, reservation queue & admin dashboards' },
            { name: 'Flutter Mobile App', detail: 'On-the-go QR check-in, renewals & push status' },
          ],
        },
        {
          layer: 'Concurrency & Domain API',
          nodes: [
            { name: 'REST API Gateway', detail: 'Role-verified endpoints for 4 user personas' },
            { name: 'Concurrency Control Layer', detail: 'Atomic reservation locks & priority queue arbitration' },
          ],
        },
        {
          layer: 'Operational Roles',
          nodes: [
            { name: 'Student & Priority Staff', detail: 'Tiered loan windows & weighted waitlist promotion' },
            { name: 'Librarian & Admin', detail: 'Circulation overrides, audit logs & inventory control' },
          ],
        },
      ],
      decisions: [
        {
          title: 'Optimistic & Pessimistic Locking Hybrid for Reservations',
          detail:
            'Protected copy-allocation transitions with atomic version checks and short-lived reservation locks so simultaneous requests resolve deterministically without double-booking.',
        },
        {
          title: 'Explicit 4-Role State Machine',
          detail:
            'Modeled Student Members, Priority Staff, Librarians, and Administrators around explicit state-transition permissions, preventing unauthorized circulation overrides at the API boundary.',
        },
        {
          title: 'Agile Milestone Delivery Across Team PrimeCoders',
          detail:
            'Led EC6060 sprint planning, API contract design, and cross-platform integration between the React web and Flutter mobile engineering streams.',
        },
      ],
      outcomes: [
        { metric: '4 Roles', label: 'Student, Priority Staff, Librarian & Admin workflows unified' },
        { metric: '0 Races', label: 'Deterministic reservation arbitration under concurrent requests' },
        { metric: '2 Clients', label: 'Unified REST API backing both React web and Flutter mobile' },
        { metric: 'EC6060', label: 'Engineered and managed for University Software Engineering module' },
      ],
    },
  },
  {
    slug: 'sri-lanka-travel-planner',
    title: 'Sri Lanka Smart Travel Planner',
    shortTitle: 'Sri Lanka Smart Travel Planner',
    badge: 'Data & ML Architecture',
    role: 'Full-Stack & Database Engineer',
    year: '2026',
    categories: ['Full-Stack & Mobile'],
    stack: ['React', 'MySQL', 'ML Itinerary Architecture'],
    summary:
      'Travel planning web platform backed by a structured MySQL database of Sri Lankan locations engineered to power machine-learning surprise itinerary generation.',
    liveUrl: null,
    githubUrl: 'https://github.com/deshanWimalasooriya',
    highlights: [
      'Normalized MySQL destination graph',
      'Feature-rich ML-ready schema',
      'Surprise itinerary generation flow',
    ],
    caseStudy: {
      challenge:
        'Travelers exploring Sri Lanka often struggle to balance regional travel times, seasonal weather, budget constraints, and diverse interests (cultural heritage, wildlife, beaches, hill country) without spending hours stitching together disconnected blog recommendations.',
      architecture: [
        {
          layer: 'Interactive Web UI',
          nodes: [
            { name: 'React Frontend', detail: 'Preference capture, trip duration & surprise mode controls' },
            { name: 'Itinerary Timeline View', detail: 'Day-by-day route visualization & destination cards' },
          ],
        },
        {
          layer: 'Recommendation & Data Layer',
          nodes: [
            { name: 'ML Itinerary Architecture', detail: 'Scores destinations by interest vectors, proximity & season' },
            { name: 'Normalized MySQL Schema', detail: 'Geo-tagged destinations, category tags & transit edges' },
          ],
        },
      ],
      decisions: [
        {
          title: 'ML-Ready Relational Feature Modeling in MySQL',
          detail:
            'Structured Sri Lankan destination records with normalized interest tags, geographic coordinates, seasonal weights, and travel-duration estimates so recommendation models can query clean feature vectors directly.',
        },
        {
          title: 'Constraint-Aware Surprise Itinerary Flow',
          detail:
            'Designed the UX around minimal upfront inputs (days, travel style, region bias) so users receive a cohesive multi-stop itinerary in seconds rather than wrestling with complex filters.',
        },
      ],
      outcomes: [
        { metric: 'Relational', label: 'Curated MySQL destination catalog across Sri Lankan provinces' },
        { metric: 'ML-Ready', label: 'Structured feature schema engineered for itinerary scoring' },
        { metric: 'Fast UX', label: 'Low-friction preference intake to day-by-day route output' },
      ],
    },
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}

export function getNextProject(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
