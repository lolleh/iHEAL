import type { ContentRow, ProviderRow } from '@/lib/types';
import { getContent, getProviders } from '@/lib/data';

const CONTENT_KEY = 'iheal_admin_content';
const PROVIDER_KEY = 'iheal_admin_providers';

function readStore<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    const value = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? (value as T[]) : [];
  } catch {
    return [];
  }
}

function writeStore<T>(key: string, rows: T[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(rows));
}

export function getCustomContent(): ContentRow[] {
  return readStore<ContentRow>(CONTENT_KEY);
}

export function getCustomProviders(): ProviderRow[] {
  return readStore<ProviderRow>(PROVIDER_KEY);
}

export function getAllContent(): ContentRow[] {
  const base = getContent();
  const custom = getCustomContent();
  const merged = new Map<number, ContentRow>();
  for (const row of base) merged.set(row.id, row);
  for (const row of custom) merged.set(row.id, row);
  return [...merged.values()].sort((a, b) => b.id - a.id);
}

export function getAllProviders(): ProviderRow[] {
  const base = getProviders();
  const custom = getCustomProviders();
  const merged = new Map<number, ProviderRow>();
  for (const row of base) merged.set(row.id, row);
  for (const row of custom) merged.set(row.id, row);
  return [...merged.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function getContentById(id: number): ContentRow | null {
  return getAllContent().find((row) => row.id === id) ?? null;
}

export function getProviderById(id: number): ProviderRow | null {
  return getAllProviders().find((row) => row.id === id) ?? null;
}

export function upsertContent(row: ContentRow) {
  const custom = getCustomContent();
  const index = custom.findIndex((item) => item.id === row.id);
  if (index >= 0) custom[index] = row;
  else custom.push(row);
  writeStore(CONTENT_KEY, custom);
}

export function upsertProvider(row: ProviderRow) {
  const custom = getCustomProviders();
  const index = custom.findIndex((item) => item.id === row.id);
  if (index >= 0) custom[index] = row;
  else custom.push(row);
  writeStore(PROVIDER_KEY, custom);
}

export function nextContentId(): number {
  return Math.max(1000, ...getAllContent().map((row) => row.id)) + 1;
}

export function nextProviderId(): number {
  return Math.max(1000, ...getAllProviders().map((row) => row.id)) + 1;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

export function nowIso(): string {
  return new Date().toISOString();
}
