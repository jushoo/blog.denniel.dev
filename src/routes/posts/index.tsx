interface PostMeta {
  title: string;
  date: string;
  excerpt: string;
}

interface PostModule {
  meta: PostMeta;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function PostsIndexPage() {
  const posts = import.meta.glob<PostModule>('/src/routes/posts/*.mdx', {
    eager: true,
  });

  const sortedPosts = Object.entries(posts)
    .map(([path, module]) => {
      const slug = path.replace('/src/routes/posts/', '').replace('.mdx', '');
      return {
        ...module.meta,
        slug,
        path: `/posts/${slug}`,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div class="w-full mx-auto">
      <h1 class="text-3xl font-bold mb-8 dark:text-slate-200">All Posts</h1>
      <div class="grid gap-6">
        {sortedPosts.length > 0 ? (
          sortedPosts.map((post) => (
            <article class="bg-white dark:bg-slate-800 rounded-lg border-2 border-gray-300 dark:border-slate-600 p-6 hover:border-gray-400 dark:hover:border-slate-500 transition-colors">
              <a href={post.path} class="block hover:opacity-80 transition-opacity">
                <h2 class="text-2xl font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-2">
                  {post.title}
                </h2>
              </a>
              <time class="text-sm text-gray-500 dark:text-slate-400 mb-3 block">
                {formatDate(post.date)}
              </time>
              <p class="text-gray-700 dark:text-slate-300 leading-relaxed">{post.excerpt}</p>
              <a
                href={post.path}
                class="inline-block mt-4 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm hover:underline"
              >
                Read more →
              </a>
            </article>
          ))
        ) : (
          <p class="text-gray-500 dark:text-slate-400">No posts yet. Check back soon!</p>
        )}
      </div>
    </div>
  );
}
