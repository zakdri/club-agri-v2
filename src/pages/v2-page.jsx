import React from 'react';
import { data, useLanguage } from '../language.jsx';

const l = (fr, ar, zgh) => ({ fr, ar, zgh });
const words = {
  intro: l('Informations issues des documents fournis par le Club. Les horaires et tarifs restent à confirmer avant inscription.', 'المعلومات مأخوذة من الوثائق المقدمة من النادي. يرجى تأكيد المواعيد والأسعار قبل التسجيل.', 'ⵜⴰⵍⵖⵓⵜ ⵙⴳ ⵉⵙⵏⴰⴷⵏ ⵏ ⵓⵏⴰⴷⵉ. ⵙⵙⵉⵜⵎⴰⵜ ⵉⵙⵔⴰⴳⵏ ⴷ ⵜⵉⵎⵣⵔⵉⵏ ⴷⴰⵜ ⵓⵙⵙⵊⵍ.'),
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
  sunday: l('Dimanche : circuit training (horaire non précisé dans le planning source).', 'الأحد: تدريب دائري (الوقت غير مذكور في البرنامج الأصلي).', 'ⴰⵙⴰⵎⴰⵙ: ⴰⵙⵙⵍⵎⴷ ⴰⵎⴷⵡⵉⵔ (ⵓⵔ ⵉⵍⵍⵉ ⵓⵙⵔⴰⴳ ⴳ ⵓⵖⴰⵡⴰⵙ).')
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

function Timetable({ title, matrix, times, tr, slot = 45 }) {
  return <section className="v2-block" data-reveal><h2>{tr(title)}</h2><div className="table-scroll" role="region" tabIndex="0" aria-label={tr(title)}><table className="schedule-table"><thead><tr><th scope="col">{tr(words.time)}</th>{words.day.map((d,i)=><th scope="col" key={i}>{tr(d)}</th>)}</tr></thead><tbody>{times.map((time,i)=><tr key={i}><th scope="row"><bdi dir="ltr">{time}</bdi></th>{matrix.map((day,j)=><td key={j} className={day[i]?.startsWith('F')?'women':day[i]?.startsWith('H')?'men':day[i]?.startsWith('M')?'mixed':''}>{day[i]||tr(words.empty)}</td>)}</tr>)}</tbody></table></div></section>;
}

function Schedules({ tr }) {
  const fitnessTimes=Array.from({length:16},(_,i)=>`${String(i+6).padStart(2,'0')}:00–${String(i+6).padStart(2,'0')}:45`);
  const poolTimes=fitnessTimes.slice(0,15);
  const classTimes=['08:00–09:00','10:00–11:00','11:00–12:00','17:00–18:00','18:00–19:00','19:00–20:00'];
  const byDay=Array.from({length:7},(_,d)=>collective.map((row,r)=>d===6?'':row[d]));
  return <><div className="schedule-legend"><span className="men">{tr(words.men)}</span><span className="women">{tr(words.women)}</span><span className="mixed">{tr(words.mixed)}</span></div><Timetable title={words.fitness} matrix={fitness} times={fitnessTimes} tr={tr}/><Timetable title={words.pool} matrix={pool} times={poolTimes} tr={tr}/><section className="v2-block" data-reveal><h2>{tr(words.classes)}</h2><div className="table-scroll" role="region" tabIndex="0" aria-label={tr(words.classes)}><table className="schedule-table collective"><thead><tr><th>{tr(words.time)}</th>{words.day.map((d,i)=><th key={i}>{tr(d)}</th>)}</tr></thead><tbody>{classTimes.map((time,r)=><tr key={time}><th scope="row"><bdi dir="ltr">{time}</bdi></th>{byDay.map((day,d)=><td key={d} className={collectiveGender[r][d]==='F'?'women':collectiveGender[r][d]==='H'?'men':collectiveGender[r][d]==='M'?'mixed':''}>{day[r]||'—'}</td>)}</tr>)}</tbody></table></div><p>{tr(words.sunday)}</p></section><section className="v2-block" data-reveal><h2>{tr(words.spinning)}</h2><div className="spinning-grid">{[[0,'18:00–19:00','women'],[1,'18:00–19:00','men'],[2,'19:00–20:00','mixed'],[3,'18:00–19:00','men'],[4,'17:00–18:00','women']].map(([d,time,g])=><div key={d}><strong>{tr(words.day[d])}</strong><bdi dir="ltr">{time}</bdi><span>{tr(words[g])}</span></div>)}</div></section></>;
}

function Prices({ tr }) {return <section className="v2-block" data-reveal><h2>{tr(words.annual)}</h2><div className="table-scroll" role="region" tabIndex="0" aria-label={tr(words.annual)}><table className="schedule-table price-table"><thead><tr><th></th><th></th><th>{tr(words.active)}</th><th>{tr(words.retired)}</th><th>{tr(words.external)}</th></tr></thead><tbody>{annual.flatMap(([pack,rows])=>rows.map((values,i)=><tr key={`${pack}-${i}`}><th scope="row">{i===0?pack:''}</th><td>{tr([words.couple,words.adult,words.child][i])}</td>{values.map((v,j)=><td key={j}><bdi dir="ltr">{v.toLocaleString('fr-FR')} DH</bdi></td>)}</tr>))}</tbody></table></div></section>}

export function V2Page({page}) {
  const {tr}=useLanguage();
  const item=data.navigation.find(n=>n.id===page);
  if(!item) throw Error(`Unknown page ${page}`);
  return <main id="main" className="v2-page"><div className="container"><div className="v2-intro" data-reveal><span className="eyebrow">Club AGRI</span><h1>{tr(item.label)}</h1><p>{tr(words.intro)}</p></div>
    {page==='schedules'?<Schedules tr={tr}/>:null}
    {page==='packs'?<><div className="v2-card-grid v2-pack-grid">{data.packs.map(p=><article className="v2-card" key={p.id} data-reveal><img src={`assets/images/${p.image}`} alt="" width="1536" height="1024" loading="lazy" decoding="async"/><div className="v2-card-copy"><h2>{tr(p.title)}</h2><p>{tr(words.contact)}</p></div></article>)}</div><p className="visual-note">{tr(data.text.visualNote)}</p><Prices tr={tr}/></>:null}
    {page==='club'?<section className="v2-block" data-reveal><h2>{tr(data.text.natureTitle)}</h2><p>{tr(data.text.natureIntro)}</p><p>{tr(data.text.natureHistory)}</p></section>:null}
    {page==='services'||page==='experiences'?<div className="v2-card-grid">{data.activities.filter(a=>page==='services'?a.categories.includes('business')||a.id==='restaurant'||a.id==='spa':a.categories.includes('family')).map(a=><article className="v2-card" key={a.id} data-reveal><h2>{tr(a.title)}</h2><p>{tr(a.description)}</p></article>)}</div>:null}
    {page==='children'?<div className="v2-card-grid">{data.schools.map(a=><article className="v2-card" key={a.id} data-reveal><h2>{tr(a.title)}</h2><p>{tr(a.description)}</p></article>)}</div>:null}
    {page==='gallery'?<div className="v2-gallery">{data.gallery.map(a=><figure key={a.id} data-reveal><img src={`assets/images/${a.file}`} alt={tr(a.title)} loading="lazy"/><figcaption>{tr(a.title)}</figcaption></figure>)}</div>:null}
    {page==='rules'?<section className="v2-block"><p>{tr(words.rules)}</p></section>:null}
    {page==='membership'?<section className="v2-block"><h2>{tr(data.text.membershipTitle)}</h2><p>{tr(data.text.membershipIntro)}</p><p>{tr(words.pending)}</p></section>:null}
  </div></main>;
}
