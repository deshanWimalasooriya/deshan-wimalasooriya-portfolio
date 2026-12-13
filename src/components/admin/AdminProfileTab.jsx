import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Briefcase,
  Check,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Save,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { extractGithubHandle } from '../../data/profile';
import { updateAdminProfile, validateProfilePayload } from '../../lib/firebase';
import AvatarPositionEditor from '../AvatarPositionEditor';
import ImageUploader from '../ImageUploader';
import ProfileAvatar from '../ProfileAvatar';
import { AdminInput, AdminTextarea } from './AdminFormPrimitives';

export default function AdminProfileTab({ profile }) {
  const { showToast } = useToast();
  const [formProfile, setFormProfile] = useState(profile);
  const [hasUnsavedEdits, setHasUnsavedEdits] = useState(false);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!hasUnsavedEdits) {
      setFormProfile(profile);
    }
  }, [hasUnsavedEdits, profile]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const showInlineStatus = (type, text) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStatusBanner({ type, text });
    timerRef.current = setTimeout(() => {
      setStatusBanner(null);
      timerRef.current = null;
    }, 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHasUnsavedEdits(true);
    const next = { ...formProfile, [name]: value };
    setFormProfile(next);

    if (touched[name]) {
      const validation = validateProfilePayload(next);
      setErrors((prev) => ({ ...prev, [name]: validation.errors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const validation = validateProfilePayload(formProfile);
    setErrors((prev) => ({ ...prev, [name]: validation.errors[name] }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(formProfile).reduce((acc, k) => {
      acc[k] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validation = validateProfilePayload(formProfile);
    if (!validation.isValid) {
      setErrors(validation.errors);
      showInlineStatus('error', 'Please fix the highlighted fields before saving.');
      return;
    }

    setErrors({});
    setSaving(true);
    const result = await updateAdminProfile(formProfile);
    setSaving(false);

    if (result.ok) {
      setTouched({});
      setHasUnsavedEdits(false);
      showInlineStatus('success', 'Profile saved and published in real time.');
      showToast('Profile settings saved!', 'success');
    } else {
      if (result.errors) setErrors(result.errors);
      showInlineStatus('error', result.error || 'Failed to save changes.');
    }
  };

  const githubHandle = extractGithubHandle(formProfile.githubUrl);
  const telHref = `tel:${(formProfile.phone || '').replace(/\s+/g, '')}`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSave}
        noValidate
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 lg:col-span-7 dark:border-[#334155] dark:bg-[#1E293B]"
      >
        <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          Profile &amp; Links
        </h2>
        <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
          Published immediately to <code className="font-mono text-xs text-[#2563EB] dark:text-[#38BDF8]">site_settings/profile</code>.
        </p>

        <div className="mt-6 space-y-5">
          <ImageUploader
            label="Profile Avatar"
            value={formProfile.avatarUrl || ''}
            onChange={(url) => {
              setHasUnsavedEdits(true);
              setFormProfile((prev) => ({ ...prev, avatarUrl: url }));
            }}
          />

          <AvatarPositionEditor
            avatarUrl={(formProfile.avatarUrl || '').trim()}
            positionX={formProfile.avatarPositionX ?? 50}
            positionY={formProfile.avatarPositionY ?? 50}
            zoom={formProfile.avatarZoom ?? 1}
            fullName={formProfile.fullName}
            onChange={(framing) => {
              setHasUnsavedEdits(true);
              setFormProfile((prev) => ({ ...prev, ...framing }));
            }}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <AdminInput
              id="profile-fullName"
              name="fullName"
              label="Full Name"
              required
              value={formProfile.fullName}
              error={errors.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <AdminInput
              id="profile-location"
              name="location"
              label="Location"
              required
              value={formProfile.location}
              error={errors.location}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>

          <AdminInput
            id="profile-headline"
            name="headline"
            label="Headline"
            required
            value={formProfile.headline}
            error={errors.headline}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <AdminTextarea
            id="profile-bio"
            name="bio"
            label="Bio / Value Proposition"
            rows={3}
            value={formProfile.bio}
            onChange={handleChange}
          />

          <AdminInput
            id="profile-availability"
            name="availability"
            label="Availability Pill"
            required
            value={formProfile.availability}
            error={errors.availability}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <AdminInput
              id="profile-email"
              name="email"
              type="email"
              label="Working Email"
              required
              value={formProfile.email}
              error={errors.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <AdminInput
              id="profile-phone"
              name="phone"
              type="tel"
              label="Phone Number"
              required
              value={formProfile.phone}
              error={errors.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <AdminInput
              id="profile-githubUrl"
              name="githubUrl"
              type="url"
              label="GitHub URL"
              required
              value={formProfile.githubUrl}
              error={errors.githubUrl}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <AdminInput
              id="profile-linkedinUrl"
              name="linkedinUrl"
              type="url"
              label="LinkedIn URL"
              required
              value={formProfile.linkedinUrl}
              error={errors.linkedinUrl}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>

          <AdminInput
            id="profile-fiverrUrl"
            name="fiverrUrl"
            type="url"
            label="Fiverr Profile URL"
            value={formProfile.fiverrUrl}
            error={errors.fiverrUrl}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        <div aria-live="polite" className="mt-5 min-h-[24px]">
          {statusBanner && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                statusBanner.type === 'success'
                  ? 'border-[#059669]/35 bg-[#ECFDF5] text-[#065F46] dark:border-[#34D399]/35 dark:bg-[#064E3B]/40 dark:text-[#D1FAE5]'
                  : 'border-red-500/40 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
              }`}
            >
              {statusBanner.type === 'success' ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
              )}
              <span>{statusBanner.text}</span>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
          <motion.button
            type="submit"
            disabled={saving}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[44px] min-w-[160px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0F172A] dark:shadow-none"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>Save Changes</span>
              </>
            )}
          </motion.button>
        </div>
      </form>

      {/* Live Preview Card */}
      <aside className="lg:col-span-5">
        <div className="sticky top-24 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:p-8 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 dark:border-[#334155]">
            <span className="font-mono text-xs font-semibold text-[#2563EB] uppercase dark:text-[#38BDF8]">
              Live Profile Preview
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

            <div className="mt-4 flex items-center gap-4">
              <ProfileAvatar
                profile={formProfile}
                className="h-16 w-16 rounded-2xl"
                initialsClassName="text-lg"
              />
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formProfile.fullName || 'Full Name'}
                </h3>
                <p className="truncate font-mono text-xs text-[#2563EB] dark:text-[#38BDF8]">
                  {formProfile.headline || 'Headline'}
                </p>
              </div>
            </div>

            {formProfile.bio && (
              <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {formProfile.bio}
              </p>
            )}

            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>{formProfile.location || 'Location'}</span>
            </p>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
            <a
              href={`mailto:${formProfile.email}`}
              className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-xs text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
              <span className="truncate">{formProfile.email}</span>
            </a>
            <a
              href={telHref}
              className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-mono text-xs text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>{formProfile.phone}</span>
            </a>
            <div className="grid grid-cols-3 gap-2">
              <a
                href={formProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 font-mono text-[11px] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
              >
                <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{githubHandle}</span>
              </a>
              <a
                href={formProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 font-mono text-[11px] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
              >
                <Linkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={formProfile.fiverrUrl || 'https://www.fiverr.com/'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 font-mono text-[11px] text-[#059669] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#34D399]"
              >
                <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Fiverr</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
