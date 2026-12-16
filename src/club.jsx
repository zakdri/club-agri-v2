import React, { useEffect, useRef, useState } from 'react';
import { data, LanguageProvider, T, Text, useLanguage } from './language.jsx';
import { Counter, scrollToSection, useMotion } from './motion.jsx';
import { VideoBackground } from './video-background.jsx';
import { V2Page } from './pages/v2-page.jsx';

const Icon = ({ name = 'fa-arrow-right' }) => <i className={`fa-solid ${name}`} aria-hidden="true" />;
const Image = ({ item, ...props }) => { const { tr } = useLanguage(); return <img src={`assets/images/${item.file}`} alt={tr(item.title)} width="1024" height="768" loading="lazy" decoding="async" {...props} />; };
const Eyebrow = ({ id }) => <span className="eyebrow"><T id={id} /></span>;

export function Brand({ hero = false }) {
  const { t } = useLanguage();
  return <a className="brand" href="index.html" aria-label={t('homeLabel')}><img src={hero ? 'assets/logo/logo hero section.svg' : 'assets/logo/logo general.svg'} alt="" width="164" height="45" /></a>;
}

function MenuGroups({ mobile = false }) {
  const { tr, t } = useLanguage();
  const [open, setOpen] = useState('');
  const [closed, setClosed] = useState('');
  const onKeys = event => {
    const group = event.target.closest('.nav-group');
    if (!group) return;
    if (event.key === 'Escape') { setOpen(''); setClosed(group.dataset.group); group.querySelector('.nav-expand')?.focus(); event.preventDefault(); return; }
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    const links = [...group.querySelectorAll('a')];
    const current = links.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    setClosed(''); setOpen(group.dataset.group);
    links[current < 0 ? 1 : (current + next + links.length) % links.length]?.focus();
    event.preventDefault();
  };
  return <nav className={mobile ? 'mobile-nav' : 'desktop-nav'} aria-label={t('navigation')} onKeyDown={onKeys}>{data.mainMenu.map(item => <div className={`nav-group${open === item.id ? ' is-open' : ''}${closed === item.id ? ' is-closed' : ''}`} data-group={item.id} key={item.id} onMouseEnter={() => { if (!mobile && item.children.length) { setClosed(''); setOpen(item.id); } }} onMouseLeave={() => { if (!mobile) { setClosed(''); setOpen(''); } }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(''); }}><div className="nav-group-head"><a className="nav-parent" href={item.file} onFocus={() => { setClosed(''); if (item.children.length) setOpen(item.id); }}>{tr(item.label)}</a>{item.children.length > 0 && <button className="nav-expand" type="button" aria-label={`${tr(item.label)} — ${t('submenu')}`} aria-expanded={open === item.id} onClick={() => { setClosed(open === item.id ? item.id : ''); setOpen(open === item.id ? '' : item.id); }}><Icon name="fa-chevron-down" /></button>}</div>{item.children.length > 0 && <div className="nav-submenu" aria-hidden={open !== item.id && mobile ? 'true' : undefined}>{item.children.map(child => <a key={child.id} href={child.file} tabIndex={mobile && open !== item.id ? -1 : undefined}>{tr(child.label)}</a>)}</div>}</div>)}</nav>;
}

export function Header({ page, openMenu }) {
  const { language, changeLanguage, tr, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  useEffect(() => { let previous = window.scrollY; const onScroll = () => { const next = window.scrollY; setScrolled(next > 36); if (Math.abs(next - previous) > 5) setHidden(next > previous && next > 140); previous = next; }; onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  useEffect(() => { const onKey = event => { if (event.key === 'Escape') setSearchOpen(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  const overlay = page === 'home' && !scrolled;
  const results = [...data.mainMenu, ...data.mainMenu.flatMap(item => item.children), ...data.footerMap.filter(item => item.file)].filter(item => tr(item.label).toLocaleLowerCase(language).includes(query.toLocaleLowerCase(language)));
  return <><a className="skip" href="#main"><T id="skip" /></a><header className={`site-header ${overlay ? 'header-overlay' : ''}${hidden ? ' header-hidden' : ''}`} onFocusCapture={() => setHidden(false)}><div className="container header-inner"><Brand hero={overlay} />
    <MenuGroups />
    <div className="header-actions"><button className="icon-button header-search" aria-label={t('search')} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setHidden(false); }}><Icon name="fa-magnifying-glass" /></button><label className="language-select"><span className="sr-only"><T id="language" /></span><select data-language value={language} onChange={event => changeLanguage(event.target.value)}><option value="ar">AR</option><option value="zgh">AM</option><option value="fr">FR</option></select></label><a className="header-login" href="connexion.html">{t('login')}</a><button className="icon-button menu-toggle" onClick={openMenu} aria-haspopup="dialog" aria-controls="navigation-dialog" aria-label={t('menu')}><Icon name="fa-bars" /></button></div>
  </div>{searchOpen && <div className="header-popover search-popover"><label>{t('search')}<input autoFocus type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} /></label><div className="search-results">{query && results.map(item => <a key={`${item.id}-${item.file}`} href={item.file} onClick={() => setSearchOpen(false)}>{tr(item.label)}</a>)}{query && !results.length && <p>{t('noResults')}</p>}</div></div>}</header></>;
}

export function Footer() {
  const { t, tr } = useLanguage();
  return <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><Brand /><p><T id="footerIntro" /></p><a className="fos-affiliation" href="https://fos-agri.ma/" target="_blank" rel="noopener noreferrer"><img src="assets/logo/fos-agri.png" alt="" width="45" height="32" loading="lazy" /><span>{tr({fr:"Club rattaché à FOS-Agri",ar:"النادي تابع لمؤسسة FOS-Agri",zgh:"ⴰⵏⴰⴷⵉ ⵏ FOS-Agri"})}</span></a></div><div className="footer-sitemap"><h2>{t('siteMap')}</h2><nav aria-label={t('siteMap')}>{data.footerMap.map(item => <div key={item.id}><a href={item.file}>{tr(item.label)}</a></div>)}</nav></div><div className="footer-contact" id="informations-pratiques"><h2>{t('contact')}</h2><p><Icon name="fa-location-dot" /> {t('addressPending')}</p><p><Icon name="fa-phone" /> <a href="tel:+212537670016" dir="ltr">05 37 67 00 16</a></p><h2>{t('socials')}</h2><a className="footer-social" href="https://www.instagram.com/club_de_lagriculture" target="_blank" rel="noopener noreferrer" aria-label={t('instagramLabel')}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> Instagram</a><a href="connexion.html" className="footer-member"><Icon name="fa-user" /> {t('memberSpace')}</a></div></div><div className="container footer-bottom"><span dir="ltr">© {new Date().getFullYear()} Club AGRI · by <a href="https://www.neonovia.com/" target="_blank" rel="noopener noreferrer">NEONOVIA</a></span><a href="#top" className="back-top"><T id="top" /><Icon name="fa-arrow-up" /></a></div></footer>;
}

function SectionHeading({ prefix }) {
  return <div className="section-heading" data-reveal><div><Eyebrow id={`${prefix}Kicker`} /><h2><T id={`${prefix}Title`} /></h2></div><p><T id={`${prefix}Intro`} /></p></div>;
}

function Activities() {
  const { tr, t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState('tennis');
  // Complete prerender/no-JS content; hydrate then show the six-item selection.
  const [expanded, setExpanded] = useState(true);
  useEffect(() => setExpanded(false), []);
  const items = data.activities.filter(item => filter === 'all' || item.categories.includes(filter));
  const visible = expanded ? items : items.slice(0, 6);
  const activeId = visible.some(item => item.id === active) ? active : visible[0]?.id;
  return <section className="section activities-section" id="activites"><div className="container"><div className="section-heading activity-heading" data-reveal><div><Eyebrow id="activitiesKicker" /><h2><T id="activitiesTitle" /></h2></div></div>
    <div className="filters" role="group" aria-label={t('filters')}>{data.filters.map(item => <button key={item.id} data-filter={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setExpanded(false); }}><Icon name={item.icon} />{tr(item.label)}</button>)}</div>
    <div id="activity-results"><div className="activity-grid">{visible.map((item, index) => <button type="button" key={item.id} className={`activity-card${item.id === activeId ? ' activity-feature-card' : ''}`} data-activity-id={item.id} data-index={String(index + 1).padStart(2, '0')} aria-pressed={item.id === activeId} onClick={() => setActive(item.id)}>{item.id === activeId && <img className="activity-feature-image" src={item.id === 'tennis' ? 'assets/images/tennis-feature-v2.webp' : `assets/images/activity-${item.id}-v2.webp`} width="960" height="640" alt="" loading="lazy" decoding="async" />}<span className={`activity-icon color-${index % 3}`}><Icon name={item.icon} /></span><span className="activity-copy"><span className="activity-title">{tr(item.title)}</span><span className="activity-description">{tr(item.description)}</span></span></button>)}</div>
      {!items.length && <p><T id="empty" /></p>}<p className="sr-only" aria-live="polite"><bdi dir="ltr">{visible.length} / {items.length}</bdi></p>
      {items.length > 6 && <div className="section-action"><button className="text-button" data-expand-activities aria-expanded={expanded} onClick={() => setExpanded(!expanded)}><T id={expanded ? 'fewerActivities' : 'allActivities'} /><Icon name={expanded ? 'fa-minus' : 'fa-plus'} /></button></div>}
    </div><div className="on-site"><span><T id="onSite" /></span><span><Icon name="fa-kit-medical" /><T id="infirmary" /></span><span><Icon name="fa-mosque" /><T id="mosque" /></span></div><div className="activity-routes"><a href="cours-plannings.html">{tr(data.navigation.find(n=>n.id==='schedules').label)} <Icon/></a><a href="infrastructures.html">{tr(data.navigation.find(n=>n.id==='infrastructures').label)} <Icon/></a><a href="ecoles-enfants.html">{tr(data.navigation.find(n=>n.id==='children').label)} <Icon/></a></div></div></section>;
}

function Testimonials() {
  const {tr, t} = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [outgoing, setOutgoing] = useState(null);
  const [direction, setDirection] = useState(1);
  const slideTimer = useRef(null);
  const move = delta => {
    if (slideTimer.current) window.clearTimeout(slideTimer.current);
    setOutgoing(index);
    setDirection(delta);
    setIndex((index + delta + data.reviews.length) % data.reviews.length);
    slideTimer.current = window.setTimeout(() => { setOutgoing(null); slideTimer.current = null; }, 420);
  };
  useEffect(() => () => window.clearTimeout(slideTimer.current), []);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => move(1), 3400);
    return () => window.clearInterval(timer);
  }, [paused, index]);
  const item = data.reviews[index];
  const quote = (review, className, hidden=false) => <blockquote key={review.id} className={className} aria-hidden={hidden || undefined}><Icon name="fa-quote-left"/><p>{tr(review.quote)}</p><cite>{tr(review.name)}</cite></blockquote>;
  return <section className="testimonials-section section" aria-label={tr({fr:'Ce qu’ils disent de nous',ar:'ماذا يقولون عنا',zgh:'ⵎⴰ ⵉⵜⵜⵉⵏⵉⵏ ⵖⴼⵏⵖ'})} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}><div className="container"><span className="eyebrow">Club AGRI</span><h2>{tr({fr:'Ce qu’ils disent de nous',ar:'ماذا يقولون عنا',zgh:'ⵎⴰ ⵉⵜⵜⵉⵏⵉⵏ ⵖⴼⵏⵖ'})}</h2><div className="testimonial-single"><div className="testimonial-stage" aria-live="polite">{outgoing !== null && quote(data.reviews[outgoing], `testimonial-out testimonial-${direction > 0 ? 'left' : 'right'}`, true)}{quote(item, outgoing !== null ? `testimonial-in testimonial-${direction > 0 ? 'right' : 'left'}` : '')}</div><div className="testimonial-controls"><button type="button" aria-label={t('previous')} onClick={() => move(-1)}><Icon name="fa-arrow-left"/></button><button type="button" aria-label={t('next')} onClick={() => move(1)}><Icon name="fa-arrow-right"/></button></div></div></div></section>;
}

function Homepage({ selectPack, selectedPack, openGallery }) {
  const { tr, t } = useLanguage();
  const pack = data.packs.find(item => item.id === selectedPack);
  const [allQuick, setAllQuick] = useState(false);
  return <main id="main">
    <section className="hero hero-video-section" aria-labelledby="hero-title">
      <VideoBackground id="hero-video" file="assets/videos/club-agri.mp4" />
      <div className="hero-shade" /><div className="container hero-content" data-reveal><span className="hero-kicker"><T id="heroKicker" /></span><h1 id="hero-title" dir="ltr">Club AGRI</h1><h2 className="hero-heading"><T id="heroTitle" /></h2><p><T id="heroIntro" /></p><div className="hero-actions"><a className="button button-light" href="le-club.html"><T id="explore" /><Icon /></a><a className="hero-secondary" href="#adhesion"><T id="join" /><Icon /></a></div></div><a className="hero-scroll" href="#activites"><T id="scroll" /><Icon name="fa-arrow-down" /></a>
    </section>
    <section className="flash-news" aria-label={t('flashNews')}><div className="container flash-inner"><div className="flash-window"><div className="flash-track">{[...data.news.map(item => ({...item, file: `actualites.html#${item.id}`, icon: 'fa-newspaper'})), ...data.offers.map(item => ({...item, file: `offres.html#${item.id}`, icon: 'fa-tag'})), ...data.news.map(item => ({...item, file: `actualites.html#${item.id}`, icon: 'fa-newspaper'})), ...data.offers.map(item => ({...item, file: `offres.html#${item.id}`, icon: 'fa-tag'}))].map((item, index) => <a key={`${item.id}-${index}`} href={item.file} aria-hidden={index >= data.news.length + data.offers.length ? 'true' : undefined} tabIndex={index >= data.news.length + data.offers.length ? -1 : undefined}><Icon name={item.icon} /><span>{tr(item.title)}</span></a>)}</div></div></div></section>
    <section className="stats-band"><div className="container stats-grid">{data.stats.map((item, index) => <div className="stat" key={index}><Counter value={item.value} /><div><span>{tr(item.unit)}</span><p>{tr(item.label)}</p></div></div>)}</div></section>
    <section className="quick-access section" aria-labelledby="quick-access-title"><div className="container"><h2 id="quick-access-title"><T id="quickAccess" /></h2><div className="quick-grid">{data.quickLinks.slice(0, allQuick ? undefined : 3).map((item, index) => <a href={item.file} className={`quick-card quick-${item.id}`} key={item.id} data-reveal data-delay={(index % 3) * 65}><span className="quick-icon"><Icon name={item.icon} /></span><span><strong>{tr(item.title)}</strong><small>{tr(item.detail)}</small></span><Icon name="fa-arrow-up-right-from-square" /></a>)}</div><button className="quick-more" type="button" aria-expanded={allQuick} onClick={() => setAllQuick(!allQuick)}>{t(allQuick ? 'quickLess' : 'quickMore')} <Icon name={allQuick ? 'fa-arrow-up' : 'fa-arrow-down'} /></button></div></section>
    <Activities />
    <section className="section packs-section" id="packs">
      <div className="container"><SectionHeading prefix="packs" /><div className="pack-grid">{data.packs.map((item, index) => <article key={item.id} className={`pack-card pack-${item.color}`} data-reveal data-delay={index * 80}><div className="pack-visual"><img src={`assets/images/${item.image}`} alt="" width="1536" height="1024" loading="lazy" decoding="async"/><span className="pack-index"><bdi dir="ltr">{String(index + 1).padStart(2, '0')}</bdi></span></div><div className="pack-content"><span className="pack-label"><T id="packLabel" /></span><h3>{tr(item.title)}</h3><a className="pack-action" data-select-pack={item.id} href={`packs.html#pack-${item.id}`} aria-label={`${t('packCta')} — ${tr(item.title)}`}><T id="packCta" /><Icon /></a></div></article>)}</div></div>
    </section>
    <section className="section schools-section" id="ecoles-enfants"><div className="container schools-grid"><div className="section-copy" data-reveal><Eyebrow id="schoolsKicker" /><h2><T id="schoolsTitle" /></h2><p><T id="schoolsIntro" /></p><div className="school-facts"><span><Icon name="fa-child-reaching" /><T id="schoolsCount" /></span><span><Icon name="fa-calendar-days" /><T id="schoolsDetails" /></span></div><a className="text-button schools-cta" href="#informations-pratiques"><T id="schoolsCta" /><Icon /></a></div><div className="school-list">{data.schools.map((item, index) => <article key={item.id} data-reveal data-delay={index * 80}><span className="school-icon"><Icon name={item.icon} /></span><div><h3>{tr(item.title)}</h3><p>{tr(item.description)}</p></div></article>)}</div></div></section>
    <Testimonials />
    <section className="section gallery-section" id="galerie"><div className="container"><SectionHeading prefix="gallery" /><div className="gallery-grid">{data.gallery.map((item, index) => <a className="gallery-photo" href={`assets/images/${item.file}`} key={item.id} data-gallery={index} aria-label={`${t('enlarge')} — ${tr(item.title)}`} onClick={event => { event.preventDefault(); openGallery(index, event.currentTarget); }}><Image item={item} /><span className="gallery-caption">{tr(item.title)}<span className="gallery-enlarge"><Icon name="fa-expand" /></span></span></a>)}</div></div></section>
    <section className="membership-section" id="adhesion"><div className="container membership-grid" id="membership-content"><div className="membership-copy" data-reveal><Eyebrow id="membershipKicker" /><h2><T id="membershipTitle" /></h2><p><T id="membershipIntro" /></p>{pack && <div className="selected-pack" aria-live="polite"><span><T id="packSelected" /> : <bdi dir="ltr">{pack.name}</bdi></span><button className="icon-button" data-clear-pack aria-label={t('removePack')} onClick={() => { selectPack(''); document.querySelector('#membership-content a').focus({ preventScroll: true }); }}><Icon name="fa-xmark" /></button></div>}<a className="button button-light" href="#packs"><T id="discoverPacks" /><Icon /></a></div><ol className="membership-steps">{data.steps.map((item, index) => <li key={index} data-reveal data-delay={index * 80}><span className="step-number"><bdi dir="ltr">{String(index + 1).padStart(2, '0')}</bdi></span><span>{tr(item)}</span></li>)}</ol></div></section>
  </main>;
}

function PageShell({ page }) {
  const { language, tr, t } = useLanguage();
  const root = useRef(null);
  const menu = useRef(null);
  const gallery = useRef(null);
  const galleryStart = useRef(null);
  const returnFocus = useRef(null);
  const [selectedPack, selectPack] = useState('');
  const [galleryIndex, setGalleryIndex] = useState(0);
  useMotion(root, language);
  useEffect(() => { if (location.hash) requestAnimationFrame(() => scrollToSection(location.hash)); }, []);
  const openDialog = (ref, trigger) => { returnFocus.current = trigger || document.activeElement; ref.current.showModal(); document.body.classList.add('dialog-open'); };
  const closeDialog = () => { document.body.classList.remove('dialog-open'); returnFocus.current?.focus({ preventScroll: true }); };
  const backdropClick = event => { if (event.target !== event.currentTarget) return; const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.currentTarget.close(); };
  const nextImage = step => setGalleryIndex(index => (index + step + data.gallery.length) % data.gallery.length);
  const anchorClick = event => {
    const anchor = event.target.closest('a');
    if (!anchor || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin || url.pathname.replace(/index\.html$/, '') !== location.pathname.replace(/index\.html$/, '') || !url.hash || !document.getElementById(url.hash.slice(1))) return;
    event.preventDefault();
    try { history.pushState(null, '', url.hash); } catch { /* file preview */ }
    scrollToSection(url.hash);
  };
  const item = data.gallery[galleryIndex];
  return <div ref={root} onClick={anchorClick}>
    <Header page={page} openMenu={() => openDialog(menu)} />
    {page === 'home' ? <Homepage selectPack={selectPack} selectedPack={selectedPack} openGallery={(index, trigger) => { setGalleryIndex(index); openDialog(gallery, trigger); }} /> : <V2Page page={page} />}
    <Footer />
    <dialog id="navigation-dialog" className="menu-dialog" ref={menu} aria-labelledby="menu-title" onClose={closeDialog} onClick={backdropClick}><div className="menu-heading"><h2 id="menu-title" dir="ltr">Club AGRI</h2><button className="icon-button" onClick={() => menu.current.close()} aria-label={t('close')}><Icon name="fa-xmark" /></button></div><MenuGroups mobile /><a className="mobile-login" href="connexion.html"><Icon name="fa-user" />{t('login')}</a><a className="button mobile-join" href="adhesion.html">{t('joinClub')}</a></dialog>
    {page === 'home' && <dialog className="gallery-dialog" id="gallery-dialog" ref={gallery} aria-label={t('galleryTitle')} onClose={closeDialog} onClick={backdropClick} onKeyDown={event => { if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return; event.preventDefault(); nextImage((event.key === 'ArrowRight' ? 1 : -1) * (language === 'ar' ? -1 : 1)); }}><button className="icon-button gallery-close" onClick={() => gallery.current.close()} aria-label={t('close')}><Icon name="fa-xmark" /></button><figure onPointerDown={event=>{galleryStart.current={x:event.clientX,y:event.clientY};}} onPointerUp={event=>{const start=galleryStart.current;galleryStart.current=null;if(!start)return;const dx=event.clientX-start.x;if(Math.abs(dx)>45){nextImage(dx<0?1:-1);return}if(Math.abs(dx)<8&&Math.abs(event.clientY-start.y)<8){const bounds=event.currentTarget.getBoundingClientRect();nextImage(event.clientX<bounds.left+bounds.width/2?-1:1)}}}><Image item={item} id="lightbox-image" loading="eager" draggable="false" /><figcaption id="lightbox-caption">{tr(item.title)}</figcaption></figure><div className="gallery-controls"><button className="icon-button" onClick={() => nextImage(-1)} aria-label={t('previous')}><Icon name="fa-arrow-left" /></button><span id="gallery-position" dir="ltr" aria-live="polite">{galleryIndex + 1} / {data.gallery.length}</span><button className="icon-button" onClick={() => nextImage(1)} aria-label={t('next')}><Icon /></button></div></dialog>}
  </div>;
}

export function ClubApp({ initialLanguage = 'fr', page = 'home' }) {
  return <LanguageProvider initialLanguage={initialLanguage} page={page}><PageShell page={page} /></LanguageProvider>;
}
