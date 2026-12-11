import { getCollection } from 'astro:content';
import { languageOf, type Language } from './locale';

export async function posts(language: Language) {
  const entries = await getCollection('blog', entry => languageOf(entry.id) === language);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function projects(language: Language) {
  const entries = await getCollection('projects', entry => languageOf(entry.id) === language);
  return entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export async function papers(language: Language) {
  const entries = await getCollection('publications', entry => languageOf(entry.id) === language);
  return entries.sort((a, b) => b.data.year - a.data.year || a.id.localeCompare(b.id));
}
