import { useState, type ReactNode } from "react";
import {
  ChevronLeft, ChevronRight, X, Bell, Lock, Database, MessageCircle, Folder, Monitor, Globe,
  Smile, Battery, HelpCircle, LogOut, Camera, Check, Phone, AtSign, Info, Star,
} from "lucide-react";

export type Settings = {
  name: string; username: string; bio: string; phone: string;
  notifPrivate: boolean; notifGroups: boolean; notifSound: boolean; notifPreview: boolean;
  lastSeen: "all" | "contacts" | "nobody"; phoneVisible: "all" | "contacts" | "nobody";
  photoVisible: "all" | "contacts" | "nobody"; forwards: "all" | "contacts" | "nobody";
  twoStep: boolean; passcode: boolean;
  autoPhotos: boolean; autoVideos: boolean; autoFiles: boolean; cacheMB: number;
  textSize: number; wallpaper: "ocean" | "sunset"; sendByEnter: boolean; bubbleRound: boolean;
  language: string; powerSave: boolean; animations: boolean; emojiBig: boolean;
  folders: string[];
};
export const defaultSettings: Settings = {
  name: "Muhammad", username: "muhammad", bio: "", phone: "+998 90 123 45 67",
  notifPrivate: true, notifGroups: true, notifSound: true, notifPreview: true,
  lastSeen: "all", phoneVisible: "contacts", photoVisible: "all", forwards: "all",
  twoStep: false, passcode: false,
  autoPhotos: true, autoVideos: false, autoFiles: false, cacheMB: 248,
  textSize: 15, wallpaper: "ocean", sendByEnter: true, bubbleRound: true,
  language: "O'zbekcha", powerSave: false, animations: true, emojiBig: true,
  folders: ["Shaxsiy", "Guruhlar"],
};

type Page = "main" | "profile" | "notif" | "privacy" | "data" | "chat" | "folders" | "devices" | "lang" | "power" | "stickers" | "premium" | "faq";
const vis = { all: "Hamma", contacts: "Kontaktlarim", nobody: "Hech kim" } as const;

function Toggle({ on, set }: { on: boolean; set: (v: boolean) => void }) {
  return (
    <button onClick={() => set(!on)} className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bubble-out" : "bg-white/15"}`}>
      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-md transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}
const Group = ({ title, children, foot }: { title?: string; children: ReactNode; foot?: string }) => (
  <div className="mb-4">
    {title && <div className="mb-1.5 px-4 text-xs font-semibold uppercase tracking-wide text-tint">{title}</div>}
    <div className="glass-pill divide-y divide-white/10 overflow-hidden rounded-2xl">{children}</div>
    {foot && <p className="mt-1.5 px-4 text-xs text-ink-soft">{foot}</p>}
  </div>
);
function Row({ icon, color, label, value, onClick, right }: { icon?: ReactNode; color?: string; label: string; value?: string; onClick?: () => void; right?: ReactNode }) {
  return (
    <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 text-sm ${onClick ? "cursor-pointer hover:bg-white/10" : ""}`}>
      {icon && <span className={`grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br ${color} text-ink`}>{icon}</span>}
      <span className="flex-1">{label}</span>
      {value && <span className="text-ink-soft">{value}</span>}
      {right ?? (onClick && <ChevronRight className="h-4 w-4 text-ink-soft" />)}
    </div>
  );
}

export function SettingsPanel({ s, set, onClose, notify, onLogout }: {
  s: Settings; set: (p: Partial<Settings>) => void; onClose: () => void; notify: (m: string) => void; onLogout: () => void;
}) {
  const [stack, setStack] = useState<Page[]>(["main"]);
  const [pick, setPick] = useState<null | { key: "lastSeen" | "phoneVisible" | "photoVisible" | "forwards"; title: string }>(null);
  const [folder, setFolder] = useState("");
  const [devices, setDevices] = useState([
    { n: "Chrome, Windows", d: "Toshkent · 2 soat oldin" }, { n: "iPhone 15 Pro", d: "Toshkent · kecha" },
  ]);
  const page = pick ? "pick" : stack[stack.length - 1]!;
  const go = (p: Page) => setStack((st) => [...st, p]);
  const back = () => (pick ? setPick(null) : setStack((st) => st.slice(0, -1)));
  const titles: Record<string, string> = {
    main: "Sozlamalar", profile: "Profilni tahrirlash", notif: "Bildirishnomalar va ovozlar", privacy: "Maxfiylik va xavfsizlik",
    data: "Ma'lumotlar va xotira", chat: "Suhbat sozlamalari", folders: "Suhbat jildlari", devices: "Qurilmalar",
    lang: "Til", power: "Quvvatni tejash", stickers: "Stikerlar va emoji", premium: "Premium", faq: "Yordam",
    pick: pick?.title ?? "",
  };
  const initial = s.name[0]?.toUpperCase() ?? "M";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 backdrop-blur-sm" onClick={onClose}>
      <div className="glass flex h-[640px] max-h-[90vh] w-[440px] animate-pop flex-col overflow-hidden rounded-[32px]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          {page !== "main" ? <button onClick={back} className="glass-pill grid h-9 w-9 place-items-center rounded-full"><ChevronLeft className="h-5 w-5" /></button> : <span className="w-9" />}
          <h3 className="flex-1 text-center font-semibold">{titles[page]}</h3>
          <button onClick={onClose} className="glass-pill grid h-9 w-9 place-items-center rounded-full"><X className="h-4 w-4" /></button>
        </div>
        <div key={page} className="flex-1 animate-pop overflow-y-auto p-4">
          {page === "main" && <>
            <div className="mb-5 flex flex-col items-center">
              <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-3xl font-bold ring-2 ring-white/30">{initial}</div>
              <div className="mt-3 text-xl font-semibold">{s.name}</div>
              <div className="text-sm text-ink-soft">{s.phone} · @{s.username}</div>
            </div>
            <Group><Row icon={<Camera className="h-4 w-4" />} color="from-sky-400 to-blue-600" label="Profilni tahrirlash" onClick={() => go("profile")} /></Group>
            <Group>
              <Row icon={<Bell className="h-4 w-4" />} color="from-red-400 to-rose-600" label="Bildirishnomalar va ovozlar" onClick={() => go("notif")} />
              <Row icon={<Lock className="h-4 w-4" />} color="from-slate-400 to-slate-600" label="Maxfiylik va xavfsizlik" onClick={() => go("privacy")} />
              <Row icon={<Database className="h-4 w-4" />} color="from-emerald-400 to-green-600" label="Ma'lumotlar va xotira" onClick={() => go("data")} />
              <Row icon={<MessageCircle className="h-4 w-4" />} color="from-sky-400 to-cyan-600" label="Suhbat sozlamalari" onClick={() => go("chat")} />
              <Row icon={<Folder className="h-4 w-4" />} color="from-blue-400 to-indigo-600" label="Suhbat jildlari" value={String(s.folders.length)} onClick={() => go("folders")} />
              <Row icon={<Monitor className="h-4 w-4" />} color="from-amber-400 to-orange-600" label="Qurilmalar" value={String(devices.length)} onClick={() => go("devices")} />
              <Row icon={<Battery className="h-4 w-4" />} color="from-orange-400 to-amber-600" label="Quvvatni tejash" value={s.powerSave ? "Yoniq" : "O'chiq"} onClick={() => go("power")} />
              <Row icon={<Globe className="h-4 w-4" />} color="from-fuchsia-400 to-pink-600" label="Til" value={s.language} onClick={() => go("lang")} />
              <Row icon={<Smile className="h-4 w-4" />} color="from-yellow-300 to-amber-500" label="Stikerlar va emoji" onClick={() => go("stickers")} />
            </Group>
            <Group>
              <Row icon={<Star className="h-4 w-4" />} color="from-violet-400 to-fuchsia-600" label="Premium" onClick={() => go("premium")} />
              <Row icon={<HelpCircle className="h-4 w-4" />} color="from-teal-400 to-emerald-600" label="Savollar va yordam" onClick={() => go("faq")} />
            </Group>
            <Group><Row icon={<LogOut className="h-4 w-4" />} color="from-red-500 to-red-700" label="Chiqish" onClick={() => { if (confirm("Hisobdan chiqasizmi?")) onLogout(); }} right={<span />} /></Group>
            <p className="text-center text-xs text-ink-soft">Suhbat Web 1.0 · Liquid Glass</p>
          </>}

          {page === "profile" && <>
            <div className="mb-4 flex justify-center"><div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-3xl font-bold">{initial}</div></div>
            <Group foot="Ismingizni kiriting va xohlasangiz profil rasmini qo'shing.">
              <input value={s.name} onChange={(e) => set({ name: e.target.value })} placeholder="Ism" className="w-full bg-transparent px-4 py-3 text-sm outline-none" />
            </Group>
            <Group title="Bio" foot={`${70 - s.bio.length} belgi qoldi. Siz haqingizda bir necha so'z.`}>
              <textarea value={s.bio} maxLength={70} onChange={(e) => set({ bio: e.target.value })} placeholder="Bio" className="w-full resize-none bg-transparent px-4 py-3 text-sm outline-none" rows={2} />
            </Group>
            <Group title="Ma'lumot">
              <Row icon={<Phone className="h-4 w-4" />} color="from-emerald-400 to-green-600" label="Telefon" right={<input value={s.phone} onChange={(e) => set({ phone: e.target.value })} className="w-40 bg-transparent text-right text-ink-soft outline-none" />} />
              <Row icon={<AtSign className="h-4 w-4" />} color="from-sky-400 to-blue-600" label="Foydalanuvchi nomi" right={<input value={s.username} onChange={(e) => set({ username: e.target.value.replace(/[^a-z0-9_]/gi, "") })} className="w-32 bg-transparent text-right text-ink-soft outline-none" />} />
            </Group>
          </>}

          {page === "notif" && <>
            <Group title="Xabarlar uchun bildirishnomalar">
              <Row label="Shaxsiy suhbatlar" right={<Toggle on={s.notifPrivate} set={(v) => set({ notifPrivate: v })} />} />
              <Row label="Guruhlar" right={<Toggle on={s.notifGroups} set={(v) => set({ notifGroups: v })} />} />
            </Group>
            <Group title="Ilova ichida" foot="Yangi xabar kelganda yuqorida qisqa xabarnoma ko'rsatiladi.">
              <Row label="Ovoz" right={<Toggle on={s.notifSound} set={(v) => set({ notifSound: v })} />} />
              <Row label="Xabar matnini ko'rsatish" right={<Toggle on={s.notifPreview} set={(v) => set({ notifPreview: v })} />} />
            </Group>
            <Group><Row label="Bildirishnomalarni tiklash" onClick={() => { set({ notifPrivate: true, notifGroups: true, notifSound: true, notifPreview: true }); notify("Tiklandi"); }} right={<span />} /></Group>
          </>}

          {page === "privacy" && <>
            <Group title="Maxfiylik">
              <Row label="Telefon raqam" value={vis[s.phoneVisible]} onClick={() => setPick({ key: "phoneVisible", title: "Telefon raqam" })} />
              <Row label="Oxirgi faollik" value={vis[s.lastSeen]} onClick={() => setPick({ key: "lastSeen", title: "Oxirgi faollik" })} />
              <Row label="Profil rasmi" value={vis[s.photoVisible]} onClick={() => setPick({ key: "photoVisible", title: "Profil rasmi" })} />
              <Row label="Xabarlarni ulashish" value={vis[s.forwards]} onClick={() => setPick({ key: "forwards", title: "Xabarlarni ulashish" })} />
            </Group>
            <Group title="Xavfsizlik" foot="Ikki bosqichli tasdiqlash hisobingizni qo'shimcha parol bilan himoya qiladi.">
              <Row label="Ikki bosqichli tasdiqlash" right={<Toggle on={s.twoStep} set={(v) => { set({ twoStep: v }); notify(v ? "Ikki bosqichli tasdiqlash yoqildi" : "O'chirildi"); }} />} />
              <Row label="Kirish kodi" right={<Toggle on={s.passcode} set={(v) => set({ passcode: v })} />} />
            </Group>
          </>}

          {page === "pick" && pick && <Group title="Kim ko'ra oladi?">
            {(Object.keys(vis) as (keyof typeof vis)[]).map((k) => (
              <Row key={k} label={vis[k]} onClick={() => { set({ [pick.key]: k } as Partial<Settings>); setPick(null); }} right={s[pick.key] === k ? <Check className="h-4 w-4 text-tint" /> : <span />} />
            ))}
          </Group>}

          {page === "data" && <>
            <Group title="Xotiradan foydalanish">
              <Row label="Kesh hajmi" value={`${s.cacheMB} MB`} />
              <Row label="Keshni tozalash" onClick={() => { set({ cacheMB: 0 }); notify("Kesh tozalandi"); }} right={<span />} />
            </Group>
            <Group title="Avtomatik yuklab olish">
              <Row label="Rasmlar" right={<Toggle on={s.autoPhotos} set={(v) => set({ autoPhotos: v })} />} />
              <Row label="Videolar" right={<Toggle on={s.autoVideos} set={(v) => set({ autoVideos: v })} />} />
              <Row label="Fayllar" right={<Toggle on={s.autoFiles} set={(v) => set({ autoFiles: v })} />} />
            </Group>
          </>}

          {page === "chat" && <>
            <Group title={`Xabar matni hajmi — ${s.textSize}`}>
              <div className="flex items-center gap-3 px-4 py-4 text-sm">
                <span className="text-xs">A</span>
                <input type="range" min={12} max={22} value={s.textSize} onChange={(e) => set({ textSize: +e.target.value })} className="flex-1 accent-sky-400" />
                <span className="text-lg">A</span>
              </div>
              <div className="px-4 py-3"><div className={`bubble-out ml-auto w-fit px-4 py-2 ${s.bubbleRound ? "rounded-3xl rounded-br-md" : "rounded-lg"}`} style={{ fontSize: s.textSize }}>Salom! Matn shunday ko'rinadi 👋</div></div>
            </Group>
            <Group title="Fon rasmi">
              <div className="grid grid-cols-2 gap-3 p-3">
                {(["ocean", "sunset"] as const).map((w) => (
                  <button key={w} data-scene={w === "sunset" ? "sunset" : undefined} onClick={() => set({ wallpaper: w })} className={`scene relative h-24 rounded-2xl ring-2 ${s.wallpaper === w ? "ring-tint" : "ring-transparent"}`}>
                    <span className="absolute bottom-2 left-3 text-xs font-semibold">{w === "ocean" ? "Okean" : "Quyosh botishi"}</span>
                  </button>
                ))}
              </div>
            </Group>
            <Group>
              <Row label="Enter bilan yuborish" right={<Toggle on={s.sendByEnter} set={(v) => set({ sendByEnter: v })} />} />
              <Row label="Yumaloq xabar burchaklari" right={<Toggle on={s.bubbleRound} set={(v) => set({ bubbleRound: v })} />} />
            </Group>
          </>}

          {page === "folders" && <>
            <Group title="Mening jildlarim">
              {s.folders.map((f) => <Row key={f} label={f} right={<button onClick={() => set({ folders: s.folders.filter((x) => x !== f) })} className="text-xs text-destructive">O'chirish</button>} />)}
              <form onSubmit={(e) => { e.preventDefault(); if (folder.trim()) { set({ folders: [...s.folders, folder.trim()] }); setFolder(""); } }} className="flex items-center px-4 py-2">
                <input value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="Yangi jild nomi" className="flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-ink-soft" />
                <button className="text-sm text-tint">Qo'shish</button>
              </form>
            </Group>
          </>}

          {page === "devices" && <>
            <Group title="Joriy seans"><Row icon={<Monitor className="h-4 w-4" />} color="from-sky-400 to-blue-600" label="Suhbat Web · shu brauzer" value="onlayn" /></Group>
            <Group title="Faol seanslar">
              {devices.map((d, k) => <Row key={k} label={`${d.n} — ${d.d}`} right={<button onClick={() => setDevices(devices.filter((_, j) => j !== k))} className="text-xs text-destructive">Tugatish</button>} />)}
              {!devices.length && <Row label="Boshqa seanslar yo'q" />}
            </Group>
            {devices.length > 0 && <Group><Row label="Boshqa barcha seanslarni tugatish" onClick={() => { setDevices([]); notify("Seanslar tugatildi"); }} right={<span />} /></Group>}
          </>}

          {page === "lang" && <Group>
            {["O'zbekcha", "Ўзбекча", "Русский", "English", "Türkçe"].map((l) => <Row key={l} label={l} onClick={() => set({ language: l })} right={s.language === l ? <Check className="h-4 w-4 text-tint" /> : <span />} />)}
          </Group>}

          {page === "power" && <Group foot="Quvvatni tejash rejimi animatsiyalar va xira effektlarni kamaytiradi.">
            <Row label="Quvvatni tejash" right={<Toggle on={s.powerSave} set={(v) => set({ powerSave: v, animations: !v })} />} />
            <Row label="Animatsiyalar" right={<Toggle on={s.animations} set={(v) => set({ animations: v })} />} />
          </Group>}

          {page === "stickers" && <Group>
            <Row label="Katta emoji" right={<Toggle on={s.emojiBig} set={(v) => set({ emojiBig: v })} />} />
            <div className="flex flex-wrap gap-2 px-4 py-3 text-3xl">{"😀😂🥰😎🤔👍🔥🎉❤️🙏".split(/(?=[\s\S])/u).filter((x) => x.trim()).map((e, k) => <span key={k}>{e}</span>)}</div>
          </Group>}

          {page === "premium" && <div className="text-center">
            <div className="bubble-out mx-auto grid h-20 w-20 place-items-center rounded-3xl"><Star className="h-10 w-10" /></div>
            <h4 className="mt-4 text-xl font-semibold">Suhbat Premium</h4>
            <p className="mt-1 text-sm text-ink-soft">4 GB gacha fayllar, tezroq yuklab olish va eksklyuziv stikerlar.</p>
            <button onClick={() => notify("Bu demo — to'lov ulanmagan")} className="bubble-out mt-5 w-full rounded-full py-3 font-semibold">Obuna bo'lish</button>
          </div>}

          {page === "faq" && <Group>
            {[["Fayl qanday yuboriladi?", "Pastdagi qisqich tugmasini bosing."], ["Xabarni qanday saqlayman?", "Xabar ustiga olib boring va 🔖 bosing."], ["Maxfiy rejim nima?", "Arvoh belgisini bosing — avtomatik javoblar o'chadi."]].map(([q, a]) => (
              <details key={q} className="px-4 py-3 text-sm"><summary className="flex cursor-pointer items-center gap-2"><Info className="h-4 w-4 text-tint" />{q}</summary><p className="mt-2 text-ink-soft">{a}</p></details>
            ))}
          </Group>}
        </div>
      </div>
    </div>
  );
}
