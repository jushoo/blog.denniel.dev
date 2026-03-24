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
      <h2 class="text-2xl font-bold mb-6">Recent posts:</h2>
      <div class="space-y-6">
        {sortedPosts.length > 0 ? (
          sortedPosts.map((post) => (
            <article class="border-b border-gray-200 pb-6 last:border-0">
              <a href={post.path} class="block hover:opacity-80 transition-opacity">
                <h3 class="text-xl font-semibold text-blue-600 hover:text-blue-800 mb-2">
                  {post.title}
                </h3>
              </a>
              <time class="text-sm text-gray-500 mb-2 block">
                {formatDate(post.date)}
              </time>
              <p class="text-gray-700 leading-relaxed">{post.excerpt}</p>
            </article>
          ))
        ) : (
          <p class="text-gray-500">No posts yet. Check back soon!</p>
        )}
      </div>
      <div class="mt-8">
        <a
          href="/posts"
          class="inline-block text-blue-600 hover:text-blue-800 font-medium hover:underline"
        >
          View all posts →
        </a>
      </div>
    </div>
  );
}
