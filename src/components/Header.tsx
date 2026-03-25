import { useTheme } from "./ThemeProvider";

export default function Header() {
  const { toggle, isDark } = useTheme();

  return (
    <header class="w-full border-b border-b-slate-300 dark:border-b-slate-700">
      <div class="flex flex-row justify-between h-16 mx-auto items-center">
        <a href="/" class="font-bold text-2xl text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-slate-100">denniel.dev</a>
        <nav>
          <ul class="list-none flex gap-4 items-center">
            <li>
              <a href="/" class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400">Home</a>
            </li>
            <li>
              <a href="/posts" class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400">Posts</a>
            </li>
            <li>
              <a href="/about" class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600 dark:text-slate-400 dark:hover:text-slate-200 dark:decoration-slate-600 dark:hover:decoration-slate-400">About</a>
            </li>
            <li>
              <button
                onClick={toggle}
                class="p-2 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
                aria-label={isDark() ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark() ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="5"/>
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
