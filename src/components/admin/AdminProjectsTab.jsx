import { useMemo, useState } from 'react';
import {
  Edit3,
  ExternalLink,
  Github,
  Images,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { PROJECT_CATEGORIES, STARTER_PROJECTS } from '../../data/projects';
import { deleteCollectionItem, saveCmsItem } from '../../lib/firebase';
import { getItemImages } from '../../lib/media';
import MediaPreview from '../MediaPreview';
import MultiImageUploader from '../MultiImageUploader';
import ProjectImageCarousel from '../ProjectImageCarousel';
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

  // Admin filter controls matching web_Screens #2
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('All');

  const categoryCounts = useMemo(() => {
    const counts = {
      All: projects.length,
      Featured: projects.filter((p) => Boolean(p.featured)).length,
    };
    projects.forEach((p) => {
      if (p.category) counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filterTabs = useMemo(() => {
    const extras = projects
      .map((p) => p.category)
      .filter((c) => c && !PROJECT_CATEGORIES.includes(c));
    return [
      'All',
      'Featured',
      ...PROJECT_CATEGORIES.filter((c) => c !== 'All'),
      ...Array.from(new Set(extras)),
    ];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((proj) => {
      if (filterMode === 'Featured' && !proj.featured) return false;
      if (filterMode !== 'All' && filterMode !== 'Featured' && proj.category !== filterMode) {
        return false;
      }
      if (!q) return true;
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.summary.toLowerCase().includes(q) ||
        (proj.techStack || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filterMode, projects, searchQuery]);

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
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120] dark:hover:bg-[#7DD3FC]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Filter Toolbar (Search + Category / Featured Pills) */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)] dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="relative w-full sm:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter projects by title, summary, or stack..."
            aria-label="Filter projects in Admin CMS"
            className="min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pr-10 pl-10 text-sm text-[#0F172A] placeholder-[#64748B] focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8] dark:focus:bg-[#0B1120]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear filter"
              className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#E2E8F0]/60 dark:text-[#94A3B8] dark:hover:bg-[#334155]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#E2E8F0] pt-3 dark:border-[#334155]">
          {filterTabs.map((tab) => {
            const active = filterMode === tab;
            const count = categoryCounts[tab] || 0;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterMode(tab)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 font-mono text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#2563EB] text-white dark:bg-[#38BDF8] dark:text-[#0B1120]'
                    : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {tab === 'Featured' && (
                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                )}
                <span>{tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? 'bg-white/20 text-white dark:bg-[#0B1120]/20 dark:text-[#0B1120]'
                      : 'bg-white text-[#64748B] dark:bg-[#1E293B] dark:text-[#94A3B8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Projects Manager Cards */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center dark:border-[#334155] dark:bg-[#1E293B]">
          <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            No projects match your current filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((proj) => {
            const isStarter = String(proj.id).startsWith('starter-');
            const projImages = getItemImages(proj);
            const stack = proj.techStack || [];
            const visibleStack = stack.slice(0, 3);
            const extraStack = stack.length - visibleStack.length;

            return (
              <article
                key={proj.id || proj.slug}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-[#475569]"
              >
                <div>
                  <div className="relative border-b border-[#E2E8F0] dark:border-[#334155]">
                    {projImages.length > 0 ? (
                      <ProjectImageCarousel
                        images={projImages}
                        title={proj.title}
                        variant="card"
                      />
                    ) : (
                      <MediaPreview
                        src=""
                        alt={proj.title}
                        fit="cover"
                        emptyLabel="No project images"
                        className="aspect-[16/10] w-full"
                      />
                    )}

                    {/* Top-Left Photo Count Badge */}
                    <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F172A] shadow-sm dark:border-[#334155] dark:bg-[#0B1120]/90 dark:text-[#F8FAFC]">
                      <Images className="h-3 w-3 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
                      {projImages.length}{' '}
                      {projImages.length === 1 ? 'photo' : 'photos'}
                    </span>

                    {/* Top-Right Featured Badge */}
                    {proj.featured && (
                      <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-full border border-[#FBBF24]/40 bg-[#0B1120]/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FBBF24] backdrop-blur-xs">
                        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#38BDF8]">
                          {proj.category}
                        </span>
                        {isStarter && (
                          <span className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-[10px] text-[#64748B] dark:bg-[#0B1120] dark:text-[#94A3B8]">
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

                    {visibleStack.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {visibleStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#475569] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraStack > 0 && (
                          <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] text-[#64748B] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#94A3B8]">
                            +{extraStack}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] px-5 py-3.5 dark:border-[#334155]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(proj)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]"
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

                  <div className="flex items-center gap-1">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 font-mono text-xs text-[#059669] hover:underline dark:text-[#34D399]"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${proj.title} GitHub repository`}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 font-mono text-xs text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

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
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#0B1120]"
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
