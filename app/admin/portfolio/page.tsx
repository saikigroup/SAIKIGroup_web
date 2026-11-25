'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ArrowLeft, Copy, ExternalLink, FileCode2, Pencil, Plus, Trash2, UploadCloud, Globe, Lock, RefreshCw } from 'lucide-react';
import { MAX_PORTFOLIO_BYTES, PORTFOLIO_BUCKET, validPortfolioSlug, type Portfolio } from '@/lib/portfolio';

const base = '/api/admin/portfolio';
const field = 'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none disabled:bg-gray-100';
const secondary = 'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium hover:bg-gray-50 disabled:opacity-50';
const primary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50';
const sizeLabel = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MiB`;
const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100).replace(/-+$/g, '');
const publicLink = (slug: string) => `${(process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== 'undefined' ? window.location.origin : 'https://saiki.id')).replace(/\/$/, '')}/portfolio/${slug}`;
const initial = { title: '', slug: '', client_name: '', published: false };

export default function PortfolioAdmin() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [items, setItems] = useState<Portfolio[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Portfolio | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(initial);
  const [file, setFile] = useState<File | null>(null);
  const [slugEdited, setSlugEdited] = useState(false);
  const [phase, setPhase] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  const request = useCallback(async (method: string, body?: object) => {
    const res = await fetch(base, { method, cache: 'no-store', headers: { 'x-admin-password': sessionStorage.getItem('admin_pw') || '', 'Content-Type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}) });
    if (res.status === 401) { sessionStorage.removeItem('admin_pw'); setAuthenticated(false); throw new Error('Sesi admin berakhir. Login kembali.'); }
    const result = await res.json();
    if (!res.ok || !result.success) throw new Error(result.error || 'Permintaan gagal.');
    return result.data;
  }, []);
  const refresh = useCallback(async () => {
    setLoading(true); setError('');
    try { setItems(await request('GET')); } catch (e) { setError(e instanceof Error ? e.message : 'Gagal memuat portfolio.'); }
    finally { setLoading(false); }
  }, [request]);
  useEffect(() => { if (sessionStorage.getItem('admin_pw')) setAuthenticated(true); }, []);
  useEffect(() => { if (authenticated) void refresh(); }, [authenticated, refresh]);

  async function login(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const res = await fetch('/api/admin/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Login gagal.');
      sessionStorage.setItem('admin_pw', password); setAuthenticated(true); setPassword('');
    } catch (e) { setError(e instanceof Error ? e.message : 'Login gagal.'); }
    finally { setBusy(false); }
  }
  function openForm(item?: Portfolio) {
    setEditing(item || null); setForm(item ? { title: item.title, slug: item.slug, client_name: item.client_name, published: item.published } : initial);
    setFile(null); setSlugEdited(!!item); setFormOpen(true); setError(''); setNotice('');
  }
  function selectFile(f?: File) {
    setError(''); setFile(null);
    if (!f) return;
    if (!/\.html?$/i.test(f.name) || f.name.length > 255 || f.size < 1 || f.size > MAX_PORTFOLIO_BYTES) {
      setError('Pilih file HTML (.html atau .htm) maksimal 20 MiB.'); if (fileInput.current) fileInput.current.value = ''; return;
    }
    setFile(f);
  }
  async function save(e: FormEvent) {
    e.preventDefault(); setError(''); setNotice('');
    if (!validPortfolioSlug(form.slug)) { setError('Gunakan slug huruf kecil, angka dan tanda hubung.'); return; }
    if (!editing && !file) { setError('Pilih file HTML terlebih dahulu.'); return; }
    setBusy(true);
    try {
      const expected_updated_at = editing?.updated_at ?? null;
      const payload: Record<string, unknown> = { action: 'save', ...form, expected_updated_at };
      if (file) {
        setPhase('Menyiapkan upload…');
        const { path, token } = await request('POST', { action: 'prepare', slug: form.slug, filename: file.name, size_bytes: file.size, expected_updated_at });
        const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        if (!url || !key) throw new Error('Konfigurasi Supabase public belum tersedia.');
        const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
        setPhase('Mengunggah HTML ke storage…');
        const { error: uploadError } = await client.storage.from(PORTFOLIO_BUCKET).uploadToSignedUrl(path, token, file, { contentType: 'text/html', upsert: false });
        if (uploadError) throw new Error(`Upload gagal: ${uploadError.message}`);
        payload.object_path = path; payload.filename = file.name;
      }
      setPhase('Menyimpan portfolio…');
      await request('POST', payload);
      setFormOpen(false); setNotice(form.published ? 'Portfolio dipublikasikan. Link sudah bisa dibagikan.' : 'Draft tersimpan. Link belum bisa diakses publik.');
      await refresh();
    } catch (e) { setError(e instanceof Error ? e.message : 'Gagal menyimpan portfolio.'); }
    finally { setBusy(false); setPhase(''); }
  }
  async function toggle(item: Portfolio) {
    setBusy(true); setError(''); setNotice('');
    try { await request('POST', { action: 'save', slug: item.slug, title: item.title, client_name: item.client_name, published: !item.published, expected_updated_at: item.updated_at }); setNotice(item.published ? 'Link dinonaktifkan.' : 'Portfolio dipublikasikan.'); await refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : 'Gagal memperbarui status.'); } finally { setBusy(false); }
  }
  async function remove(item: Portfolio) {
    if (!window.confirm(`Hapus portfolio "${item.title}"? Link publik akan berhenti berfungsi.`)) return;
    setBusy(true); setError(''); setNotice('');
    try { const result = await request('DELETE', { slug: item.slug, expected_updated_at: item.updated_at }); setNotice(result.warning || 'Portfolio dihapus.'); await refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : 'Gagal menghapus.'); } finally { setBusy(false); }
  }
  async function copy(item: Portfolio) {
    try { await navigator.clipboard.writeText(publicLink(item.slug)); setNotice('Link disalin.'); }
    catch { setError(`Salin link secara manual: ${publicLink(item.slug)}`); }
  }
  if (!authenticated) return <main className="min-h-screen flex items-center justify-center p-4"><form onSubmit={login} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg space-y-4"><h1 className="text-xl font-bold">SAIKI Admin</h1><p className="text-sm text-gray-500">Login untuk mengelola portfolio.</p><input className={field} type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />{error && <p className="text-sm text-red-600" role="alert">{error}</p>}<button className={`${primary} w-full`} disabled={busy || !password}>{busy ? 'Logging in…' : 'Login'}</button><a href="/admin" className="block text-center text-sm text-teal-700">Kembali ke admin</a></form></main>;
  const filtered = items.filter(item => `${item.title} ${item.slug} ${item.client_name}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="min-h-screen">
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between"><a href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700"><ArrowLeft size={17} /> SAIKI Admin</a><span className="text-sm font-semibold text-teal-700">Portfolio</span><button className="text-sm text-gray-500 hover:text-red-600" onClick={() => {sessionStorage.removeItem('admin_pw'); setAuthenticated(false); setItems([]); setFormOpen(false); setPassword('');}}>Logout</button></div></header>
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-teal-700">Client showcase</p><h1 className="text-3xl font-bold mt-2">Portfolio webapp</h1><p className="text-sm text-gray-500 mt-2">Upload satu file HTML, atur link, lalu bagikan demo interaktif kepada calon client.</p></div><button className={primary} disabled={busy} onClick={() => openForm()}><Plus size={18}/> Tambah portfolio</button></div>
      <div className="grid grid-cols-3 gap-3">{[{label:'Total',n:items.length},{label:'Published',n:items.filter(x=>x.published).length},{label:'Draft',n:items.filter(x=>!x.published).length}].map(x=><div key={x.label} className="rounded-2xl border border-gray-200 bg-white p-4"><p className="text-xs text-gray-500">{x.label}</p><p className="text-2xl font-bold mt-2">{x.n}</p></div>)}</div>
      {error && <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 break-words" role="alert">{error}</div>}
      {notice && <div className="rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-800" role="status">{notice}</div>}
      {formOpen && <form onSubmit={save} className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between"><h2 className="text-lg font-bold">{editing ? 'Edit portfolio' : 'Portfolio baru'}</h2><button type="button" disabled={busy} onClick={()=>setFormOpen(false)} className={secondary}>Batal</button></div>
        <div className="grid sm:grid-cols-2 gap-4"><label className="text-sm font-medium space-y-2 block">Judul portfolio<input className={field} required maxLength={160} value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value,slug:slugEdited?f.slug:slugify(e.target.value)}))} placeholder="LASA School × Busty Wear" disabled={busy}/></label><label className="text-sm font-medium space-y-2 block">Nama calon client (opsional)<input className={field} maxLength={160} value={form.client_name} onChange={e=>setForm(f=>({...f,client_name:e.target.value}))} disabled={busy}/></label></div>
        <label className="text-sm font-medium space-y-2 block">Slug URL<input className={field} required maxLength={100} value={form.slug} disabled={!!editing||busy} onChange={e=>{setSlugEdited(true);setForm(f=>({...f,slug:e.target.value.toLowerCase()}));}} placeholder="lasabustywearwebapp"/><span className="block text-xs font-normal text-gray-500 break-all">{publicLink(form.slug || 'nama-portfolio')}{editing ? ' · Slug tetap agar link lama tidak berubah.' : ''}</span></label>
        <div className="rounded-xl border-2 border-dashed border-gray-200 p-5 text-center"><UploadCloud size={28} className="mx-auto text-teal-700"/><p className="font-semibold text-sm mt-2">{editing ? 'Ganti file HTML (opsional)' : 'Upload file HTML'}</p><p className="text-xs text-gray-500 mt-1">File mandiri dengan CSS, JavaScript dan gambar tertanam. Maksimal 20 MiB.</p><input ref={fileInput} type="file" accept=".html,.htm,text/html" className="mt-4 max-w-full text-sm" onChange={e=>selectFile(e.target.files?.[0])} disabled={busy}/><p className="mt-3 text-xs text-gray-600 break-all">{file ? `${file.name} · ${sizeLabel(file.size)}` : editing ? `File saat ini: ${editing.filename}` : ''}</p></div>
        <label className="flex items-start gap-3 rounded-xl bg-gray-50 p-4 cursor-pointer"><input type="checkbox" className="mt-1 accent-teal-600" checked={form.published} disabled={busy} onChange={e=>setForm(f=>({...f,published:e.target.checked}))}/><span><strong className="block text-sm">Publish dan aktifkan link publik</strong><span className="block text-xs text-gray-500 mt-1">Siapa pun yang memiliki link dapat membuka demo tanpa login. Jangan unggah data rahasia atau credential.</span></span></label>
        <button className={primary} disabled={busy}>{busy ? phase || 'Menyimpan…' : form.published ? 'Simpan & publish' : 'Simpan draft'}</button>
      </form>}
      <section className="rounded-2xl border border-gray-200 bg-white overflow-hidden"><div className="p-4 flex gap-3 border-b border-gray-100"><input className={field} placeholder="Cari portfolio atau client…" value={search} onChange={e=>setSearch(e.target.value)} aria-label="Cari portfolio"/><button className={secondary} disabled={loading||busy} onClick={()=>void refresh()} aria-label="Refresh"><RefreshCw size={17}/></button></div>
        {loading ? <p className="p-8 text-center text-sm text-gray-500">Memuat portfolio…</p> : filtered.length === 0 ? <div className="p-10 text-center text-gray-500"><FileCode2 size={32} className="mx-auto mb-3 text-gray-400"/><p className="font-medium">{search ? 'Tidak ada hasil pencarian' : 'Belum ada portfolio'}</p><p className="text-sm mt-1">{!search && 'Tambahkan HTML pertama untuk memulai.'}</p></div> : <div className="divide-y divide-gray-100">{filtered.map(item=><article key={item.slug} className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold break-words">{item.title}</h3><span className={`rounded-full px-2 py-1 text-xs font-medium inline-flex items-center gap-1 ${item.published?'bg-teal-50 text-teal-800':'bg-gray-100 text-gray-600'}`}>{item.published?<Globe size={12}/>:<Lock size={12}/>} {item.published?'Published':'Draft'}</span></div><p className="text-xs text-gray-500 mt-1 break-words">{item.client_name ? `${item.client_name} · ` : ''}{item.filename} · {sizeLabel(item.size_bytes)}</p><p className="text-xs text-teal-700 break-all mt-2">{publicLink(item.slug)}</p></div><div className="flex flex-wrap gap-2">{item.published&&<><button className={secondary} onClick={()=>void copy(item)} disabled={busy}><Copy size={14}/> Copy link</button><a href={`/portfolio/${item.slug}`} target="_blank" rel="noopener noreferrer" className={secondary}><ExternalLink size={14}/> Buka</a></>}<button className={secondary} disabled={busy} onClick={()=>openForm(item)}><Pencil size={14}/> Edit</button><button className={secondary} disabled={busy} onClick={()=>void toggle(item)}>{item.published?'Unpublish':'Publish'}</button><button aria-label={`Hapus ${item.title}`} className={`${secondary} text-red-600`} disabled={busy} onClick={()=>void remove(item)}><Trash2 size={14}/></button></div></article>)}</div>}
      </section>
      <p className="text-xs text-gray-500">Link publik tidak ditampilkan pada daftar proyek website dan tidak diminta untuk diindeks mesin pencari. Ini bukan akses privat: link dapat diteruskan kepada orang lain.</p>
    </main></div>;
}
