import english from '../data/site.json';
import chinese from '../data/zh.json';

export type Language = 'en' | 'zh';
export const languageOf = (id: string): Language => id.startsWith('zh/') ? 'zh' : 'en';
export const slugOf = (id: string) => id.replace(/^zh\//, '');
export const langTag = { en: 'en', zh: 'zh-CN' } as const;
export const assetHref = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
const pageHref = (language: Language, path = '') => assetHref((language === 'zh' ? 'zh/' : '') + path);

export function locale(url: URL) {
  const relative = url.pathname.slice(assetHref().length);
  const language = languageOf(relative);
  const other = language === 'en' ? 'zh' : 'en';
  const t = (en: string, zh: string) => language === 'zh' ? zh : en;
  const navLabels: Record<string,string> = chinese.navLabels;
  const resourceLabels: Record<string,string> = chinese.resourceLabels;
  const site = language === 'en' ? english : {
    ...english, ...chinese,
    nav: english.nav.map(([label, path]) => [navLabels[path] ?? label, path]),
    resources: english.resources.map(r => ({...r, label: resourceLabels[r.label] ?? r.label}))
  };
  return {
    language, other, site, t, alternate: pageHref(other, slugOf(relative)),
    href: (path = '') => pageHref(language, path),
    dateLabel: (date: Date) => new Intl.DateTimeFormat(langTag[language], {
      year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
    }).format(date),
    roleLabel: (role: 'Faculty' | 'Students' | 'Alumni') => t(role, { Faculty: '教师', Students: '学生', Alumni: '往届成员' }[role]),
    statusLabel: (status: 'Published' | 'Preprint') => t(status, status === 'Published' ? '已发表' : '预印本')
  };
}
