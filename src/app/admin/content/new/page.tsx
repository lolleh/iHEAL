'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { nextContentId, nowIso, slugify, upsertContent } from '@/lib/admin-data';
import { MODULE_LABEL } from '@/lib/types';

export default function AdminContentNewPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [module, setModule] = useState('CARE_WELLNESS');
  const [category, setCategory] = useState('Menstrual Health');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('## Overview\nWrite the reviewed guidance here.');
  const [status, setStatus] = useState('published');
  const [slugEdited, setSlugEdited] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const timestamp = nowIso();
    upsertContent({
      id: nextContentId(),
      title: title.trim(),
      slug: (slug || slugify(title)).trim(),
      module,
      category: category.trim(),
      excerpt: excerpt.trim(),
      body,
      status,
      author: 'iHEAL health team',
      reviewer: 'iHEAL clinical review team',
      review_date: status === 'published' ? timestamp.slice(0, 10) : null,
      next_review_date: `${Number(timestamp.slice(0, 4)) + 1}${timestamp.slice(4, 10)}`,
      read_minutes: Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200)),
      icon: null,
      tone: null,
      views: 0,
      published_at: timestamp,
      updated_at: timestamp,
    });
    router.push('/admin/content');
  }

  return (
    <div className="mx-auto w-full max-w-[860px] space-y-5">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-brand-700 hover:underline">
        <ArrowLeft size={14} /> Back to content
      </Link>
      <div>
        <h1 className="text-[21px] font-bold tracking-tight text-ink-900">Add New Content</h1>
        <p className="mt-1 text-[11px] text-ink-500">Create reviewed information for the iHEAL app and web experience.</p>
      </div>

      <form onSubmit={onSubmit} className="admin-card space-y-4 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Title</span>
            <input className="admin-input h-10" value={title} onChange={(event) => {
              setTitle(event.target.value);
              if (!slugEdited) setSlug(slugify(event.target.value));
            }} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold text-ink-600">Slug</span>
            <input className="admin-input h-10" value={slug} onChange={(event) => {
              setSlugEdited(true);
              setSlug(slugify(event.target.value));
            }} required />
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
          <button type="submit" className="btn btn-primary h-10 text-[10.5px]">Save Content</button>
          <Link href="/admin/content" className="btn btn-ghost h-10 text-center text-[10.5px]">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
