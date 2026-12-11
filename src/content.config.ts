import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const link = z.string().url().refine(value => /^https?:\/\//i.test(value), 'Use an HTTP(S) URL');
const links = z.array(z.object({ label: z.string(), url: link })).default([]);
const loader = (name: string) => glob({ base: './src/content/' + name, pattern: '**/[^_]*.{md,mdx}' });
const shared = { title: z.string(), summary: z.string(), example: z.boolean().default(false) };
const projects = defineCollection({
  loader: loader('projects'),
  schema: ({ image }) => z.object({ ...shared, theme: z.string(), cover: image(), alt: z.string(), featured: z.boolean().default(false), order: z.number().default(100), publications: z.array(reference('publications')).default([]) })
});
const blog = defineCollection({
  loader: loader('blog'),
  schema: ({ image }) => z.object({ ...shared, date: z.coerce.date(), authors: z.array(z.string()).min(1), category: z.string(), tags: z.array(z.string()).default([]), cover: image(), alt: z.string(), featured: z.boolean().default(false), paperUrl: link.optional(), codeUrl: link.optional() })
});
const publications = defineCollection({
  loader: loader('publications'),
  schema: z.object({ ...shared, authors: z.array(z.string()).min(1), venue: z.string(), year: z.number().int(), status: z.enum(['Preprint','Published']), selected: z.boolean().default(false), links })
});
const people = defineCollection({
  loader: loader('people'),
  schema: ({ image }) => z.object({ name: z.string(), role: z.enum(['Faculty','Students','Alumni']), interests: z.array(z.string()), photo: image().optional(), alt: z.string().optional(), links, example: z.boolean().default(false) })
});
export const collections = { projects, blog, publications, people };
