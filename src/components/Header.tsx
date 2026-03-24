export default function Header() {
  return (
    <header class="w-full border-b border-b-slate-300">
      <div class="flex flex-row justify-between h-16 mx-auto items-center">
        <a href="/" class="font-bold text-2xl text-slate-600 hover:text-slate-800">denniel.dev</a>
        <nav>
          <ul class="list-none flex gap-4">
            <li>
              <a href="/" class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600">Home</a>
            </li>
            <li>
              <a href="/posts" class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600">Posts</a>
            </li>
            <li>
              <a href="/about" class="text-slate-600 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600">About</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
