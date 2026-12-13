export const DEFAULT_PROFILE = {
  fullName: 'Deshan Wimalasooriya',
  headline: 'Computer Engineering Undergraduate • DevOps • Flutter & Full-Stack',
  availability: 'Available for DevOps Roles & Freelance Projects',
  githubUrl: 'https://github.com/deshanWimalasooriya',
  linkedinUrl: 'https://www.linkedin.com/in/deshan-wimalasooriya-3a7109311',
  email: 'deshanwimalasooriya00@gmail.com',
  phone: '+94 761031853',
  location: 'Sri Lanka (UTC+5:30)',
};

export function extractGithubHandle(githubUrl) {
  try {
    const parsed = new URL(githubUrl);
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    return segment || 'deshanWimalasooriya';
  } catch {
    return 'deshanWimalasooriya';
  }
}

export const PROFILE = {
  monogram: '<DW/>',
  name: 'Deshan Wimalasooriya',
  roleLine: 'Computer Engineering Undergraduate • DevOps • Flutter & Full-Stack',
  availability: 'Available for DevOps Roles & Freelance Projects',
  valueProposition:
    'I architect automated CI/CD pipelines, build cross-platform Flutter apps, and engineer scalable full-stack systems—from concurrent university platforms to live agri-tech ecosystems.',
  location: 'Sri Lanka (UTC+5:30)',
  email: 'deshanwimalasooriya00@gmail.com',
  phone: '+94 761031853',
  responseExpectation: 'Typically replies within 24 hours',
  cvFileName: 'Deshan_Wimalasooriya_CV.pdf',
  cvPath: '/Deshan_Wimalasooriya_CV.pdf',
  socials: {
    github: {
      label: 'GitHub',
      handle: 'deshanWimalasooriya',
      url: 'https://github.com/deshanWimalasooriya',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'Deshan Wimalasooriya',
      url: 'https://www.linkedin.com/in/deshan-wimalasooriya-3a7109311',
    },
    fiverr: {
      label: 'Fiverr',
      handle: 'Deshan W.',
      url: 'https://www.fiverr.com/',
    },
  },
  systemStatus: {
    location: 'Sri Lanka (UTC+5:30)',
    focus: ['CI/CD', 'Linux', 'Cloud', 'Flutter'],
    live_production: {
      url: 'wimalasooriya-farms.web.app',
      status: '200 OK',
    },
    current_build: 'BookGrid Concurrent System',
  },
  bentoCards: [
    {
      id: 'mindset',
      span: 'md:col-span-7',
      eyebrow: '01 / ENGINEERING MINDSET',
      title: 'Systems Rigor Meets Real-World Execution',
      description:
        'Bridging Computer Engineering rigor, systems automation, and real-world entrepreneurship. Every architecture starts with clear domain boundaries, deterministic builds, and maintainable code.',
      meta: ['B.Sc. Computer Engineering', 'Clean Architecture', 'Systems Thinking'],
    },
    {
      id: 'devops',
      span: 'md:col-span-5',
      eyebrow: '02 / DEVOPS & CLOUD READINESS',
      title: 'Automated Delivery Pipelines',
      description:
        'Hands-on experience with Linux networking, OpenShift, Tekton pipelines, GitHub Actions, and Coursera CI/CD certification—taking code reliably from commit to containerized production.',
      meta: ['OpenShift', 'Tekton', 'GitHub Actions', 'Linux'],
    },
    {
      id: 'production',
      span: 'md:col-span-5',
      eyebrow: '03 / PRODUCTION IMPACT',
      title: 'End-to-End Agri-Tech Digitization',
      description:
        'Digitized Wimalasooriya Farms into a live web portal + 3 Flutter mobile apps serving customers, admins, and stakeholders with real-time Firestore telemetry and tiered rewards.',
      meta: ['wimalasooriya-farms.web.app', '3 Mobile Apps'],
    },
    {
      id: 'freelance',
      span: 'md:col-span-7',
      eyebrow: '04 / GLOBAL FREELANCE DELIVERY',
      title: 'Cross-Platform Shipping on Fiverr',
      description:
        'Active Flutter & Firebase developer on Fiverr delivering custom cross-platform mobile apps, Figma-to-Flutter conversions, and production bug fixes for international clients.',
      meta: ['Fiverr • Deshan W.', 'iOS & Android', 'Firebase Backends'],
    },
  ],
  services: [
    {
      id: 'custom-flutter',
      title: 'Custom Flutter & Firebase Apps',
      summary:
        'Production iOS/Android applications with clean BLoC/Provider state management and real-time cloud backends.',
      deliverables: [
        'Clean BLoC / Provider architecture',
        'Firebase Auth, Firestore & Cloud Functions',
        'Release-ready APK, App Bundle & IPA builds',
      ],
      timeline: '2–4 weeks typical delivery',
    },
    {
      id: 'figma-to-flutter',
      title: 'Figma / Adobe XD to Flutter UI',
      summary:
        'Pixel-accurate, responsive multi-screen conversion with fluid animations.',
      deliverables: [
        'Adaptive layouts across phone & tablet breakpoints',
        'Reusable design-system widgets & theme tokens',
        '60fps motion & accessible touch targets',
      ],
      timeline: '3–7 days per screen flow',
    },
    {
      id: 'flutter-bugfix',
      title: 'Flutter Bug Fixing & Optimization',
      summary:
        'Rapid debugging of state issues, Firebase integration errors, and UI responsiveness.',
      deliverables: [
        'Root-cause diagnosis of state & build errors',
        'Gradle / CocoaPods / dependency resolution',
        'Widget rebuild profiling & frame-time tuning',
      ],
      timeline: '24–72 hour turnaround',
    },
  ],
};
