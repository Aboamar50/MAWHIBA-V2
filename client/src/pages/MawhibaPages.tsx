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
  const [lockedNotice, setLockedNotice] = useState(false);

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="الكيانات الرياضية" title="الأندية" description="للزائر استعراض أول نادي فقط؛ لفتح باقي الأندية يلزم الاشتراك." />
        {lockedNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(250, 204, 21, 0.14)", border: "1px solid rgba(250, 204, 21, 0.4)", color: "#fef08a", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>اطلب اشتراك لفتح باقي الأندية والاطلاع على تفاصيلها.</span>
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
          {clubs.map((club, index) =>
            index === 0 ? (
              <ClubCard club={club} key={club.id} />
            ) : (
              <div
                key={club.id}
                onClick={() => setLockedNotice(true)}
                style={{ cursor: "pointer", opacity: 0.75 }}
              >
                <div className="club-card">
                  <div className="club-card__logo"><TeamBadge initials={club.initials} color={club.color} size="lg" /></div>
                  <div><span>{club.city}</span><h3>{club.name}</h3><small>اطلب اشتراك لفتح هذا النادي</small></div>
                  <ChevronLeft size={19} />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </PageShell>
  );
}

export function ClubDetailPage() { const [, params] = useRoute("/clubs/:id"); const club = clubs.find((entry) => entry.id === params?.id) ?? clubs[0]; const clubPlayers = players.filter((player) => player.club === club.name); return <PageShell><div className="container detail-page"><Link href="/clubs" className="back-link"><ChevronLeft size={15} /> كل الأندية</Link><div className="entity-header"><TeamBadge initials={club.initials} color={club.color} size="lg" /><div><span className="eyebrow">ملف النادي</span><h1>{club.name}</h1><p>{club.city} · تأسس {club.founded} · {club.stadium}</p></div><button className="outline-button"><Heart size={16} /> متابعة النادي</button></div><div className="tabs"><span className="is-active">نظرة عامة</span><span>الفرق</span><span>اللاعبون</span><span>المباريات</span><span>الإنجازات</span></div><div className="detail-columns"><div><SectionHeading title="عن النادي" /><div className="prose-card"><p>{club.name} من الكيانات الرياضية التي تملك حضورًا جماهيريًا كبيرًا، وتظهر هذه المساحة كنموذج لعرض نبذة النادي وتاريخه وأبرز محطاته.</p></div><SectionHeading title="اللاعبون المميزون" href="/players" /><div className="mini-player-list">{(clubPlayers.length ? clubPlayers : players.slice(0, 3)).map((player) => <Link href={`/players/${player.id}`} className="mini-player" key={player.id}><TeamBadge initials={player.name.slice(0, 1)} color={player.color} size="sm" /><span><strong>{player.name}</strong><small>{player.position}</small></span><ChevronLeft size={15} /></Link>)}</div></div><aside className="side-panel"><span className="eyebrow">إحصائيات النادي</span><StatTile label="المتابعون" value={club.followers} icon={UsersRound} tone="blue" /><StatTile label="الفريق الأول" value="28 لاعبًا" icon={ShieldIcon} tone="green" /><StatTile label="المباريات" value="24" icon={CalendarDays} tone="orange" /></aside></div></div></PageShell>; }

export function TeamsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="النادي ← الفريق" title="الفرق" description="تابع قوائم الفرق، الفئات السنية، المباريات والطاقم الفني." accent="green" /><FilterBar><button className="filter-pill is-active">كل الفئات</button><button className="filter-pill">الأول</button><button className="filter-pill">تحت 21</button><button className="filter-pill">تحت 18</button></FilterBar><div className="team-list">{teams.map((team) => <Link href={`/teams/${team.id}`} className="team-list__item" key={team.id}><TeamBadge initials={team.name.slice(0, 1)} color={team.color} size="md" /><div><h3>{team.name}</h3><p>{team.club} · {team.category}</p></div><span className="team-list__players">{team.players} لاعبًا</span><span className="team-list__next">القادم: {team.next}</span><ChevronLeft size={18} /></Link>)}</div></div></PageShell>; }

export function TeamDetailPage() { const [, params] = useRoute("/teams/:id"); const team = teams.find((entry) => entry.id === params?.id) ?? teams[0]; return <PageShell><div className="container detail-page"><Link href="/teams" className="back-link"><ChevronLeft size={15} /> كل الفرق</Link><div className="entity-header"><TeamBadge initials={team.name.slice(0, 1)} color={team.color} size="lg" /><div><span className="eyebrow">ملف الفريق</span><h1>{team.name}</h1><p>{team.club} · {team.category}</p></div><Link href="/matches" className="primary-button">جدول المباريات <CalendarDays size={16} /></Link></div><div className="stat-grid"><StatTile label="عدد اللاعبين" value={`${team.players}`} change="قائمة نشطة" icon={UsersRound} tone="blue" /><StatTile label="متوسط التقييم" value="8.1" change="+4.2% هذا الشهر" icon={Star} tone="green" /><StatTile label="المركز الحالي" value="#2" change="تقدم مركزًا" icon={TrendingUp} tone="orange" /></div><SectionHeading title="قائمة الفريق" description="اللاعبون المسجلون حاليًا في قائمة الفريق." /><div className="players-table">{players.slice(0, 5).map((player, index) => <Link href={`/players/${player.id}`} className="players-table__row" key={player.id}><span>{String(index + 1).padStart(2, "0")}</span><TeamBadge initials={player.name.slice(0, 1)} color={player.color} size="sm" /><strong>{player.name}</strong><span>{player.position}</span><b>{player.rating}</b><ChevronLeft size={15} /></Link>)}</div></div></PageShell>; }

export function PlayersPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="اكتشف الموهبة" title="اللاعبون والمواهب" description="دليل اللاعبين الذي يقرّب الموهبة من النادي والكشاف." accent="orange"><Link href="/register" className="primary-button">أنشئ ملفك الرياضي <Sparkles size={16} /></Link></PageHero><FilterBar><button className="filter-pill is-active">كل اللاعبين</button><button className="filter-pill">مهاجمون</button><button className="filter-pill">وسط</button><button className="filter-pill">دفاع</button><button className="filter-pill">حراس مرمى</button></FilterBar><div className="player-grid">{players.map((player) => <PlayerCard player={player} key={player.id} />)}</div></div></PageShell>; }

function PlayerCard({ player }: { player: typeof players[number] }) { return <Link href={`/players/${player.id}`} className="player-card"><div className="player-card__avatar" style={{ "--player-color": player.color } as React.CSSProperties}><UserRound size={40} /></div><div className="player-card__body"><span>{player.position}</span><h3>{player.name}</h3><p>{player.club}</p><div className="player-card__stats"><span><b>{player.goals}</b> أهداف</span><span><b>{player.assists}</b> تمريرات</span><span><b>{player.rating}</b> تقييم</span></div></div><span className="player-number">#{player.number}</span></Link>; }

export function PlayerDetailPage() { const [, params] = useRoute("/players/:id"); const player = players.find((entry) => entry.id === params?.id) ?? players[0]; return <PageShell><div className="container detail-page"><Link href="/players" className="back-link"><ChevronLeft size={15} /> كل اللاعبين</Link><div className="player-profile"><div className="player-profile__visual" style={{ "--player-color": player.color } as React.CSSProperties}><UserRound size={86} /></div><div className="player-profile__info"><span className="eyebrow">ملف اللاعب</span><h1>{player.name}</h1><p>{player.position} · {player.club}</p><div className="profile-tags"><span>#{player.number}</span><span>الموسم 2025 / 2026</span><span className="tag-green">موهبة تحت الضوء</span></div></div><button className="outline-button"><Heart size={16} /> حفظ الملف</button></div><div className="stat-grid"><StatTile label="التقييم العام" value={`${player.rating}`} change="من 10" icon={Star} tone="green" /><StatTile label="الأهداف" value={`${player.goals}`} change="هذا الموسم" icon={Target} tone="orange" /><StatTile label="التمريرات الحاسمة" value={`${player.assists}`} change="هذا الموسم" icon={Zap} tone="blue" /></div><div className="detail-columns"><div><SectionHeading title="نبذة رياضية" /><div className="prose-card"><p>ملف نموذجي للاعب موهوب يعرض المركز، النادي، الأرقام والإنجازات. يمكن توسيعه لاحقًا بسجل المباريات والفيديوهات وبيانات التواصل المصرح بها.</p></div><SectionHeading title="آخر المشاركات" /><div className="timeline-card"><div><span>الجولة 12</span><strong>تقييم 8.6 أمام الفتح</strong></div><div><span>الجولة 11</span><strong>تمريرة حاسمة في مباراة القمة</strong></div><div><span>الجولة 10</span><strong>اختير ضمن تشكيلة الأسبوع</strong></div></div></div><aside className="side-panel"><span className="eyebrow">التواصل والاهتمام</span><p>هل أنت نادٍ أو كشاف؟ أرسل اهتمامك بهذا الملف بعد تسجيل الدخول.</p><Link href="/register" className="primary-button full-width">إرسال اهتمام <ArrowUpRight size={16} /></Link></aside></div></div></PageShell>; }

export function CompetitionsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="المنافسة مستمرة" title="البطولات" description="كل المسابقات والدوريات والبطولات في تقويم واحد." accent="green" /><div className="competition-grid competition-grid--listing">{competitions.map((item) => <CompetitionCard item={item} key={item.id} />)}</div></div></PageShell>; }

export function CompetitionDetailPage() { const [, params] = useRoute("/competitions/:id"); const competition = competitions.find((entry) => entry.id === params?.id) ?? competitions[0]; return <PageShell><div className="container detail-page"><Link href="/competitions" className="back-link"><ChevronLeft size={15} /> كل البطولات</Link><div className="competition-detail-head" style={{ "--accent": competition.color } as React.CSSProperties}><div className="competition-detail-head__icon"><TrophyIcon /></div><div><span className="eyebrow">{competition.season}</span><h1>{competition.name}</h1><p>{competition.teams} فريقًا مشاركًا · {competition.status}</p></div><span className="status-badge">{competition.status}</span></div><div className="tabs"><span className="is-active">نظرة عامة</span><Link href="/matches">المباريات</Link><Link href="/standings">الترتيب</Link><span>الهدافون</span></div><div className="detail-columns"><div><SectionHeading title="المباريات القادمة" href="/matches" />{matches.slice(0, 3).map((match) => <MatchRow match={match} key={match.id} compact />)}</div><aside className="side-panel"><span className="eyebrow">بطاقة البطولة</span><StatTile label="الفرق" value={`${competition.teams}`} icon={UsersRound} tone="blue" /><StatTile label="الحالة" value={competition.status} icon={Trophy} tone="green" /></aside></div></div></PageShell>; }

export function MatchesPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="على أرض الملعب" title="المباريات والنتائج" description="تابع المواعيد والنتائج والمنافسات القادمة." accent="blue"><div className="hero-tabs"><span className="is-active">كل المباريات</span><span>اليوم</span><span>غدًا</span><span>النتائج</span></div></PageHero><div className="matches-card matches-card--page">{matches.map((match) => <MatchRow match={match} key={match.id} />)}</div></div></PageShell>; }

export function StandingsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="دوري روشن السعودي" title="جدول الترتيب" description="الترتيب المحدث للفرق في الموسم الحالي." accent="green"><Link href="/competitions/roshn" className="ghost-button">صفحة البطولة <ArrowUpRight size={16} /></Link></PageHero><div className="standings-card"><div className="standings-card__head"><div><span className="eyebrow">الموسم الحالي</span><h3>دوري روشن السعودي</h3></div><button className="filter-pill is-active">الجولة 12</button></div><div className="standings-row standings-row--head"><span>#</span><span>الفريق</span><span>لعب</span><span>فاز</span><span>تعادل</span><span>خسر</span><span>النقاط</span><span>الاتجاه</span></div>{standings.map((row) => <div className="standings-row" key={row.team}><span className="rank">{row.rank}</span><span className="standings-team"><TeamBadge initials={row.team.slice(0, 1)} color={clubs.find((club) => club.short === row.team)?.color ?? "#4d8dff"} size="sm" />{row.team}</span><span>{row.played}</span><span>{row.won}</span><span>{row.drawn}</span><span>{row.lost}</span><strong>{row.points}</strong><span className={row.trend === "down" ? "trend-down" : "trend-up"}>{row.trend === "down" ? <TrendingDown size={15} /> : row.trend === "up" ? <TrendingUp size={15} /> : "—"}</span></div>)}</div></div></PageShell>; }

export function StatisticsPage() { return <PageShell><div className="container page-content"><PageHero eyebrow="البيانات تصنع الفرق" title="الإحصائيات" description="نظرة أعمق على أداء اللاعبين والفرق والبطولات." accent="orange" /><div className="stat-grid"><StatTile label="مباراة هذا الموسم" value="248" change="+18% عن الموسم الماضي" icon={CalendarDays} tone="blue" /><StatTile label="إجمالي الأهداف" value="684" change="متوسط 2.7 لكل مباراة" icon={Target} tone="green" /><StatTile label="مواهب مكتشفة" value="1,246" change="هذا العام" icon={Sparkles} tone="orange" /><StatTile label="دقة البيانات" value="98.6%" change="تحديث مباشر" icon={LineChart} tone="blue" /></div><div className="analytics-grid"><div className="chart-card"><div className="chart-card__head"><div><span className="eyebrow">الأداء الهجومي</span><h3>الأهداف خلال الموسم</h3></div><span className="chart-value">+24.8%</span></div><div className="fake-chart"><div className="chart-y"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="chart-lines"><div className="chart-line" /><div className="chart-line" /><div className="chart-line" /><div className="chart-line" /><div className="chart-line" /><svg viewBox="0 0 620 180" preserveAspectRatio="none"><path d="M4 150 C80 145 88 108 150 120 S232 84 280 105 S350 35 402 74 S485 42 540 58 S578 20 616 30" fill="none" stroke="#8bff3e" strokeWidth="4" strokeLinecap="round" /><path d="M4 150 C80 145 88 108 150 120 S232 84 280 105 S350 35 402 74 S485 42 540 58 S578 20 616 30 V180 H4Z" fill="url(#chartFill)" opacity=".16" /><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#8bff3e" /><stop offset="1" stopColor="#8bff3e" stopOpacity="0" /></linearGradient></defs></svg></div></div><div className="chart-x"><span>أغسطس</span><span>سبتمبر</span><span>أكتوبر</span><span>نوفمبر</span><span>ديسمبر</span><span>يناير</span></div></div><div className="leaders-card"><SectionHeading eyebrow="الأفضل" title="متصدرون" /><div className="leader-list">{players.slice(0, 4).map((player, index) => <Link href={`/players/${player.id}`} key={player.id}><span className="leader-rank">0{index + 1}</span><TeamBadge initials={player.name.slice(0, 1)} color={player.color} size="sm" /><span><strong>{player.name}</strong><small>{player.position}</small></span><b>{player.goals}<small> أهداف</small></b></Link>)}</div></div></div></div></PageShell>; }

export function CommunityPage() {
  const [votedFor, setVotedFor] = useState<number | null>(null);
  const [voteNotice, setVoteNotice] = useState<string>("");

  useEffect(() => {
    const saved = localStorage.getItem("mawhiba_guest_star_vote");
    if (saved !== null && saved !== "") {
      setVotedFor(Number(saved));
    }
  }, []);

  const handleStarVote = (index: number) => {
    if (votedFor !== null) {
      if (votedFor === index) {
        setVoteNotice("لقد منحت نجمتك الواحدة لهذا المشارك بالفعل ولا يمكن تكرار التصويت للزائر.");
      } else {
        setVoteNotice("الزائر مسموح له بنجمة واحدة لشخص واحد فقط؛ اشترك في عضوية للتصويت للجميع.");
      }
      return;
    }
    setVotedFor(index);
    localStorage.setItem("mawhiba_guest_star_vote", String(index));
    setVoteNotice("تم تسجيل نجمتك الواحدة بنجاح لدعم هذا المشارك.");
  };

  return (
    <PageShell>
      <div className="container page-content">
        <PageHero eyebrow="نبض المدرجات" title="مجتمع موهبة" description="شارك رأيك، تابع النقاشات، وكن جزءاً من القصة." accent="blue">
          <Link href="/register" className="primary-button">انضم إلى المجتمع <UsersRound size={16} /></Link>
        </PageHero>
        {voteNotice && (
          <div style={{ marginBottom: "14px", padding: "12px 16px", borderRadius: "10px", background: "rgba(56, 189, 248, 0.12)", border: "1px solid rgba(56, 189, 248, 0.35)", color: "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>{voteNotice}</span>
            <Link href="/account" style={{ color: "#4ade80", fontWeight: 700, textDecoration: "underline" }}>استعرض العضويات</Link>
          </div>
        )}
        <div className="community-layout">
          <div className="feed">
            <div className="compose-card">
              <TeamBadge initials="م" color="#8bff3e" size="md" />
              <div>
                <strong>شارك لحظتك الرياضية</strong>
                <p>اكتب منشوراً أو شارك صورة من المدرجات...</p>
              </div>
              <button className="primary-button">منشور جديد</button>
            </div>
            {["الموهبة لا تنتظر، الموهبة تُكتشف", "الهلال والاتحاد.. من تتوقع أن يحسم القمة؟", "أفضل مباراة شاهدتها هذا الموسم كانت في الجولة الماضية مع موهبة"].map((post, index) => {
              const authorName = index === 0 ? "راشد العتيبي" : index === 1 ? "سارة محمد" : "مشجع موهبة";
              const isSelectedByGuest = votedFor === index;
              const isBlockedOther = votedFor !== null && votedFor !== index;
              const baseStars = (index + 1) * 14 + (isSelectedByGuest ? 1 : 0);
              return (
                <div className="post-card" key={post}>
                  <div className="post-card__head">
                    <TeamBadge initials={index === 0 ? "ر" : index === 1 ? "س" : "م"} color={index === 0 ? "#4d8dff" : "#f2bb48"} size="sm" />
                    <div>
                      <strong>{authorName}</strong>
                      <small>منذ {index + 1} ساعة</small>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStarVote(index)}
                      disabled={isBlockedOther}
                      style={{
                        marginRight: "auto",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        border: isSelectedByGuest ? "1px solid #facc15" : "1px solid rgba(255,255,255,0.18)",
                        background: isSelectedByGuest ? "rgba(250, 204, 21, 0.18)" : "rgba(255,255,255,0.06)",
                        color: isSelectedByGuest ? "#fde047" : isBlockedOther ? "#94a3b8" : "#f8fafc",
                        cursor: isBlockedOther ? "not-allowed" : "pointer",
                        fontSize: "12px",
                        fontWeight: 700,
                      }}
                    >
                      <Star size={14} />
                      <span>{isSelectedByGuest ? `نجمتك (${baseStars})` : `نجمة واحدة (${baseStars})`}</span>
                    </button>
                  </div>
                  <p>{post}</p>
                  <div className="post-card__actions">
                    <span><Heart size={17} /> {index * 12 + 18}</span>
                    <span><MessageCircle size={17} /> {index * 4 + 5}</span>
                    <span><ArrowUpRight size={17} /> مشاركة</span>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="community-side">
            <div className="poll-card">
              <span className="eyebrow">صوت الجمهور</span>
              <h3>من يفوز في القمة القادمة؟</h3>
              <p style={{ fontSize: "13px", opacity: 0.85, marginTop: "8px" }}>
                التوقعات ومنح النجمات للأندية والتصويت للجميع متاحة لأصحاب العضويات المسجلين؛ للزائر نجمة واحدة لمشارك واحد فقط.
              </p>
              <Link href="/account" className="primary-button" style={{ marginTop: "12px", display: "inline-flex" }}>
                اشترك أو سجل الدخول
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}

export function DirectoryPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="دليل موهبة"
          title="الدليل"
          description="تصفح الأقسام والعضويات المتاحة في المنصة."
          accent="blue"
        />
      </div>
    </PageShell>
  );

}
export function MembershipPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="العضويات والاشتراكات"
          title="العضويات"
          description="اختر العضوية المناسبة لك في منصة موهبة."
          accent="green"
        />
        <div className="stat-grid">
          {membershipPlans.map((plan, index) => (
            <StatTile
              key={plan.name ?? index}
              label={plan.name}
              value={plan.price}
              change={plan.features?.[0] ?? "مزايا منصة موهبة"}
              icon={Crown}
              tone={index === 0 ? "blue" : index === 1 ? "green" : "orange"}
            />
          ))}
        </div>
      </div>
    </PageShell>
  );
}

export function StorePage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="متجر موهبة"
          title="المتجر الرياضي"
          description="تصفح المستلزمات والمنتجات الرياضية الرسمية في المنصة."
          accent="orange"
        />
        <EmptyAction
          title="المنتجات متاحة للاستعراض للزوار"
          description="يمكنك تصفح المنتجات كزائر؛ أتمم تسجيل الدخول أو الاشتراك لإتمام الطلبات."
          href="/account"
          label="سجل الدخول للمتابعة"
        />
      </div>
    </PageShell>
  );
}

export function AdvertisingPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="الشراكات والرعاية"
          title="الإعلانات والرعاية"
          description="فرص الرعاية والظهور للأندية والبطولات عبر منصة موهبة."
          accent="blue"
        />
        <EmptyAction
          title="مساحات الرعاية الرياضية"
          description="تواصل معنا أو أنشئ حساب إدارة نادي لاستعراض باقات الرعاية الرسمية."
          href="/account"
          label="بوابة العضويات"
        />
      </div>
    </PageShell>
  );
}

export function AccountPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="الحساب والعضويات"
          title="حسابك في موهبة"
          description="أنت تتصفح المنصة حاليًا بصفة زائر بصلاحيات مشاهدة وتصويت بنجمة واحدة فقط."
          accent="green"
        />
        <div className="stat-grid">
          <StatTile label="العضوية البرونزية" value="للجمهور" change="التفاعل والتصويت المفتوح" icon={UsersRound} tone="blue" />
          <StatTile label="العضوية الفضية" value="منسوب الأندية والفرق" change="ملفات اللاعبين والفرق" icon={Star} tone="green" />
          <StatTile label="العضوية الذهبية" value="إدارة الأندية والفرق" change="إدارة النادي ورفع الصور" icon={Crown} tone="orange" />
        </div>
        <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/login" className="primary-button">تسجيل الدخول</Link>
          <Link href="/register" className="ghost-button">إنشاء حساب جديد</Link>
        </div>
      </div>
    </PageShell>
  );
}

export function LoginPage({ register = false }: { register?: boolean }) {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow={register ? "انضم إلى موهبة" : "مرحبًا بعودتك"}
          title={register ? "إنشاء حساب جديد" : "تسجيل الدخول"}
          description={register ? "اختر عضويتك المناسبة: العضوية البرونزية للجمهور، الفضية لمنسوبي الأندية والفرق، أو الذهبية لإدارة الأندية والفرق." : "سجّل دخولك للوصول إلى صلاحيات عضويتك الكاملة."}
          accent="blue"
        />
        <EmptyAction
          title={register ? "التسجيل واختيار العضوية" : "بوابة الدخول للأعضاء"}
          description="الزائر يملك صلاحية التصفح ونجمة واحدة فقط؛ فعّل عضويتك لفتح جميع المزايا."
          href="/"
          label="العودة للرئيسية كزائر"
        />
      </div>
    </PageShell>
  );
}

export function GalleryPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="عدسة الملاعب"
          title="معرض الصور"
          description="لقطات مصورة من الأندية والفرق والمنافسات الرياضية."
          accent="blue"
        />
        <EmptyAction
          title="معرض الصور الرسمي"
          description="تُعرض هنا الصور المعتمدة المرفوعة من إدارات الأندية والفرق."
          href="/clubs"
          label="استكشف الأندية"
        />
      </div>
    </PageShell>
  );
}

export function NotFoundPage() {
  return (
    <PageShell>
      <div className="container page-content">
        <PageHero
          eyebrow="404"
          title="الصفحة غير موجودة"
          description="الرابط الذي طلبته غير متوفر حاليًا في المنصة."
          accent="orange"
        />
        <Link href="/" className="primary-button">العودة إلى الصفحة الرئيسية</Link>
      </div>
    </PageShell>
  );
}