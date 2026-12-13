import { useState } from 'react';
import {
  Edit3,
  ExternalLink,
  Images,
  Loader2,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { PROJECT_CATEGORIES, STARTER_PROJECTS } from '../../data/projects';
import { deleteCollectionItem, saveCmsItem } from '../../lib/firebase';
import { getItemImages, getPrimaryImage } from '../../lib/media';
import MediaPreview from '../MediaPreview';
import MultiImageUploader from '../MultiImageUploader';
import {
  AdminFormModal,
  AdminInput,
  AdminSelect,
  AdminTextarea,
  ConfirmDeleteModal,
} from './AdminFormPrimitives';
import { parseCommaList, parseLineList, slugify } from './adminUtils';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: 'Full-Stack & Mobile',
  summary: '',
  challenge: '',
  solution: '',
  outcomesText: '',
  techStackText: '',
  images: [],
  liveUrl: '',
  githubUrl: '',
  featured: true,
  order: 1,
};

export default function AdminProjectsTab({ projects, hasRemoteProjects }) {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [slugLocked, setSlugLocked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setSlugLocked(false);
    setForm({ ...EMPTY_PROJECT, order: projects.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (proj) => {
    setEditingId(proj.id);
    setSlugLocked(true);
    setForm({
      title: proj.title || '',
      slug: proj.slug || '',
      category: proj.category || 'Full-Stack & Mobile',
      summary: proj.summary || '',
      challenge: proj.challenge || '',
      solution: proj.solution || '',
      outcomesText: (proj.outcomes || [])
        .map((o) => (typeof o === 'string' ? o : `${o.metric} — ${o.label}`))
        .join('\n'),
      techStackText: (proj.techStack || []).join(', '),
      images: getItemImages(proj),
      liveUrl: proj.liveUrl || '',
      githubUrl: proj.githubUrl || '',
      featured: Boolean(proj.featured),
      order: typeof proj.order === 'number' ? proj.order : 1,
    });
    setModalOpen(true);
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setForm((prev) => ({
      ...prev,
      title,
      slug: slugLocked ? prev.slug : slugify(title),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) {
      showToast('Project title and summary are required.', 'error');
      return;
    }

    const cleanImages = (form.images || [])
      .filter((u) => typeof u === 'string' && u.trim().length > 0)
      .map((u) => u.trim());

    const payload = {
      title: form.title.trim(),
      slug: slugify(form.slug || form.title),
      category: form.category,
      summary: form.summary.trim(),
      challenge: form.challenge.trim(),
      solution: form.solution.trim(),
      outcomes: parseLineList(form.outcomesText),
      techStack: parseCommaList(form.techStackText),
      images: cleanImages,
      imageUrl: cleanImages[0] || '',
      liveUrl: form.liveUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      featured: Boolean(form.featured),
      order: Number(form.order) || 1,
    };

    setSaving(true);
    const res = await saveCmsItem({
      collectionName: 'projects',
      payload,
      editingId,
      hasRemoteItems: hasRemoteProjects,
      starterItems: STARTER_PROJECTS,
    });
    setSaving(false);

    if (res.ok) {
      setModalOpen(false);
      showToast(editingId ? 'Project updated!' : 'Project added!', 'success');
    } else {
      showToast(res.error || 'Failed to save project.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteCollectionItem('projects', deleteTarget.id);
    setDeleting(false);
    if (res.ok) {
      setDeleteTarget(null);
      showToast('Project deleted.', 'info');
    } else {
      showToast(res.error || 'Failed to delete project.', 'error');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Projects Manager ({projects.length})
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
            {hasRemoteProjects
              ? 'Synced live with Cloud Firestore `projects`.'
              : 'Showing starter fallback projects. Add a project or click Seed Starter Data.'}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((proj) => {
          const isStarter = String(proj.id).startsWith('starter-');
          const projImages = getItemImages(proj);
          const coverUrl = getPrimaryImage(proj);

          return (
            <article
              key={proj.id || proj.slug}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div>
                <div className="relative border-b border-[#E2E8F0] dark:border-[#334155]">
                  <MediaPreview
                    src={coverUrl}
                    alt={proj.title}
                    fit="cover"
                    emptyLabel="No project images"
                    className="h-44 w-full"
                  />
                  {projImages.length > 0 && (
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white/95 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F172A] shadow-sm dark:border-[#334155] dark:bg-[#0F172A]/95 dark:text-[#F8FAFC]">
                      <Images className="h-3 w-3 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
                      {projImages.length}{' '}
                      {projImages.length === 1 ? 'photo' : 'photos'}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#38BDF8]">
                        {proj.category}
                      </span>
                      {proj.featured && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#D97706] dark:text-[#FBBF24]">
                          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                          Featured
                        </span>
                      )}
                      {!coverUrl && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[10px] text-[#64748B] dark:bg-[#0F172A] dark:text-[#94A3B8]">
                          0 photos
                        </span>
                      )}
                      {isStarter && (
                        <span className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[10px] text-[#64748B] dark:bg-[#0F172A] dark:text-[#94A3B8]">
                          Starter
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      #{proj.order ?? '-'}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {proj.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    /projects/{proj.slug}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
                    {proj.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] px-5 py-3.5 dark:border-[#334155]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(proj)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>

                  {!isStarter && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(proj)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>

                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-[#059669] hover:underline dark:text-[#34D399]"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Add / Edit Project Modal */}
      <AdminFormModal
        open={modalOpen}
        title={editingId ? 'Edit Project' : 'Add New Project'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminInput
              id="proj-title"
              name="title"
              label="Project Title"
              required
              value={form.title}
              onChange={handleTitleChange}
            />
            <AdminInput
              id="proj-slug"
              name="slug"
              label="URL Slug"
              required
              value={form.slug}
              onChange={(e) => {
                setSlugLocked(true);
                setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }));
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminSelect
              id="proj-category"
              name="category"
              label="Category"
              value={form.category}
              options={PROJECT_CATEGORIES.filter((c) => c !== 'All')}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value }))
              }
            />
            <AdminInput
              id="proj-order"
              name="order"
              type="number"
              label="Display Order"
              value={form.order}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, order: e.target.value }))
              }
            />
          </div>

          <AdminTextarea
            id="proj-summary"
            name="summary"
            label="Summary"
            required
            rows={2}
            value={form.summary}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, summary: e.target.value }))
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminTextarea
              id="proj-challenge"
              name="challenge"
              label="Challenge"
              rows={3}
              value={form.challenge}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, challenge: e.target.value }))
              }
            />
            <AdminTextarea
              id="proj-solution"
              name="solution"
              label="Solution"
              rows={3}
              value={form.solution}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, solution: e.target.value }))
              }
            />
          </div>

          <AdminTextarea
            id="proj-outcomes"
            name="outcomesText"
            label="Outcomes (one per line)"
            rows={3}
            placeholder="Zero-downtime GitHub Actions deployment"
            value={form.outcomesText}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, outcomesText: e.target.value }))
            }
          />

          <AdminInput
            id="proj-stack"
            name="techStackText"
            label="Tech Stack (comma-separated)"
            placeholder="React, Vite, Tailwind CSS, Firebase"
            value={form.techStackText}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, techStackText: e.target.value }))
            }
          />

          <MultiImageUploader
            label="Project Photos & Screenshots"
            images={form.images}
            onChange={(nextImages) =>
              setForm((prev) => ({ ...prev, images: nextImages }))
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminInput
              id="proj-live"
              name="liveUrl"
              type="url"
              label="Live URL"
              value={form.liveUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
              }
            />
            <AdminInput
              id="proj-github"
              name="githubUrl"
              type="url"
              label="GitHub URL"
              value={form.githubUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, githubUrl: e.target.value }))
              }
            />
          </div>

          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, featured: e.target.checked }))
              }
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
            />
            <span>Feature on Home Page</span>
          </label>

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
              <span>{editingId ? 'Save Project' : 'Create Project'}</span>
            </button>
          </div>
        </form>
      </AdminFormModal>

      <ConfirmDeleteModal
        target={deleteTarget}
        title="Delete Project?"
        description={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.title}" from Firestore?`
            : ''
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
