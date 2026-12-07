import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronLeft,
  Crown,
  FileText,
  Heart,
  LineChart,
  LockKeyhole,
  MessageCircle,
  Play,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Trophy,
  TrendingDown,
  TrendingUp,
  UserRound,
  UsersRound,
  Zap,
} from "lucide-react";
import { useState, useEffect, type ComponentType } from "react";
import { Link, useRoute } from "wouter";
import { clubs, competitions, directory, matches, membershipPlans, news, players, standings, teams } from "@/lib/mockData";
import { EmptyAction, FilterBar, LogoStrip, MatchRow, MawhibaMark, PageHero, PageShell, SectionHeading, StatTile, TeamBadge } from "@/components/mawhiba/AppShell";

function QuickCard({ icon: Icon, label, title, href, tone, detail }: { icon: ComponentType<{ size?: number }>; label: string; title: string; href: string; tone: string; detail: string }) {
  return <Link href={href} className={`quick-card quick-card--${tone}`}><div className="quick-card__top"><span className="quick-card__icon"><Icon size={19} /></span><span>{label}</span></div><strong>{title}</strong><p>{detail}</p><span className="quick-card__link">استكشف <ChevronLeft size={15} /></span></Link>;
}

export function Home() {
  return <PageShell wide>
    <section className="hero container">
      <div className="hero__image" />
      +<div className="hero__video-box"><video autoPlay loop muted playsInline className="herovideo"><source src="/mawhiba-video.mp4" type="video/mp4" /></video></div>
      
      <div className="hero__overlay" />
      <div className="hero__content"><span className="eyebrow hero-eyebrow"><Sparkles size={14} /> منصة كرة القدم الشاملة</span><h1>المستقبل يبدأ<br /><em>من هنا</em></h1><p>كل ما يخص كرة القدم في مكان واحد. تابع فريقك، اكتشف موهبتك، وكن أقرب إلى اللعبة.</p><div className="hero__actions"><Link href="/players" className="primary-button">اكتشف المزيد <ChevronLeft size={17} /></Link><Link href="/register" className="ghost-button">أنشئ ملفك الرياضي <ArrowUpRight size={17} /></Link></div><div className="hero__metrics"><span><strong>+2,400</strong> لاعب وموهبة</span><span><strong>+180</strong> نادي وفريق</span><span><strong>+60</strong> بطولة ومسابقة</span></div></div>
      <div className="hero__side-note"><span>معًا نحو</span><strong>مستقبل أفضل</strong><small>Together for a better future</small></div>
      <div className="hero__dots"><span className="is-active" /><span /><span /></div>
    </section>

<section className="container quick-grid"><QuickCard icon={ShieldIcon} label="الكيانات" title="الأندية" detail="استكشف ملفات الأندية المفضلة" href="/clubs" tone="violet" /><QuickCard icon={ShieldIcon} label="الكيانات" title="الفرق" detail="استكشف ملفات الفرق المفضلة" href="/teams" tone="green" />
<QuickCard icon={CalendarDays} label="المواهب" title="اللاعبون" detail="تعرف على نجوم الملعب والمواهب الصاعدة" href="/players" tone="orange" />
  <QuickCard icon={FileText} label="المحتوى" title="آخر الأخبار" detail="كل جديد من الملاعب المحلية والعالمية" href="/news" tone="blue" />
   <QuickCard icon={ShieldIcon} label="المنافسات" title="جدول الترتيب" detail="متابعة ترتيب الفرق والنقاط" href="/competitions" tone="violet" /> 
<QuickCard icon={CalendarDays} label="المنافسات" title="جدول المباريات" detail="متابعة مواعيد ونتائج المباريات" href="/competitions" tone="green" />
<QuickCard icon={FileText} label="البيانات" title="الإحصائيات" detail="أرقام وإحصائيات اللاعبين والفرق" href="/stats" tone="orange" />
    <QuickCard icon={FileText} label="التحليل" title="المحللون" detail="قراءات فنية وتحليلات المباريات" href="/news" tone="blue" /></section>

    <section className="container home-section"><SectionHeading eyebrow="المنافسة مستمرة" title="أبرز البطولات" href="/competitions" /><div className="competition-grid">{competitions.slice(0, 3).map((item) => <CompetitionCard item={item} key={item.id} />)}</div></section>

    <section className="container home-section home-lower-grid"><div className="video-card"><div className="video-card__image"><img src="/mawhiba-hero.jpg" alt="أجواء ملعب كرة القدم" /><span className="play-button"><Play size={23} fill="currentColor" /></span></div><div><span className="eyebrow">شاهد موهبة</span><h3>أكثر من مجرد لعبة</h3><p>قصص اللاعبين، كواليس البطولات، ولحظات لا تنسى.</p></div></div><div className="membership-teaser"><div className="membership-teaser__crown"><Crown size={27} /></div><span className="eyebrow">مزايا حصرية</span><h3>العضويات والاشتراكات</h3><p>كن أقرب إلى اللعبة مع مزايا مصممة لعشاق كرة القدم.</p><Link href="/membership" className="green-link">استعرض العضويات <ChevronLeft size={15} /></Link></div></section>
  </PageShell>;
}

function ShieldIcon({ size }: { size?: number }) { return <ShieldGlyph size={size} />; }
function ShieldGlyph({ size = 20 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 3 20 6v5c0 5.2-3.3 8.4-8 10-4.7-1.6-8-4.8-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-4.8" /></svg>; }

function NewsCard({ item, featured = false }: { item: typeof news[number]; featured?: boolean }) {
  return <Link href={`/news/${item.id}`} className={`news-card ${featured ? "news-card--featured" : ""}`}><div className={`news-card__image news-card__image--${item.accent}`} style={{ backgroundImage: `url(${item.image})` }}><span>{item.category}</span></div><div className="news-card__body"><small>{item.time}</small><h3>{item.title}</h3><p>{item.excerpt}</p><span className="text-link">اقرأ الخبر <ChevronLeft size={14} /></span></div></Link>;
}

function CompetitionCard({ item }: { item: typeof competitions[number] }) {
  return <Link href={`/competitions/${item.id}`} className="competition-card"><div className="competition-card__art" style={{ "--accent": item.color } as React.CSSProperties}><TrophyIcon /><span>{item.status}</span></div><div className="competition-card__body"><span>{item.season}</span><h3>{item.name}</h3><div><small>{item.teams} فريقًا مشاركًا</small><b>{item.champion}</b></div></div></Link>;
}
function TrophyIcon() { return <svg viewBox="0 0 54 54" width="52" height="52" fill="none"><path d="M17 8h20v12c0 8-4 13-10 15-6-2-10-7-10-15V8Z" stroke="currentColor" strokeWidth="2.2" /><path d="M17 13H9v3c0 7 4 11 10 11M37 13h8v3c0 7-4 11-10 11M27 35v8M19 46h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>; }

function ClubCard({ club }: { club: typeof clubs[number] }) {
  return <Link href={`/clubs/${club.id}`} className="club-card"><div className="club-card__logo"><TeamBadge initials={club.initials} color={club.color} size="lg" /></div><div><span>{club.city}</span><h3>{club.name}</h3><small>{club.followers} متابع</small></div><ChevronLeft size={19} /></Link>;
}

export function NewsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="من قلب الحدث" title="الأخبار" description="آخر الأخبار والتحليلات من الملاعب المحلية والعالمية." accent="blue" /><FilterBar><button className="filter-pill is-active">الكل</button><button className="filter-pill">محلي</button><button className="filter-pill">عالمي</button><button className="filter-pill">مواهب</button></FilterBar><div className="news-grid news-grid--listing">{news.map((item) => <NewsCard item={item} featured={false} key={item.id} />)}</div></div></PageShell>; }

export function NewsDetailPage() { const [, params] = useRoute("/news/:id"); const item = news.find((entry) => entry.id === params?.id) ?? news[0]; return <PageShell><div className="container detail-page"><Link href="/news" className="back-link"><ChevronLeft size={15} /> العودة إلى الأخبار</Link><span className="eyebrow">{item.category}</span><h1>{item.title}</h1><div className="detail-meta">{item.time} <span>•</span> بقلم فريق موهبة</div><img className="detail-cover" src={item.image} alt="" /><div className="detail-copy"><p>{item.excerpt}</p><p>في موهبة نتابع التفاصيل التي تصنع الفرق، من أخبار الأندية إلى رحلة اللاعبين والمواهب الصاعدة. هذه الصفحة نموذج جاهز لعرض المقال الكامل مع الصور والوسائط والتعليقات.</p><blockquote>كرة القدم ليست نتيجة فقط، بل قصة تبدأ قبل صافرة البداية.</blockquote><p>يمكن للمطور لاحقًا ربط هذه الصفحة بنظام إدارة المحتوى أو API، مع إضافة المشاركة والحفظ والتعليقات.</p></div></div></PageShell>; }

export function ClubsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="الكيانات الرياضية" title="الأندية" description="استكشف الأندية، تاريخها، فرقها، ولاعبيها في مكان واحد." /><FilterBar><button className="filter-pill is-active">كل المدن</button><button className="filter-pill">الرياض</button><button className="filter-pill">جدة</button><button className="filter-pill">الخبر</button></FilterBar><div className="club-grid club-grid--listing">{clubs.map((club) => <ClubCard club={club} key={club.id} />)}</div></div></PageShell>; }

export function ClubDetailPage() { const [, params] = useRoute("/clubs/:id"); const club = clubs.find((entry) => entry.id === params?.id) ?? clubs[0]; const clubPlayers = players.filter((player) => player.club === club.name); return <PageShell><div className="container detail-page"><Link href="/clubs" className="back-link"><ChevronLeft size={15} /> كل الأندية</Link><div className="entity-header"><TeamBadge initials={club.initials} color={club.color} size="lg" /><div><span className="eyebrow">ملف النادي</span><h1>{club.name}</h1><p>{club.city} · تأسس {club.founded} · {club.stadium}</p></div><button className="outline-button"><Heart size={16} /> متابعة النادي</button></div><div className="tabs"><span className="is-active">نظرة عامة</span><span>الفرق</span><span>اللاعبون</span><span>المباريات</span><span>الإنجازات</span></div><div className="detail-columns"><div><SectionHeading title="عن النادي" /><div className="prose-card"><p>{club.name} من الكيانات الرياضية التي تملك حضورًا جماهيريًا كبيرًا، وتظهر هذه المساحة كنموذج لعرض نبذة النادي وتاريخه وأبرز محطاته.</p></div><SectionHeading title="اللاعبون المميزون" href="/players" /><div className="mini-player-list">{(clubPlayers.length ? clubPlayers : players.slice(0, 3)).map((player) => <Link href={`/players/${player.id}`} className="mini-player" key={player.id}><TeamBadge initials={player.name.slice(0, 1)} color={player.color} size="sm" /><span><strong>{player.name}</strong><small>{player.position}</small></span><ChevronLeft size={15} /></Link>)}</div></div><aside className="side-panel"><span className="eyebrow">إحصائيات النادي</span><StatTile label="المتابعون" value={club.followers} icon={UsersRound} tone="blue" /><StatTile label="الفريق الأول" value="28 لاعبًا" icon={ShieldIcon} tone="green" /><StatTile label="المباريات" value="24" icon={CalendarDays} tone="orange" /></aside></div></div></PageShell>; }

export function TeamsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="النادي ← الفريق" title="الفرق" description="تابع قوائم الفرق، الفئات السنية، المباريات والطاقم الفني." accent="green" /><FilterBar><button className="filter-pill is-active">كل الفئات</button><button className="filter-pill">الأول</button><button className="filter-pill">تحت 21</button><button className="filter-pill">تحت 18</button></FilterBar><div class
