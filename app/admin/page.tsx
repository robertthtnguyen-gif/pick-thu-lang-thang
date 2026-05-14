"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// ─── types ────────────────────────────────────────────────────────────────────

type Hero = {
  id?: number; imageUrl?: string | null;
  line1En: string; line2En: string; subEn: string; sub2En: string; badgeEn: string;
  line1Vi: string; line2Vi: string; subVi: string; sub2Vi: string; badgeVi: string;
};
type Announcement = {
  id: number; tagEn?: string | null; tagVi?: string | null; icon: string;
  titleEn: string; titleVi: string; bodyEn: string; bodyVi: string;
  ctaEn?: string | null; ctaVi?: string | null; imageSrc?: string | null;
  imageAlt?: string | null; order: number;
};
type Session = {
  id: number; dayEn: string; dayVi: string; dayFullEn: string; dayFullVi: string;
  titleEn: string; titleVi: string; location: string; timeEn: string; timeVi: string;
  levelEn: string; levelVi: string; icon: string; order: number;
};
type Member = {
  id: number; nicknameEn: string; nicknameVi: string; descEn: string; descVi: string;
  emoji: string; hat: string; imageSrc?: string | null; order: number;
};
type Photo = {
  id: number; src: string; altEn: string; altVi?: string | null; aspect: string; category: string; order: number;
};
type Category = { id: number; name: string; order: number };

// ─── helpers ─────────────────────────────────────────────────────────────────

function Field({ label, value, onChange, textarea }: {
  label: string; value: string; onChange: (v: string) => void; textarea?: boolean;
}) {
  const cls = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5016]/20";
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
      {textarea
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={2} className={cls} />
        : <input value={value} onChange={e => onChange(e.target.value)} className={cls} />}
    </div>
  );
}

function BiField({ label, en, vi, setEn, setVi, textarea }: {
  label: string; en: string; vi: string;
  setEn: (v: string) => void; setVi: (v: string) => void; textarea?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label={`${label} (EN)`} value={en} onChange={setEn} textarea={textarea} />
      <Field label={`${label} (VI)`} value={vi} onChange={setVi} textarea={textarea} />
    </div>
  );
}

function ImageUploader({ current, onUploaded }: {
  current?: string | null; onUploaded: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(current || "");

  async function handleFile(file: File) {
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`/api/admin/upload?filename=${encodeURIComponent(file.name)}`, {
      method: "POST", body: fd,
    });
    const { url } = await res.json();
    setPreview(url);
    onUploaded(url);
    setUploading(false);
  }

  return (
    <div className="flex items-center gap-3">
      {preview && (
        <img src={preview} alt="" className="w-16 h-16 object-cover rounded-lg border border-gray-200" />
      )}
      <div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="text-xs bg-gray-100 hover:bg-gray-200 rounded-lg px-3 py-2 transition"
        >
          {uploading ? "Uploading…" : preview ? "Replace image" : "Upload image"}
        </button>
        {preview && (
          <p className="text-[10px] text-gray-400 mt-1 truncate max-w-[200px]">{preview}</p>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />
      </div>
    </div>
  );
}

function SectionHeader({ title, count }: { title: string; count?: number }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <h2 className="text-lg font-bold text-[#2D5016]">{title}</h2>
      {count !== undefined && (
        <span className="text-xs bg-[#A8D5A2]/30 text-[#2D5016] px-2 py-0.5 rounded-full font-semibold">
          {count} items
        </span>
      )}
    </div>
  );
}

function SaveBtn({ saving, onClick }: { saving: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className="bg-[#2D5016] text-white text-sm rounded-xl px-5 py-2.5 hover:bg-[#3a6b1e] transition disabled:opacity-50"
    >
      {saving ? "Saving…" : "Save"}
    </button>
  );
}

// ─── section: hero ────────────────────────────────────────────────────────────

function HeroSection() {
  const empty: Hero = {
    line1En: "", line2En: "", subEn: "", sub2En: "", badgeEn: "",
    line1Vi: "", line2Vi: "", subVi: "", sub2Vi: "", badgeVi: "",
  };
  const [hero, setHero] = useState<Hero>(empty);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/hero").then(r => r.json()).then(d => { if (d) setHero(d); });
  }, []);

  function set(key: keyof Hero) {
    return (v: string) => setHero(h => ({ ...h, [key]: v }));
  }

  async function save() {
    setSaving(true);
    await fetch("/api/admin/hero", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(hero),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-4">
      <SectionHeader title="Hero" />

      <div>
        <label className="block text-xs font-semibold text-gray-500 mb-2">Background image</label>
        <ImageUploader current={hero.imageUrl} onUploaded={url => setHero(h => ({ ...h, imageUrl: url }))} />
      </div>

      <BiField label="Line 1" en={hero.line1En} vi={hero.line1Vi} setEn={set("line1En")} setVi={set("line1Vi")} />
      <BiField label="Line 2" en={hero.line2En} vi={hero.line2Vi} setEn={set("line2En")} setVi={set("line2Vi")} />
      <BiField label="Subheading" en={hero.subEn} vi={hero.subVi} setEn={set("subEn")} setVi={set("subVi")} />
      <BiField label="Subheading 2" en={hero.sub2En} vi={hero.sub2Vi} setEn={set("sub2En")} setVi={set("sub2Vi")} />
      <BiField label="Badge text" en={hero.badgeEn} vi={hero.badgeVi} setEn={set("badgeEn")} setVi={set("badgeVi")} />

      <div className="flex items-center gap-3">
        <SaveBtn saving={saving} onClick={save} />
        {saved && <span className="text-green-600 text-sm">Saved!</span>}
      </div>
    </div>
  );
}

// ─── section: announcements ───────────────────────────────────────────────────

const emptyAnnouncement = {
  tagEn: "", tagVi: "", icon: "📢", titleEn: "", titleVi: "",
  bodyEn: "", bodyVi: "", ctaEn: "", ctaVi: "", imageSrc: "", imageAlt: "", order: 0,
};

function AnnouncementsSection() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [draft, setDraft] = useState(emptyAnnouncement);
  const [saving, setSaving] = useState(false);

  async function load() {
    const data = await fetch("/api/admin/announcements").then(r => r.json());
    setItems(data);
  }
  useEffect(() => { load(); }, []);

  function set(key: string) { return (v: string) => setDraft(d => ({ ...d, [key]: v })); }

  async function save() {
    setSaving(true);
    if (editing) {
      await fetch(`/api/admin/announcements/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
    } else {
      await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
    }
    setSaving(false);
    setEditing(null);
    setDraft(emptyAnnouncement);
    load();
  }

  function startEdit(item: Announcement) {
    setEditing(item);
    setDraft({
      tagEn: item.tagEn ?? "", tagVi: item.tagVi ?? "", icon: item.icon,
      titleEn: item.titleEn, titleVi: item.titleVi,
      bodyEn: item.bodyEn, bodyVi: item.bodyVi,
      ctaEn: item.ctaEn ?? "", ctaVi: item.ctaVi ?? "",
      imageSrc: item.imageSrc ?? "", imageAlt: item.imageAlt ?? "",
      order: item.order,
    });
  }

  async function del(id: number) {
    if (!confirm("Delete this announcement?")) return;
    await fetch(`/api/admin/announcements/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Announcements" count={items.length} />

      <div className="space-y-2">
        {items.map(item => (
          <div key={item.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-sm font-semibold text-gray-800">{item.titleEn}</p>
                <p className="text-xs text-gray-400">{item.titleVi}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(item)} className="text-xs text-blue-600 hover:underline">Edit</button>
              <button onClick={() => del(item.id)} className="text-xs text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-gray-200 rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-700">{editing ? "Edit announcement" : "Add announcement"}</h3>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Icon (emoji)" value={draft.icon} onChange={set("icon")} />
          <Field label="Order" value={String(draft.order)} onChange={v => setDraft(d => ({ ...d, order: Number(v) }))} />
        </div>
        <BiField label="Tag (optional)" en={draft.tagEn} vi={draft.tagVi} setEn={set("tagEn")} setVi={set("tagVi")} />
        <BiField label="Title" en={draft.titleEn} vi={draft.titleVi} setEn={set("titleEn")} setVi={set("titleVi")} />
        <BiField label="Body" en={draft.bodyEn} vi={draft.bodyVi} setEn={set("bodyEn")} setVi={set("bodyVi")} textarea />
        <BiField label="CTA (optional)" en={draft.ctaEn} vi={draft.ctaVi} setEn={set("ctaEn")} setVi={set("ctaVi")} />

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2">Image (optional)</label>
          <ImageUploader
            current={draft.imageSrc}
            onUploaded={url => setDraft(d => ({ ...d, imageSrc: url }))}
          />
        </div>

        <div className="flex gap-3">
          <SaveBtn saving={saving} onClick={save} />
          {editing && (
            <button onClick={() => { setEditing(null); setDraft(emptyAnnouncement); }} className="text-sm text-gray-500 hover:text-gray-700">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── section: schedule ────────────────────────────────────────────────────────

const emptySession = {
  dayEn: "", dayVi: "", dayFullEn: "", dayFullVi: "",
  titleEn: "", titleVi: "", location: "",
  timeEn: "", timeVi: "", levelEn: "", levelVi: "", icon: "🗓️", order: 0,
};

function ScheduleSection() {
  const [items, setItems] = useState<Session[]>([]);
  const [editing, setEditing] = useState<Session | null>(null);
  const [draft, setDraft] = useState(emptySession);
  const [saving, setSaving] = useState(false);

  async function load() {
    const data = await fetch("/api/admin/schedule").then(r => r.json());
    setItems(data);
  }
  useEffect(() => { load(); }, []);

  function set(key: string) { return (v: string) => setDraft(d => ({ ...d, [key]: v })); }

  async function save() {
    setSaving(true);
    if (editing) {
      await fetch(`/api/admin/schedule/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
    } else {
      await fetch("/api/admin/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
    }
    setSaving(false);
    setEditing(null);
    setDraft(emptySession);
    load();
  }

  function startEdit(item: Session) {
    setEditing(item);
    setDraft({ ...item });
  }

  async function del(id: number) {
    if (!confirm("Delete this session?")) return;
    await fetch(`/api/admin/schedule/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Schedule" count={items.length} />

      <div className="space-y-2">
        {items.map(item => (
          <div key={item.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-sm font-semibold text-gray-800">{item.titleEn} — {item.location}</p>
                <p className="text-xs text-gray-400">{item.timeEn}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(item)} className="text-xs text-blue-600 hover:underline">Edit</button>
              <button onClick={() => del(item.id)} className="text-xs text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-gray-200 rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-700">{editing ? "Edit session" : "Add session"}</h3>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Icon (emoji)" value={draft.icon} onChange={set("icon")} />
          <Field label="Location" value={draft.location} onChange={set("location")} />
        </div>
        <BiField label="Day abbrev (e.g. SAT / T7)" en={draft.dayEn} vi={draft.dayVi} setEn={set("dayEn")} setVi={set("dayVi")} />
        <BiField label="Day full (e.g. Saturday)" en={draft.dayFullEn} vi={draft.dayFullVi} setEn={set("dayFullEn")} setVi={set("dayFullVi")} />
        <BiField label="Title" en={draft.titleEn} vi={draft.titleVi} setEn={set("titleEn")} setVi={set("titleVi")} />
        <BiField label="Time" en={draft.timeEn} vi={draft.timeVi} setEn={set("timeEn")} setVi={set("timeVi")} />
        <BiField label="Level" en={draft.levelEn} vi={draft.levelVi} setEn={set("levelEn")} setVi={set("levelVi")} />

        <div className="flex gap-3">
          <SaveBtn saving={saving} onClick={save} />
          {editing && (
            <button onClick={() => { setEditing(null); setDraft(emptySession); }} className="text-sm text-gray-500 hover:text-gray-700">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── section: members ─────────────────────────────────────────────────────────

const emptyMember = {
  nicknameEn: "", nicknameVi: "", descEn: "", descVi: "",
  emoji: "😊", hat: "🧢", imageSrc: "", order: 0,
};

function MembersSection() {
  const [items, setItems] = useState<Member[]>([]);
  const [editing, setEditing] = useState<Member | null>(null);
  const [draft, setDraft] = useState(emptyMember);
  const [saving, setSaving] = useState(false);

  async function load() {
    const data = await fetch("/api/admin/members").then(r => r.json());
    setItems(data);
  }
  useEffect(() => { load(); }, []);

  function set(key: string) { return (v: string) => setDraft(d => ({ ...d, [key]: v })); }

  async function save() {
    setSaving(true);
    if (editing) {
      await fetch(`/api/admin/members/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
    } else {
      await fetch("/api/admin/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
    }
    setSaving(false);
    setEditing(null);
    setDraft(emptyMember);
    load();
  }

  function startEdit(item: Member) {
    setEditing(item);
    setDraft({
      nicknameEn: item.nicknameEn, nicknameVi: item.nicknameVi,
      descEn: item.descEn, descVi: item.descVi,
      emoji: item.emoji, hat: item.hat,
      imageSrc: item.imageSrc ?? "", order: item.order,
    });
  }

  async function del(id: number) {
    if (!confirm("Remove this member?")) return;
    await fetch(`/api/admin/members/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Members" count={items.length} />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map(item => (
          <div key={item.id} className="bg-gray-50 rounded-xl p-3 text-center relative group">
            <div className="text-3xl mb-1">{item.emoji}</div>
            <p className="text-xs font-bold text-gray-700">{item.nicknameEn}</p>
            <p className="text-[10px] text-gray-400">{item.descEn}</p>
            <div className="absolute top-2 right-2 hidden group-hover:flex gap-1">
              <button onClick={() => startEdit(item)} className="text-[10px] text-blue-600 hover:underline">Edit</button>
              <button onClick={() => del(item.id)} className="text-[10px] text-red-500 hover:underline">Del</button>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-gray-200 rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-700">{editing ? "Edit member" : "Add member"}</h3>

        <div className="grid grid-cols-3 gap-3">
          <Field label="Emoji" value={draft.emoji} onChange={set("emoji")} />
          <Field label="Hat emoji" value={draft.hat} onChange={set("hat")} />
          <Field label="Order" value={String(draft.order)} onChange={v => setDraft(d => ({ ...d, order: Number(v) }))} />
        </div>
        <BiField label="Nickname" en={draft.nicknameEn} vi={draft.nicknameVi} setEn={set("nicknameEn")} setVi={set("nicknameVi")} />
        <BiField label="Description" en={draft.descEn} vi={draft.descVi} setEn={set("descEn")} setVi={set("descVi")} />

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-2">Photo (optional)</label>
          <ImageUploader
            current={draft.imageSrc}
            onUploaded={url => setDraft(d => ({ ...d, imageSrc: url }))}
          />
        </div>

        <div className="flex gap-3">
          <SaveBtn saving={saving} onClick={save} />
          {editing && (
            <button onClick={() => { setEditing(null); setDraft(emptyMember); }} className="text-sm text-gray-500 hover:text-gray-700">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── section: gallery ─────────────────────────────────────────────────────────

function GallerySection() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [dbCategories, setDbCategories] = useState<Category[]>([]);
  const [uploading, setUploading] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [uploadCategory, setUploadCategory] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editCategory, setEditCategory] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function load() {
    const data = await fetch("/api/admin/gallery").then(r => r.json());
    setPhotos(data);
  }
  async function loadCategories() {
    const data = await fetch("/api/admin/gallery-categories").then(r => r.json());
    setDbCategories(data);
  }
  useEffect(() => { load(); loadCategories(); }, []);

  const categoryNames = dbCategories.map(c => c.name);

  async function addCategory() {
    const trimmed = newCategory.trim();
    if (!trimmed || categoryNames.includes(trimmed)) return;
    const res = await fetch("/api/admin/gallery-categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: trimmed }),
    });
    if (res.ok) {
      setUploadCategory(trimmed);
      setActiveCategory(trimmed);
      setNewCategory("");
      loadCategories();
    }
  }

  async function deleteCategory(id: number, name: string) {
    if (!confirm(`Delete category "${name}"?`)) return;
    await fetch(`/api/admin/gallery-categories/${id}`, { method: "DELETE" });
    loadCategories();
  }

  async function handleFiles(files: FileList) {
    setUploading(true);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fd = new FormData();
      fd.append("file", file);
      const { url } = await fetch(`/api/admin/upload?filename=${encodeURIComponent(file.name)}`, {
        method: "POST", body: fd,
      }).then(r => r.json());

      await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          src: url, altEn: file.name.replace(/\.[^.]+$/, ""),
          aspect: "square", category: uploadCategory, order: photos.length + i,
        }),
      });
    }
    setUploading(false);
    load();
  }

  async function del(id: number) {
    if (!confirm("Remove from gallery?")) return;
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    load();
  }

  async function saveCategory(id: number) {
    await fetch(`/api/admin/gallery/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category: editCategory }),
    });
    setEditingId(null);
    load();
  }

  const filtered = activeCategory === "all" ? photos : photos.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-6">
      <SectionHeader title="Gallery" count={photos.length} />

      {/* Category manager */}
      <div className="bg-gray-50 rounded-xl p-4 space-y-3">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Categories</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`text-xs px-3 py-1 rounded-full border transition ${activeCategory === "all" ? "bg-[#2D5016] text-white border-[#2D5016]" : "bg-white text-gray-600 border-gray-200 hover:border-[#2D5016]"}`}
          >
            All photos
          </button>
          {dbCategories.map(cat => (
            <div key={cat.id} className="flex items-center gap-0.5">
              <button
                onClick={() => setActiveCategory(cat.name)}
                className={`text-xs px-3 py-1 rounded-l-full border transition ${activeCategory === cat.name ? "bg-[#2D5016] text-white border-[#2D5016]" : "bg-white text-gray-600 border-gray-200 hover:border-[#2D5016]"}`}
              >
                {cat.name} ({photos.filter(p => p.category === cat.name).length})
              </button>
              <button
                onClick={() => deleteCategory(cat.id, cat.name)}
                className="text-xs px-2 py-1 rounded-r-full border border-l-0 border-gray-200 bg-white text-red-400 hover:bg-red-50 transition"
                title="Delete category"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={newCategory}
            onChange={e => setNewCategory(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addCategory()}
            placeholder="New category name…"
            className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5016]/20"
          />
          <button onClick={addCategory} className="bg-[#2D5016] text-white text-sm rounded-lg px-4 py-1.5 hover:bg-[#3a6b1e] transition">
            + Add
          </button>
        </div>
      </div>

      {/* Upload */}
      <div className="flex items-center gap-3">
        <select
          value={uploadCategory}
          onChange={e => setUploadCategory(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5016]/20"
        >
          <option value="">No category</option>
          {categoryNames.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button
          onClick={() => inputRef.current?.click()}
          className="bg-[#2D5016] text-white text-sm rounded-xl px-5 py-2.5 hover:bg-[#3a6b1e] transition"
        >
          {uploading ? "Uploading…" : "+ Upload photos"}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={e => { if (e.target.files?.length) handleFiles(e.target.files); }}
      />

      {/* Photo grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {filtered.map(photo => (
          <div key={photo.id} className="relative group aspect-square">
            <img src={photo.src} alt={photo.altEn} className="w-full h-full object-cover rounded-xl" />

            {photo.category && (
              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded-full">
                {photo.category}
              </span>
            )}

            <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-1.5 p-2">
              {editingId === photo.id ? (
                <div className="w-full space-y-1" onClick={e => e.stopPropagation()}>
                  <select
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value)}
                    className="w-full text-xs rounded px-1.5 py-1 focus:outline-none"
                  >
                    <option value="">No category</option>
                    {categoryNames.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <div className="flex gap-1">
                    <button onClick={() => saveCategory(photo.id)} className="flex-1 bg-green-500 text-white text-[9px] rounded py-0.5">Save</button>
                    <button onClick={() => setEditingId(null)} className="flex-1 bg-gray-400 text-white text-[9px] rounded py-0.5">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => { setEditingId(photo.id); setEditCategory(photo.category || ""); }}
                    className="bg-white/90 text-gray-800 text-[10px] rounded-full px-2.5 py-0.5 w-full text-center"
                  >
                    ✎ Category
                  </button>
                  <button
                    onClick={() => del(photo.id)}
                    className="bg-red-500 text-white text-[10px] rounded-full px-2.5 py-0.5 w-full text-center"
                  >
                    × Remove
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── main page ────────────────────────────────────────────────────────────────

const TABS = ["Hero", "Announcements", "Schedule", "Members", "Gallery"] as const;
type Tab = typeof TABS[number];

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("Hero");

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <div className="bg-[#2D5016] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🏓</span>
          <span className="font-bold">Pickleball Club Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" target="_blank" className="text-sm text-white/70 hover:text-white transition">
            View site ↗
          </a>
          <button onClick={logout} className="text-sm text-white/70 hover:text-white transition">
            Logout
          </button>
        </div>
      </div>

      <div className="border-b border-gray-200 bg-white px-6 flex gap-1 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-sm font-semibold px-4 py-3 border-b-2 transition whitespace-nowrap ${
              tab === t
                ? "border-[#2D5016] text-[#2D5016]"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {tab === "Hero" && <HeroSection />}
        {tab === "Announcements" && <AnnouncementsSection />}
        {tab === "Schedule" && <ScheduleSection />}
        {tab === "Members" && <MembersSection />}
        {tab === "Gallery" && <GallerySection />}
      </div>
    </div>
  );
}
