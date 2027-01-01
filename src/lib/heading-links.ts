import { satteriHeadingIdsPlugin, type satteri } from '@astrojs/markdown-satteri';

type HastPlugins = NonNullable<NonNullable<Parameters<typeof satteri>[0]>['hastPlugins']>;

const hasLink = (node: any): boolean =>
  node.tagName === 'a' || (node.children ?? []).some(hasLink);

/** Rende ogni titolo degli articoli un link alla propria sezione. */
export const headingLinks: HastPlugins = [
  // Assegna prima gli id, che Astro altrimenti aggiunge solo alla fine.
  satteriHeadingIdsPlugin(),
  {
    name: 'heading-links',
    element: {
      filter: ['h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        const id = node.properties?.id;
        if (typeof id !== 'string' || hasLink(node)) return;
        ctx.setField(node, 'children', [
          { type: 'element', tagName: 'a', properties: { href: `#${id}`, className: ['anchor'] }, children: [...node.children] },
        ]);
      },
    },
  },
];
