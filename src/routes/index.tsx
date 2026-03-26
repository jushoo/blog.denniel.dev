import { formatDate, getPosts } from "../lib/utils";

export default function IndexPage() {
  const sortedPosts = getPosts().slice(0, 5);

  return (
    <div class="w-full mx-auto">
      <h2 class="text-2xl font-bold mb-6 dark:text-slate-200">Recent posts:</h2>
      <div class="space-y-2">
        {sortedPosts.length > 0 ? (
          sortedPosts.map((post) => (
            <a
              href={post.path}
              class="flex items-center justify-between py-2 border-b border-gray-200 dark:border-slate-200 last:border-0 hover:bg-gray-50 dark:hover:bg-slate-800 px-2 -mx-2 rounded transition-colors"
            >
              <span class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400 font-medium truncate mr-4">
                {post.title}
              </span>
              <time class="text-sm text-gray-500 dark:text-slate-400 shrink-0">
                {formatDate(post.date)}
              </time>
            </a>
          ))
        ) : (
          <p class="text-gray-500 dark:text-slate-400">
            No posts yet. Check back soon!
          </p>
        )}
      </div>
      <div class="mt-8">
        <a
          href="/posts"
          class="inline-block text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400 font-medium"
        >
          View all posts →
        </a>
      </div>
    </div>
  );
}
