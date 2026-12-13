import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Github,
  Inbox,
  Linkedin,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Moon,
  Phone,
  Save,
  ShieldAlert,
  Sun,
  Trash2,
  UserCog,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { extractGithubHandle } from '../data/profile';
import {
  ADMIN_EMAIL,
  deleteContactMessage,
  isFirebaseConfigured,
  signInAdmin,
  signOutAdmin,
  subscribeToAuth,
  subscribeToContactMessages,
  toggleMessageStatus,
  updateAdminProfile,
  validateProfilePayload,
} from '../lib/firebase';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

const ADMIN_TABS = [
  { id: 'profile', label: 'Personal Details', icon: UserCog },
  { id: 'inbox', label: 'Contact Inbox', icon: Inbox },
];

function formatTimestamp(ts) {
  if (!ts) return 'Pending timestamp';
  try {
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  } catch {
    return 'Unknown date';
  }
}

export default function AdminPage() {
  const { profile, isLiveSynced } = useProfile();
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useToast();

  // Auth state
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState(ADMIN_EMAIL);
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState('profile');

  // Tab 1: Profile editor state
  const [formProfile, setFormProfile] = useState(profile);
  const [touchedProfile, setTouchedProfile] = useState({});
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileToast, setProfileToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Tab 2: Contact inbox state
  const [messages, setMessages] = useState([]);
  const [inboxLoading, setInboxLoading] = useState(true);
  const [inboxError, setInboxError] = useState('');
  const [busyMessageId, setBusyMessageId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (Object.keys(touchedProfile).length === 0) {
      setFormProfile(profile);
    }
  }, [profile, touchedProfile]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const isAuthorizedAdmin =
    Boolean(user?.email) &&
    user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    if (!isAuthorizedAdmin) {
      setMessages([]);
      setInboxLoading(false);
      return;
    }

    setInboxLoading(true);
    setInboxError('');

    const unsubscribe = subscribeToContactMessages(
      (items) => {
        setMessages(items);
        setInboxLoading(false);
      },
      (err) => {
        setInboxError(
          err?.code === 'permission-denied'
            ? 'Access denied by Firestore security rules.'
            : 'Unable to load contact messages.'
        );
        setInboxLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (!deleteTarget) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !deleting) {
        setDeleteTarget(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteTarget, deleting]);

  const showInlineToast = (type, text) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setProfileToast({ type, text });
    toastTimerRef.current = setTimeout(() => {
      setProfileToast(null);
      toastTimerRef.current = null;
    }, 4000);
  };

  const handleThemeToggle = () => {
    const nextLabel = isDark ? 'Light Mode' : 'Dark Mode';
    toggleTheme();
    showToast(`Theme switched to ${nextLabel}`, 'info');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail.trim() || !loginPassword) {
      setLoginError('Please enter both your admin email and password.');
      return;
    }

    setLoginLoading(true);
    const res = await signInAdmin(loginEmail, loginPassword);
    setLoginLoading(false);

    if (!res.ok) {
      setLoginError(res.error);
      return;
    }

    setLoginPassword('');
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    setTouchedProfile({});
    setProfileToast(null);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formProfile, [name]: value };
    setFormProfile(next);

    if (touchedProfile[name]) {
      const { errors } = validateProfilePayload(next);
      setProfileErrors((prev) => ({ ...prev, [name]: errors[name] }));
    }
  };

  const handleProfileBlur = (e) => {
    const { name } = e.target;
    setTouchedProfile((prev) => ({ ...prev, [name]: true }));
    const { errors } = validateProfilePayload(formProfile);
    setProfileErrors((prev) => ({ ...prev, [name]: errors[name] }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(formProfile).reduce((acc, k) => {
      acc[k] = true;
      return acc;
    }, {});
    setTouchedProfile(allTouched);

    const validation = validateProfilePayload(formProfile);
    if (!validation.isValid) {
      setProfileErrors(validation.errors);
      showInlineToast('error', 'Please fix the highlighted validation errors.');
      return;
    }

    setProfileErrors({});
    setSavingProfile(true);
    const result = await updateAdminProfile(formProfile);
    setSavingProfile(false);

    if (result.ok) {
      setTouchedProfile({});
      showInlineToast(
        'success',
        'Profile settings saved. Live site updated in real time.'
      );
      showToast('Profile settings saved!', 'success');
    } else {
      if (result.errors) setProfileErrors(result.errors);
      showInlineToast('error', result.error || 'Failed to save changes.');
    }
  };

  const handleToggleStatus = async (msg) => {
    setBusyMessageId(msg.id);
    const res = await toggleMessageStatus(msg.id, msg.status || 'unread');
    setBusyMessageId(null);
    if (!res.ok) {
      setInboxError(res.error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteContactMessage(deleteTarget.id);
    setDeleting(false);
    if (res.ok) {
      setDeleteTarget(null);
      showToast('Message deleted', 'info');
    } else {
      setInboxError(res.error);
      setDeleteTarget(null);
    }
  };

  const unreadCount = messages.filter(
    (m) => (m.status || 'unread') === 'unread'
  ).length;
  const previewGithubHandle = extractGithubHandle(formProfile.githubUrl);
  const previewTelHref = `tel:${(formProfile.phone || '').replace(/\s+/g, '')}`;

  if (!authReady) {
    return (
      <motion.div
        {...PAGE_TRANSITION}
        className="flex min-h-screen items-center justify-center px-4"
      >
        <div className="flex items-center gap-3 font-mono text-sm text-[#475569] dark:text-[#CBD5E1]">
          <Loader2
            className="h-4 w-4 animate-spin text-[#2563EB] dark:text-[#38BDF8]"
            aria-hidden="true"
          />
          <span>Verifying session...</span>
        </div>
      </motion.div>
    );
  }

  // Unauthenticated view: Single-owner Login Gate (no sign-up option)
  if (!user) {
    return (
      <motion.div
        {...PAGE_TRANSITION}
        className="flex min-h-screen flex-col justify-between px-4 py-10 sm:px-6"
      >
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Live Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-12">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:p-8 dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none">
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-5 dark:border-[#334155]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]">
                <Lock
                  className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  Admin Console
                </h1>
                <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Authorized portfolio owner access only
                </p>
              </div>
            </div>

            {!isFirebaseConfigured && (
              <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-50 p-3.5 text-xs text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  Firebase environment variables are not configured in <code>.env</code>.
                </span>
              </div>
            )}

            <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="Enter admin password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pr-12 pl-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-0 right-0 flex min-h-[44px] min-w-[44px] items-center justify-center text-[#64748B] transition-colors hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{loginError}</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={loginLoading || !isFirebaseConfigured}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
              >
                {loginLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Sign In to Admin Panel</span>
                )}
              </motion.button>
            </form>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1160px] text-center font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
          Single-owner Firebase Auth • Registration disabled
        </div>
      </motion.div>
    );
  }

  // Signed in with a different email than ADMIN_EMAIL
  if (!isAuthorizedAdmin) {
    return (
      <motion.div
        {...PAGE_TRANSITION}
        className="flex min-h-screen items-center justify-center px-4"
      >
        <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-[#334155] dark:bg-[#1E293B] dark:shadow-none">
          <ShieldAlert className="mx-auto h-8 w-8 text-red-600 dark:text-red-400" strokeWidth={1.75} aria-hidden="true" />
          <h1 className="mt-4 text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Unauthorized Account
          </h1>
          <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
            Signed in as <span className="font-mono text-[#0F172A] dark:text-[#F8FAFC]">{user.email}</span>, which does not match the portfolio owner account.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Authenticated Admin Workspace
  return (
    <motion.div {...PAGE_TRANSITION} className="min-h-screen">
      {/* Sticky Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#F8FAFC]/90 backdrop-blur-md dark:border-[#334155] dark:bg-[#0F172A]/90">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#475569] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#38BDF8]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>View Live Site</span>
            </Link>
            <span aria-hidden="true" className="hidden text-[#CBD5E1] sm:inline dark:text-[#334155]">
              |
            </span>
            <span className="hidden items-center gap-2 font-mono text-xs text-[#64748B] sm:inline-flex dark:text-[#94A3B8]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isLiveSynced
                    ? 'bg-[#059669] dark:bg-[#34D399]'
                    : 'bg-[#2563EB] dark:bg-[#38BDF8]'
                }`}
                aria-hidden="true"
              />
              {isLiveSynced ? 'Firestore Live Sync' : 'Default Fallback Active'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden font-mono text-xs text-[#475569] md:inline dark:text-[#CBD5E1]">
              {user.email}
            </span>
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-xs font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
            >
              <LogOut className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" strokeWidth={1.75} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        {/* Page Header + Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-end dark:border-[#334155]">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Portfolio Control Plane
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Admin Dashboard
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Admin sections"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
          >
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'text-white dark:text-[#0F172A]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="admin-tab-pill"
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#38BDF8]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                  {tab.id === 'inbox' && unreadCount > 0 && (
                    <span
                      className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        isSelected
                          ? 'bg-white/20 text-white dark:bg-[#0F172A]/20 dark:text-[#0F172A]'
                          : 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
                      }`}
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Personal Details Editor */}
        {activeTab === 'profile' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProfile}
              noValidate
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 lg:col-span-7 dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                Live Profile &amp; Contact Settings
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
                Saved changes publish immediately to <code className="font-mono text-xs text-[#2563EB] dark:text-[#38BDF8]">site_settings/profile</code> across the live site.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ProfileInput
                  id="profile-fullName"
                  name="fullName"
                  label="Full Name"
                  value={formProfile.fullName}
                  error={profileErrors.fullName}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
                <ProfileInput
                  id="profile-location"
                  name="location"
                  label="Location"
                  value={formProfile.location}
                  error={profileErrors.location}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
              </div>

              <div className="mt-5">
                <ProfileInput
                  id="profile-headline"
                  name="headline"
                  label="Headline"
                  value={formProfile.headline}
                  error={profileErrors.headline}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
              </div>

              <div className="mt-5">
                <ProfileInput
                  id="profile-availability"
                  name="availability"
                  label="Availability Status"
                  value={formProfile.availability}
                  error={profileErrors.availability}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ProfileInput
                  id="profile-email"
                  name="email"
                  type="email"
                  label="Working Email"
                  value={formProfile.email}
                  error={profileErrors.email}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
                <ProfileInput
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  label="Phone Number"
                  value={formProfile.phone}
                  error={profileErrors.phone}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ProfileInput
                  id="profile-githubUrl"
                  name="githubUrl"
                  type="url"
                  label="GitHub URL"
                  value={formProfile.githubUrl}
                  error={profileErrors.githubUrl}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
                <ProfileInput
                  id="profile-linkedinUrl"
                  name="linkedinUrl"
                  type="url"
                  label="LinkedIn URL"
                  value={formProfile.linkedinUrl}
                  error={profileErrors.linkedinUrl}
                  onChange={handleProfileChange}
                  onBlur={handleProfileBlur}
                />
              </div>

              {/* Accessible Inline Status */}
              <div aria-live="polite" className="mt-5 min-h-[24px]">
                {profileToast && (
                  <div
                    className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                      profileToast.type === 'success'
                        ? 'border-[#059669]/35 bg-[#ECFDF5] text-[#065F46] dark:border-[#34D399]/35 dark:bg-[#064E3B]/40 dark:text-[#D1FAE5]'
                        : 'border-red-500/40 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                    }`}
                  >
                    {profileToast.type === 'success' ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{profileToast.text}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                <motion.button
                  type="submit"
                  disabled={savingProfile}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[44px] min-w-[160px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none dark:hover:bg-[#7DD3FC]"
                >
                  {savingProfile ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Save Changes</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>

            {/* Live Preview Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 dark:border-[#334155]">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] uppercase dark:text-[#38BDF8]">
                    Live Contact Preview
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#059669] dark:text-[#34D399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" aria-hidden="true" />
                    PREVIEW
                  </span>
                </div>

                <div className="mt-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 dark:border-[#334155] dark:bg-[#0F172A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-[#34D399]" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                      {formProfile.availability || 'Availability status'}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {formProfile.fullName || 'Full Name'}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#2563EB] dark:text-[#38BDF8]">
                    {formProfile.headline || 'Headline'}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{formProfile.location || 'Location'}</span>
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
                  <a
                    href={`mailto:${formProfile.email}`}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-xs text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{formProfile.email}</span>
                  </a>
                  <a
                    href={previewTelHref}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-xs text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{formProfile.phone}</span>
                  </a>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={formProfile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-xs text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
                    >
                      <Github className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span className="truncate">/{previewGithubHandle}</span>
                    </a>
                    <a
                      href={formProfile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-xs text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#475569] dark:hover:text-[#F8FAFC]"
                    >
                      <Linkedin className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Tab 2: Contact Inbox */}
        {activeTab === 'inbox' && (
          <div className="mt-8">
            {inboxError && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" strokeWidth={1.75} aria-hidden="true" />
                <span>{inboxError}</span>
              </div>
            )}

            {inboxLoading ? (
              <div className="flex items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white py-16 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="flex items-center gap-2.5 font-mono text-sm text-[#475569] dark:text-[#CBD5E1]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span>Loading contact messages...</span>
                </div>
              </div>
            ) : messages.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]">
                <Inbox className="mx-auto h-8 w-8 text-[#64748B] dark:text-[#94A3B8]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="mt-4 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  No contact submissions yet
                </h2>
                <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
                  Messages submitted from the portfolio contact form will appear here in real time.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => {
                  const status = msg.status || 'unread';
                  const isUnread = status === 'unread';
                  const isBusy = busyMessageId === msg.id;

                  return (
                    <article
                      key={msg.id}
                      className={`rounded-2xl border bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors dark:bg-[#1E293B] ${
                        isUnread
                          ? 'border-[#2563EB]/45 dark:border-[#38BDF8]/45'
                          : 'border-[#E2E8F0] dark:border-[#334155]'
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h2 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                              {msg.name}
                            </h2>
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                isUnread
                                  ? 'border-[#2563EB]/30 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
                              }`}
                            >
                              {status}
                            </span>
                            <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                              {msg.inquiryType}
                            </span>
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#475569] dark:text-[#CBD5E1]">
                            <a
                              href={`mailto:${msg.email}?subject=${encodeURIComponent(
                                `Re: ${msg.inquiryType} — ${profile.fullName}`
                              )}`}
                              className="inline-flex items-center gap-1.5 text-[#2563EB] underline decoration-[#2563EB]/35 underline-offset-4 hover:decoration-[#2563EB] dark:text-[#38BDF8] dark:decoration-[#38BDF8]/40 dark:hover:decoration-[#38BDF8]"
                            >
                              <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                              <span>{msg.email}</span>
                            </a>
                            <span className="text-[#64748B] dark:text-[#94A3B8]">
                              {formatTimestamp(msg.createdAt)}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleToggleStatus(msg)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-white disabled:opacity-60 dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:border-[#475569]"
                          >
                            {isBusy ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            ) : (
                              <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" strokeWidth={2} aria-hidden="true" />
                            )}
                            <span>
                              {isUnread ? 'Mark as Read' : 'Mark as Unread'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(msg)}
                            aria-label={`Delete message from ${msg.name}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 text-xs font-semibold text-red-700 transition-colors hover:border-red-300 hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300 dark:hover:border-red-500/60"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 whitespace-pre-line rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm leading-[1.65] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                        {msg.message}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Accessible Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs dark:bg-black/75"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-modal-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.2)] dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <h2
                id="delete-modal-title"
                className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]"
              >
                Delete Contact Message?
              </h2>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
                This will permanently remove the inquiry from{' '}
                <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {deleteTarget.name}
                </span>{' '}
                (<span className="font-mono text-xs">{deleteTarget.email}</span>).
                This action cannot be undone.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteTarget(null)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
                >
                  {deleting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <span>Delete Message</span>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ProfileInput({
  id,
  name,
  label,
  type = 'text',
  value,
  error,
  onChange,
  onBlur,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value ?? ''}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:outline-none dark:bg-[#0F172A] dark:text-[#F8FAFC] ${
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-[#E2E8F0] focus:border-[#2563EB] dark:border-[#334155] dark:focus:border-[#38BDF8]'
        }`}
      />
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
