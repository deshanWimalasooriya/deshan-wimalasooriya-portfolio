export const EXPERIENCE_TYPES = [
  'All',
  'Work',
  'Freelance',
  'Leadership',
  'Education',
];

export const STARTER_EXPERIENCES = [
  {
    id: 'starter-exp-bsc-ce',
    role: 'B.Sc. (Hons) in Computer Engineering Undergraduate',
    organization: 'Faculty of Engineering • Team PrimeCoders',
    type: 'Education',
    period: '2024 – Present',
    location: 'Sri Lanka',
    description:
      'Focused on Applied Algorithms, Data Stream Processing (EC9600), Computer Networks, and Software Engineering (EC6060) with hands-on systems architecture delivery.',
    highlights: [
      'Project Manager for Team PrimeCoders on BookGrid (EC6060)',
      'Core coursework in Applied Algorithms & Data Stream Processing (EC9600)',
      'Engineered concurrent reservation arbitration & REST API contracts',
    ],
    imageUrl: '',
    current: true,
    order: 1,
  },
  {
    id: 'starter-exp-wimalasooriya-farms',
    role: 'Founder & Lead Systems Architect',
    organization: 'Wimalasooriya Farms Digital Ecosystem',
    type: 'Leadership',
    period: '2025 – Present',
    location: 'Sri Lanka',
    description:
      'Architected and launched end-to-end agri-tech digitization combining a live React web portal (wimalasooriya-farms.web.app) with 3 role-based Flutter mobile apps and automated GitHub Actions CI/CD.',
    highlights: [
      'Shipped live web storefront & wholesale loyalty portal on Firebase Hosting',
      'Built 3 Flutter apps (Customer Wholesale, Admin Console, Stakeholder Analytics)',
      'Implemented atomic Bronze–Platinum loyalty tier transactions in Firestore',
    ],
    imageUrl: '',
    current: true,
    order: 2,
  },
  {
    id: 'starter-exp-fiverr-flutter',
    role: 'Freelance Flutter & Firebase Engineer',
    organization: 'Fiverr • Deshan W.',
    type: 'Freelance',
    period: '2025 – Present',
    location: 'Remote (Global)',
    description:
      'Delivering custom cross-platform iOS/Android Flutter applications, pixel-accurate Figma-to-Flutter conversions, and rapid bug-fixing engagements for international clients.',
    highlights: [
      'Custom Flutter + Firebase MVP & production mobile app delivery',
      'Responsive Figma/Adobe XD to Flutter UI with clean BLoC/Provider state',
      'Rapid debugging of Gradle, CocoaPods, and Firestore rule issues',
    ],
    imageUrl: '',
    current: true,
    order: 3,
  },
  {
    id: 'starter-exp-cicd-capstone',
    role: 'DevOps & CI/CD Pipeline Engineer (Capstone)',
    organization: 'OpenShift & Tekton Engineering Project',
    type: 'Work',
    period: '2026',
    location: 'Cloud / Red Hat OpenShift',
    description:
      'Designed and automated a 5-stage Kubernetes-native Tekton CI/CD pipeline enforcing Flake8 linting and Nose unit test gates prior to Buildah container builds and OpenShift rollouts.',
    highlights: [
      'Declarative Tekton Task, Pipeline & Trigger YAML definitions',
      'Shared PVC workspace ensuring deterministic commit verification',
      'Automated cluster deployment & pod health validation',
    ],
    imageUrl: '',
    current: false,
    order: 4,
  },
];
