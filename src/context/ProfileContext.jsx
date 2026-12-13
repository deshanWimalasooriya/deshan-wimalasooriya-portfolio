import { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_PROFILE } from '../data/profile';
import { subscribeToProfileSettings } from '../lib/firebase';

const ProfileContext = createContext({
  profile: DEFAULT_PROFILE,
  isLiveSynced: false,
});

function sanitizeRemoteProfile(data) {
  if (!data || typeof data !== 'object') return DEFAULT_PROFILE;

  const merged = { ...DEFAULT_PROFILE };
  for (const key of Object.keys(DEFAULT_PROFILE)) {
    const val = data[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      merged[key] = val.trim();
    }
  }
  return merged;
}

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToProfileSettings(
      (remoteData) => {
        setProfile(sanitizeRemoteProfile(remoteData));
        setIsLiveSynced(Boolean(remoteData));
      },
      () => {
        // Fallback silently to defaults if Firestore isn't seeded or unreachable
        setProfile(DEFAULT_PROFILE);
        setIsLiveSynced(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, isLiveSynced }}>
      {children}
    </ProfileContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProfile() {
  return useContext(ProfileContext);
}
