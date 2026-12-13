import { useState } from 'react';
import { Edit3, ExternalLink, Loader2, Plus, Star, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { STARTER_GIGS } from '../../data/gigs';
import { deleteCollectionItem, saveCmsItem, saveCollectionItem } from '../../lib/firebase';
import { getPrimaryImage } from '../../lib/media';
import ImageUploader from '../ImageUploader';
import MediaPreview from '../MediaPreview';
import {
  AdminFormModal,
  AdminInput,
  AdminTextarea,
  ConfirmDeleteModal,
} from './AdminFormPrimitives';
import { parseCommaList, parseLineList } from './adminUtils';

const EMPTY_GIG = {
  title: '',
  platform: 'Fiverr',
  category: 'Mobile Apps',
  description: '',
  startingPrice: '$25',
  deliveryTime: '3 Days',
  fiverrUrl: 'https://www.fiverr.com/',
  imageUrl: '',
  tagsText: '',
  deliverablesText: '',
  featured: true,
  active: true,
};

export default function AdminGigsTab({ gigs, hasRemoteGigs }) {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_GIG);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_GIG);
    setModalOpen(true);
  };

  const openEdit = (gig) => {
    setEditingId(gig.id);
    setForm({
      title: gig.title || '',
      platform: gig.platform || 'Fiverr',
      category: gig.category || 'Mobile Apps',
      description: gig.description || '',
      startingPrice: gig.startingPrice || '$25',
      deliveryTime: gig.deliveryTime || '3 Days',
      fiverrUrl: gig.fiverrUrl || '',
      imageUrl: getPrimaryImage(gig),
      tagsText: (gig.tags || []).join(', '),
      deliverablesText: (gig.deliverables || []).join('\n'),
      featured: Boolean(gig.featured),
      active: gig.active !== false,
    });
    setModalOpen(true);
  };

  const handleQuickToggle = async (gig, field) => {
    if (String(gig.id).startsWith('starter-')) {
      showToast('Seed starter data first to toggle starter items.', 'info');
      return;
    }
    const nextVal = field === 'active' ? gig.active === false : !gig.featured;
    const res = await saveCollectionItem('gigs', { [field]: nextVal }, gig.id);
    if (!res.ok) {
      showToast(res.error || 'Failed to update gig.', 'error');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      showToast('Gig title and description are required.', 'error');
      return;
    }

    const payload = {
      title: form.title.trim(),
      platform: form.platform.trim() || 'Fiverr',
      category: form.category.trim() || 'Mobile Apps',
      description: form.description.trim(),
      startingPrice: form.startingPrice.trim() || '$25',
      deliveryTime: form.deliveryTime.trim() || '3 Days',
      fiverrUrl: form.fiverrUrl.trim(),
      imageUrl: form.imageUrl.trim(),
      tags: parseCommaList(form.tagsText),
      deliverables: parseLineList(form.deliverablesText),
      featured: Boolean(form.featured),
      active: Boolean(form.active),
    };

    setSaving(true);
    const res = await saveCmsItem({
      collectionName: 'gigs',
      payload,
      editingId,
      hasRemoteItems: hasRemoteGigs,
      starterItems: STARTER_GIGS,
    });
    setSaving(false);

    if (res.ok) {
      setModalOpen(false);
      showToast(editingId ? 'Gig updated!' : 'Fiverr gig added!', 'success');
    } else {
      showToast(res.error || 'Failed to save gig.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteCollectionItem('gigs', deleteTarget.id);
    setDeleting(false);
    if (res.ok) {
      setDeleteTarget(null);
      showToast('Gig deleted.', 'info');
    } else {
      showToast(res.error || 'Failed to delete gig.', 'error');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Fiverr Gigs &amp; Works Manager ({gigs.length})
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
            {hasRemoteGigs
              ? 'Synced live with Cloud Firestore `gigs`.'
              : 'Showing starter fallback gigs. Add a gig or click Seed Starter Data.'}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Fiverr Gig</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {gigs.map((gig) => {
          const isStarter = String(gig.id).startsWith('starter-');
          const isActive = gig.active !== false;
          const gigCover = getPrimaryImage(gig);

          return (
            <article
              key={gig.id || gig.title}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div>
                <MediaPreview
                  src={gigCover}
                  alt={gig.title}
                  fit="cover"
                  emptyLabel="No gig cover uploaded"
                  className="h-44 w-full border-b border-[#E2E8F0] dark:border-[#334155]"
                />

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#38BDF8]">
                        {gig.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickToggle(gig, 'active')}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isActive
                            ? 'bg-[#059669]/10 text-[#059669] dark:text-[#34D399]'
                            : 'bg-[#F1F5F9] text-[#64748B] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                        }`}
                      >
                        {isActive ? 'Active' : 'Paused'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickToggle(gig, 'featured')}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          gig.featured
                            ? 'bg-amber-500/10 text-[#D97706] dark:text-[#FBBF24]'
                            : 'bg-[#F1F5F9] text-[#64748B] dark:bg-[#0B1120] dark:text-[#94A3B8]'
                        }`}
                      >
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {gig.featured ? 'Featured' : 'Standard'}
                      </button>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {gig.startingPrice} • {gig.deliveryTime}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {gig.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#475569] dark:text-[#CBD5E1]">
                    {gig.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] px-5 py-3.5 dark:border-[#334155]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(gig)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  {!isStarter && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(gig)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>

                {gig.fiverrUrl && (
                  <a
                    href={gig.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-[#2563EB] hover:underline dark:text-[#38BDF8]"
                  >
                    <span>Fiverr Link</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <AdminFormModal
        open={modalOpen}
        title={editingId ? 'Edit Fiverr Gig' : 'Add New Fiverr Gig'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <AdminInput
            id="gig-title"
            name="title"
            label="Gig Title"
            required
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <AdminInput
              id="gig-category"
              name="category"
              label="Category"
              placeholder="Mobile Apps"
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value }))
              }
            />
            <AdminInput
              id="gig-price"
              name="startingPrice"
              label="Starting Price"
              placeholder="$25"
              value={form.startingPrice}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, startingPrice: e.target.value }))
              }
            />
            <AdminInput
              id="gig-delivery"
              name="deliveryTime"
              label="Delivery Time"
              placeholder="3 Days"
              value={form.deliveryTime}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, deliveryTime: e.target.value }))
              }
            />
          </div>

          <AdminTextarea
            id="gig-desc"
            name="description"
            label="Description"
            required
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
          />

          <AdminInput
            id="gig-url"
            name="fiverrUrl"
            type="url"
            label="Fiverr Gig Link URL"
            value={form.fiverrUrl}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, fiverrUrl: e.target.value }))
            }
          />

          <AdminInput
            id="gig-tags"
            name="tagsText"
            label="Tags (comma-separated)"
            placeholder="Flutter, Firebase, BLoC"
            value={form.tagsText}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, tagsText: e.target.value }))
            }
          />

          <AdminTextarea
            id="gig-deliverables"
            name="deliverablesText"
            label="What's Included (one item per line)"
            rows={3}
            value={form.deliverablesText}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, deliverablesText: e.target.value }))
            }
          />

          <ImageUploader
            label="Gig Cover Image"
            value={form.imageUrl}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
          />

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, active: e.target.checked }))
                }
                className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
              />
              <span>Active Gig</span>
            </label>

            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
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
          </div>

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
              <span>{editingId ? 'Save Gig' : 'Create Gig'}</span>
            </button>
          </div>
        </form>
      </AdminFormModal>

      <ConfirmDeleteModal
        target={deleteTarget}
        title="Delete Fiverr Gig?"
        description={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.title}"?`
            : ''
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
