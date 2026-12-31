import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site';

/** Articoli dal più recente. Le bozze si vedono solo in sviluppo. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Indirizzo dell'articolo: /anno/mese/giorno/nome/, come nel vecchio blog Hugo. */
export function postUrl({ id, data }: CollectionEntry<'blog'>) {
  return `/${data.date.toISOString().slice(0, 10).replaceAll('-', '/')}/${id}/`;
}

/** Raggruppamenti degli articoli: la chiave è sia il campo sia l'indirizzo. */
export const TAXONOMIES = { tags: 'Tag', categories: 'Categorie' } as const;
export type Taxonomy = keyof typeof TAXONOMIES;

export function tagSlug(tag: string) {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Archivio: gli articoli precedenti a questa data (uscita di ChatGPT) stanno in /pre-ai/. */
export const ARCHIVE = { slug: 'pre-ai', title: 'Pre AI', before: new Date('2022-11-30') };
type Post = CollectionEntry<'blog'>;
export const isArchived = (post: Post) => post.data.date < ARCHIVE.before;

export function archiveSummary(posts: Post[]) {
  const years = posts.map((p) => p.data.date.getUTCFullYear());
  return `Articoli scritti tra il ${Math.min(...years)} e il ${Math.max(...years)}, prima dell'arrivo dell'AI generativa.`;
}

/** Dimensione del testo in byte. */
export const postSize = (post: Post) => new TextEncoder().encode(post.body ?? '').length;

/** La ricerca fa parte dei temi terminale e bash; in sviluppo c'è sempre, per il selettore dei temi. */
export const hasSearch = import.meta.env.DEV || ['terminale', 'bash'].includes(SITE.theme);
