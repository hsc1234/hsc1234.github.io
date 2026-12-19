import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function formatDate(date: Date): string {
  return dateFormat.format(date).replaceAll('/', '-');
}

export function postPath(post: Post): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(post.data.date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value;
  return `/${value('year')}/${value('month')}/${value('day')}/${post.id}/`;
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, 'zh-CN'));
}
