import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  MessagesSquare, Bookmark, Cloud, Search, Wand2, Settings, SunMoon, SquarePen,
  Ghost, History, Info, Paperclip, ArrowUp, FileText, Download, Forward,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suhbat — Liquid Glass Messenger" },
      { name: "description", content: "iPhone uslubidagi liquid glass dizaynli zamonaviy messenjer." },
      { property: "og:title", content: "Suhbat — Liquid Glass Messenger" },
      { property: "og:description", content: "iPhone uslubidagi liquid glass dizaynli messenjer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const chats = [
  { n: "📚 Kitob klubi", i: "📚K", m: "Yangi kitob ro'yxati tuzildi", t: "19:58", c: "from-rose-400 to-pink-600", u: 2 },
  { n: "Aziz aka", i: "AA", m: "Hujjatni yubordim, rahmat", t: "19:33", c: "from-orange-400 to-red-500" },
  { n: "Python Uzbekistan", i: "PU", m: "Meetup haqida e'lon", t: "18:03", c: "from-emerald-400 to-green-600", u: 5 },
  { n: "Dilshod", i: "D", m: "Assalomu alaykum!", t: "16:03", c: "from-lime-400 to-emerald-600" },
  { n: "Oila 👨‍👩‍👧", i: "O", m: "Kechki ovqat tayyor", t: "12:03", c: "from-amber-300 to-orange-500" },
  { n: "AI va TeXnologiya", i: "AV", m: "Yangi model chiqdi", t: "20:03", c: "from-sky-400 to-indigo-600" },
];

function Avatar({ c, i, size = "h-12 w-12" }: { c: string; i: string; size?: string }) {
  return (
    <div className={`${size} shrink-0 rounded-full bg-gradient-to-br ${c} grid place-items-center text-sm font-semibold text-ink ring-1 ring-white/30 shadow-lg`}>
      {i}
    </div>
  );
}

function Index() {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState("Bulut");
  const cur = chats[active]!;
  return (
    <div className="relative h-screen overflow-hidden scene font-sans text-ink">
      <div className="pointer-events-none absolute inset-0 animate-drift scene opacity-60 blur-3xl" />
      <div className="relative flex h-full gap-3 p-3">
        {/* rail */}
        <nav className="glass flex w-16 flex-col items-center gap-2 rounded-[28px] py-4">
          {[MessagesSquare, Bookmark, Cloud, Search, Wand2].map((I, k) => (
            <button key={k} className={`grid h-11 w-11 place-items-center rounded-2xl transition ${k === 0 ? "glass-pill text-tint" : "text-ink-soft hover:bg-white/10 hover:text-ink"}`}>
              <I className="h-5 w-5" />
            </button>
          ))}
          <div className="flex-1" />
          {[SunMoon, Settings].map((I, k) => (
            <button key={k} className="grid h-11 w-11 place-items-center rounded-2xl text-ink-soft hover:bg-white/10"><I className="h-5 w-5" /></button>
          ))}
          <Avatar c="from-sky-400 to-blue-600" i="M" size="h-10 w-10" />
        </nav>

        {/* list */}
        <aside className="glass flex w-80 flex-col rounded-[28px]">
          <div className="p-4">
            <div className="glass-pill flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-ink-soft">
              <Search className="h-4 w-4" /> Suhbatlarda qidirish… <span className="ml-auto text-xs opacity-60">⌘K</span>
            </div>
            <div className="mt-5 flex items-center justify-between px-1">
              <h2 className="text-2xl font-bold tracking-tight">Suhbatlar</h2>
              <button className="glass-pill grid h-9 w-9 place-items-center rounded-full"><SquarePen className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="flex-1 space-y-1 overflow-y-auto px-2">
            {chats.map((ch, k) => (
              <button key={k} onClick={() => setActive(k)}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${k === active ? "glass-pill" : "hover:bg-white/5"}`}>
                <Avatar c={ch.c} i={ch.i} />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between"><span className="truncate font-semibold">{ch.n}</span><span className="text-xs text-ink-soft">{ch.t}</span></div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm text-ink-soft">{ch.m}</span>
                    {ch.u && <span className="bubble-out rounded-full px-2 text-xs font-semibold">{ch.u}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 px-5 py-4 text-xs text-ink-soft"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" /> Demo rejim</div>
        </aside>

        {/* chat */}
        <main className="glass flex flex-1 flex-col overflow-hidden rounded-[28px]">
          <header className="flex items-center gap-3 border-b border-white/10 px-5 py-3">
            <Avatar c={cur.c} i={cur.i} size="h-11 w-11" />
            <div><div className="font-semibold">{cur.n}</div><div className="text-xs text-ink-soft">Guruh · 128 a'zo</div></div>
            <div className="glass-pill ml-auto flex gap-1 rounded-full p-1">
              {[Ghost, Wand2, History, Info].map((I, k) => (
                <button key={k} className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-white/15 hover:text-ink"><I className="h-4 w-4" /></button>
              ))}
            </div>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-6">
            <div className="mx-auto w-fit glass-pill rounded-full px-3 py-1 text-xs text-ink-soft">Bugun</div>
            <div className="glass max-w-lg rounded-3xl rounded-bl-md px-4 py-3">
              <div className="text-xs font-semibold text-tint">Aziz aka</div>
              <p className="mt-0.5">Assalomu alaykum, bu guruhdagi barcha kitoblar ochiq. Xohlaganingizni yuklab oling.</p>
              <div className="text-right text-[11px] text-ink-soft">18:56</div>
            </div>
            <div className="glass w-fit rounded-3xl rounded-bl-md px-4 py-3">
              <div className="text-xs font-semibold text-tint">Kitob klubi</div>
              <p className="mt-0.5">📖 Tarix kitobi — PDF</p>
              <div className="glass-pill mt-2 flex items-center gap-3 rounded-2xl p-2 pr-3">
                <div className="bubble-out grid h-11 w-11 place-items-center rounded-xl"><FileText className="h-5 w-5" /></div>
                <div className="mr-4"><div className="text-sm font-semibold">tarix.pdf</div><div className="text-xs text-ink-soft">2.3 MB</div></div>
                {[Download, Forward].map((I, k) => <button key={k} className="grid h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/20"><I className="h-4 w-4" /></button>)}
              </div>
              <div className="text-right text-[11px] text-ink-soft">19:04</div>
            </div>
            <div className="ml-auto w-fit bubble-out rounded-3xl rounded-br-md px-4 py-2.5">
              <p>Rahmat! Yuklab oldim.</p>
              <div className="text-right text-[11px] opacity-75">19:58 ✓✓</div>
            </div>
          </div>
          <div className="flex items-center gap-2 p-4">
            <button className="glass-pill grid h-12 w-12 place-items-center rounded-full"><Paperclip className="h-5 w-5" /></button>
            <input placeholder="Xabar yozing…  / buyruqlar uchun" className="glass-pill h-12 flex-1 rounded-full bg-transparent px-5 text-ink outline-none placeholder:text-ink-soft focus:ring-2 focus:ring-tint/60" />
            <button className="bubble-out grid h-12 w-12 place-items-center rounded-full transition active:scale-90"><ArrowUp className="h-5 w-5" /></button>
          </div>
        </main>

        {/* side */}
        <aside className="glass hidden w-80 flex-col gap-4 rounded-[28px] p-4 xl:flex">
          <div className="glass-pill grid grid-cols-4 rounded-full p-1">
            {[["AI", Wand2], ["Arxiv", History], ["Bulut", Cloud], ["Info", Info]].map(([l, I]: any) => (
              <button key={l} onClick={() => setTab(l)} className={`flex flex-col items-center rounded-full py-1.5 text-[11px] transition ${tab === l ? "bg-white/20 text-ink shadow-inner" : "text-ink-soft"}`}>
                <I className="h-4 w-4" />{l}
              </button>
            ))}
          </div>
          <div className="glass rounded-3xl p-4">
            <div className="flex items-center gap-2 font-semibold text-tint"><Cloud className="h-5 w-5" /> Shaxsiy bulut</div>
            <p className="mt-1 text-sm text-ink-soft">Fayllaringiz cheksiz saqlanadi. Hajm: <b className="text-ink">16 B</b></p>
            <div className="glass-pill mt-3 flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm">
              <FileText className="h-4 w-4 text-tint" /> tarix.pdf <span className="ml-auto text-xs text-ink-soft">16 B</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
