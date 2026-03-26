import { formatDate, getPosts } from '../../lib/utils';

export default function PostsIndexPage() {
  const sortedPosts = getPosts();

  return (
    <div class="w-full mx-auto">
      <h1 class="text-3xl font-bold mb-8 dark:text-slate-200">All Posts</h1>
      <div class="grid gap-6">
        {sortedPosts.length > 0 ? (
          sortedPosts.map((post) => (
            <article class="bg-white dark:bg-slate-800 rounded-lg border-2 border-gray-300 dark:border-slate-600 p-6 hover:border-gray-400 dark:hover:border-slate-500 transition-colors">
              <a href={post.path} class="block hover:opacity-80 transition-opacity">
                <h2 class="text-2xl font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400 mb-2">
                  {post.title}
                </h2>
              </a>
              <time class="text-sm text-gray-500 dark:text-slate-400 mb-3 block">
                {formatDate(post.date)}
              </time>
              <p class="text-gray-700 dark:text-slate-300 leading-relaxed">{post.excerpt}</p>
              <a
                href={post.path}
                class="inline-block mt-4 text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400 font-medium text-sm"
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
