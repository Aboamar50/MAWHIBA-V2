import { useState, useEffect, type ComponentType, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  BarChart3,
  CalendarDays,
  ChevronLeft,
  CircleUserRound,
  ClipboardList,
  Crown,
  Facebook,
  GalleryVerticalEnd,
  Instagram,
  Menu,
  Search,
  Shield,

  Sparkles,
  Trophy,
  UsersRound,
Users,
  Compass,  
  X,
  Youtube,
  Home,
  Store,
  User,
  Star,
  Bell,
  Mail,
  Clock,
  Bookmark,
  Calendar,
  Bot,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
const navItems = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/clubs", label: "كرة القدم", icon: Shield },
  { href: "/matches", label: "المباريات", icon: ClipboardList },
  { href: "/competitions", label: "المنافسات", icon: Trophy },
  { href: "/news", label: "الأخبار", icon: ClipboardList },
  { href: "/live", label: "لايف", icon: Sparkles },
];


export function MawhibaMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-lockup ${compact ? "brand-lockup--compact" : ""}`} aria-label="موهبة">
      <svg className="brand-mark" viewBox="0 0 56 56" role="img" aria-label="شعار موهبة">
        <defs>
          <linearGradient id="orbitBlue" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#36b7ff" />
            <stop offset="1" stopColor="#2272ff" />
          </linearGradient>
          <linearGradient id="orbitGreen" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0" stopColor="#53f04d" />
            <stop offset="1" stopColor="#8bff3e" />
          </linearGradient>
        </defs>
        <circle cx="28" cy="28" r="14" fill="#f4f7ff" opacity=".96" />
        <path d="M5 35C13 15 34 7 48 17" fill="none" stroke="url(#orbitBlue)" strokeWidth="7" strokeLinecap="round" />
        <path d="M8 44C24 48 43 37 47 20" fill="none" stroke="url(#orbitGreen)" strokeWidth="6" strokeLinecap="round" />
        <path d="M11 16C20 28 35 39 50 37" fill="none" stroke="#ff7137" strokeWidth="5" strokeLinecap="round" opacity=".92" />
        <path d="M22 20l5-3 7 4-1 8-7 4-6-5z" fill="#172d53" />
        <circle cx="29" cy="28" r="2.5" fill="#fff" />
      </svg>
      <div className="brand-wordmark">
        <strong>موهبة</strong>
        {!compact && <span>Mawhiba</span>}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <>
    <header className="site-header">
      <div className="site-header__inner">
        <button className="icon-button mobile-only" onClick={() => setOpen((value) => !value)} aria-label="فتح القائمة">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <Link href="/" className="header-brand" onClick={() => setOpen(false)}>
   <img src="/mawhiba-logo.png" alt="موهبة Mawhiba" className="h-24 w-auto object-contain" />
      </Link><button
        type="button"
        className="lang-toggle-btn"
        onClick={(e) => {
          const btn = e.currentTarget;
          const isEn = btn.textContent?.trim() === "AR";
          const nextLang = isEn ? "ar" : "en";
          btn.textContent = nextLang === "ar" ? "EN" : "AR";
          document.documentElement.lang = nextLang;
          document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
        }}
        aria-label="تبديل اللغة"
        style={{
          marginInlineEnd: "50px",
          padding: "5px 12px",
          borderRadius: "8px",
          border: "none",
          background: "#a3e635",
          color: "#09090b",
          fontSize: "12px",
          fontWeight: 800,
          cursor: "pointer",
        }}
      >
        EN
      </button>
      
      <nav className="desktop-nav" aria-label="التنقل الرئيسي">
        {navItems.map((item) => {
          const active = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`nav-item ${active ? "is-active" : ""}`}>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
     <button type="button" className="icon-button search-trigger" aria-label="بحث" style={{ marginInlineEnd: "auto", marginInlineStart: "24px" }}><Search size={18} /></button>
<div className="header-actions"style={{ gap: "18px" }}>
  <img
    src="/yemen-logo.jpg"
    alt="Yemen FIFA"
    className="h-16 w-auto object-contain"
  />
    <Link href="/login" className="login-button">
    <CircleUserRound size={16} />
    <span>تسجيل الدخول</span>
  </Link>


</div>
        </div>
      
      {open && (
        <div className="mobile-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <Link key={item.href} href={item.href} onClick={() => setOpen(false)}><Icon size={18} />{item.label}</Link>;
          })}
          <Link href="/community" onClick={() => setOpen(false)}><Sparkles size={18} />مجتمع موهبة</Link>
          <Link href="/membership" onClick={() => setOpen(false)}><Crown size={18} />العضويات</Link>
        </div>
      )}
    </header><aside className="left-green-rail" aria-label="اختصارات سريعة"><span className="rail-title">عضويتي</span>{[
{ href: "/account?tab=favorites", label: "المفضلة", icon: Star },
        { href: "/account?tab=notifications", label: "التنبيهات", icon: Bell },
  
        { href: "/account?tab=messages", label: "الرسائل", icon: Mail },
  
        { href: "/community", label: "المجتمع", icon: Users },
        { href: "/directory", label: "الدليل الرياضي", icon: Compass },
        { href: "/store", label: "المتجر", icon: ShoppingBag },
        { href: "/chat", label: "الشات", icon: MessageCircle },
        { href: "/account", label: "حسابي", icon: User },
        ].map((entry) => {
        const RailIcon = entry.icon;
        return (
          <Link key={entry.label} href={entry.href} title={entry.label} aria-label={entry.label} className="left-green-rail-item">
            <RailIcon size={18} strokeWidth={2.2} color="#a3e635" />
          </Link>
        );
      })}</aside>

    
  
  
  </>
    );
    
    
    
  
  }
export function SiteFooter() {
const [stats, setStats] = useState({ today: 1, total: 1 });

useEffect(() => {
  const todayKey = new Date().toISOString().slice(0, 10);
  const savedDate = localStorage.getItem("mawhiba_visit_date");
  let todayCount = Number(localStorage.getItem("mawhiba_today_visits") || "0");
  let totalCount = Number(localStorage.getItem("mawhiba_total_visits") || "0");

  if (savedDate !== todayKey) {
    todayCount = 0;
    localStorage.setItem("mawhiba_visit_date", todayKey);
  }

  if (!sessionStorage.getItem("mawhiba_counted")) {
    todayCount += 1;
    totalCount += 1;
    localStorage.setItem("mawhiba_today_visits", String(todayCount));
    localStorage.setItem("mawhiba_total_visits", String(totalCount));
    sessionStorage.setItem("mawhiba_counted", "1");
  }

  setStats({ today: todayCount, total: totalCount });
}, []);
  return (
    <footer className="site-footer">
  <div className="footer-grid">
       <div className="footer-brand">
          <img src="/mawhiba-logo.png" alt="موهبة Mawhiba" className="h-24 w-auto object-contain" />
          

        منصة موهبة لكرة القدم الشاملة
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px" }}>
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 12px",
      borderRadius: "999px",
      background: "rgba(74, 222, 128, 0.12)",
      border: "1px solid rgba(74, 222, 128, 0.35)",
      color: "#4ade80",
      fontSize: "13px",
      fontWeight: 700,
    }}
  >
    زوار اليوم: {stats.today.toLocaleString("en-US")}
  </span>
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 12px",
      borderRadius: "999px",
      background: "rgba(54, 183, 255, 0.12)",
      border: "1px solid rgba(54, 183, 255, 0.35)",
      color: "#38bdf8",
      fontSize: "13px",
      fontWeight: 700,
    }}
  >
   
   </span>
    <div className="socials"><span><Youtube size={16} /></span><span><Facebook size={16} /></span><span><Instagram size={16} /></span><span><a href="https://www.tiktok.com/@mawhiba" target="_blank" rel="noreferrer" aria-label="تيك توك" style={{ color: "inherit", display: "inline-flex", alignItems: "center" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg></a></span></div>
    </div>
        </div>
      


      </div>
<div className="container footer-bottom"><span>© 2026 موهبة – أكثر من مجرد لعبة</span><span>صُمم بشغف لكرة القدم</span></div>
    </footer>
  );
}

export function PageShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className="app-shell"><SiteHeader /><main className={wide ? "page-main page-main--wide" : "page-main"}>{children}</main><SiteFooter /></div>;
}

export function SectionHeading({ eyebrow, title, description, href, action = "عرض الكل" }: { eyebrow?: string; title: string; description?: string; href?: string; action?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{href && <Link href={href} className="text-link">{action}<ChevronLeft size={16} /></Link>}</div>;
}

export function PageHero({ eyebrow, title, description, accent = "green", children }: { eyebrow: string; title: string; description: string; accent?: "green" | "blue" | "orange"; children?: ReactNode }) {
  return <section className={`page-hero page-hero--${accent}`}><div className="page-hero__content"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children}</div><div className="page-hero__glow" /></section>;
}

export function TeamBadge({ initials, color, size = "md" }: { initials: string; color: string; size?: "sm" | "md" | "lg" }) {
  return <span className={`team-badge team-badge--${size}`} style={{ "--badge-color": color } as React.CSSProperties}>{initials}</span>;
}

export function StatTile({ label, value, change, icon: Icon, tone = "blue" }: { label: string; value: string; change?: string; icon: ComponentType<{ size?: number }>; tone?: "blue" | "green" | "orange" }) {
  return <div className={`stat-tile stat-tile--${tone}`}><div className="stat-tile__icon"><Icon size={19} /></div><div><span>{label}</span><strong>{value}</strong>{change && <small>{change}</small>}</div></div>;
}

export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="filter-bar"><div className="filter-search"><Search size={17} /><input placeholder="ابحث في موهبة..." /></div>{children}</div>;
}

export function EmptyAction({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return <div className="empty-action"><Sparkles size={28} /><h3>{title}</h3><p>{description}</p><Link href={href} className="primary-button">{label}<ChevronLeft size={16} /></Link></div>;
}

export function MatchRow({ match, compact = false }: { match: { id: string; time: string; date: string; home: string; away: string; homeShort: string; awayShort: string; homeColor: string; awayColor: string; competition: string; status: string; score?: string }; compact?: boolean }) {
  return <div className={`match-row ${compact ? "match-row--compact" : ""}`}><div className="match-meta"><span>{match.date}</span><small>{match.competition}</small></div><div className="match-side"><span>{match.home}</span><TeamBadge initials={match.homeShort} color={match.homeColor} size="sm" /></div><div className="match-score"><strong>{match.score ?? match.time}</strong><small>{match.status}</small></div><div className="match-side match-side--away"><TeamBadge initials={match.awayShort} color={match.awayColor} size="sm" /><span>{match.away}</span></div></div>;
}

export function LogoStrip({ items }: { items: { name: string; initials: string; color: string }[] }) {
  return <div className="logo-strip">{items.map((item) => <div className="logo-chip" key={item.name}><TeamBadge initials={item.initials} color={item.color} size="sm" /><span>{item.name}</span></div>)}</div>;
}

export function TableHeader({ children }: { children: ReactNode }) { return <div className="table-header">{children}</div>; }

export const utilityIcons = { CalendarDays, ShoppingBag, Crown, Trophy };

