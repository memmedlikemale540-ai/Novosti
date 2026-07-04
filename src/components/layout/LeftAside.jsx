import React from 'react'

export default function LeftAside() {
  return ( 
     <header className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-1 border-r border-slate-200 px-3 py-3 lg:flex">
      <a href="index.html" className="mb-2 flex items-center px-3 py-2">
      <span className="text-brand inline-flex items-baseline text-2xl font-extrabold tracking-tight">
        Gündəm
        <span className="bg-brand ml-0.5 inline-block size-1.5 rounded-full" />
      </span>
      </a>
      <nav className="flex flex-1 flex-col gap-1 text-xl">
      <a
        href="index.html"
        className="flex items-center gap-4 rounded-full px-4 py-3 font-bold transition-colors hover:bg-slate-100"
      >
        <i data-lucide="home" className="size-6" /> <span>Lent</span>
      </a>
      <a
        href="saved.html"
        className="flex items-center gap-4 rounded-full px-4 py-3 transition-colors hover:bg-slate-100"
      >
        <i data-lucide="bookmark" className="size-6" />
        <span>Saxlanılanlar</span>
      </a>
    </nav>
    <div className="mt-auto flex flex-col gap-2">
      <button className="flex items-center gap-4 rounded-full px-4 py-3 text-base transition-colors hover:bg-slate-100">
        <i data-lucide="moon" className="size-6" /> <span>Tema</span>
      </button>
      <a
        href="login.html"
        className="flex items-center gap-4 rounded-full px-4 py-3 text-base transition-colors hover:bg-slate-100"
      >
        <i data-lucide="log-in" className="size-6" /> <span>Daxil ol</span>
      </a>
      <a
        href="login.html"
        className="bg-brand hover:bg-brand-600 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-base font-semibold text-white transition-colors"
      >
        <i data-lucide="user-plus" className="size-5" />
        <span>Qeydiyyat</span>
      </a>
    </div>
     </header>
    
  );
}
