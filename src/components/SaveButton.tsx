'use client';

import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';

export function SaveButton({ contentId }: { contentId: number }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem('iheal_saved') ?? '[]') as number[];
      setSaved(list.includes(contentId));
    } catch {
      setSaved(false);
    }
  }, [contentId]);

  function toggle() {
    try {
      const list = JSON.parse(localStorage.getItem('iheal_saved') ?? '[]') as number[];
      const next = list.includes(contentId) ? list.filter((id) => id !== contentId) : [...list, contentId];
      localStorage.setItem('iheal_saved', JSON.stringify(next));
      setSaved(next.includes(contentId));
    } catch {
      /* Local storage may be unavailable in private modes. */
    }
  }

  return (
    <button type="button" className="icon-btn" aria-label={saved ? 'Remove from saved' : 'Save article'} aria-pressed={saved} onClick={toggle}>
      <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
