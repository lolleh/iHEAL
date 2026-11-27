'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getContentById, upsertContent } from '@/lib/admin-data';
import { MODULE_LABEL } from '@/lib/types';
import type { ContentRow } from '@/lib/types';

export default function AdminContentEditPage() {
  const router = useRouter();
  const [original, setOriginal] = useState<ContentRow | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [module, setModule] = useState('CARE_WELLNESS');
  const [category, setCategory] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('published');

  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get('id'));
    const row = Number.isFinite(id) ? getContentById(id) : null;
    if (row) {
      setOriginal(row);
      setTitle(row.title);
      setSlug(row.slug);
      setModule(row.module);
      setCategory(row.category);
      setExcerpt(row.excerpt);
      setBody(row.body);
      setStatus(row.status);
    }
    setLoaded(true);
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!original) return;
    upsertContent({
      ...original,
      title: title.trim(),
      slug: slug.trim(),
      module,
      category: category.trim(),
      excerpt: excerpt.trim(),
      body,
      status,
      updated_at: new Date().toISOString(),
    });
    router.push('/admin/content');
  }

  if (!loaded) return null;
  if (!original) return <div className="admin-card p-8 text-center text-[11px] text-ink-500">Content not found.</div>;

  return (
    <div className="mx-auto w-full max-w-[860px] space-y-5">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-brand-700 hover:underline">
        <ArrowLeft size={14} /> Back to content
      </Link>
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Edit Content</h1>
        <p className="mt-1 text-[11px] text-ink-500">Changes are saved to this device for the admin preview.</p>
      </div>

      <form onSubmit={onSubmit} className="admin-card space-y-4 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Title</span>
            <input className="admin-input h-10" value={title} onChange={(event) => setTitle(event.target.value)} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Slug</span>
            <input className="admin-input h-10" value={slug} onChange={(event) => setSlug(event.target.value)} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Module</span>
            <select className="admin-input h-10" value={module} onChange={(event) => setModule(event.target.value)}>
              {Object.entries(MODULE_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Category</span>
            <input className="admin-input h-10" value={category} onChange={(event) => setCategory(event.target.value)} required />
          </label>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Summary</span>
          <input className="admin-input h-10" value={excerpt} onChange={(event) => setExcerpt(event.target.value)} required />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Body (Markdown supported)</span>
          <textarea className="admin-input min-h-[220px] resize-y font-mono" value={body} onChange={(event) => setBody(event.target.value)} required />
        </label>
        <label className="block sm:max-w-[240px]">
          <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Status</span>
          <select className="admin-input h-10" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="submit" className="btn btn-primary h-10 text-[10.5px]">Save changes</button>
          <Link href="/admin/content" className="btn btn-ghost h-10 text-center text-[10.5px]">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
