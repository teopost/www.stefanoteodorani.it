import { getPosts, postUrl } from '../lib/posts';

/** Indice della ricerca: testo degli articoli senza la sintassi Markdown. */
export async function GET() {
  const posts = (await getPosts()).map((post) => ({
    url: postUrl(post),
    head: [post.data.title, ...post.data.tags, ...post.data.categories].join(' '),
    text: (post.body ?? '')
      .replace(/^\s*```.*$/gm, '')
      .replace(/<\/?(aside|script|br)[^>]*>/g, '')
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|`+|^#+ /gm, '')
      .replace(/\\</g, '<')
      .replace(/\s+/g, ' ')
      .trim(),
  }));
  return Response.json(posts);
}
