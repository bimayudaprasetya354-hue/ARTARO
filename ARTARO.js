import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Rocket,
  Shield,
  Mail,
  Phone,
  MapPin,
  Github,
  Instagram,
  Facebook,
  Globe,
} from "lucide-react";

// ===========================
// WEBSITE PRIBADI – SINGLE FILE
// Teknologi: React + Tailwind + shadcn/ui + Framer Motion + lucide-react
// Cara pakai cepat:
// 1) Ganti semua placeholder teks (nama, bio, kontak, link sosmed) sesuai kebutuhan.
// 2) Tambahkan proyek/portofolio di bagian Portfolio.
// 3) Form kontak ini dummy (tidak kirim email). Sambungkan ke layanan form/API bila diperlukan.
// ===========================

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Tentang" },
  { href: "#services", label: "Layanan" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Kontak" },
];

const services = [
  {
    icon: <Code2 className="h-6 w-6" aria-hidden />,
    title: "Pembuatan Website",
    desc: "Website modern, cepat, mobile-friendly untuk profil, toko, atau landing page.",
    tag: "Web Dev",
  },
  {
    icon: <Rocket className="h-6 w-6" aria-hidden />,
    title: "Optimasi Performa",
    desc: "SEO dasar, kecepatan, dan aksesibilitas supaya mudah ditemukan dan nyaman dipakai.",
    tag: "SEO & Speed",
  },
  {
    icon: <Shield className="h-6 w-6" aria-hidden />,
    title: "Keamanan & Support",
    desc: "Konfigurasi dasar keamanan serta dukungan pasca-launch sederhana.",
    tag: "Support",
  },
];

const projects = [
  {
    title: "Landing Page Produk",
    desc: "Halaman promosi simpel dengan CTA jelas dan performa kencang.",
    link: "#",
  },
  {
    title: "Portfolio Fotografi",
    desc: "Galeri foto responsif dengan grid yang rapi dan ringan.",
    link: "#",
  },
  {
    title: "Company Profile UMKM",
    desc: "Situs profil bisnis dengan informasi layanan dan kontak terintegrasi.",
    link: "#",
  },
];

const socials = [
  { href: "https://github.com/", label: "GitHub", icon: <Github className="h-5 w-5" aria-hidden /> },
  { href: "https://instagram.com/", label: "Instagram", icon: <Instagram className="h-5 w-5" aria-hidden /> },
  { href: "https://facebook.com/", label: "Facebook", icon: <Facebook className="h-5 w-5" aria-hidden /> },
  { href: "https://yourdomain.com", label: "Website", icon: <Globe className="h-5 w-5" aria-hidden /> },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function WebsitePribadiBima() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 antialiased">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="text-lg font-semibold tracking-tight">
            {/* Ganti nama brand */}
            Bima<span className="text-indigo-400">Web</span>
          </a>
          <ul className="hidden gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden md:block">
              <Button className="rounded-2xl">Hubungi Saya</Button>
            </a>
            <button
              className="md:hidden rounded-xl border border-white/10 px-3 py-2 text-sm"
              onClick={() => {
                const el = document.getElementById("mobileMenu");
                el?.classList.toggle("hidden");
              }}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </nav>
        {/* Mobile menu */}
        <div id="mobileMenu" className="mx-auto hidden max-w-6xl px-4 pb-3 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,.2),transparent_50%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Halo, saya <span className="text-indigo-400">Bima</span>
            </h1>
            <p className="mt-4 text-slate-300">
              {/* Ganti deskripsi singkat */}
              Saya membuat website cepat, cantik, dan siap dipakai untuk bisnis, personal brand, atau proyek kreatif Anda.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#portfolio"><Button className="rounded-2xl">Lihat Karya</Button></a>
              <a href="#contact"><Button variant="outline" className="rounded-2xl border-white/20 text-slate-100">Minta Penawaran</Button></a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <Badge variant="secondary" className="bg-white/10 text-slate-100">Responsive</Badge>
              <Badge variant="secondary" className="bg-white/10 text-slate-100">SEO Friendly</Badge>
              <Badge variant="secondary" className="bg-white/10 text-slate-100">Aksesibel</Badge>
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-cyan-400/10 blur-2xl" />
            <Card className="relative rounded-3xl border-white/10 bg-white/5">
              <CardHeader>
                <CardTitle>Website Cepat & Modern</CardTitle>
                <CardDescription>Teknologi terkini, siap online.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>• Skor performa tinggi di perangkat mobile</li>
                  <li>• Navigasi halus & UI bersih</li>
                  <li>• Siap integrasi domain & email</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">Tentang Saya</h2>
            <p className="mt-3 text-slate-300">
              {/* Ubah bio singkat di sini */}
              Saya adalah pengembang front‑end yang fokus pada performa, estetika, dan pengalaman pengguna. Saya senang membangun antarmuka yang sederhana, cepat, dan mudah dipahami.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Card className="rounded-2xl border-white/10 bg-white/5">
                <CardContent className="flex items-center gap-3 p-4 text-sm text-slate-300">
                  <Mail className="h-5 w-5" aria-hidden />
                  <span>bima@email.com</span>
                </CardContent>
              </Card>
              <Card className="rounded-2xl border-white/10 bg-white/5">
                <CardContent className="flex items-center gap-3 p-4 text-sm text-slate-300">
                  <Phone className="h-5 w-5" aria-hidden />
                  <span>+62 8xx-xxxx-xxxx</span>
                </CardContent>
              </Card>
              <Card className="rounded-2xl border-white/10 bg-white/5">
                <CardContent className="flex items-center gap-3 p-4 text-sm text-slate-300">
                  <MapPin className="h-5 w-5" aria-hidden />
                  <span>Tarakan, Kalimantan Utara</span>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="font-medium text-slate-200">Sosial</h3>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-200 hover:bg-white/5">
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-2xl font-semibold">
          Layanan
        </motion.h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {services.map((s) => (
            <motion.div key={s.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <Card className="h-full rounded-2xl border-white/10 bg-white/5">
                <CardHeader className="space-y-1">
                  <div className="flex items-center gap-2 text-indigo-300">{s.icon}<span className="text-xs font-medium text-indigo-300/90">{s.tag}</span></div>
                  <CardTitle className="text-base">{s.title}</CardTitle>
                  <CardDescription>{s.desc}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="mx-auto max-w-6xl px-4 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-2xl font-semibold">
          Portfolio Terbaru
        </motion.h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((p) => (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-indigo-500/10 to-cyan-400/10 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <h3 className="font-medium text-slate-100">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{p.desc}</p>
                <div className="mt-3 text-sm text-indigo-300">Lihat proyek →</div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-2xl font-semibold">
          Kontak
        </motion.h2>
        <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-2 max-w-2xl text-slate-300">
          Punya ide atau butuh website? Kirim pesan lewat form di bawah. Saya akan membalas secepatnya.
        </motion.p>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault();
            alert("Terima kasih! Ini hanya demo. Sambungkan ke API/form handler untuk mengirim pesan.");
          }}
          className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 md:grid-cols-2"
        >
          <div className="grid gap-2">
            <label htmlFor="nama" className="text-sm text-slate-300">Nama</label>
            <Input id="nama" placeholder="Nama lengkap" className="bg-slate-900/50 text-slate-100" required />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm text-slate-300">Email</label>
            <Input id="email" type="email" placeholder="nama@email.com" className="bg-slate-900/50 text-slate-100" required />
          </div>
          <div className="md:col-span-2 grid gap-2">
            <label htmlFor="pesan" className="text-sm text-slate-300">Pesan</label>
            <Textarea id="pesan" placeholder="Ceritakan kebutuhan websitemu..." className="min-h-[120px] bg-slate-900/50 text-slate-100" required />
          </div>
          <div className="md:col-span-2">
            <Button type="submit" className="w-full rounded-2xl">Kirim</Button>
          </div>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} Bima. Semua hak dilindungi.</p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <a href="mailto:bima@email.com" className="inline-flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" />Email</a>
            <a href="tel:+628000000000" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" />Telepon</a>
            <a href="#" className="inline-flex items-center gap-2 hover:text-white"><Github className="h-4 w-4" />GitHub</a>
          </div>
        </div>
      </footer>

      {/* Smooth scroll */}
      <script dangerouslySetInnerHTML={{ __html: `
        document.querySelectorAll('a[href^="#"]').forEach(a => {
          a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (!href || href.length < 2) return;
            const el = document.querySelector(href);
            if (el) {
              e.preventDefault();
              window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
            }
          });
        });
      `}} />
    </div>
  );
}
