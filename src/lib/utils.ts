interface PostMeta {
  title: string;
  date: string;
  excerpt: string;
}

interface PostModule {
  meta: PostMeta;
}

export interface Post {
  title: string;
  date: string;
  excerpt: string;
  slug: string;
  path: string;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getPosts(): Post[] {
  const posts = import.meta.glob<PostModule>('/src/routes/posts/*.mdx', {
    eager: true,
  });

  return Object.entries(posts)
    .map(([path, module]) => {
      const slug = path.replace('/src/routes/posts/', '').replace('.mdx', '');
      return {
        ...module.meta,
        slug,
        path: `/posts/${slug}`,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
