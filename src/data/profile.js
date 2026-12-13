export const DEFAULT_PROFILE = {
  fullName: 'Deshan Wimalasooriya',
  headline: 'Computer Engineering Undergraduate • DevOps • Flutter & Full-Stack',
  bio: 'I architect automated CI/CD pipelines, build cross-platform Flutter apps, and engineer scalable full-stack systems—from concurrent university platforms to live agri-tech ecosystems.',
  availability: 'Available for DevOps Roles & Freelance Projects',
  githubUrl: 'https://github.com/deshanWimalasooriya',
  linkedinUrl: 'https://www.linkedin.com/in/deshan-wimalasooriya-3a7109311',
  fiverrUrl: 'https://www.fiverr.com/',
  email: 'deshanwimalasooriya00@gmail.com',
  phone: '+94 761031853',
  location: 'Sri Lanka (UTC+5:30)',
  avatarUrl: '',
  avatarPositionX: 50,
  avatarPositionY: 50,
  avatarZoom: 1,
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
  name: DEFAULT_PROFILE.fullName,
  roleLine: DEFAULT_PROFILE.headline,
  availability: DEFAULT_PROFILE.availability,
  valueProposition: DEFAULT_PROFILE.bio,
  location: DEFAULT_PROFILE.location,
  email: DEFAULT_PROFILE.email,
  phone: DEFAULT_PROFILE.phone,
  responseExpectation: 'Typically replies within 24 hours',
  cvFileName: 'Deshan_Wimalasooriya_CV.pdf',
  cvPath: '/Deshan_Wimalasooriya_CV.pdf',
  socials: {
    github: {
      label: 'GitHub',
      handle: 'deshanWimalasooriya',
      url: DEFAULT_PROFILE.githubUrl,
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'Deshan Wimalasooriya',
      url: DEFAULT_PROFILE.linkedinUrl,
    },
    fiverr: {
      label: 'Fiverr',
      handle: 'Deshan W.',
      url: DEFAULT_PROFILE.fiverrUrl,
    },
  },
  systemStatus: {
    location: DEFAULT_PROFILE.location,
    focus: ['CI/CD', 'Linux', 'Cloud', 'Flutter'],
    live_production: {
      url: 'wimalasooriya-farms.web.app',
      status: '200 OK',
    },
    current_build: 'BookGrid Concurrent System',
  },
};
