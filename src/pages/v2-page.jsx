import React, { useState } from 'react';
import { data, useLanguage } from '../language.jsx';

const l = (fr, ar, zgh) => ({ fr, ar, zgh });
const words = {
  intro: l('Le sport, la détente et les rencontres au cœur de Rabat.', 'الرياضة والاسترخاء واللقاء في قلب الرباط.', 'ⵜⵓⵏⵏⵓⵏⵜ ⴷ ⵓⵙⵓⵏⴼⵓ ⴷ ⵓⵎⵓⵏ ⴳ ⵡⵓⵍ ⵏ ⵕⵕⴱⴰⵟ.'),
  packIntro: l('Trois façons de vivre le Club, selon vos envies.', 'ثلاث طرق للاستمتاع بالنادي وفق رغباتكم.', 'ⴽⵕⴰⴹ ⵏ ⵉⴱⵔⵉⴷⵏ ⵉ ⵜⵓⴷⵔⵜ ⴳ ⵓⵏⴰⴷⵉ.'),
  scheduleIntro: l('Retrouvez les créneaux de la piscine, du fitness, des cours collectifs et du spinning.', 'تصفحوا مواعيد المسبح واللياقة والدروس الجماعية والدراجات الثابتة.', 'ⵙⵙⵏⴰⵜ ⵉⵙⵔⴰⴳⵏ ⵏ ⵓⵎⵙⵙⵓⵙ ⴷ ⵜⴷⵓⵙⵉ ⴷ ⵜⵎⵙⵉⵔⵉⵏ.'),
  packFitness: l('Un univers consacré au mouvement et à l’entraînement.', 'عالم مخصص للحركة والتدريب.', 'ⴰⵎⴰⴹⴰⵍ ⵉ ⵓⵎⵓⵙⵙⵓ ⴷ ⵓⵙⵙⵍⵎⴷ.'),
  packAqua: l('Une formule tournée vers les activités aquatiques.', 'باقة مخصصة للأنشطة المائية.', 'ⵜⴰⴽⵎⵎⵉⵍⵜ ⵏ ⵜⵉⵔⵎⵉⵜⵉⵏ ⵏ ⵡⴰⵎⴰⵏ.'),
  packBoth: l('Le mouvement et l’eau réunis dans une même formule.', 'الحركة والماء في باقة واحدة.', 'ⴰⵎⵓⵙⵙⵓ ⴷ ⵡⴰⵎⴰⵏ ⴳ ⵢⴰⵜ ⵜⴰⴽⵎⵎⵉⵍⵜ.'),
  seePrices: l('Voir les tarifs', 'عرض الأسعار', 'ⵙⴽⵏ ⵜⵉⵎⵣⵔⵉⵏ'),
  printSchedule: l('Imprimer ou enregistrer en PDF', 'طباعة البرنامج أو حفظه PDF', 'ⵙⵉⴳⴳⵍ ⴰⵖⴰⵡⴰⵙ ⵏⵖ ⵃⴱⵓ ⴷ PDF'),
  email: l('Adresse e-mail', 'البريد الإلكتروني', 'ⵜⴰⵏⵙⴰ ⵏ ⵉⵎⴰⵢⵍ'),
  password: l('Mot de passe', 'كلمة المرور', 'ⴰⵡⴰⵍ ⵏ ⵓⵣⵣⵔⴰⵢ'),
  unavailable: l('La connexion n’est pas encore disponible. Aucun identifiant n’a été transmis.', 'تسجيل الدخول غير متاح بعد. لم تُرسل أي بيانات.', 'ⴰⴽⵛⵓⵎ ⵓⵔ ⵉⵍⵍⵉ ⴰⵙⵙⴰ. ⵓⵔ ⵜⵜⵢⴰⵣⵏ ⵡⴰⵍⵓ ⵏ ⵓⵙⵎⴰⴽ.'),
  discover: l('Découvrir la formule', 'اكتشاف الباقة', 'ⵙⵙⵏ ⵜⴰⴽⵎⵎⵉⵍⵜ'),
  newsIntro: l('Trois regards sur la vie du Club.', 'ثلاث نظرات على حياة النادي.', 'ⴽⵕⴰⴹ ⵏ ⵜⵎⵓⵖⵍⵉⵡⵉⵏ ⵖⴼ ⵜⵓⴷⵔⵜ ⵏ ⵓⵏⴰⴷⵉ.'),
  offersIntro: l('Découvrez les formules du Club et choisissez celle qui vous ressemble.', 'اكتشفوا باقات النادي واختاروا ما يناسبكم.', 'ⵙⵙⵏⴰⵜ ⵜⵉⴽⵎⵎⵉⵍⵉⵏ ⵏ ⵓⵏⴰⴷⵉ ⴷ ⴼⵔⵏⴰⵜ ⵜⴰⴽⵎⵎⵉⵍⵜ ⵏⵏⵓⵏ.'),
  plan: l('Planning hebdomadaire', 'البرنامج الأسبوعي', 'ⴰⵖⴰⵡⴰⵙ ⵏ ⵉⵎⴰⵍⴰⵙⵙ'),
  time: l('Heure', 'الوقت', 'ⴰⵙⵔⴰⴳ'),
  empty: l('—', '—', '—'),
  pool: l('Piscine couverte', 'المسبح المغطى', 'ⴰⵎⵙⵙⵓⵙ ⵉⵜⵜⵓⴷⵍⵏ'),
  fitness: l('Salle de fitness', 'قاعة اللياقة', 'ⴰⴷⵖⴰⵔ ⵏ ⵜⴷⵓⵙⵉ'),
  classes: l('Cours collectifs', 'الدروس الجماعية', 'ⵜⵉⵎⵙⵉⵔⵉⵏ ⵜⵉⴳⵔⴰⵡⵉⵏ'),
  spinning: l('Spinning', 'دراجات ثابتة', 'ⴰⵙⵙⴽⵔ ⵏ ⵜⴱⵉⵙⵉⴽⵍⵉⵜ'),
  men: l('Hommes', 'رجال', 'ⵉⵔⴳⴰⵣⵏ'), women: l('Femmes', 'نساء', 'ⵜⵎⵖⴰⵔⵉⵏ'), mixed: l('Mixte', 'مختلط', 'ⴰⵎⵅⵍⴰⴹ'),
  day: [l('Lundi','الإثنين','ⴰⵢⵏⴰⵙ'),l('Mardi','الثلاثاء','ⴰⵙⵉⵏⴰⵙ'),l('Mercredi','الأربعاء','ⴰⴽⵕⴰⵙ'),l('Jeudi','الخميس','ⴰⴽⵡⴰⵙ'),l('Vendredi','الجمعة','ⴰⵙⵉⵎⵡⴰⵙ'),l('Samedi','السبت','ⴰⵙⵉⴹⵢⴰⵙ'),l('Dimanche','الأحد','ⴰⵙⴰⵎⴰⵙ')],
  annual: l('Tarifs annuels (DH)', 'الأسعار السنوية (درهم)', 'ⵜⵉⵎⵣⵔⵉⵏ ⵏ ⵓⵙⴳⴳⵯⴰⵙ (DH)'),
  active: l('Actif', 'عامل', 'ⴰⵎⵙⵙⵓⵔⵉ'), retired: l('Retraité', 'متقاعد', 'ⴰⵎⵙⵓⴼⴼⵖ'), external: l('Externe', 'خارجي', 'ⴰⴱⵕⵕⴰⵏⵉ'),
  couple: l('Couple', 'زوجان', 'ⴰⵙⵍⵉ ⴷ ⵜⵙⵍⵉⵜ'), adult: l('Adulte', 'بالغ', 'ⴰⵎⵇⵇⵔⴰⵏ'), child: l('Enfant', 'طفل', 'ⴰⴼⵔⵓⵅ'),
  contact: l('Renseignez-vous auprès du Club pour confirmer les modalités.', 'استفسروا لدى النادي لتأكيد الشروط.', 'ⵙⵇⵙⴰⵜ ⴰⵏⴰⴷⵉ ⵉ ⵓⵙⵙⵉⵜⵎ ⵏ ⵜⵉⵡⵜⵜⴰⵙ.'),
  rules: l('Les règlements officiels ne sont pas encore fournis sous une forme vérifiable.', 'لم تُقدَّم بعد الأنظمة الرسمية بصيغة قابلة للتحقق.', 'ⵓⵔ ⴷ ⵓⵙⵉⵏ ⵉⵍⵓⴳⵏ ⵉⵏⵥⵕⴰⵏ ⴳ ⵓⵎⴰⵜⴰ.'),
  pending: l('Les détails seront publiés après validation par le Club.', 'ستُنشر التفاصيل بعد موافقة النادي.', 'ⵔⴰⴷ ⴷ ⵏⴼⴼⵖ ⵜⵉⵍⵖⴰ ⴹⴰⵕⵜ ⵓⵙⵙⵉⵜⵎ ⵏ ⵓⵏⴰⴷⵉ.'),
  sunday: l('Dimanche : circuit training. Horaire à préciser.', 'الأحد: تدريب دائري. الموعد سيحدد لاحقاً.', 'ⴰⵙⴰⵎⴰⵙ: ⴰⵙⵙⵍⵎⴷ ⴰⵎⴷⵡⵉⵔ. ⴰⵙⵔⴰⴳ ⴰⴷ ⵢⴰⵙ.')
};

const range = (start, end, prefix) => Array.from({ length: end - start + 1 }, (_, i) => `${prefix}${i + 1}`);
const fitness = [
  [...range(0,8,'H'),...range(0,6,'F')],
  [...range(0,8,'F'),...range(0,6,'H')],
  [...range(0,6,'H'),...range(0,5,'F'),...range(0,2,'M')],
  [...range(0,8,'F'),...range(0,6,'H')],
  [...range(0,8,'H'),...range(0,6,'F')],
  [...range(0,6,'F'),...range(0,3,'H'),...range(0,4,'M')],
  [...range(0,4,'H'),...range(0,4,'F'),...range(0,5,'M')]
];
const pool = [
  ['', '', '', '', '', 'F1','Aqua gym','F2','Aqua tonic','H1','H2','Aqua gym','H3','Aqua box','H4'],
  ['', '', 'H1','Aqua gym','H2','Aqua power','H3','H4','H5','F1','F2','Aqua tonic','Aqua power','F3','F4'],
  ['H1','H2','F1','F2','Aqua dynamic','F4','M1','M2','E1','E2','E3','E4','H1','Aqua gym','H2'],
  ['', '', 'H1','Aqua gym','H2','Aqua box','H3','H4','H5','Aqua zomba','F1','Aqua pilates','F2','Aqua fitness','F3'],
  ['H1','H2','F1','F2','Aqua gym','F3','Aqua fitness','F4','F5','H1','H2','Aqua box','H3','Aqua gym','H4'],
  ['', '', 'H1','H2','Aqua gym','Animation water','M1','M2','E1','E2','E3','E4','F1','F2','F3'],
  ['H1','H2','F1','F2','Animation water','M1','M2','M3','M4','M5','M6','M7','M8','H1','H2']
];
const collective = [
  ['ABDOS DOS','','CARDIO FIT BURNER','','TBC',''],
  ['RMG','SP POIDS','ABDOS FLASH','FUT BURNER','B.ATTACK','PILATES'],
  ['STRETCH','ABDOS STRETCH','','PILATES','ABDOS DOS','DANSE ORIENTALE'],
  ['RMG','B.COMBAT','STEP/POIDS FITNESS','TABATA','TAF',''],
  ['ZUMBA','RELAXATION','','STRETCH','STRETCH / YOGA','CROSS FIT'],
  ['','','GRIT STRONG','','','']
];
const collectiveGender = [
  ['H','','H','','H',''],['H','F','H','F','H','F'],['H','F','','F','H','F'],
  ['F','H','F','H','F',''],['F','H','','H','F','M'],['','','M','','','']
];
const annual = [
  ['Fitness', [[1800,1200,5800],[1200,900,4300],[900,600,2100]]],
  ['Aqua', [[3000,1900,8000],[1950,1500,5950],[1700,1400,3600]]],
  ['Aqua & Fitness', [[3840,2170,11730],[2520,1680,8900],[2080,1540,4760]]]
];

function Timetable({ title, matrix, times, tr }) {
  return <section className="v2-block" data-reveal><h2>{tr(title)}</h2><DayAgenda matrix={matrix} times={times} tr={tr}/></section>;
}

function DayAgenda({ matrix, times, tr }) {
  const [day, setDay] = useState(0);
  const [group, setGroup] = useState('all');
  const matches = value => group==='all'||(group==='men'&&value.startsWith('H'))||(group==='women'&&value.startsWith('F'))||(group==='mixed'&&value.startsWith('M'));
  return <div className="day-agenda"><div className="day-picker" role="group" aria-label={tr(words.day[day])}>{words.day.map((label,index)=><button type="button" key={index} aria-pressed={day===index} onClick={()=>setDay(index)}>{tr(label)}</button>)}</div><div className="schedule-legend" role="group" aria-label={tr(words.plan)}>{[['all',words.plan],['men',words.men],['women',words.women],['mixed',words.mixed]].map(([id,label])=><button type="button" className={id} aria-pressed={group===id} key={id} onClick={()=>setGroup(id)}>{tr(label)}</button>)}</div><div className="agenda-slots">{times.map((time,index)=>({time,value:matrix[day]?.[index]})).filter(slot=>slot.value&&matches(slot.value)).map((slot,index)=><div className="agenda-slot" key={`${slot.time}-${index}`}><bdi dir="ltr">{slot.time}</bdi><strong>{slot.value}</strong></div>)}</div></div>;
}

function Schedules({ tr }) {
  const [selected, setSelected] = useState('fitness');
  const fitnessTimes=Array.from({length:16},(_,i)=>`${String(i+6).padStart(2,'0')}:00–${String(i+6).padStart(2,'0')}:45`);
  const poolTimes=fitnessTimes.slice(0,15);
  const classTimes=['08:00–09:00','10:00–11:00','11:00–12:00','17:00–18:00','18:00–19:00','19:00–20:00'];
  const byDay=Array.from({length:7},(_,d)=>collective.map((row,r)=>d===6?'':row[d]));
  return <div className="schedule-experience"><div className="schedule-tabs" role="group" aria-label={tr(words.plan)}>{[['fitness','fa-dumbbell',words.fitness],['pool','fa-water',words.pool],['classes','fa-people-group',words.classes],['spinning','fa-bicycle',words.spinning]].map(([id,icon,label])=><button key={id} type="button" aria-pressed={selected===id} onClick={()=>setSelected(id)}><i className={`fa-solid ${icon}`} aria-hidden="true"/>{tr(label)}</button>)}</div>{selected==='fitness'&&<Timetable title={words.fitness} matrix={fitness} times={fitnessTimes} tr={tr}/ >}{selected==='pool'&&<Timetable title={words.pool} matrix={pool} times={poolTimes} tr={tr}/ >}{selected==='classes'&&<section className="v2-block" data-reveal><h2>{tr(words.classes)}</h2><DayAgenda matrix={byDay} times={classTimes} tr={tr}/><p>{tr(words.sunday)}</p></section>}{selected==='spinning'&&<section className="v2-block" data-reveal><h2>{tr(words.spinning)}</h2><div className="spinning-grid">{[[0,'18:00–19:00','women'],[1,'18:00–19:00','men'],[2,'19:00–20:00','mixed'],[3,'18:00–19:00','men'],[4,'17:00–18:00','women']].map(([d,time,g])=><div key={d}><strong>{tr(words.day[d])}</strong><bdi dir="ltr">{time}</bdi><span>{tr(words[g])}</span></div>)}</div></section>}<button type="button" className="schedule-print" onClick={()=>window.print()}><i className="fa-solid fa-file-pdf" aria-hidden="true"/>{tr(words.printSchedule)}</button></div>;
}

function Prices({ tr }) {return <section className="v2-block" id="tarifs" data-reveal><h2>{tr(words.annual)}</h2><div className="table-scroll" role="region" tabIndex="0" aria-label={tr(words.annual)}><table className="schedule-table price-table"><thead><tr><th></th><th></th><th>{tr(words.active)}</th><th>{tr(words.retired)}</th><th>{tr(words.external)}</th></tr></thead><tbody>{annual.flatMap(([pack,rows])=>rows.map((values,i)=><tr key={`${pack}-${i}`}><th scope="row">{i===0?pack:''}</th><td>{tr([words.couple,words.adult,words.child][i])}</td>{values.map((v,j)=><td key={j}><bdi dir="ltr">{v.toLocaleString('fr-FR')} DH</bdi></td>)}</tr>))}</tbody></table></div></section>}

function PackExperience({ tr }) {
  const [open, setOpen] = useState('');
  return <><div className="pack-intro-links">{data.packs.map(p=><a key={p.id} href={`#pack-${p.id}`}><i className={`fa-solid ${p.icon}`} aria-hidden="true"/>{tr(p.title)}</a>)}</div><div className="pack-detail-list">{data.packs.map((p,index)=><section className={`pack-detail pack-detail-${p.id}`} id={`pack-${p.id}`} key={p.id} data-reveal><div className="pack-detail-image"><img src={`assets/images/${p.image}`} alt="" width="1200" height="800" loading="lazy" decoding="async"/><span><i className={`fa-solid ${p.icon}`} aria-hidden="true"/></span></div><div className="pack-detail-copy"><span className="pack-number"><bdi dir="ltr">0{index+1} / 03</bdi></span><h2>{tr(p.title)}</h2><p>{tr([words.packFitness,words.packAqua,words.packBoth][index])}</p><div className="pack-detail-actions"><button type="button" aria-expanded={open===p.id} aria-controls={`tarifs-${p.id}`} onClick={()=>setOpen(open===p.id?'':p.id)}>{tr(words.seePrices)} <i className={`fa-solid ${open===p.id?'fa-arrow-up':'fa-arrow-down'}`} aria-hidden="true"/></button><a href="adhesion.html">{tr(data.text.joinClub)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></div>{open===p.id&&<div className="pack-detail-prices" id={`tarifs-${p.id}`}><h3>{tr(words.annual)} — {tr(p.title)}</h3><div className="pack-price-grid">{annual[index][1].map((values,row)=><article key={row}><h4>{tr([words.couple,words.adult,words.child][row])}</h4><dl>{values.map((value,col)=><React.Fragment key={col}><dt>{tr([words.active,words.retired,words.external][col])}</dt><dd><bdi dir="ltr">{value.toLocaleString('fr-FR')} DH</bdi></dd></React.Fragment>)}</dl></article>)}</div></div>}</section>)}</div></>;
}

function LoginPanel({ tr }) {
  const [notice, setNotice] = useState(false);
  return <section className="login-panel" data-reveal><span className="offer-icon"><i className="fa-solid fa-user-lock" aria-hidden="true"/></span><h2>{tr(data.text.memberSpace)}</h2><form onSubmit={event=>{event.preventDefault();event.currentTarget.reset();setNotice(true)}}><label>{tr(words.email)}<input type="email" name="email" autoComplete="username" required/></label><label>{tr(words.password)}<input type="password" name="password" autoComplete="current-password" required/></label><button type="submit">{tr(data.navigation.find(item=>item.id==='login').label)}</button></form>{notice&&<p role="status">{tr(words.unavailable)}</p>}<p>{tr(data.text.loginPending)}</p><a href="adhesion.html">{tr(data.text.joinClub)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></section>;
}

export function V2Page({page}) {
  const {tr}=useLanguage();
  const item=data.navigation.find(n=>n.id===page);
  if(!item) throw Error(`Unknown page ${page}`);
  return <main id="main" className={`v2-page v2-page-${page}`}><div className="container"><div className="v2-intro" data-reveal><span className="eyebrow">Club AGRI</span><h1>{tr(item.label)}</h1><p>{tr(page==='packs'?words.packIntro:page==='schedules'?words.scheduleIntro:page==='news'?words.newsIntro:page==='offers'?words.offersIntro:words.intro)}</p></div>
    {page==='schedules'?<Schedules tr={tr}/>:null}
    {page==='packs'?<PackExperience tr={tr}/>:null}
    {page==='news'?<div className="news-grid">{data.news.map((n,i)=><article className="news-article" id={n.id} key={n.id} data-reveal><span className="news-icon"><i className={`fa-solid ${n.icon}`} aria-hidden="true"/></span><span className="news-number"><bdi dir="ltr">0{i+1}</bdi></span><h2>{tr(n.title)}</h2><p>{tr(n.body)}</p><a href={n.id==='ecoles'?'ecoles-enfants.html':'index.html#activites'}>{tr(words.discover)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></article>)}</div>:null}
    {page==='offers'?<div className="offer-panel" data-reveal><div className="offer-feature"><div><span className="offer-icon"><i className="fa-solid fa-tag" aria-hidden="true"/></span><h2>{tr(data.packs[2].title)}</h2><p>{tr(words.packBoth)}</p><a className="offer-feature-link" href="packs.html#pack-aqua-fitness">{tr(words.discover)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div><img src="assets/images/pack-aqua-fitness-v2.webp" alt="" loading="lazy" decoding="async"/></div><div className="offer-links">{data.packs.map(p=><a key={p.id} href={`packs.html#pack-${p.id}`}><i className={`fa-solid ${p.icon}`} aria-hidden="true"/>{tr(p.title)}<i className="fa-solid fa-arrow-right" aria-hidden="true"/></a>)}</div></div>:null}
    {page==='login'?<LoginPanel tr={tr}/>:null}
    {page==='club'?<section className="v2-block" data-reveal><h2>{tr(data.text.natureTitle)}</h2><p>{tr(data.text.natureIntro)}</p><p>{tr(data.text.natureHistory)}</p></section>:null}
    {page==='services'?<div className="v2-card-grid">{data.activities.filter(a=>a.categories.includes('business')||a.id==='restaurant'||a.id==='spa').map(a=><article className="v2-card" key={a.id} data-reveal><h2>{tr(a.title)}</h2><p>{tr(a.description)}</p></article>)}</div>:null}
    {page==='infrastructures'?<div className="infrastructure-groups">{[['outdoor',['tennis','padel','football','omnisport','outdoor-pools','playground','outdoor-gym']],['indoor',['covered-pool','fitness','spa']],['other',['chess','motel','meetings']]].map(([group,ids])=><section className="infrastructure-group" id={group} key={group}><h2>{tr(data.mainMenu.find(m=>m.id==='infrastructures').children.find(c=>c.id===group).label)}</h2><div className="infrastructure-grid">{ids.map(id=>{const activity=data.activities.find(a=>a.id===id);return <article key={id} className="infrastructure-card" data-reveal><img src={`assets/images/${id==='tennis'?'tennis-feature-v2.webp':`activity-${id}-v2.webp`}`} alt="" loading="lazy" decoding="async"/><div><i className={`fa-solid ${activity.icon}`} aria-hidden="true"/><h3>{tr(activity.title)}</h3><p>{tr(activity.description)}</p></div></article>})}</div>{group==='other'&&<p className="infrastructure-support"><i className="fa-solid fa-kit-medical" aria-hidden="true"/> {tr(data.text.infirmary)} <span aria-hidden="true">·</span> <i className="fa-solid fa-mosque" aria-hidden="true"/> {tr(data.text.mosque)}</p>}</section>)}</div>:null}
    {page==='children'?<div className="v2-card-grid">{data.schools.map(a=><article className="v2-card" key={a.id} data-reveal><h2>{tr(a.title)}</h2><p>{tr(a.description)}</p></article>)}</div>:null}
    {page==='gallery'?<div className="v2-gallery">{data.gallery.map(a=><figure key={a.id} data-reveal><img src={`assets/images/${a.file}`} alt={tr(a.title)} loading="lazy"/><figcaption>{tr(a.title)}</figcaption></figure>)}</div>:null}
    {page==='rules'?<section className="v2-block"><p>{tr(words.rules)}</p></section>:null}
    {page==='membership'?<section className="v2-block"><h2>{tr(data.text.membershipTitle)}</h2><p>{tr(data.text.membershipIntro)}</p><p><i className="fa-solid fa-location-dot" aria-hidden="true"/> {tr(data.text.addressPending)}</p><p><i className="fa-solid fa-phone" aria-hidden="true"/> <a href="tel:+212537670016" dir="ltr">05 37 67 00 16</a></p></section>:null}
  </div></main>;
}
