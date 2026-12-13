import { useState } from 'react';
import { Edit3, Loader2, Plus, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { STARTER_EXPERIENCES } from '../../data/experiences';
import { deleteCollectionItem, saveCmsItem } from '../../lib/firebase';
import { getPrimaryImage } from '../../lib/media';
import ImageUploader from '../ImageUploader';
import MediaPreview from '../MediaPreview';
import {
  AdminFormModal,
  AdminInput,
  AdminSelect,
  AdminTextarea,
  ConfirmDeleteModal,
} from './AdminFormPrimitives';
import { parseLineList } from './adminUtils';

const ROLE_TYPES = ['Work', 'Leadership', 'Education', 'Freelance'];

const EMPTY_EXP = {
  role: '',
  organization: '',
  type: 'Work',
  period: '',
  location: '',
  current: false,
  description: '',
  highlightsText: '',
  imageUrl: '',
  order: 1,
};

export default function AdminExperiencesTab({
  experiences,
  hasRemoteExperiences,
}) {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EXP);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_EXP, order: experiences.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (exp) => {
    setEditingId(exp.id);
    setForm({
      role: exp.role || '',
      organization: exp.organization || '',
      type: exp.type || 'Work',
      period: exp.period || '',
      location: exp.location || '',
      current: Boolean(exp.current),
      description: exp.description || '',
      highlightsText: (exp.highlights || []).join('\n'),
      imageUrl: getPrimaryImage(exp),
      order: typeof exp.order === 'number' ? exp.order : 1,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.role.trim() || !form.organization.trim()) {
      showToast('Role title and organization are required.', 'error');
      return;
    }

    const payload = {
      role: form.role.trim(),
      organization: form.organization.trim(),
      type: form.type,
      period: form.period.trim(),
      location: form.location.trim(),
      current: Boolean(form.current),
      description: form.description.trim(),
      highlights: parseLineList(form.highlightsText),
      imageUrl: form.imageUrl.trim(),
      order: Number(form.order) || 1,
    };

    setSaving(true);
    const res = await saveCmsItem({
      collectionName: 'experiences',
      payload,
      editingId,
      hasRemoteItems: hasRemoteExperiences,
      starterItems: STARTER_EXPERIENCES,
    });
    setSaving(false);

    if (res.ok) {
      setModalOpen(false);
      showToast(
        editingId ? 'Position updated!' : 'Position added!',
        'success'
      );
    } else {
      showToast(res.error || 'Failed to save position.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteCollectionItem('experiences', deleteTarget.id);
    setDeleting(false);
    if (res.ok) {
      setDeleteTarget(null);
      showToast('Position deleted.', 'info');
    } else {
      showToast(res.error || 'Failed to delete position.', 'error');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Experience &amp; Positions Manager ({experiences.length})
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
            {hasRemoteExperiences
              ? 'Synced live with Cloud Firestore `experiences`.'
              : 'Showing starter fallback positions. Add one or click Seed Starter Data.'}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Position / Experience</span>
        </button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => {
          const isStarter = String(exp.id).startsWith('starter-');
          const expLogo = getPrimaryImage(exp);

          return (
            <article
              key={exp.id || exp.role}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                {expLogo && (
                  <MediaPreview
                    src={expLogo}
                    alt={exp.organization}
                    fit="contain"
                    className="h-12 w-12 shrink-0 rounded-xl border border-[#E2E8F0] dark:border-[#334155]"
                  />
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                      {exp.period}
                    </span>
                    <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1]">
                      {exp.type}
                    </span>
                    {exp.current && (
                      <span className="rounded-full bg-[#059669]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#059669] dark:text-[#34D399]">
                        Current
                      </span>
                    )}
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      #{exp.order ?? '-'}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
                    {exp.organization} {exp.location ? `• ${exp.location}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(exp)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                {!isStarter && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(exp)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <AdminFormModal
        open={modalOpen}
        title={editingId ? 'Edit Experience / Position' : 'Add Position / Experience'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminInput
              id="exp-role"
              name="role"
              label="Role / Title"
              required
              value={form.role}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, role: e.target.value }))
              }
            />
            <AdminInput
              id="exp-org"
              name="organization"
              label="Organization"
              required
              value={form.organization}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, organization: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <AdminSelect
              id="exp-type"
              name="type"
              label="Type"
              value={form.type}
              options={ROLE_TYPES}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, type: e.target.value }))
              }
            />
            <AdminInput
              id="exp-period"
              name="period"
              label="Period"
              placeholder="2024 – Present"
              value={form.period}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, period: e.target.value }))
              }
            />
            <AdminInput
              id="exp-order"
              name="order"
              type="number"
              label="Order"
              value={form.order}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, order: e.target.value }))
              }
            />
          </div>

          <AdminInput
            id="exp-location"
            name="location"
            label="Location"
            placeholder="Sri Lanka / Remote"
            value={form.location}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, location: e.target.value }))
            }
          />

          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, current: e.target.checked }))
              }
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
            />
            <span>Current Role</span>
          </label>

          <AdminTextarea
            id="exp-desc"
            name="description"
            label="Description"
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
          />

          <AdminTextarea
            id="exp-highlights"
            name="highlightsText"
            label="Key Highlights (one per line)"
            rows={3}
            value={form.highlightsText}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, highlightsText: e.target.value }))
            }
          />

          <ImageUploader
            label="Organization Logo (optional)"
            value={form.imageUrl}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
          />

          <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#334155]">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0F172A]"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>{editingId ? 'Save Position' : 'Add Position'}</span>
            </button>
          </div>
        </form>
      </AdminFormModal>

      <ConfirmDeleteModal
        target={deleteTarget}
        title="Delete Position?"
        description={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.role}"?`
            : ''
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
