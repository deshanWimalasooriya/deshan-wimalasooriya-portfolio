import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  Briefcase,
  Database,
  Eye,
  EyeOff,
  FolderGit2,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Moon,
  ShieldAlert,
  Sparkles,
  Sun,
  UserCog,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import AdminCertificatesTab from '../components/admin/AdminCertificatesTab';
import AdminExperiencesTab from '../components/admin/AdminExperiencesTab';
import AdminGigsTab from '../components/admin/AdminGigsTab';
import AdminInboxTab from '../components/admin/AdminInboxTab';
import AdminProfileTab from '../components/admin/AdminProfileTab';
import AdminProjectsTab from '../components/admin/AdminProjectsTab';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { STARTER_CERTIFICATES } from '../data/certificates';
import { STARTER_EXPERIENCES } from '../data/experiences';
import { STARTER_GIGS } from '../data/gigs';
import { DEFAULT_PROFILE } from '../data/profile';
import { STARTER_PROJECTS } from '../data/projects';
import {
  ADMIN_EMAIL,
  isFirebaseConfigured,
  seedStarterPortfolioData,
  signInAdmin,
  signOutAdmin,
  subscribeToAuth,
  subscribeToContactMessages,
} from '../lib/firebase';
import { EASE_OUT, PAGE_TRANSITION } from '../lib/motion';

const ADMIN_TABS = [
  { id: 'profile', label: 'Profile & Links', icon: UserCog },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'gigs', label: 'Fiverr Gigs', icon: Sparkles },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'experiences', label: 'Experience', icon: Briefcase },
  { id: 'inbox', label: 'Contact Inbox', icon: Inbox },
];

function AdminPageContent() {
  const {
    profile,
    projects,
    gigs,
    certificates,
    experiences,
    isLiveSynced,
    rawCounts,
    isUsingStarterData,
  } = usePortfolioData();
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

  // Dashboard state
  const [activeTab, setActiveTab] = useState('profile');
  const [seeding, setSeeding] = useState(false);

  // Inbox state
  const [messages, setMessages] = useState([]);
  const [inboxLoading, setInboxLoading] = useState(true);
  const [inboxError, setInboxError] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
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
  };

  const handleSeedStarterData = async () => {
    setSeeding(true);
    const res = await seedStarterPortfolioData({
      profile: DEFAULT_PROFILE,
      projects: STARTER_PROJECTS,
      gigs: STARTER_GIGS,
      certificates: STARTER_CERTIFICATES,
      experiences: STARTER_EXPERIENCES,
      existingCounts: rawCounts,
    });
    setSeeding(false);

    if (res.ok) {
      showToast(
        res.count > 0
          ? `Seeded ${res.count} starter records into Firestore!`
          : 'All collections already contain Firestore data.',
        'success'
      );
    } else {
      showToast(res.error || 'Failed to seed starter data.', 'error');
    }
  };

  const unreadCount = messages.filter(
    (m) => (m.status || 'unread') === 'unread'
  ).length;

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
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between">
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
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0B1120]">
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
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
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
                    className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pr-12 pl-3.5 text-sm text-[#0F172A] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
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
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0B1120] dark:shadow-none dark:hover:bg-[#7DD3FC]"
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

        <div className="mx-auto w-full max-w-[1200px] text-center font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
          Single-owner Firebase Auth • Registration disabled
        </div>
      </motion.div>
    );
  }

  // Signed in with non-admin email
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
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Authenticated 6-Tab CMS Workspace
  return (
    <motion.div {...PAGE_TRANSITION} className="min-h-screen">
      {/* Sticky Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#F8FAFC]/90 backdrop-blur-md dark:border-[#334155] dark:bg-[#0B1120]/90">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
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
              {isLiveSynced ? 'Firestore Live CMS' : 'Starter Fallback Mode'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-xs text-[#475569] md:inline dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1]">
              {user.email}
            </span>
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

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        {/* Header + Optional Starter Data Seeder */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end dark:border-[#334155]">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Portfolio CMS Control Plane
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Admin Dashboard
            </h1>
          </div>

          {isUsingStarterData && (
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedStarterData}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#059669]/35 bg-[#ECFDF5] px-4 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#D1FAE5] disabled:opacity-60 dark:border-[#34D399]/35 dark:bg-[#064E3B]/40 dark:text-[#D1FAE5]"
            >
              {seeding ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Database className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {seeding ? 'Seeding Firestore...' : 'Seed Starter Data to Firestore'}
              </span>
            </button>
          )}
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#38BDF8]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                Projects
              </span>
              <FolderGit2 className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {projects.length}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('gigs')}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors hover:border-[#059669] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#34D399]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                Fiverr Gigs
              </span>
              <Sparkles className="h-4 w-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {gigs.length}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('certificates')}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors hover:border-[#D97706] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#FBBF24]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                Certificates
              </span>
              <Award className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {certificates.length}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('inbox')}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors hover:border-[#4F46E5] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#818CF8]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
                Unread Inbox
              </span>
              <Inbox className="h-4 w-4 text-[#4F46E5] dark:text-[#818CF8]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {unreadCount}
            </p>
          </button>
        </div>

        {/* 6-Tab CMS Switcher with Framer Motion layoutId */}
        <div
          role="tablist"
          aria-label="Admin CMS sections"
          className="mt-6 flex flex-wrap items-center gap-1 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
        >
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            const tabCount =
              tab.id === 'projects'
                ? projects.length
                : tab.id === 'gigs'
                ? gigs.length
                : tab.id === 'certificates'
                ? certificates.length
                : tab.id === 'experiences'
                ? experiences.length
                : tab.id === 'inbox'
                ? unreadCount
                : null;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'text-white dark:text-[#0B1120]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="admin-tab-pill"
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="absolute inset-0 rounded-xl bg-[#2563EB] dark:bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
                {tabCount !== null && (tab.id !== 'inbox' || tabCount > 0) && (
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      isSelected
                        ? 'bg-white/20 text-white dark:bg-[#0B1120]/20 dark:text-[#0B1120]'
                        : 'bg-[#F1F5F9] text-[#64748B] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                    }`}
                  >
                    {tabCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div className="mt-8">
          {activeTab === 'profile' && <AdminProfileTab profile={profile} />}

          {activeTab === 'projects' && (
            <AdminProjectsTab
              projects={projects}
              hasRemoteProjects={rawCounts.projects > 0}
            />
          )}

          {activeTab === 'gigs' && (
            <AdminGigsTab gigs={gigs} hasRemoteGigs={rawCounts.gigs > 0} />
          )}

          {activeTab === 'certificates' && (
            <AdminCertificatesTab
              certificates={certificates}
              hasRemoteCertificates={rawCounts.certificates > 0}
            />
          )}

          {activeTab === 'experiences' && (
            <AdminExperiencesTab
              experiences={experiences}
              hasRemoteExperiences={rawCounts.experiences > 0}
            />
          )}

          {activeTab === 'inbox' && (
            <AdminInboxTab
              messages={messages}
              loading={inboxLoading}
              error={inboxError}
              fullName={profile.fullName}
              onError={setInboxError}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function AdminPage() {
  return (
    <>
      <PageSEO
        title="Admin Console | Deshan Wimalasooriya"
        description="Authorized portfolio owner CMS console."
        path="/admin"
        robots="noindex, nofollow"
      />
      <AdminPageContent />
    </>
  );
}
