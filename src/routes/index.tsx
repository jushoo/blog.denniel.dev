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

export default function IndexPage() {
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
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div class="w-full mx-auto">
      <h2 class="text-2xl font-bold mb-6 dark:text-slate-200">Recent posts:</h2>
      <div class="space-y-2">
        {sortedPosts.length > 0 ? (
          sortedPosts.map((post) => (
            <a href={post.path} class="flex items-center justify-between py-2 border-b border-gray-200 dark:border-slate-700 last:border-0 hover:bg-gray-50 dark:hover:bg-slate-800 px-2 -mx-2 rounded transition-colors">
              <span class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium truncate mr-4">
                {post.title}
              </span>
              <time class="text-sm text-gray-500 dark:text-slate-400 shrink-0">
                {formatDate(post.date)}
              </time>
            </a>
          ))
        ) : (
          <p class="text-gray-500 dark:text-slate-400">No posts yet. Check back soon!</p>
        )}
      </div>
      <div class="mt-8">
        <a
          href="/posts"
          class="inline-block text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium hover:underline"
        >
          View all posts →
        </a>
      </div>
    </div>
  );
}
