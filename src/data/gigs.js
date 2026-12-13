export const GIG_CATEGORIES = [
  'All',
  'Mobile Apps',
  'UI Conversion',
  'Bug Fixing',
];

export const STARTER_GIGS = [
  {
    id: 'starter-gig-custom-flutter',
    title: 'Build Custom Cross-Platform Flutter & Firebase App (iOS & Android)',
    platform: 'Fiverr',
    category: 'Mobile Apps',
    description:
      'Production-ready Flutter mobile application with clean BLoC or Provider state management, Firebase Authentication, Cloud Firestore real-time sync, and release-ready APK/AAB/IPA builds.',
    startingPrice: '$80',
    deliveryTime: '7 Days',
    fiverrUrl: 'https://www.fiverr.com/',
    imageUrl: '',
    tags: ['Flutter', 'Dart', 'Firebase', 'BLoC / Provider', 'REST API'],
    deliverables: [
      'Clean BLoC or Provider scalable architecture',
      'Firebase Auth, Cloud Firestore & push notifications',
      'Release-ready Android App Bundle & iOS build',
    ],
    featured: true,
    active: true,
  },
  {
    id: 'starter-gig-figma-to-flutter',
    title: 'Convert Figma or Adobe XD Designs into Pixel-Accurate Flutter UI',
    platform: 'Fiverr',
    category: 'UI Conversion',
    description:
      'Responsive multi-screen Flutter UI conversion from Figma or Adobe XD with reusable theme tokens, smooth 60fps Framer-style animations, and clean widget composition.',
    startingPrice: '$35',
    deliveryTime: '3 Days',
    fiverrUrl: 'https://www.fiverr.com/',
    imageUrl: '',
    tags: ['Figma-to-Flutter', 'Responsive UI', 'Animations', 'Custom Widgets'],
    deliverables: [
      'Adaptive layouts across phone & tablet breakpoints',
      'Reusable design-system widgets & light/dark theme tokens',
      'Smooth transitions & accessible touch targets',
    ],
    featured: true,
    active: true,
  },
  {
    id: 'starter-gig-flutter-bugfix',
    title: 'Fix Flutter Build Errors, State Bugs & Firebase Integration Issues',
    platform: 'Fiverr',
    category: 'Bug Fixing',
    description:
      'Rapid root-cause debugging for broken Gradle/CocoaPods builds, BLoC/Provider state regressions, Firestore security rule rejections, and frame-drop performance bottlenecks.',
    startingPrice: '$25',
    deliveryTime: '2 Days',
    fiverrUrl: 'https://www.fiverr.com/',
    imageUrl: '',
    tags: ['Debugging', 'Gradle / CocoaPods', 'Firestore Rules', 'Optimization'],
    deliverables: [
      'Root-cause diagnosis of state, routing, or build errors',
      'Dependency & Gradle / Xcode compatibility resolution',
      'Widget rebuild profiling & frame-time optimization',
    ],
    featured: false,
    active: true,
  },
];
