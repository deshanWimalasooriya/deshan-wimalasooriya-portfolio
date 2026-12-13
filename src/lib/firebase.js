import { getApps, initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';

export const ADMIN_EMAIL = 'deshanwimalasooriya00@gmail.com';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    !String(firebaseConfig.apiKey).startsWith('your-')
);

export const app = isFirebaseConfigured
  ? getApps().length > 0
    ? getApps()[0]
    : initializeApp(firebaseConfig)
  : null;

export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;

// Safely initialize Firebase Analytics only when supported (ad-blocker safe)
if (app && typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Ignore analytics blocks
    });
}

export function getDb() {
  return db;
}

export const ALLOWED_INQUIRY_TYPES = [
  'DevOps / Engineering Role',
  'Freelance Project',
  'Collaboration',
  'General',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidHttpUrl(value) {
  if (!value || typeof value !== 'string') return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateContactPayload({
  name,
  email,
  inquiryType,
  message,
  companyWebsite,
}) {
  const errors = {};

  if (companyWebsite && companyWebsite.trim().length > 0) {
    return { isValid: false, isSpam: true, errors };
  }

  const trimmedName = (name ?? '').trim();
  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (trimmedName.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  const trimmedEmail = (email ?? '').trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail) || trimmedEmail.length > 200) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!ALLOWED_INQUIRY_TYPES.includes(inquiryType)) {
    errors.inquiryType = 'Please select a valid inquiry type.';
  }

  const trimmedMessage = (message ?? '').trim();
  if (trimmedMessage.length < 10) {
    errors.message =
      'Please provide at least 10 characters describing your inquiry.';
  } else if (trimmedMessage.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}

export function validateProfilePayload(profile) {
  const errors = {};

  if ((profile.fullName ?? '').trim().length < 2) {
    errors.fullName = 'Full name is required (min 2 characters).';
  }
  if ((profile.headline ?? '').trim().length < 5) {
    errors.headline = 'Headline is required (min 5 characters).';
  }
  if ((profile.availability ?? '').trim().length < 3) {
    errors.availability = 'Availability status is required.';
  }
  const email = (profile.email ?? '').trim();
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid working email address.';
  }
  if ((profile.phone ?? '').trim().length < 6) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!isValidHttpUrl(profile.githubUrl ?? '')) {
    errors.githubUrl = 'Please enter a valid GitHub URL (https://...).';
  }
  if (!isValidHttpUrl(profile.linkedinUrl ?? '')) {
    errors.linkedinUrl = 'Please enter a valid LinkedIn URL (https://...).';
  }
  if (
    profile.fiverrUrl &&
    profile.fiverrUrl.trim().length > 0 &&
    !isValidHttpUrl(profile.fiverrUrl)
  ) {
    errors.fiverrUrl = 'Please enter a valid Fiverr URL (https://...).';
  }
  if ((profile.location ?? '').trim().length < 2) {
    errors.location = 'Location is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export async function submitContactMessage(payload) {
  const validation = validateContactPayload(payload);

  if (validation.isSpam) {
    return { ok: true, code: 'filtered' };
  }

  if (!validation.isValid) {
    return {
      ok: false,
      code: 'validation-error',
      errors: validation.errors,
      error: 'Please review the highlighted fields before submitting.',
    };
  }

  if (!db) {
    return {
      ok: false,
      code: 'not-configured',
      error:
        'Firebase environment variables are not configured yet. Populate .env or use the direct email button.',
    };
  }

  try {
    const docRef = await addDoc(collection(db, 'contact_messages'), {
      name: payload.name.trim(),
      email: payload.email.trim(),
      inquiryType: payload.inquiryType,
      message: payload.message.trim(),
      source: 'portfolio-web',
      status: 'unread',
      createdAt: serverTimestamp(),
    });

    return { ok: true, id: docRef.id };
  } catch (err) {
    const code = err?.code || 'unknown';
    return {
      ok: false,
      code,
      error:
        code === 'permission-denied'
          ? 'Submission rejected by security rules. Please verify your inputs or email directly.'
          : 'Unable to reach Firestore right now. Please retry or copy the email address.',
    };
  }
}

export function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (Number.isNaN(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

export async function updateAdminProfile(profileData) {
  const validation = validateProfilePayload(profileData);
  if (!validation.isValid) {
    return {
      ok: false,
      code: 'validation-error',
      errors: validation.errors,
      error: 'Please fix the highlighted profile fields before saving.',
    };
  }

  if (!db) {
    return {
      ok: false,
      code: 'not-configured',
      error: 'Firebase is not configured.',
    };
  }

  try {
    const cleanPayload = {
      fullName: profileData.fullName.trim(),
      headline: profileData.headline.trim(),
      bio: (profileData.bio ?? '').trim(),
      availability: profileData.availability.trim(),
      email: profileData.email.trim(),
      phone: profileData.phone.trim(),
      githubUrl: profileData.githubUrl.trim(),
      linkedinUrl: profileData.linkedinUrl.trim(),
      fiverrUrl: (profileData.fiverrUrl ?? '').trim(),
      location: profileData.location.trim(),
      avatarUrl: (profileData.avatarUrl ?? '').trim(),
      avatarPositionX: clampNumber(profileData.avatarPositionX, 0, 100, 50),
      avatarPositionY: clampNumber(profileData.avatarPositionY, 0, 100, 50),
      avatarZoom: clampNumber(profileData.avatarZoom, 1, 2.5, 1),
      updatedAt: serverTimestamp(),
    };

    await setDoc(doc(db, 'site_settings', 'profile'), cleanPayload, {
      merge: true,
    });
    return { ok: true };
  } catch (err) {
    const code = err?.code || 'unknown';
    return {
      ok: false,
      code,
      error:
        code === 'permission-denied'
          ? 'Permission denied. Sign in with the authorized admin account.'
          : 'Unable to save profile updates right now.',
    };
  }
}

export function subscribeToProfileSettings(onData, onError) {
  if (!db) {
    return () => {};
  }
  const ref = doc(db, 'site_settings', 'profile');
  return onSnapshot(
    ref,
    (snapshot) => {
      onData(snapshot.exists() ? snapshot.data() : null);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export function subscribeToCollection(collectionName, onData, onError) {
  if (!db) {
    return () => {};
  }
  const q = query(collection(db, collectionName));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      onData(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function saveCollectionItem(collectionName, data, itemId = null) {
  if (!db) {
    return { ok: false, error: 'Firebase is not configured.' };
  }

  const normalized = { ...data };
  if (typeof normalized.imageUrl === 'string') {
    normalized.imageUrl = normalized.imageUrl.trim();
  }

  try {
    if (itemId) {
      await setDoc(
        doc(db, collectionName, itemId),
        { ...normalized, updatedAt: serverTimestamp() },
        { merge: true }
      );
      return { ok: true, id: itemId };
    }

    const ref = await addDoc(collection(db, collectionName), {
      ...normalized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { ok: true, id: ref.id };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.code === 'permission-denied'
          ? 'Permission denied. Sign in with the authorized admin account.'
          : err?.message || `Failed to save item in ${collectionName}.`,
    };
  }
}

/**
 * Saves an item into Firestore. If the collection is still unseeded (0 remote docs)
 * and the admin edits a starter fallback item, seeds the starter items alongside
 * the edited payload so the other starter entries remain visible on the site.
 */
export async function saveCmsItem({
  collectionName,
  payload,
  editingId,
  hasRemoteItems,
  starterItems = [],
}) {
  if (!db) {
    return { ok: false, error: 'Firebase is not configured.' };
  }

  const isStarter = editingId && String(editingId).startsWith('starter-');
  const cleanPayload = {
    ...payload,
    imageUrl: typeof payload.imageUrl === 'string' ? payload.imageUrl.trim() : '',
  };

  if (isStarter && !hasRemoteItems && starterItems.length > 0) {
    try {
      const batch = writeBatch(db);
      starterItems.forEach((starter) => {
        const ref = doc(collection(db, collectionName));
        if (starter.id === editingId) {
          batch.set(ref, {
            ...cleanPayload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const rest = { ...starter };
          delete rest.id;
          batch.set(ref, {
            ...rest,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      });
      await batch.commit();
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error:
          err?.code === 'permission-denied'
            ? 'Permission denied. Sign in with the authorized admin account.'
            : err?.message || `Failed to save item in ${collectionName}.`,
      };
    }
  }

  return saveCollectionItem(
    collectionName,
    cleanPayload,
    isStarter ? null : editingId
  );
}

export async function deleteCollectionItem(collectionName, itemId) {
  if (!db) {
    return { ok: false, error: 'Firebase is not configured.' };
  }
  try {
    await deleteDoc(doc(db, collectionName, itemId));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.code === 'permission-denied'
          ? 'Permission denied when deleting item.'
          : err?.message || `Failed to delete item from ${collectionName}.`,
    };
  }
}

export async function seedStarterPortfolioData({
  profile,
  projects,
  gigs,
  certificates,
  experiences,
  existingCounts,
}) {
  if (!db) {
    return { ok: false, error: 'Firebase is not configured.' };
  }

  try {
    const batch = writeBatch(db);
    let writes = 0;

    if (!existingCounts.hasRemoteProfile && profile) {
      batch.set(
        doc(db, 'site_settings', 'profile'),
        { ...profile, updatedAt: serverTimestamp() },
        { merge: true }
      );
      writes += 1;
    }

    if (existingCounts.projects === 0) {
      projects.forEach((item) => {
        const ref = doc(collection(db, 'projects'));
        const rest = { ...item };
        delete rest.id;
        batch.set(ref, {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        writes += 1;
      });
    }

    if (existingCounts.gigs === 0) {
      gigs.forEach((item) => {
        const ref = doc(collection(db, 'gigs'));
        const rest = { ...item };
        delete rest.id;
        batch.set(ref, {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        writes += 1;
      });
    }

    if (existingCounts.certificates === 0) {
      certificates.forEach((item) => {
        const ref = doc(collection(db, 'certificates'));
        const rest = { ...item };
        delete rest.id;
        batch.set(ref, {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        writes += 1;
      });
    }

    if (existingCounts.experiences === 0) {
      experiences.forEach((item) => {
        const ref = doc(collection(db, 'experiences'));
        const rest = { ...item };
        delete rest.id;
        batch.set(ref, {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        writes += 1;
      });
    }

    if (writes === 0) {
      return { ok: true, count: 0 };
    }

    await batch.commit();
    return { ok: true, count: writes };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.code === 'permission-denied'
          ? 'Permission denied while seeding starter data.'
          : err?.message || 'Failed to seed starter data.',
    };
  }
}

export function subscribeToAuth(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signInAdmin(email, password) {
  if (!auth) {
    return {
      ok: false,
      error: 'Firebase Authentication is not configured.',
    };
  }
  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    return { ok: true, user: credential.user };
  } catch (err) {
    const code = err?.code || '';
    let message = 'Sign in failed. Verify your email and password.';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      message = 'Invalid email or password.';
    } else if (code === 'auth/too-many-requests') {
      message = 'Too many failed attempts. Please wait a moment and try again.';
    } else if (code === 'auth/invalid-email') {
      message = 'Please enter a valid email address.';
    }
    return { ok: false, code, error: message };
  }
}

export async function signOutAdmin() {
  if (!auth) return;
  await signOut(auth);
}

export function subscribeToContactMessages(onMessages, onError) {
  if (!db) {
    return () => {};
  }
  const q = query(
    collection(db, 'contact_messages'),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      onMessages(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function toggleMessageStatus(messageId, currentStatus) {
  if (!db) {
    return { ok: false, error: 'Firestore is not configured.' };
  }
  const nextStatus = currentStatus === 'read' ? 'unread' : 'read';
  try {
    await updateDoc(doc(db, 'contact_messages', messageId), {
      status: nextStatus,
    });
    return { ok: true, status: nextStatus };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.code === 'permission-denied'
          ? 'Permission denied when updating message status.'
          : 'Failed to update message status.',
    };
  }
}

export async function deleteContactMessage(messageId) {
  return deleteCollectionItem('contact_messages', messageId);
}
