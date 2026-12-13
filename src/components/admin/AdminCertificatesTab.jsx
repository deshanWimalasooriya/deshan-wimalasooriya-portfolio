import { useState } from 'react';
import { Edit3, ExternalLink, Loader2, Plus, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { STARTER_CERTIFICATES } from '../../data/certificates';
import { deleteCollectionItem, saveCmsItem } from '../../lib/firebase';
import { getPrimaryImage } from '../../lib/media';
import ImageUploader from '../ImageUploader';
import MediaPreview from '../MediaPreview';
import {
  AdminFormModal,
  AdminInput,
  ConfirmDeleteModal,
} from './AdminFormPrimitives';
import { parseCommaList } from './adminUtils';

const EMPTY_CERT = {
  title: '',
  issuer: '',
  issueDate: '',
  credentialId: '',
  credentialUrl: '',
  category: 'DevOps & Cloud',
  skillsText: '',
  imageUrl: '',
};

export default function AdminCertificatesTab({
  certificates,
  hasRemoteCertificates,
}) {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_CERT);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_CERT);
    setModalOpen(true);
  };

  const openEdit = (cert) => {
    setEditingId(cert.id);
    setForm({
      title: cert.title || '',
      issuer: cert.issuer || '',
      issueDate: cert.issueDate || '',
      credentialId: cert.credentialId || '',
      credentialUrl: cert.credentialUrl || '',
      category: cert.category || 'DevOps & Cloud',
      skillsText: (cert.skills || []).join(', '),
      imageUrl: getPrimaryImage(cert),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.issuer.trim()) {
      showToast('Certificate title and issuer are required.', 'error');
      return;
    }

    const payload = {
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      issueDate: form.issueDate.trim(),
      credentialId: form.credentialId.trim(),
      credentialUrl: form.credentialUrl.trim(),
      category: form.category.trim() || 'DevOps & Cloud',
      skills: parseCommaList(form.skillsText),
      imageUrl: form.imageUrl.trim(),
    };

    setSaving(true);
    const res = await saveCmsItem({
      collectionName: 'certificates',
      payload,
      editingId,
      hasRemoteItems: hasRemoteCertificates,
      starterItems: STARTER_CERTIFICATES,
    });
    setSaving(false);

    if (res.ok) {
      setModalOpen(false);
      showToast(
        editingId ? 'Certificate updated!' : 'Certificate added!',
        'success'
      );
    } else {
      showToast(res.error || 'Failed to save certificate.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await deleteCollectionItem('certificates', deleteTarget.id);
    setDeleting(false);
    if (res.ok) {
      setDeleteTarget(null);
      showToast('Certificate deleted.', 'info');
    } else {
      showToast(res.error || 'Failed to delete certificate.', 'error');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Certificates Manager ({certificates.length})
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
            {hasRemoteCertificates
              ? 'Synced live with Cloud Firestore `certificates`.'
              : 'Showing starter fallback certificates. Add one or click Seed Starter Data.'}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0B1120]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Certificate</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => {
          const isStarter = String(cert.id).startsWith('starter-');
          const certImage = getPrimaryImage(cert);

          return (
            <article
              key={cert.id || cert.title}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div>
                <MediaPreview
                  src={certImage}
                  alt={cert.title}
                  fit="contain"
                  emptyLabel="No certificate image"
                  className="h-40 w-full border-b border-[#E2E8F0] dark:border-[#334155]"
                />

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#D97706] dark:text-[#FBBF24]">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {cert.issueDate}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {cert.title}
                  </h3>
                  {cert.credentialId && (
                    <p className="mt-1 font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] px-5 py-3.5 dark:border-[#334155]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(cert)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] dark:border-[#334155] dark:bg-[#0B1120] dark:text-[#F8FAFC]"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  {!isStarter && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(cert)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-500/35 dark:bg-red-950/30 dark:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Verify credential"
                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-[#2563EB] hover:underline dark:text-[#38BDF8]"
                  >
                    <span>Verify</span>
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
        title={editingId ? 'Edit Certificate' : 'Add Certificate'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <AdminInput
            id="cert-title"
            name="title"
            label="Certificate Title"
            required
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminInput
              id="cert-issuer"
              name="issuer"
              label="Issuer"
              required
              placeholder="IBM / Coursera"
              value={form.issuer}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, issuer: e.target.value }))
              }
            />
            <AdminInput
              id="cert-date"
              name="issueDate"
              label="Issue Date"
              placeholder="Dec 2026"
              value={form.issueDate}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, issueDate: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminInput
              id="cert-id"
              name="credentialId"
              label="Credential ID"
              value={form.credentialId}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, credentialId: e.target.value }))
              }
            />
            <AdminInput
              id="cert-url"
              name="credentialUrl"
              type="url"
              label="Verification URL"
              value={form.credentialUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, credentialUrl: e.target.value }))
              }
            />
          </div>

          <AdminInput
            id="cert-skills"
            name="skillsText"
            label="Skills Tags (comma-separated)"
            placeholder="OpenShift, Tekton, CI/CD"
            value={form.skillsText}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, skillsText: e.target.value }))
            }
          />

          <ImageUploader
            label="Certificate Photo"
            value={form.imageUrl}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
          />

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
              <span>{editingId ? 'Save Certificate' : 'Add Certificate'}</span>
            </button>
          </div>
        </form>
      </AdminFormModal>

      <ConfirmDeleteModal
        target={deleteTarget}
        title="Delete Certificate?"
        description={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.title}"?`
            : ''
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
