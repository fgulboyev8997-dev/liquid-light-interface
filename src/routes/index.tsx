import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MessagesSquare, Bookmark, Cloud, Search, Wand2, Settings, SunMoon, SquarePen,
  Ghost, History, Info, Paperclip, ArrowUp, FileText, Download, Forward, X, Archive, Trash2,
} from "lucide-react";
import { SettingsPanel, defaultSettings, type Settings as AppSettings } from "@/components/SettingsPanel";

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

type Msg = { id: number; from?: string | undefined; text: string; t: string; me?: boolean; file?: { name: string; size: string } };
type Chat = { id: number; n: string; i: string; c: string; u?: number | undefined; group?: boolean; archived?: boolean; msgs: Msg[] };

const now = () => new Date().toTimeString().slice(0, 5);
let uid = 100;
const initial: Chat[] = [
  { id: 1, n: "📚 Kitob klubi", i: "📚K", c: "from-rose-400 to-pink-600", u: 2, group: true, msgs: [
    { id: 1, from: "Aziz aka", text: "Assalomu alaykum, bu guruhdagi barcha kitoblar ochiq. Xohlaganingizni yuklab oling.", t: "18:56" },
    { id: 2, from: "Kitob klubi", text: "📖 Tarix kitobi — PDF", t: "19:04", file: { name: "tarix.pdf", size: "2.3 MB" } },
    { id: 3, me: true, text: "Rahmat! Yuklab oldim.", t: "19:58" } ] },
  { id: 2, n: "Aziz aka", i: "AA", c: "from-orange-400 to-red-500", msgs: [{ id: 4, text: "Hujjatni yubordim, rahmat", t: "19:33" }] },
  { id: 3, n: "Python Uzbekistan", i: "PU", c: "from-emerald-400 to-green-600", u: 5, group: true, msgs: [{ id: 5, from: "Admin", text: "Meetup haqida e'lon: shanba 15:00", t: "18:03" }] },
  { id: 4, n: "Dilshod", i: "D", c: "from-lime-400 to-emerald-600", msgs: [{ id: 6, text: "Assalomu alaykum!", t: "16:03" }] },
  { id: 5, n: "Oila 👨‍👩‍👧", i: "O", c: "from-amber-300 to-orange-500", group: true, msgs: [{ id: 7, from: "Onam", text: "Kechki ovqat tayyor", t: "12:03" }] },
  { id: 6, n: "AI va TeXnologiya", i: "AV", c: "from-sky-400 to-indigo-600", group: true, msgs: [{ id: 8, from: "Bot", text: "Yangi model chiqdi", t: "20:03" }] },
];
const replies = ["Zo'r! 👍", "Tushundim, rahmat", "Albatta, keyinroq gaplashamiz", "Ha, men ham shunday deb o'ylayman", "😄"];

function Avatar({ c, i, size = "h-12 w-12" }: { c: string; i: string; size?: string }) {
  return <div className={`${size} shrink-0 rounded-full bg-gradient-to-br ${c} grid place-items-center text-sm font-semibold text-ink ring-1 ring-white/30 shadow-lg`}>{i}</div>;
}
const pill = (on: boolean) => `grid h-9 w-9 place-items-center rounded-full transition ${on ? "bg-white/25 text-ink" : "text-ink-soft hover:bg-white/15 hover:text-ink"}`;

function Index() {
  const [chats, setChats] = useState<Chat[]>(initial);
  const [activeId, setActiveId] = useState(1);
  const [view, setView] = useState<"chats" | "saved" | "search">("chats");
  const [tab, setTab] = useState("Bulut");
  const [sideOpen, setSideOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [text, setText] = useState("");
  const [saved, setSaved] = useState<Msg[]>([]);
  const [cloud, setCloud] = useState<{ name: string; size: string }[]>([{ name: "tarix.pdf", size: "2.3 MB" }]);
  const [secret, setSecret] = useState(false);
  const [st, setSt] = useState<AppSettings>(defaultSettings);
  const setS = (p: Partial<AppSettings>) => setSt((o) => ({ ...o, ...p }));
  useEffect(() => { try { const v = localStorage.getItem("settings"); if (v) setSt({ ...defaultSettings, ...JSON.parse(v) }); } catch {} }, []);
  useEffect(() => { localStorage.setItem("settings", JSON.stringify(st)); }, [st]);
  const sunset = st.wallpaper === "sunset";
  const setSunset = (v: boolean) => setS({ wallpaper: v ? "sunset" : "ocean" });
  const name = st.name;
  const [modal, setModal] = useState<null | "settings" | "new" | { forward: Msg }>(null);
  const [toast, setToast] = useState("");
  const [aiQ, setAiQ] = useState("");
  const [aiLog, setAiLog] = useState<string[]>(["Salom! Men yordamchingizman. Savol bering."]);
  const [newName, setNewName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const cur = chats.find((c) => c.id === activeId) ?? chats[0]!;
  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const push = (chatId: number, m: Msg) => setChats((cs) => cs.map((c) => (c.id === chatId ? { ...c, msgs: [...c.msgs, m] } : c)));

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [cur.msgs.length, activeId]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); searchRef.current?.focus(); } };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, []);

  const open = (id: number) => { setActiveId(id); setChats((cs) => cs.map((c) => (c.id === id ? { ...c, u: undefined } : c))); };
  const fakeReply = (chatId: number) => setTimeout(() => {
    const c = chats.find((x) => x.id === chatId);
    const text = replies[Math.floor(Math.random() * replies.length)]!;
    push(chatId, { id: uid++, from: c?.group ? "Aziz aka" : undefined, text, t: now() });
    if (c && (c.group ? st.notifGroups : st.notifPrivate)) {
      notify(st.notifPreview ? `${c.n}: ${text}` : `${c.n}: yangi xabar`);
      if (st.notifSound) { try { const a = new AudioContext(); const o = a.createOscillator(); o.frequency.value = 880; o.connect(a.destination); o.start(); o.stop(a.currentTime + 0.12); } catch {} }
    }
  }, 1200);

  const send = () => {
    const v = text.trim(); if (!v) return;
    setText("");
    if (v === "/clear") { setChats((cs) => cs.map((c) => (c.id === cur.id ? { ...c, msgs: [] } : c))); return notify("Suhbat tozalandi"); }
    if (v === "/ai") { setSideOpen(true); setTab("AI"); return; }
    push(cur.id, { id: uid++, me: true, text: v, t: now() });
    if (!secret) fakeReply(cur.id);
  };
  const attach = (f: File) => {
    const size = f.size > 1e6 ? (f.size / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(f.size / 1e3)) + " KB";
    push(cur.id, { id: uid++, me: true, text: "📎 Fayl", t: now(), file: { name: f.name, size } });
    setCloud((c) => [...c, { name: f.name, size }]); notify("Fayl yuborildi va bulutga saqlandi");
  };
  const download = (name: string) => {
    const url = URL.createObjectURL(new Blob([`${name} — demo fayl`], { type: "text/plain" }));
    const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
    notify(`${name} yuklab olindi`);
  };
  const aiWand = () => {
    const last = [...cur.msgs].reverse().find((m) => !m.me);
    setText(last ? `Javob: ${last.text.slice(0, 30)}… — rahmat, tushundim!` : "Salom! Qalaysiz?");
    notify("AI javob tayyorladi ✨");
  };
  const askAi = () => {
    if (!aiQ.trim()) return;
    setAiLog((l) => [...l, "Siz: " + aiQ, `AI: "${aiQ}" bo'yicha: bu demo javob — ${cur.n} suhbatida ${cur.msgs.length} ta xabar bor.`]);
    setAiQ("");
  };

  const list = useMemo(() => chats.filter((c) => !c.archived && (c.n + c.msgs.map((m) => m.text).join(" ")).toLowerCase().includes(query.toLowerCase())), [chats, query]);
  const archived = chats.filter((c) => c.archived);
  const searchHits = query ? chats.flatMap((c) => c.msgs.filter((m) => m.text.toLowerCase().includes(query.toLowerCase())).map((m) => ({ c, m }))) : [];

  const rail = [
    { I: MessagesSquare, on: view === "chats", f: () => setView("chats"), l: "Suhbatlar" },
    { I: Bookmark, on: view === "saved", f: () => setView("saved"), l: "Saqlangan" },
    { I: Cloud, on: sideOpen && tab === "Bulut", f: () => { setSideOpen(true); setTab("Bulut"); }, l: "Bulut" },
    { I: Search, on: view === "search", f: () => { setView("search"); setTimeout(() => searchRef.current?.focus()); }, l: "Qidiruv" },
    { I: Wand2, on: sideOpen && tab === "AI", f: () => { setSideOpen(true); setTab("AI"); }, l: "AI" },
  ];
  const sideTab = (t: string) => { if (sideOpen && tab === t) setSideOpen(false); else { setSideOpen(true); setTab(t); } };

  return (
    <div data-scene={sunset ? "sunset" : undefined} className="relative h-screen overflow-hidden scene font-sans text-ink">
      <div className={`pointer-events-none absolute inset-0 ${st.animations ? "animate-drift" : ""}`} />
      <div className="pointer-events-none absolute inset-0 scene opacity-60 blur-3xl" />
      <input ref={fileRef} type="file" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) attach(f); e.target.value = ""; }} />
      <div className="relative flex h-full gap-3 p-3">
        <nav className="glass flex w-16 flex-col items-center gap-2 rounded-[28px] py-4">
          {rail.map(({ I, on, f, l }) => (
            <button key={l} title={l} onClick={f} className={`grid h-11 w-11 place-items-center rounded-2xl transition ${on ? "glass-pill text-tint" : "text-ink-soft hover:bg-white/10 hover:text-ink"}`}><I className="h-5 w-5" /></button>
          ))}
          <div className="flex-1" />
          <button title="Fon" onClick={() => { setSunset(!sunset); notify(sunset ? "Okean foni" : "Quyosh botishi foni"); }} className="grid h-11 w-11 place-items-center rounded-2xl text-ink-soft hover:bg-white/10"><SunMoon className="h-5 w-5" /></button>
          <button title="Sozlamalar" onClick={() => setModal("settings")} className="grid h-11 w-11 place-items-center rounded-2xl text-ink-soft hover:bg-white/10"><Settings className="h-5 w-5" /></button>
          <button onClick={() => setModal("settings")}><Avatar c="from-sky-400 to-blue-600" i={name[0]?.toUpperCase() ?? "M"} size="h-10 w-10" /></button>
        </nav>

        <aside className="glass flex w-80 flex-col rounded-[28px]">
          <div className="p-4">
            <label className="glass-pill flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-ink-soft">
              <Search className="h-4 w-4" />
              <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Suhbatlarda qidirish…" className="flex-1 bg-transparent text-ink outline-none placeholder:text-ink-soft" />
              {query ? <button onClick={() => setQuery("")}><X className="h-4 w-4" /></button> : <span className="text-xs opacity-60">⌘K</span>}
            </label>
            <div className="mt-5 flex items-center justify-between px-1">
              <h2 className="text-2xl font-bold tracking-tight">{view === "saved" ? "Saqlangan" : view === "search" ? "Qidiruv" : "Suhbatlar"}</h2>
              <button title="Yangi suhbat" onClick={() => setModal("new")} className="glass-pill grid h-9 w-9 place-items-center rounded-full"><SquarePen className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="flex-1 space-y-1 overflow-y-auto px-2">
            {view === "chats" && list.map((ch) => {
              const last = ch.msgs[ch.msgs.length - 1];
              return (
                <button key={ch.id} onClick={() => open(ch.id)} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${ch.id === activeId ? "glass-pill" : "hover:bg-white/5"}`}>
                  <Avatar c={ch.c} i={ch.i} />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between"><span className="truncate font-semibold">{ch.n}</span><span className="text-xs text-ink-soft">{last?.t}</span></div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm text-ink-soft">{last ? (last.me ? "Siz: " : "") + last.text : "Xabar yo'q"}</span>
                      {ch.u && <span className="bubble-out rounded-full px-2 text-xs font-semibold">{ch.u}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
            {view === "chats" && !list.length && <p className="p-4 text-sm text-ink-soft">Hech narsa topilmadi</p>}
            {view === "saved" && (saved.length ? saved.map((m) => (
              <div key={m.id} className="glass-pill flex items-start gap-2 rounded-2xl p-3 text-sm">
                <span className="flex-1">{m.text}</span>
                <button onClick={() => setSaved((s) => s.filter((x) => x.id !== m.id))}><Trash2 className="h-4 w-4 text-ink-soft" /></button>
              </div>
            )) : <p className="p-4 text-sm text-ink-soft">Xabar ustiga bosib 🔖 belgisi orqali saqlang</p>)}
            {view === "search" && (searchHits.length ? searchHits.map(({ c, m }) => (
              <button key={m.id} onClick={() => { open(c.id); setView("chats"); setQuery(""); }} className="block w-full rounded-2xl p-3 text-left text-sm hover:bg-white/10">
                <div className="font-semibold text-tint">{c.n}</div><div className="truncate text-ink-soft">{m.text}</div>
              </button>
            )) : <p className="p-4 text-sm text-ink-soft">{query ? "Natija yo'q" : "Xabarlar bo'yicha qidirish uchun yozing"}</p>)}
          </div>
          <div className="flex items-center gap-2 px-5 py-4 text-xs text-ink-soft"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Demo rejim</div>
        </aside>

        <main className="glass flex flex-1 flex-col overflow-hidden rounded-[28px]">
          <header className="flex items-center gap-3 border-b border-white/10 px-5 py-3">
            <Avatar c={cur.c} i={cur.i} size="h-11 w-11" />
            <div><div className="font-semibold">{cur.n}</div><div className="text-xs text-ink-soft">{secret ? "👻 Maxfiy rejim" : cur.group ? "Guruh" : "onlayn"}</div></div>
            <div className="glass-pill ml-auto flex gap-1 rounded-full p-1">
              <button title="Maxfiy rejim" onClick={() => { setSecret(!secret); notify(secret ? "Maxfiy rejim o'chdi" : "Maxfiy rejim yoqildi"); }} className={pill(secret)}><Ghost className="h-4 w-4" /></button>
              <button title="AI javob" onClick={aiWand} className={pill(false)}><Wand2 className="h-4 w-4" /></button>
              <button title="Arxiv" onClick={() => sideTab("Arxiv")} className={pill(sideOpen && tab === "Arxiv")}><History className="h-4 w-4" /></button>
              <button title="Info" onClick={() => sideTab("Info")} className={pill(sideOpen && tab === "Info")}><Info className="h-4 w-4" /></button>
            </div>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-6">
            <div className="mx-auto w-fit glass-pill rounded-full px-3 py-1 text-xs text-ink-soft">Bugun</div>
            {cur.msgs.map((m) => (
              <div key={m.id} className={`group animate-pop flex items-end gap-2 ${m.me ? "flex-row-reverse" : ""}`}>
                <div style={{ fontSize: st.textSize }} className={`max-w-lg px-4 py-2.5 ${m.me ? "bubble-out" : "glass"} ${st.bubbleRound ? (m.me ? "rounded-3xl rounded-br-md" : "rounded-3xl rounded-bl-md") : "rounded-lg"}`}>
                  {m.from && <div className="text-xs font-semibold text-tint">{m.from}</div>}
                  <p>{m.text}</p>
                  {m.file && (
                    <div className="glass-pill mt-2 flex items-center gap-3 rounded-2xl p-2 pr-3">
                      <div className="bubble-out grid h-11 w-11 place-items-center rounded-xl"><FileText className="h-5 w-5" /></div>
                      <div className="mr-4"><div className="text-sm font-semibold">{m.file.name}</div><div className="text-xs text-ink-soft">{m.file.size}</div></div>
                      <button title="Yuklab olish" onClick={() => download(m.file!.name)} className="grid h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/25"><Download className="h-4 w-4" /></button>
                      <button title="Ulashish" onClick={() => setModal({ forward: m })} className="grid h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/25"><Forward className="h-4 w-4" /></button>
                    </div>
                  )}
                  <div className="text-right text-[11px] opacity-70">{m.t}{m.me && " ✓✓"}</div>
                </div>
                <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
                  <button title="Saqlash" onClick={() => { setSaved((s) => s.some((x) => x.id === m.id) ? s : [...s, m]); notify("Saqlanganlarga qo'shildi"); }} className="glass-pill grid h-7 w-7 place-items-center rounded-full"><Bookmark className="h-3.5 w-3.5" /></button>
                  <button title="Ulashish" onClick={() => setModal({ forward: m })} className="glass-pill grid h-7 w-7 place-items-center rounded-full"><Forward className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="flex items-center gap-2 p-4">
            <button title="Fayl biriktirish" onClick={() => fileRef.current?.click()} className="glass-pill grid h-12 w-12 place-items-center rounded-full"><Paperclip className="h-5 w-5" /></button>
            <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (st.sendByEnter ? !e.shiftKey : e.ctrlKey)) send(); }} placeholder="Xabar yozing…  /clear, /ai" className="glass-pill h-12 flex-1 rounded-full bg-transparent px-5 text-ink outline-none placeholder:text-ink-soft focus:ring-2 focus:ring-tint/60" />
            <button title="Yuborish" onClick={send} disabled={!text.trim()} className="bubble-out grid h-12 w-12 place-items-center rounded-full transition active:scale-90 disabled:opacity-50"><ArrowUp className="h-5 w-5" /></button>
          </div>
        </main>

        {sideOpen && (
          <aside className="glass hidden w-80 flex-col gap-4 rounded-[28px] p-4 xl:flex animate-pop">
            <div className="flex items-center gap-2">
              <div className="glass-pill grid flex-1 grid-cols-4 rounded-full p-1">
                {([["AI", Wand2], ["Arxiv", History], ["Bulut", Cloud], ["Info", Info]] as const).map(([l, I]) => (
                  <button key={l} onClick={() => setTab(l)} className={`flex flex-col items-center rounded-full py-1.5 text-[11px] transition ${tab === l ? "bg-white/20 text-ink" : "text-ink-soft"}`}><I className="h-4 w-4" />{l}</button>
                ))}
              </div>
              <button onClick={() => setSideOpen(false)} className="glass-pill grid h-9 w-9 place-items-center rounded-full"><X className="h-4 w-4" /></button>
            </div>
            <div className="glass flex-1 overflow-y-auto rounded-3xl p-4">
              {tab === "Bulut" && <>
                <div className="flex items-center gap-2 font-semibold text-tint"><Cloud className="h-5 w-5" /> Shaxsiy bulut</div>
                <p className="mt-1 text-sm text-ink-soft">{cloud.length} ta fayl saqlangan</p>
                {cloud.map((f, k) => (
                  <div key={k} className="glass-pill mt-2 flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm">
                    <FileText className="h-4 w-4 text-tint" /><span className="flex-1 truncate">{f.name}</span>
                    <button onClick={() => download(f.name)}><Download className="h-4 w-4 text-ink-soft" /></button>
                    <button onClick={() => setCloud((c) => c.filter((_, j) => j !== k))}><Trash2 className="h-4 w-4 text-ink-soft" /></button>
                  </div>
                ))}
                <button onClick={() => fileRef.current?.click()} className="bubble-out mt-3 w-full rounded-full py-2 text-sm font-semibold">+ Fayl yuklash</button>
              </>}
              {tab === "AI" && <div className="flex h-full flex-col">
                <div className="flex-1 space-y-2 text-sm">{aiLog.map((l, k) => <p key={k} className={l.startsWith("Siz") ? "text-right" : "text-ink-soft"}>{l}</p>)}</div>
                <div className="glass-pill mt-3 flex rounded-full p-1">
                  <input value={aiQ} onChange={(e) => setAiQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && askAi()} placeholder="AI dan so'rang…" className="flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-ink-soft" />
                  <button onClick={askAi} className="bubble-out grid h-8 w-8 place-items-center rounded-full"><ArrowUp className="h-4 w-4" /></button>
                </div>
              </div>}
              {tab === "Arxiv" && <>
                <button onClick={() => { setChats((cs) => cs.map((c) => (c.id === cur.id ? { ...c, archived: true } : c))); const next = chats.find((c) => !c.archived && c.id !== cur.id); if (next) setActiveId(next.id); notify("Arxivlandi"); }} className="glass-pill flex w-full items-center justify-center gap-2 rounded-full py-2 text-sm"><Archive className="h-4 w-4" /> Joriy suhbatni arxivlash</button>
                {archived.length ? archived.map((c) => (
                  <div key={c.id} className="mt-2 flex items-center gap-2 rounded-2xl p-2 hover:bg-white/10">
                    <Avatar c={c.c} i={c.i} size="h-9 w-9" /><span className="flex-1 truncate text-sm">{c.n}</span>
                    <button onClick={() => setChats((cs) => cs.map((x) => (x.id === c.id ? { ...x, archived: false } : x)))} className="text-xs text-tint">Qaytarish</button>
                  </div>
                )) : <p className="mt-3 text-sm text-ink-soft">Arxiv bo'sh</p>}
              </>}
              {tab === "Info" && <div className="text-center">
                <div className="flex justify-center"><Avatar c={cur.c} i={cur.i} size="h-20 w-20" /></div>
                <div className="mt-3 text-lg font-semibold">{cur.n}</div>
                <div className="text-sm text-ink-soft">{cur.group ? "Guruh" : "Shaxsiy suhbat"} · {cur.msgs.length} xabar · {cur.msgs.filter((m) => m.file).length} fayl</div>
                <button onClick={() => { setChats((cs) => cs.map((c) => (c.id === cur.id ? { ...c, msgs: [] } : c))); notify("Tarix tozalandi"); }} className="glass-pill mt-4 w-full rounded-full py-2 text-sm">Tarixni tozalash</button>
              </div>}
            </div>
          </aside>
        )}
      </div>

      {modal === "settings" && <SettingsPanel s={st} set={setS} onClose={() => setModal(null)} notify={notify} onLogout={() => { localStorage.removeItem("settings"); setSt(defaultSettings); setModal(null); notify("Hisobdan chiqildi"); }} />}
      {modal && modal !== "settings" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 backdrop-blur-sm" onClick={() => setModal(null)}>
          <div className="glass w-96 animate-pop rounded-[28px] p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">{modal === "new" ? "Yangi suhbat" : "Kimga ulashish?"}</h3>
              <button onClick={() => setModal(null)} className="glass-pill grid h-8 w-8 place-items-center rounded-full"><X className="h-4 w-4" /></button>
            </div>
                        {modal === "new" && <form onSubmit={(e) => { e.preventDefault(); const n = newName.trim(); if (!n) return; const id = uid++; setChats((cs) => [{ id, n, i: n.slice(0, 2).toUpperCase(), c: "from-cyan-400 to-blue-600", msgs: [] }, ...cs]); setActiveId(id); setView("chats"); setNewName(""); setModal(null); }}>
              <input autoFocus value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Ism yoki guruh nomi" className="glass-pill w-full rounded-full bg-transparent px-4 py-2.5 outline-none placeholder:text-ink-soft" />
              <button className="bubble-out mt-3 w-full rounded-full py-2.5 font-semibold">Yaratish</button>
            </form>}
            {typeof modal === "object" && <div className="space-y-1">
              {chats.filter((c) => !c.archived).map((c) => (
                <button key={c.id} onClick={() => { push(c.id, { ...modal.forward, id: uid++, me: true, from: undefined, t: now() }); setModal(null); notify(`${c.n} ga ulashildi`); }} className="flex w-full items-center gap-3 rounded-2xl p-2 hover:bg-white/10">
                  <Avatar c={c.c} i={c.i} size="h-9 w-9" /><span className="text-sm">{c.n}</span>
                </button>
              ))}
            </div>}
          </div>
        </div>
      )}
      {toast && <div className="glass fixed bottom-24 left-1/2 z-50 -translate-x-1/2 animate-pop rounded-full px-5 py-2.5 text-sm">{toast}</div>}
    </div>
  );
}
