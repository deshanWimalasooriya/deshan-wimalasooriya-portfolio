import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STARTER_CERTIFICATES } from '../data/certificates';
import { STARTER_EXPERIENCES } from '../data/experiences';
import { STARTER_GIGS } from '../data/gigs';
import { DEFAULT_PROFILE } from '../data/profile';
import { STARTER_PROJECTS } from '../data/projects';
import {
  clampNumber,
  subscribeToCollection,
  subscribeToProfileSettings,
} from '../lib/firebase';
import { getProjectImages } from '../lib/projectMedia';

const PortfolioDataContext = createContext({
  profile: DEFAULT_PROFILE,
  projects: STARTER_PROJECTS,
  gigs: STARTER_GIGS,
  certificates: STARTER_CERTIFICATES,
  experiences: STARTER_EXPERIENCES,
  isLiveSynced: false,
  rawCounts: {
    hasRemoteProfile: false,
    projects: 0,
    gigs: 0,
    certificates: 0,
    experiences: 0,
  },
  isUsingStarterData: true,
});

function sanitizeRemoteProfile(data) {
  if (!data || typeof data !== 'object') return DEFAULT_PROFILE;

  const merged = { ...DEFAULT_PROFILE };
  const stringKeys = [
    'fullName',
    'headline',
    'bio',
    'availability',
    'githubUrl',
    'linkedinUrl',
    'fiverrUrl',
    'email',
    'phone',
    'location',
  ];

  for (const key of stringKeys) {
    const val = data[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      merged[key] = val.trim();
    }
  }

  const rawAvatar =
    data.avatarUrl || data.imageUrl || data.photoUrl || data.avatar || '';
  merged.avatarUrl = typeof rawAvatar === 'string' ? rawAvatar.trim() : '';

  merged.avatarPositionX = clampNumber(data.avatarPositionX, 0, 100, 50);
  merged.avatarPositionY = clampNumber(data.avatarPositionY, 0, 100, 50);
  merged.avatarZoom = clampNumber(data.avatarZoom, 1, 2.5, 1);

  return merged;
}

function normalizeImageField(item) {
  if (!item || typeof item !== 'object') return item;
  const resolvedImage = (
    item.imageUrl ||
    item.image ||
    item.coverImage ||
    item.logoUrl ||
    ''
  ).trim();
  return {
    ...item,
    imageUrl: resolvedImage,
  };
}

function normalizeProjectItem(item) {
  if (!item || typeof item !== 'object') return item;
  const images = getProjectImages(item);
  return {
    ...item,
    images,
    imageUrl: images[0] || '',
  };
}

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.seconds === 'number') return ts.seconds * 1000;
  const parsed = Date.parse(ts);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function sortByOrderThenNewest(items) {
  return [...items].sort((a, b) => {
    const orderA = typeof a.order === 'number' ? a.order : Number(a.order) || 999;
    const orderB = typeof b.order === 'number' ? b.order : Number(b.order) || 999;
    if (orderA !== orderB) return orderA - orderB;
    return toMillis(b.createdAt) - toMillis(a.createdAt);
  });
}

function sortByNewest(items) {
  return [...items].sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

export function PortfolioDataProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [hasRemoteProfile, setHasRemoteProfile] = useState(false);

  const [remoteProjects, setRemoteProjects] = useState(null);
  const [remoteGigs, setRemoteGigs] = useState(null);
  const [remoteCertificates, setRemoteCertificates] = useState(null);
  const [remoteExperiences, setRemoteExperiences] = useState(null);

  useEffect(() => {
    const unsubProfile = subscribeToProfileSettings(
      (data) => {
        setProfile(sanitizeRemoteProfile(data));
        setHasRemoteProfile(Boolean(data));
      },
      () => {
        setProfile(DEFAULT_PROFILE);
        setHasRemoteProfile(false);
      }
    );

    const unsubProjects = subscribeToCollection(
      'projects',
      (items) =>
        setRemoteProjects(
          sortByOrderThenNewest(items.map(normalizeProjectItem))
        ),
      () => setRemoteProjects([])
    );

    const unsubGigs = subscribeToCollection(
      'gigs',
      (items) => setRemoteGigs(sortByNewest(items.map(normalizeImageField))),
      () => setRemoteGigs([])
    );

    const unsubCertificates = subscribeToCollection(
      'certificates',
      (items) =>
        setRemoteCertificates(sortByNewest(items.map(normalizeImageField))),
      () => setRemoteCertificates([])
    );

    const unsubExperiences = subscribeToCollection(
      'experiences',
      (items) =>
        setRemoteExperiences(
          sortByOrderThenNewest(items.map(normalizeImageField))
        ),
      () => setRemoteExperiences([])
    );

    return () => {
      unsubProfile();
      unsubProjects();
      unsubGigs();
      unsubCertificates();
      unsubExperiences();
    };
  }, []);

  const value = useMemo(() => {
    const rawProjectsCount = remoteProjects ? remoteProjects.length : 0;
    const rawGigsCount = remoteGigs ? remoteGigs.length : 0;
    const rawCertificatesCount = remoteCertificates
      ? remoteCertificates.length
      : 0;
    const rawExperiencesCount = remoteExperiences
      ? remoteExperiences.length
      : 0;

    const projects =
      rawProjectsCount > 0
        ? remoteProjects
        : STARTER_PROJECTS.map(normalizeProjectItem);
    const gigs = rawGigsCount > 0 ? remoteGigs : STARTER_GIGS;
    const certificates =
      rawCertificatesCount > 0 ? remoteCertificates : STARTER_CERTIFICATES;
    const experiences =
      rawExperiencesCount > 0 ? remoteExperiences : STARTER_EXPERIENCES;

    const isUsingStarterData =
      rawProjectsCount === 0 ||
      rawGigsCount === 0 ||
      rawCertificatesCount === 0 ||
      rawExperiencesCount === 0;

    return {
      profile,
      projects,
      gigs,
      certificates,
      experiences,
      isLiveSynced:
        hasRemoteProfile ||
        rawProjectsCount > 0 ||
        rawGigsCount > 0 ||
        rawCertificatesCount > 0 ||
        rawExperiencesCount > 0,
      rawCounts: {
        hasRemoteProfile,
        projects: rawProjectsCount,
        gigs: rawGigsCount,
        certificates: rawCertificatesCount,
        experiences: rawExperiencesCount,
      },
      isUsingStarterData,
    };
  }, [
    hasRemoteProfile,
    profile,
    remoteCertificates,
    remoteExperiences,
    remoteGigs,
    remoteProjects,
  ]);

  return (
    <PortfolioDataContext.Provider value={value}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortfolioData() {
  return useContext(PortfolioDataContext);
}
