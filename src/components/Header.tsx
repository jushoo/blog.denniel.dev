export default function Header() {
  return (
    <header class="w-full border-b border-b-slate-300">
      <div class="flex flex-row justify-between h-16 p-4 mx-auto items-center">
        <h1 class="font-bold text-2xl text-slate-600">denniel.dev</h1>
        <nav>
          <ul class="list-none flex gap-4">
            <li>
              <a href="/" class="text-blue-400 hover:underline underline-offset-4">Home</a>
            </li>
            <li>
              <a href="/about" class="text-blue-400 hover:underline underline-offset-4">About</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
