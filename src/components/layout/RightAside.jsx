import React from 'react'

export default function RightAside() {
  return (
  <>

    <aside className="sticky top-0 hidden h-dvh w-80 shrink-0 space-y-4 px-5 py-5 xl:block">
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <h2 className="text-base font-bold">Mövzular</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <a
          href="#"
          className="bg-brand rounded-full px-3 py-1 text-sm font-medium text-white"
        >
          #Hamısı
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #Süni İntellekt
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #Texnologiya
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #İdman
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #İqtisadiyyat
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #Siyasət
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #Elm
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #Sağlamlıq
        </a>
        <a
          href="#"
          className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200"
        >
          #Dünya
        </a>
      </div>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <h2 className="text-base font-bold">Niyə Gündəm?</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Dünya mediasını Azərbaycan dilinə keyfiyyətli tərcümə ilə oxu — söz-söz
        yox, təbii dildə. Google News və Feedly bunu etmir.
      </p>
    </div>
    </aside>
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-slate-200 bg-white/95 px-2 py-1.5 backdrop-blur lg:hidden">
    <a href="index.html" className="text-brand rounded-full p-2">
      <i data-lucide="home" className="size-6" />
    </a>
    <a href="saved.html" className="rounded-full p-2">
      <i data-lucide="bookmark" className="size-6" />
    </a>
    <button className="rounded-full p-2">
      <i data-lucide="moon" className="size-6" />
    </button>
    <a href="login.html" className="rounded-full p-2">
      <i data-lucide="log-in" className="size-6" />
    </a>
    <a href="login.html" className="text-brand rounded-full p-2">
      <i data-lucide="user-plus" className="size-6" />
    </a>
    </nav>
   </>
  );
}
