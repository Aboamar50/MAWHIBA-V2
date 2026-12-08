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
      <div className="hero__video-box"><video autoPlay loop muted playsInline className="herovideo"><source src="/mawhiba-video.mp4" type="video/mp4" /></video></div>
      <div className="hero__overlay" />
      <div className="hero__content"><span className="eyebrow hero-eyebrow"><Sparkles size={14} /> منصة كرة القدم الشاملة</span><h1>المستقبل يبدأ<br /><em>من هنا</em></h1><p>كل ما يخص كرة القدم في مكان واحد. تابع فريقك، اكتشف موهبتك، وكن أقرب إلى اللعبة.</p><div className="hero__actions"><Link href="/players" className="primary-button">اكتشف المزيد <ChevronLeft size={17} /></Link><Link href="/register" className="ghost-button">أنشئ ملفك الرياضي <ArrowUpRight size={17} /></Link></div><div className="hero__metrics"><span><strong>+2,400</strong> لاعب وموهبة</span><span><strong>+180</strong> نادي وفريق</span><span><strong>+60</strong> بطولة ومسابقة</span></div></div>
      <div className="hero__side-note"><span>معًا نحو</span><strong>مستقبل أفضل</strong><small>Together for a better future</small></div>
      <div className="hero__dots"><span className="is-active" /><span /><span /></div>
    </section>

   <section className="container quick-grid">
    <div className="quick-card">
        <div className="quick-card__head">
          <Trophy size={18} />
        </div>
        <h3>كرة القدم</h3>
        <p>الأندية، الفرق، اللاعبون</p>
        <div className="quick-card__actions">
          <Link href="/clubs">الأندية</Link>
          <Link href="/teams">الفرق</Link>
          <Link href="/players">اللاعبون</Link>
        </div>
      </div>

      <div className="quick-card">
        <div className="quick-card__head">
          <CalendarDays size={18} />
        </div>
        <h3>المباريات</h3>
        <p>جدول الترتيب، جدول المباريات، نتائج المباريات، لايف</p>
        <div className="quick-card__actions">
          <Link href="/competitions">جدول الترتيب</Link>
          <Link href="/competitions">جدول المباريات</Link>
          <Link href="/competitions">نتائج المباريات</Link>
          <Link href="/live">لايف</Link>
        </div>
      </div>

      <div className="quick-card">
        <div className="quick-card__head">
          <Trophy size={18} />
        </div>
        <h3>الفعاليات</h3>
        <p>البطولات، الدواري</p>
        <div className="quick-card__actions">
          <Link href="/competitions">البطولات</Link>
          <Link href="/competitions">الدواري</Link>
        </div>
      </div>
    <div className="quick-card">
        <div className="quick-card__head">
          <Trophy size={18} />
          <span>الكيانات</span>
        </div>
        <h3>كرة القدم</h3>
        <p>الأندية، الفرق، اللاعبون</p>
        <div className="quick-card__actions">
          <Link href="/clubs">الأندية</Link>
          <Link href="/teams">الفرق</Link>
          <Link href="/players">اللاعبون</Link>
        </div>
      </div>
      <div className="quick-card">
        <div className="quick-card__head">
          <Trophy size={18} />
          <span>الفعاليات</span>
        </div>
        <h3>الفعاليات</h3>
        <p>البطولات، الدواري</p>
        <div className="quick-card__actions">
          <Link href="/competitions">البطولات</Link>
          <Link href="/competitions">الدواري</Link>
        </div>
      </div>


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

export function NewsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="من قلب الحدث" title="الأخبار" description="آخر الأخبار والتحليلات من الملاعب المحلية والعالمية." accent="blue" /><div style={{ marginBottom: "16px", padding: "14px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}><span>هذا القسم مخصص للمشتركين؛ لمتابعة التصفح والتفاصيل يلزم تفعيل الاشتراك.</span><Link href="/account" className="primary-button">اطلب اشتراك</Link></div><FilterBar><button className="filter-pill is-active">الكل</button><button className="filter-pill">محلي</button><button className="filter-pill">عالمي</button><button className="filter-pill">مواهب</button></FilterBar><div className="news-grid news-grid--listing">{news.map((item) => <NewsCard item={item} featured={false} key={item.id} />)}</div></div></PageShell>; }

export function NewsDetailPage() { const [, params] = useRoute("/news/:id"); const item = news.find((entry) => entry.id === params?.id) ?? news[0]; return <PageShell><div className="container detail-page"><Link href="/news" className="back-link"><ChevronLeft size={15} /> العودة إلى الأخبار</Link><span className="eyebrow">{item.category}</span><h1>{item.title}</h1><p>لعرض تفاصيل الخبر الكاملة والملفات المرفقة، يلزم تفعيل الاشتراك.</p><Link href="/account" className="primary-button">اطلب اشتراك</Link></div></PageShell>; }
export function ClubsPage() {
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الكيانات الرياضية" title="الأندية" description="للزائر استعراض البطاقة الأولى فقط؛ وبعد ذلك يلزم الاشتراك." />
        {lockedNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>اطلب اشتراك لفتح باقي البطاقات والدخول إلى التفاصيل.</span>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>
        )}
        <FilterBar>
          <button type="button" className="filter-pill is-active">كل المدن</button>
          <button type="button" className="filter-pill" onClick={() => setLockedNotice(true)}>الرياض (اشتراك)</button>
          <button type="button" className="filter-pill" onClick={() => setLockedNotice(true)}>جدة (اشتراك)</button>
          <button type="button" className="filter-pill" onClick={() => setLockedNotice(true)}>الخبر (اشتراك)</button>
        </FilterBar>
        <div className="club-grid club-grid--listing">
          {clubs.slice(0, 1).map((club) => (
            <div key={club.id} onClick={() => setLockedNotice(true)} style={{ cursor: "pointer" }}>
              <div className="club-card">
                <div className="club-card__logo"><TeamBadge initials={club.initials} color={club.color} size="lg" /></div>
                <div><span>{club.city}</span><h3>{club.name}</h3><small>{club.followers} متابع · اضغط للمتابعة باشتراك</small></div>
                <ChevronLeft size={19} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

export function TeamsPage() {
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الكيانات الرياضية" title="الفرق" description="للزائر استعراض بطاقات الفرق للمشاهدة فقط؛ ولفتح التفاصيل أو الباقي يلزم اشتراك." />
        {lockedNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>للدخول إلى تفاصيل الفريق أو متابعة بقية الفرق، يرجى طلب اشتراك.</span>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>
        )}
        <div className="club-grid club-grid--listing">
          {teams.map((team) => (
            <div key={team.id} onClick={() => setLockedNotice(true)} style={{ cursor: "pointer" }}>
              <div className="club-card">
               initials={team.name.slice(0, 2)}
                <div><span>{team.category}</span><h3>{team.name}</h3><small>للمشاهدة فقط · اضغط لطلب اشتراك</small></div>
                <ChevronLeft size={19} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
export function AccountPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الاشتراكات والحساب" title="إدارة الحساب والاشتراك" description="اختر الباقة المناسبة لفتح التفاصيل الكاملة ومتابعة الأندية والفرق والمواهب." />
        <div className="membership-teaser">
          <h3>طلب اشتراك في منصة موهبة</h3>
          <p>يمكنك تفعيل العضوية للوصول إلى كافة التفاصيل والخدمات المخصصة للأعضاء والمنسوبين والإدارات.</p>
          <Link href="/membership" className="primary-button">استعراض الباقات</Link>
        </div>
      </div>
    </PageShell>
  );
}

export function AdvertisingPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الخدمات التجارية" title="الإعلانات والشراكات" description="مساحات تعريفية للشركاء والجهات الداعمة للرياضة والمواهب." />
      </div>
    </PageShell>
  );
}

export function ClubDetailPage() {
  const [, params] = useRoute("/clubs/:id");
  const club = clubs.find((item) => item.id === params?.id) ?? clubs[0];
  return (
    <PageShell>
      <div className="container detail-page">
        <Link href="/clubs" className="back-link"><ChevronLeft size={15} /> العودة إلى الأندية</Link>
        <span className="eyebrow">{club.city}</span>
        <h1>{club.name}</h1>
        <p>لعرض السجل الكامل وتفاصيل النادي، يلزم تفعيل الاشتراك.</p>
        <Link href="/account" className="primary-button">اطلب اشتراك</Link>
      </div>
    </PageShell>
  );
}

export function CompetitionsPage() {
  return (
    <PageShell>
     <div className="container page-content">
          <PageHero eyebrow="المنافسات" title="البطولات" description="البطولات والمسابقات الرياضية" />
          <div style={{ marginBottom: "16px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>قسم البطولات مخصص للمشتركين؛ لمتابعة التفاصيل الكاملة يلزم تفعيل الاشتراك.</span>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>

      </div>
    </PageShell>
    
  );
}

export function CompetitionDetailPage() {
  const [, params] = useRoute("/competitions/:id");
  const item = competitions.find((entry) => entry.id === params?.id) ?? competitions[0];
  return (
    <PageShell>
      <div className="container detail-page">
        <Link href="/competitions" className="back-link"><ChevronLeft size={15} /> العودة إلى البطولات</Link>
        <span className="eyebrow">{item.season}</span>
        <h1>{item.name}</h1>
        <p>البطل الحالي: {item.champion} — عدد الفرق: {item.teams}</p>
      </div>
    </PageShell>
  );
}
export function CommunityPage() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "أهلاً بك في مجتمع موهبة. يمكنك هنا طرح اقتراح أو شكوى أو التحدث مع مساعد الذكاء الاصطناعي." },
  ]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const clean = message.trim();
    if (!clean) return;
    setChatHistory((prev) => [
      ...prev,
      { sender: "user", text: clean },
      { sender: "ai", text: `تم استلام رسالتك بخصوص: "${clean}". سنأخذها بعين الاعتبار لتحسين التجربة.` },
    ]);
    setMessage("");
  }

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="المجتمع والدعم" title="المجتمع" description="مساحة مخصصة للشكاوى، الاقتراحات، وشات الذكاء الاصطناعي مع الزائر." />
        <div style={{ display: "grid", gap: "12px", maxWidth: "720px" }}>
          <div style={{ display: "grid", gap: "8px", padding: "14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.12)" }}>
            {chatHistory.map((item, idx) => (
              <div key={idx} style={{ padding: "10px 12px", borderRadius: "8px", background: item.sender === "ai" ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.08)" }}>
                <strong>{item.sender === "ai" ? "مساعد موهبة الذكي:" : "أنت:"}</strong> {item.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} style={{ display: "flex", gap: "8px" }}>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب اقتراحاً أو شكوى أو سؤالاً للذكاء الاصطناعي..."
              style={{ flex: 1, padding: "10px 12px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "inherit" }}
            />
            <button type="submit" className="primary-button">إرسال</button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}

export function DirectoryPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الدليل" title="الدليل الرياضي" description="استعراض عام للدليل؛ ولفتح التفاصيل الكاملة يلزم اشتراك." />
        <div className="club-grid club-grid--listing">
          {directory.map((entry, index) => (
            <div key={index} className="club-card">
              <div>
                <span>{entry.count} جهة</span>
                <h3>{entry.name}</h3>
                <small>{entry.description} · يلزم اشتراك للتفاصيل</small>
              </div>
              <ChevronLeft size={19} />
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
export function GalleryPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الصور" title="معرض الصور" description="استعراض صور الأنشطة والفعاليات للمشاهدة فقط." />
      </div>
    </PageShell>
  );
}

export function LoginPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الدخول" title="تسجيل الدخول" description="سجل دخولك أو اطلب اشتراكاً للوصول إلى المزايا الكاملة." />
        <Link href="/account" className="primary-button">الذهاب إلى طلب الاشتراك</Link>
      </div>
    </PageShell>
  );
}

export function MatchesPage() {
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="المنافسات" title="جدول المباريات" description="استعراض عام لجدول المباريات للمشاهدة فقط؛ ولفتح التفاصيل يلزم اشتراك." />
        {lockedNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>لعرض تفاصيل المباراة والنتائج الكاملة، يلزم تفعيل الاشتراك.</span>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>
        )}
        <div className="club-grid club-grid--listing">
          {matches.map((match) => (
            <div key={match.id} onClick={() => setLockedNotice(true)} style={{ cursor: "pointer" }} className="club-card">
              <div>
                <span>{match.date}</span>
                <h3>{match.home} ضد {match.away}</h3>
                <small>{match.time} · اضغط لطلب اشتراك</small>
              </div>
              <ChevronLeft size={19} />
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
export function MembershipPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الباقات" title="العضويات والاشتراكات" description="اختر العضوية المناسبة لك في منصة موهبة." />
        <div className="competition-grid">
          {membershipPlans.map((plan, index) => (
            <div key={index} className="competition-card">
              <div className="competition-card__body">
                <span>{plan.price}</span>
                <h3>{plan.name}</h3>
                <p>{plan.features.join(" • ")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
export function NotFoundPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="404" title="الصفحة غير موجودة" description="الرابط المطلوب غير متوفر حالياً." />
        <Link href="/" className="primary-button">العودة للرئيسية</Link>
      </div>
    </PageShell>
  );
}

export function PlayerDetailPage() {
  const [, params] = useRoute("/players/:id");
  const player = players.find((item) => item.id === params?.id) ?? players[0];
  return (
    <PageShell>
      <div className="container detail-page">
        <Link href="/players" className="back-link"><ChevronLeft size={15} /> العودة إلى اللاعبين</Link>
        <h1>{player.name}</h1>
        <p>لعرض السجل الكامل وتفاصيل اللاعب، يلزم تفعيل الاشتراك.</p>
        <Link href="/account" className="primary-button">اطلب اشتراك</Link>
      </div>
    </PageShell>
  );
}
export function PlayersPage() {
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="المواهب" title="اللاعبون" description="للزائر استعراض بطاقات اللاعبين للمشاهدة فقط؛ ولفتح التفاصيل يلزم اشتراك." />
        {lockedNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>لعرض ملف اللاعب وتفاصيله الكاملة، يرجى طلب اشتراك.</span>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>
        )}
        <div className="club-grid club-grid--listing">
          {players.map((player) => (
            <div key={player.id} onClick={() => setLockedNotice(true)} style={{ cursor: "pointer" }}>
              <div className="club-card">
                <div>
                  <span>{player.position}</span>
                  <h3>{player.name}</h3>
                  <small>للمشاهدة فقط · اضغط لطلب اشتراك</small>
                </div>
                <ChevronLeft size={19} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
export function StandingsPage() {
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="المنافسات" title="جدول الترتيب" description="استعراض عام لجدول الترتيب للمشاهدة فقط؛ ولفتح التفاصيل يلزم اشتراك." />
        {lockedNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>لعرض تفاصيل الترتيب الكاملة وسجل المواجهات، يلزم تفعيل الاشتراك.</span>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>
        )}
        <div className="club-grid club-grid--listing">
          {standings.map((row, index) => (
            <div key={index} onClick={() => setLockedNotice(true)} style={{ cursor: "pointer" }} className="club-card">
              <div>
                <span>المركز {index + 1}</span>
                <h3>{row.team}</h3>
                <small>{row.points} نقطة · اضغط لطلب اشتراك</small>
              </div>
              <ChevronLeft size={19} />
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
export function StatisticsPage() {
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="التحليلات" title="الإحصائيات" description="استعراض عام للإحصائيات للمشاهدة فقط؛ ولفتح التفاصيل يلزم اشتراك." />
<div style={{ marginTop: "12px", padding: "20px", borderRadius: "12px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "grid", gap: "12px" }}>
          <strong>قسم الإحصائيات مخصص للمشتركين فقط؛ لفتح البيانات الكاملة يلزم تفعيل الاشتراك.</strong>
          <div>
            <Link href="/account" className="primary-button">اطلب اشتراك</Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
  



export function StorePage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="المتجر" title="المتجر الرياضي" description="استعراض المنتجات الرياضية للمشاهدة فقط." />
      </div>
    </PageShell>
  );
}

export function TeamDetailPage() {
  const [, params] = useRoute("/teams/:id");
  const team = teams.find((item) => item.id === params?.id) ?? teams[0];
  return (
    <PageShell>
      <div className="container detail-page">
        <Link href="/teams" className="back-link"><ChevronLeft size={15} /> العودة إلى الفرق</Link>
        <span className="eyebrow">{team.category}</span>
        <h1>{team.name}</h1>
        <p>لعرض تفاصيل الفريق الكاملة، يلزم تفعيل الاشتراك.</p>
        <Link href="/account" className="primary-button">اطلب اشتراك</Link>
      </div>
    </PageShell>
  );
}