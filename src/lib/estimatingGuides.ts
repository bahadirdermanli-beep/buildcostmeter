import type { MarkdownInstance } from 'astro';

const guides = import.meta.glob<MarkdownInstance<{ description: string }>>(
  '../content/estimating/*.md',
  { eager: true },
);

export const estimatingGuides = Object.fromEntries(
  Object.entries(guides).map(([path, guide]) => [
    path.split('/').pop()!.replace(/\.md$/, ''),
    guide,
  ]),
);
