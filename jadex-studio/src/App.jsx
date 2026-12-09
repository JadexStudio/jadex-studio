import { useEffect, useMemo, useState } from "react";
import {
  Search, ShoppingCart, Sun, Moon, Zap, ShieldCheck, BadgeCheck, Headset, User,
  Gift, Check, ChevronRight, Film, KeyRound, Gamepad2, Palette, GraduationCap,
  Globe, Smartphone, Monitor, Gem, LayoutTemplate, Wifi, Shield, Music, PenTool,
  BookOpen, Cloud, Ticket, Presentation,
} from "lucide-react";
import { categories, products } from "./data.js";

const ICONS = {
  Film, KeyRound, Gamepad2, Palette, GraduationCap, Globe, Smartphone, Monitor,
  Gem, LayoutTemplate, Wifi, Shield, Music, PenTool, BookOpen, Cloud, Ticket,
  Presentation, Zap,
};
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const disc = (p) => Math.round((1 - p.price / p.old) * 100);

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const s = localStorage.getItem("jadex-theme");
      if (s) return s;
    } catch {}
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("jadex-theme", theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function useCountdown(seconds) {
  const [end] = useState(() => Date.now() + seconds * 1000);
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000))), 1000);
    return () => clearInterval(id);
  }, [end]);
  const p = (x) => String(x).padStart(2, "0");
  return [p(Math.floor(left / 3600)), p(Math.floor((left % 3600) / 60)), p(left % 60)];
}

function ProductCard({ p, onAdd }) {
  const Icon = ICONS[p.icon] || Gift;
  return (
    <article className="card">
      <div className="img" style={{ "--h": p.hue }}>
        <Icon size={48} strokeWidth={1.5} />
        {disc(p) > 0 && <span className="tag">-{disc(p)}%</span>}
      </div>
      <div className="bd">
        <h3>{p.name}</h3>
        <div className="pr">{rp(p.price)}{p.old > p.price && <s>{rp(p.old)}</s>}</div>
        <div className="mt">Min. pesanan: {p.unit}</div>
        <div className="mt">{p.sold.toLocaleString("id-ID")} terjual</div>
        <div className="ver"><BadgeCheck size={14} /> Penjual terverifikasi</div>
        <button className="add" onClick={() => onAdd(p)}>Tambah ke keranjang</button>
      </div>
    </article>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [cat, setCat] = useState(null);
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
  const [h, m, s] = useCountdown(5 * 3600 + 42 * 60);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const list = useMemo(
    () => products.filter((p) => (!cat || p.cat === cat) && p.name.toLowerCase().includes(query)),
    [cat, query]
  );
  const flash = products.filter((p) => disc(p) > 55).slice(0, 6);
  const add = (p) => { setCart((c) => [...c, p]); setToast("Ditambahkan: " + p.name); };
  const search = (e) => {
    e.preventDefault();
    setQuery(q.trim().toLowerCase());
    document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
  };
  const pickCat = (id) => {
    setCat((c) => (c === id ? null : id));
    document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="top"><div className="w">
        <span>Selamat datang di Jadex Store</span>
        <span>Pengiriman instan via email &amp; WhatsApp</span>
      </div></div>

      <header>
        <div className="w hd">
          <a className="logo" href="#"><span className="mark"><Gem size={18} /></span>Jadex Store</a>
          <form className="sb" onSubmit={search} role="search">
            <select value={cat || ""} onChange={(e) => setCat(e.target.value || null)} aria-label="Kategori">
              <option value="">Semua</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Cari akun premium, lisensi, voucher game…" aria-label="Cari produk" />
            <button type="submit"><Search size={16} /> Cari</button>
          </form>
          <div className="act">
            <button onClick={() => setToast(cart.length ? cart.length + " produk di keranjang" : "Keranjang masih kosong")} aria-label="Keranjang">
              <ShoppingCart size={20} /><b>{cart.length}</b>
            </button>
            <button onClick={toggleTheme} aria-label="Ganti tema">
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main className="w">
        <section className="hero">
          <div className="cats">
            {categories.map((c) => {
              const Icon = ICONS[c.icon];
              return (
                <button key={c.id} className={cat === c.id ? "on" : ""} onClick={() => pickCat(c.id)}>
                  <Icon size={18} />{c.name}
                </button>
              );
            })}
          </div>
          <div className="ban">
            <h1>Produk digital terlengkap, harga grosir</h1>
            <p>Akun premium, lisensi software, voucher game, dan template dari pemasok terverifikasi. Dikirim dalam hitungan menit.</p>
            <a className="btn" href="#produk">Belanja sekarang</a>
            <Gift className="em" size={150} strokeWidth={1} aria-hidden="true" />
          </div>
          <aside className="me">
            <div className="av"><User size={22} /></div>
            <div><b>Halo, selamat datang!</b><div className="mt">Masuk untuk lihat harga khusus anggota.</div></div>
            <button className="b1">Masuk</button>
            <button className="b2">Daftar gratis</button>
            <ul>
              <li><Check size={14} /> Kupon pengguna baru Rp25.000</li>
              <li><Check size={14} /> Perlindungan pembayaran</li>
              <li><Check size={14} /> Garansi uang kembali</li>
            </ul>
          </aside>
        </section>

        <section className="trust">
          <div><Zap size={24} /><span><b>Pengiriman instan</b><small>Kode &amp; akses dalam menit</small></span></div>
          <div><ShieldCheck size={24} /><span><b>Pembayaran aman</b><small>Dana ditahan hingga selesai</small></span></div>
          <div><BadgeCheck size={24} /><span><b>Penjual terverifikasi</b><small>Dicek tim Jadex</small></span></div>
          <div><Headset size={24} /><span><b>Dukungan 24/7</b><small>Chat &amp; WhatsApp</small></span></div>
        </section>

        <section className="sec">
          <div className="sh">
            <h2><Zap size={20} /> Penawaran Kilat</h2>
            <div className="cd">Berakhir dalam <b>{h}</b>:<b>{m}</b>:<b>{s}</b></div>
            <a className="more" href="#produk">Lihat semua <ChevronRight size={16} /></a>
          </div>
          <div className="grid">{flash.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)}</div>
        </section>

        <section className="sec" id="produk">
          <div className="sh">
            <h2>{cat ? categories.find((c) => c.id === cat).name : "Produk Unggulan"}</h2>
            <span className="mt">{list.length} produk</span>
          </div>
          <div className="grid">
            {list.length
              ? list.map((p) => <ProductCard key={p.id} p={p} onAdd={add} />)
              : <div className="empty">Tidak ada produk yang cocok. Coba kata kunci atau kategori lain.</div>}
          </div>
        </section>
      </main>

      <footer><div className="w cp">© 2026 Jadex Store. Semua hak dilindungi.</div></footer>
      <div id="toast" className={toast ? "s" : ""} role="status">{toast}</div>
    </>
  );
}
