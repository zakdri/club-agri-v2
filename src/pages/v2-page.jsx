import React, { useEffect, useState } from 'react';
import { data, Text, useLanguage } from '../language.jsx';
import rulesArabic from '../../assets/rules-ar-2025.json';
import rulesTranslations from '../../assets/rules-translations.json';

const l = (fr, ar, zgh) => ({ fr, ar, zgh });
const words = {
  intro: l('Le sport, la détente et les rencontres au cœur de Rabat.', 'الرياضة والاسترخاء واللقاء في قلب الرباط.', 'ⵜⵓⵏⵏⵓⵏⵜ ⴷ ⵓⵙⵓⵏⴼⵓ ⴷ ⵓⵎⵓⵏ ⴳ ⵡⵓⵍ ⵏ ⵕⵕⴱⴰⵟ.'),
  packIntro: l('Trois façons de vivre le Club, selon vos envies.', 'ثلاث طرق للاستمتاع بالنادي وفق رغباتكم.', 'ⴽⵕⴰⴹ ⵏ ⵉⴱⵔⵉⴷⵏ ⵉ ⵜⵓⴷⵔⵜ ⴳ ⵓⵏⴰⴷⵉ.'),
  scheduleIntro: l('Retrouvez les créneaux de la piscine, du fitness, des cours collectifs et du spinning.', 'تصفحوا مواعيد المسبح واللياقة والدروس الجماعية والدراجات الثابتة.', 'ⵙⵙⵏⴰⵜ ⵉⵙⵔⴰⴳⵏ ⵏ ⵓⵎⵙⵙⵓⵙ ⴷ ⵜⴷⵓⵙⵉ ⴷ ⵜⵎⵙⵉⵔⵉⵏ.'),
  packFitness: l('Un univers consacré au mouvement et à l’entraînement.', 'عالم مخصص للحركة والتدريب.', 'ⴰⵎⴰⴹⴰⵍ ⵉ ⵓⵎⵓⵙⵙⵓ ⴷ ⵓⵙⵙⵍⵎⴷ.'),
  packAqua: l('Une formule tournée vers les activités aquatiques.', 'باقة مخصصة للأنشطة المائية.', 'ⵜⴰⴽⵎⵎⵉⵍⵜ ⵏ ⵜⵉⵔⵎⵉⵜⵉⵏ ⵏ ⵡⴰⵎⴰⵏ.'),
  packBoth: l('Le mouvement et l’eau réunis dans une même formule.', 'الحركة والماء في باقة واحدة.', 'ⴰⵎⵓⵙⵙⵓ ⴷ ⵡⴰⵎⴰⵏ ⴳ ⵢⴰⵜ ⵜⴰⴽⵎⵎⵉⵍⵜ.'),
  seePrices: l('Voir les tarifs', 'عرض الأسعار', 'ⵙⴽⵏ ⵜⵉⵎⵣⵔⵉⵏ'),
  printSchedule: l('Télécharger le planning complet (PDF)', 'تحميل البرنامج الكامل (PDF)', 'ⵙⵙⴰⴷⵔ ⴰⵖⴰⵡⴰⵙ ⴰⵎⴰⵜⴰⵢ (PDF)'),
  spinningCapacity: l('1 h par séance · 19 places maximum', 'ساعة لكل حصة · 19 مكاناً كحد أقصى', '1 h ⵉ ⴽⵓ ⵜⴰⵎⵍⵉⵍⵜ · 19 ⵏ ⵉⴷⵖⴰⵔⵏ'),
  spinningIntro: l('Séances dans une salle dédiée, encadrées par un coach professionnel.', 'حصص في قاعة مخصصة بإشراف مدرب محترف.', 'ⵜⵉⵎⵍⵉⵍⵉⵏ ⴳ ⵓⴷⵖⴰⵔ ⵉⵥⵍⵉⵏ ⵙ ⵓⵙⵍⵎⴰⴷ ⴰⵎⵙⵙⵏ.'),
  spinningReservation: l('Réservation obligatoire au 05 37 67 00 16 ou à l’administration du Club.', 'الحجز إلزامي على 05 37 67 00 16 أو لدى إدارة النادي.', 'ⴰⵙⵓⴳⵔ ⵉⵙⵙⵏⵜⵉ ⵙ 05 37 67 00 16 ⵏⵖ ⴳ ⵓⵏⴰⴷⵉ.'),
  spinningProvisional: l('Les horaires peuvent évoluer. Confirmez votre séance auprès du Club.', 'قد تتغير المواعيد. تأكدوا من حصتكم لدى النادي.', 'ⵉⵣⴷⴰⵔ ⴰⴷ ⵙⵏⴼⵍⵏ ⵉⵙⵔⴰⴳⵏ. ⵙⵙⵉⵜⵎⴰⵜ ⵜⴰⵎⵍⵉⵍⵜ ⵏⵏⵓⵏ ⴳ ⵓⵏⴰⴷⵉ.'),
  memberContact: l('Pour votre adhésion et les services réservés aux membres, contactez directement l’accueil du Club.', 'للانخراط والخدمات المخصصة للأعضاء، تواصلوا مباشرة مع استقبال النادي.', 'ⵉ ⵓⵎⵓⵏ ⴷ ⵜⵎⵙⵙⵓⵔⵉⵏ ⵏ ⵉⵎⵓⵏⵏ، ⵎⵢⴰⵡⴰⴹⴰⵜ ⴰⴽⴷ ⵜⵉⴳⵎⵎⵉ ⵏ ⵓⵏⴰⴷⵉ.'),
  memberIntro: l('Toutes les informations utiles pour les adhérents du Club.', 'معلومات مفيدة لمنخرطي النادي.', 'ⵜⴰⵍⵖⵓⵜ ⵉ ⵉⵎⵓⵏⵏ ⵏ ⵓⵏⴰⴷⵉ.'),
  loginEmail: l('Adresse e-mail', 'البريد الإلكتروني', 'ⵜⴰⵏⵙⴰ ⵏ ⵉⵎⴰⵢⵍ'),
  loginPassword: l('Mot de passe', 'كلمة المرور', 'ⴰⵡⴰⵍ ⵏ ⵓⵣⴰⵔ'),
  loginSubmit: l('Connexion', 'دخول', 'ⴽⵛⵎ'),
  loginNotice: l('La connexion en ligne n’est pas activée. Ne saisissez pas votre mot de passe habituel.', 'تسجيل الدخول عبر الموقع غير مفعّل. لا تُدخلوا كلمة مروركم المعتادة.', 'ⵓⵔ ⵉⵔⵎⵉ ⵓⴽⵛⵓⵎ ⵙ ⵓⵏⵜⵔⵏⵉⵜ. ⵓⵔ ⵜⵜⴰⵔⴰⵎ ⴰⵡⴰⵍ ⵏⵏⵓⵏ ⵏ ⵓⵣⴰⵔ.'),
  loginUnavailable: l('Connexion indisponible. Aucune donnée n’a été envoyée ; contactez l’accueil du Club.', 'تسجيل الدخول غير متاح. لم تُرسل أي بيانات؛ يُرجى الاتصال باستقبال النادي.', 'ⵓⴽⵛⵓⵎ ⵓⵔ ⵉⵙⴽⴰⵔ. ⵓⵔ ⵜⵜⵢⴰⵣⵏⵏ ⵉⵙⴼⴽⴰ؛ ⵎⵢⴰⵡⴰⴹⴰⵜ ⴰⴽⴷ ⵓⵏⴰⴷⵉ.'),
  discover: l('Découvrir la formule', 'اكتشاف الباقة', 'ⵙⵙⵏ ⵜⴰⴽⵎⵎⵉⵍⵜ'),
  newsIntro: l('Trois regards sur la vie du Club.', 'ثلاث نظرات على حياة النادي.', 'ⴽⵕⴰⴹ ⵏ ⵜⵎⵓⵖⵍⵉⵡⵉⵏ ⵖⴼ ⵜⵓⴷⵔⵜ ⵏ ⵓⵏⴰⴷⵉ.'),
  offersIntro: l('Padel, piscine et formules : explorez les possibilités du Club.', 'البادل والمسبح والباقات: اكتشفوا خيارات النادي.', 'ⴱⴰⴷⵍ ⴷ ⵓⵎⵙⵙⵓⵙ ⴷ ⵜⴽⵎⵎⵉⵍⵉⵏ: ⵙⵙⵏⴰⵜ ⴰⵏⴰⴷⵉ.'),
  contactClub: l('Contacter le Club', 'اتصلوا بالنادي', 'ⵎⵢⴰⵡⴰⴹ ⴰⴽⴷ ⵓⵏⴰⴷⵉ'),
  schoolInfo: l('Pour les âges, programmes et inscriptions de chaque école, renseignez-vous auprès de l’accueil du Club.', 'للاستفسار عن الأعمار والبرامج والتسجيل في كل مدرسة، تواصلوا مع استقبال النادي.', 'ⵙⵇⵙⴰⵜ ⴳ ⵜⵉⴳⵎⵎⵉ ⵖⴼ ⵉⵙⴳⴳⵯⴰⵙⵏ ⴷ ⵉⵖⴰⵡⴰⵙⵏ ⴷ ⵓⵙⵙⵊⵍ.'),
  eventsTitle: l('Compétitions & événements', 'المنافسات والفعاليات', 'ⵜⵉⵎⵍⵉⵍⵉⵏ ⴷ ⵜⵎⵙⵉⵡⵍⵉⵏ'),
  eventsIntro: l('Retrouvez les rendez-vous sportifs du Club dans les actualités et les plannings.', 'تابعوا مواعيد النادي الرياضية في الأخبار والبرامج.', 'ⵙⵙⵏⴰⵜ ⵜⵉⵎⵍⵉⵍⵉⵏ ⵏ ⵓⵏⴰⴷⵉ ⴳ ⵉⵏⵖⵎⵉⵙⵏ ⴷ ⵉⵖⴰⵡⴰⵙⵏ.'),
  plan: l('Planning hebdomadaire', 'البرنامج الأسبوعي', 'ⴰⵖⴰⵡⴰⵙ ⵏ ⵉⵎⴰⵍⴰⵙⵙ'),
  time: l('Heure', 'الوقت', 'ⴰⵙⵔⴰⴳ'),
  dayLabel: l('Jour', 'اليوم', 'ⴰⵙⵙ'),
  audience: l('Public', 'الفئة', 'ⵜⴰⴳⵔⴰⵡⵜ'),
  empty: l('—', '—', '—'),
  pool: l('Piscine couverte', 'المسبح المغطى', 'ⴰⵎⵙⵙⵓⵙ ⵉⵜⵜⵓⴷⵍⵏ'),
  fitness: l('Salle de fitness', 'قاعة اللياقة', 'ⴰⴷⵖⴰⵔ ⵏ ⵜⴷⵓⵙⵉ'),
  classes: l('Cours collectifs', 'الدروس الجماعية', 'ⵜⵉⵎⵙⵉⵔⵉⵏ ⵜⵉⴳⵔⴰⵡⵉⵏ'),
  spinning: l('Spinning', 'دراجات ثابتة', 'ⴰⵙⵙⴽⵔ ⵏ ⵜⴱⵉⵙⵉⴽⵍⵉⵜ'),
  men: l('Hommes', 'رجال', 'ⵉⵔⴳⴰⵣⵏ'), women: l('Femmes', 'نساء', 'ⵜⵎⵖⴰⵔⵉⵏ'), mixed: l('Mixte', 'مختلط', 'ⴰⵎⵅⵍⴰⴹ'),
  day: [l('Lundi','الإثنين','ⴰⵢⵏⴰⵙ'),l('Mardi','الثلاثاء','ⴰⵙⵉⵏⴰⵙ'),l('Mercredi','الأربعاء','ⴰⴽⵕⴰⵙ'),l('Jeudi','الخميس','ⴰⴽⵡⴰⵙ'),l('Vendredi','الجمعة','ⴰⵙⵉⵎⵡⴰⵙ'),l('Samedi','السبت','ⴰⵙⵉⴹⵢⴰⵙ'),l('Dimanche','الأحد','ⴰⵙⴰⵎⴰⵙ')],
  annual: l('Tarifs annuels (DH)', 'الأسعار السنوية (درهم)', 'ⵜⵉⵎⵣⵔⵉⵏ ⵏ ⵓⵙⴳⴳⵯⴰⵙ (DH)'),
  packIncludes: l('Votre pack comprend', 'تشمل الباقة', 'ⵎⴰ ⵉⵍⵍⴰⵏ ⴳ ⵜⴰⴽⵎⵎⵉⵍⵜ'),
  childAge: l('Tarif enfant : {age} ans, enfants scolarisés', 'تعرفة الأطفال: من {age} سنة، للأطفال المتمدرسين', 'ⵜⴰⵎⵣⵔⵜ ⵏ ⵉⴼⵔⴰⵅⵏ: {age} ⵏ ⵉⵙⴳⴳⵯⴰⵙⵏ، ⵉⵎⴷⵓⴽⴰⵍⵏ'),
  entrance: l('Droits d’entrée — paiement unique', 'رسوم الانخراط — أداء لمرة واحدة', 'ⵜⵉⵎⵣⵔⵉⵏ ⵏ ⵓⴽⵛⵓⵎ — ⵢⴰⵜ ⵜⵉⴽⴽⵍⵜ'),
  annualTerms: l('Les packs sont proposés sous forme d’abonnement annuel. Des formules de courte durée sont également annoncées.', 'تُقترح الباقات في صيغة اشتراك سنوي. كما أُعلنت صيغ قصيرة المدة.', 'ⵜⵉⴽⵎⵎⵉⵍⵉⵏ ⴳ ⵓⵎⵓⵏ ⵏ ⵓⵙⴳⴳⵯⴰⵙ. ⵉⵍⵍⴰⵏⵜ ⵜⴽⵎⵎⵉⵍⵉⵏ ⵜⵉⵎⵥⵥⵢⴰⵏⵉⵏ.'),
  descendantTerms: l('Un descendant adulte non scolarisé d’un adhérent actif ou retraité peut souscrire une adhésion distincte pour son conjoint et ses enfants, aux tarifs Actif majorés de 30 %.', 'يمكن لابن بالغ غير متمدرس لمنخرط نشيط أو متقاعد الاشتراك في عضوية منفصلة تشمل زوجه وأطفاله، بتعرفة النشيط مضافة إليها 30٪.', 'ⴰⵔⵔⴰⵡ ⴰⵎⵇⵇⵔⴰⵏ ⵏ ⵓⵎⵓⵏ ⵉⵖⵔⴰⵏ ⵉⵣⴷⴰⵔ ⴰⴷ ⵢⴰⵎⵓⵏ ⵙ ⵜⵎⵣⵔⵜ ⵏ ⵓⵎⵙⵙⵓⵔⵉ + 30 %.'),
  sourceRates: l('Renseignez-vous à l’accueil pour les conditions applicables.', 'استفسروا لدى الاستقبال عن الشروط المطبقة.', 'ⵙⵇⵙⴰⵜ ⴳ ⵜⵉⴳⵎⵎⵉ ⵖⴼ ⵜⵡⵜⵜⴰⵙ.'),
  active: l('Actif', 'عامل', 'ⴰⵎⵙⵙⵓⵔⵉ'), retired: l('Retraité', 'متقاعد', 'ⴰⵎⵙⵓⴼⴼⵖ'), external: l('Externe', 'خارجي', 'ⴰⴱⵕⵕⴰⵏⵉ'),
  couple: l('Couple', 'زوجان', 'ⴰⵙⵍⵉ ⴷ ⵜⵙⵍⵉⵜ'), adult: l('Adulte', 'بالغ', 'ⴰⵎⵇⵇⵔⴰⵏ'), child: l('Enfant', 'طفل', 'ⴰⴼⵔⵓⵅ'),
  contact: l('Renseignez-vous auprès du Club pour confirmer les modalités.', 'استفسروا لدى النادي لتأكيد الشروط.', 'ⵙⵇⵙⴰⵜ ⴰⵏⴰⴷⵉ ⵉ ⵓⵙⵙⵉⵜⵎ ⵏ ⵜⵉⵡⵜⵜⴰⵙ.'),
  rulesIntro: l('Consultez le règlement intérieur du Club de l’Agriculture.', 'اطلعوا على النظام الداخلي لنادي الفلاحة.', 'ⵙⵙⵏⴰⵜ ⵉⵍⵓⴳⵏ ⵏ ⵓⵏⴰⴷⵉ ⵏ ⵜⴼⵍⴰⵃⵜ.'),
  rulesNotice: l('Texte original en arabe. Les traductions française et amazighe sont automatiques et fournies pour la lecture.', 'النص الأصلي بالعربية. الترجمتان الفرنسية والأمازيغية آليتان للقراءة.', 'ⴰⴹⵕⵉⵚ ⴰⵏⴰⵙⵍⵉ ⵙ ⵜⵄⵕⴰⴱⵜ. ⵜⵉⵙⵓⵖⴰⵍ ⵜⵉⴼⵕⴰⵏⵚⵉⵙⵜ ⴷ ⵜⵎⴰⵣⵉⵖⵜ ⵜⵡⵓⵔⵎⴰⵏⵜⵉⵏ ⵉ ⵜⵖⵓⵔⵉ.'),
  legalIntro: l('Informations relatives au site du Club de l’Agriculture.', 'معلومات تخص موقع نادي الفلاحة.', 'ⵜⴰⵍⵖⵓⵜ ⵖⴼ ⴰⵙⵎⵍ ⵏ ⵓⵏⴰⴷⵉ ⵏ ⵜⴼⵍⴰⵃⵜ.'),
  legalPublisherTitle: l('Édition du site', 'إدارة الموقع', 'ⴰⵙⵓⴼⵖ ⵏ ⵓⵙⵎⵍ'),
  legalPublisher: l('FOS-Agri · Club de l’Agriculture, Rabat.', 'FOS-Agri · نادي الفلاحة، الرباط.', 'FOS-Agri · ⴰⵏⴰⴷⵉ ⵏ ⵜⴼⵍⴰⵃⵜ، ⵕⵕⴱⴰⵟ.'),
  legalContactTitle: l('Contact', 'التواصل', 'ⴰⵎⵢⴰⵡⴰⴹ'),
  legalHostingTitle: l('Hébergement', 'الاستضافة', 'ⴰⵙⵏⵓⴱⴳ ⵏ ⵓⵙⵎⵍ'),
  legalHosting: l('Le site est hébergé sur GitHub Pages.', 'يُستضاف الموقع على GitHub Pages.', 'ⴰⵙⵎⵍ ⵉⵜⵜⵓⵙⵏⵓⴱⴳ ⴳ GitHub Pages.'),
  legalPrivacyTitle: l('Données personnelles', 'المعطيات الشخصية', 'ⵉⵙⴼⴽⴰ ⵉⵎⴰⵏⵉⵏ'),
  legalPrivacy: l('Votre choix de langue est enregistré localement dans votre navigateur. Pour toute question relative au site, contactez le Club aux coordonnées ci-dessous.', 'يُحفظ اختيار اللغة محلياً في متصفحكم. للاستفسار عن الموقع، اتصلوا بالنادي عبر البيانات أدناه.', 'ⴰⴼⵔⴰⵏ ⵏ ⵜⵓⵜⵍⴰⵢⵜ ⵉⵜⵜⵓⵃⵔⴰⵣ ⴳ ⵓⵎⵙⵙⴰⵔⴰ ⵏⵏⵓⵏ. ⵉ ⵓⵙⵇⵙⵉ ⵖⴼ ⵓⵙⵎⵍ، ⵎⵢⴰⵡⴰⴹⴰⵜ ⴰⴽⴷ ⵓⵏⴰⴷⵉ.'),
  sunday: l('Circuit training le dimanche : horaire auprès de l’accueil du Club.', 'التدريب الدائري يوم الأحد: التوقيت لدى استقبال النادي.', 'ⴰⵙⵙⵍⵎⴷ ⴰⵎⴷⵡⵉⵔ ⴰⵙⴰⵎⴰⵙ: ⴰⵙⵔⴰⴳ ⴳ ⵜⵉⴳⵎⵎⵉ ⵏ ⵓⵏⴰⴷⵉ.')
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
const spinningSlots = [[0,'18:00–19:00','women'],[1,'18:00–19:00','men'],[2,'19:00–20:00','mixed'],[3,'18:00–19:00','men'],[4,'17:00–18:00','women']];

function PrintSchedule({fitnessTimes,poolTimes,classTimes,byDay,tr}) {
  const sets=[
    {id:'fitness',title:words.fitness,matrix:fitness,times:fitnessTimes},
    {id:'pool',title:words.pool,matrix:pool,times:poolTimes},
    {id:'classes',title:words.classes,matrix:byDay,times:classTimes}
  ];
  return <div className="schedule-print-document" aria-hidden="true">{sets.map(set=><section className="print-sheet" key={set.id}><header><img src="assets/logo/logo general.svg" alt=""/><div><strong>Club AGRI</strong><h1>{tr(set.title)}</h1></div></header><table><thead><tr><th>{tr(words.time)}</th>{words.day.map((day,i)=><th key={i}>{tr(day)}</th>)}</tr></thead><tbody>{set.times.map((time,row)=><tr key={row}><th><bdi dir="ltr">{time}</bdi></th>{set.matrix.map((column,i)=><td key={i}>{column[row]||'—'}</td>)}</tr>)}</tbody></table><p>{tr(words.men)} : H · {tr(words.women)} : F · {tr(words.mixed)} : M</p>{set.id==='classes'&&<p>{tr(words.sunday)}</p>}</section>)}<section className="print-sheet"><header><img src="assets/logo/logo general.svg" alt=""/><div><strong>Club AGRI</strong><h1>{tr(words.spinning)}</h1></div></header><table><thead><tr><th>{tr(words.dayLabel)}</th><th>{tr(words.time)}</th><th>{tr(words.audience)}</th></tr></thead><tbody>{spinningSlots.map(([day,time,group])=><tr key={day}><td>{tr(words.day[day])}</td><td><bdi dir="ltr">{time}</bdi></td><td>{tr(words[group])}</td></tr>)}</tbody></table><p>{tr(words.spinningCapacity)}</p><p>{tr(words.spinningReservation)}</p><p>{tr(words.spinningProvisional)}</p></section></div>;
}
function Timetable({ title, matrix, times, tr, genders }) {
  return <section className="v2-block" data-reveal><h2>{tr(title)}</h2><DayAgenda matrix={matrix} times={times} tr={tr} genders={genders}/></section>;
}

function DayAgenda({ matrix, times, tr, genders }) {
  const [day, setDay] = useState(0);
  const [group, setGroup] = useState('all');
  const classify = (value,index) => {const code=genders?.[day]?.[index] || (/^[HFM]\d+$/.test(value) ? value[0] : ''); return code==='H'?'men':code==='F'?'women':code==='M'?'mixed':'other';};
  const slots=times.map((time,index)=>({time,value:matrix[day]?.[index],index})).filter(slot=>slot.value).map(slot=>({...slot,category:classify(slot.value,slot.index)})).filter(slot=>group==='all'||slot.category===group);
  return <div className="day-agenda" data-group={group}><div className="day-picker" role="group" aria-label={tr(words.day[day])}>{words.day.map((label,index)=><button type="button" key={index} aria-pressed={day===index} onClick={()=>setDay(index)}>{tr(label)}</button>)}</div><div className="schedule-legend" role="group" aria-label={tr(words.plan)}>{[['all',words.plan],['men',words.men],['women',words.women],['mixed',words.mixed]].map(([id,label])=><button type="button" className={id} aria-pressed={group===id} key={id} onClick={()=>setGroup(id)}>{tr(label)}</button>)}</div><div className="agenda-slots">{slots.map(slot=><div className="agenda-slot" data-category={slot.category} key={`${slot.time}-${slot.index}`}><bdi dir="ltr">{slot.time}</bdi><strong>{slot.value}</strong></div>)}</div></div>;
}

function Schedules({ tr }) {
  const [selected, setSelected] = useState('fitness');
  const fitnessTimes=Array.from({length:16},(_,i)=>`${String(i+6).padStart(2,'0')}:00–${String(i+6).padStart(2,'0')}:45`);
  const poolTimes=fitnessTimes.slice(0,15);
  const classTimes=['08:00–09:00','10:00–11:00','11:00–12:00','17:00–18:00','18:00–19:00','19:00–20:00'];
  const byDay=Array.from({length:7},(_,d)=>collective.map((row,r)=>d===6?'':row[d]));
  const byDayGender=Array.from({length:7},(_,d)=>collectiveGender.map(row=>d===6?'':row[d]));
  return <div className="schedule-experience"><div className="schedule-tabs" role="group" aria-label={tr(words.plan)}>{[['fitness','fa-dumbbell',words.fitness],['pool','fa-water',words.pool],['classes','fa-people-group',words.classes],['spinning','fa-bicycle',words.spinning]].map(([id,icon,label])=><button key={id} type="button" aria-pressed={selected===id} onClick={()=>setSelected(id)}><i className={`fa-solid ${icon}`} aria-hidden="true"/>{tr(label)}</button>)}</div>{selected==='fitness'&&<Timetable title={words.fitness} matrix={fitness} times={fitnessTimes} tr={tr}/ >}{selected==='pool'&&<Timetable title={words.pool} matrix={pool} times={poolTimes} tr={tr}/ >}{selected==='classes'&&<section className="v2-block" data-reveal><h2>{tr(words.classes)}</h2><DayAgenda matrix={byDay} times={classTimes} genders={byDayGender} tr={tr}/><p>{tr(words.sunday)}</p></section>}{selected==='spinning'&&<section className="v2-block" data-reveal><h2>{tr(words.spinning)}</h2><p>{tr(words.spinningIntro)}</p><div className="spinning-grid">{spinningSlots.map(([d,time,g])=><div key={d}><strong>{tr(words.day[d])}</strong><bdi dir="ltr">{time}</bdi><span>{tr(words[g])}</span></div>)}</div><p>{tr(words.spinningCapacity)}</p><p>{tr(words.spinningReservation)}</p><p>{tr(words.spinningProvisional)}</p></section>}<a className="schedule-print" href="assets/docs/plannings-club-agri.pdf" download="plannings-club-agri.pdf"><i className="fa-solid fa-file-pdf" aria-hidden="true"/>{tr(words.printSchedule)}</a><PrintSchedule fitnessTimes={fitnessTimes} poolTimes={poolTimes} classTimes={classTimes} byDay={byDay} tr={tr}/></div>;
}


function PackExperience({ tr }) {
  const [open, setOpen] = useState('');
  useEffect(()=>{
    if(!open)return;
    const frame=window.requestAnimationFrame(()=>{
      document.getElementById(`tarifs-${open}`)?.scrollIntoView({
        behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',
        block:'start'
      });
    });
    return ()=>window.cancelAnimationFrame(frame);
  },[open]);
  return <><div className="pack-intro-links">{data.packs.map(p=><a key={p.id} href={`#pack-${p.id}`}><i className={`fa-solid ${p.icon}`} aria-hidden="true"/>{tr(p.title)}</a>)}</div><div className="pack-detail-list">{data.packs.map((p,index)=>{const detail=data.packDetails[index];return <section className={`pack-detail pack-detail-${p.id}`} id={`pack-${p.id}`} key={p.id} data-reveal><div className="pack-detail-image"><img src={`assets/images/${p.image}`} alt="" width="1200" height="800" loading="lazy" decoding="async"/><span><i className={`fa-solid ${p.icon}`} aria-hidden="true"/></span></div><div className="pack-detail-copy"><span className="pack-number"><bdi dir="ltr">0{index+1} / 03</bdi></span><h2>{tr(p.title)}</h2><p>{tr([words.packFitness,words.packAqua,words.packBoth][index])}</p><div className="pack-detail-actions"><button type="button" aria-expanded={open===p.id} aria-controls={`tarifs-${p.id}`} onClick={()=>setOpen(open===p.id?'':p.id)}>{tr(words.seePrices)} <i className={`fa-solid ${open===p.id?'fa-arrow-up':'fa-arrow-down'}`} aria-hidden="true"/></button><a href="adhesion.html">{tr(data.text.joinClub)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></div><div className="pack-benefits"><h3>{tr(words.packIncludes)}</h3><ul>{detail.benefits.map(id=><li key={id}><i className="fa-solid fa-circle-check" aria-hidden="true"/>{tr(data.packBenefits[id])}</li>)}</ul></div>{open===p.id&&<div className="pack-detail-prices" id={`tarifs-${p.id}`}><h3>{tr(words.annual)} — {tr(p.title)}</h3><div className="pack-price-grid">{detail.prices.map((values,row)=><article key={row}><h4>{tr([words.couple,words.adult,words.child][row])}</h4><dl>{values.map((value,col)=><React.Fragment key={col}><dt>{tr([words.active,words.retired,words.external][col])}</dt><dd><bdi dir="ltr">{value.toLocaleString('fr-FR')} DH</bdi></dd></React.Fragment>)}</dl>{row===2&&<small>{tr(words.childAge).replace('{age}',detail.childAge)}</small>}</article>)}</div><p>{tr(words.sourceRates)}</p></div>}</section>})}</div></>;
}

function LoginPanel({ tr }) {
  const [submitted,setSubmitted]=useState(false);
  const onSubmit=event=>{event.preventDefault();event.currentTarget.reset();setSubmitted(true)};
  return <section className="login-panel" data-reveal><div className="login-art" aria-hidden="true"><span/><span/><span/></div><div className="login-content"><span className="offer-icon"><i className="fa-solid fa-user-lock" aria-hidden="true"/></span><h2>{tr(data.text.memberSpace)}</h2><p className="login-notice">{tr(words.loginNotice)}</p><form onSubmit={onSubmit} autoComplete="off"><label htmlFor="member-email">{tr(words.loginEmail)}<input id="member-email" name="email" type="email" inputMode="email" autoComplete="off" required/></label><label htmlFor="member-password">{tr(words.loginPassword)}<input id="member-password" name="password" type="password" autoComplete="off" required/></label><button type="submit">{tr(words.loginSubmit)}</button></form>{submitted&&<p role="status" className="login-status">{tr(words.loginUnavailable)}</p>}<a href="adhesion.html">{tr(data.text.joinClub)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></section>;
}

function ClubStory({tr}) {
  const story=data.clubStory;
  return <div className="club-story">
    <section className="club-story-hero" data-reveal>
      <img src="assets/images/club-entrance.webp" alt={tr(story.places[0].title)} width="1024" height="768" decoding="async"/>
      <div><span className="eyebrow">Club AGRI · Rabat</span><h2>{tr(story.title)}</h2><p>{tr(story.intro)}</p></div>
    </section>
    <section className="club-story-history" data-reveal>
      <div><span className="club-story-year"><bdi dir="ltr">2022</bdi></span><h2>{tr(story.historyTitle)}</h2></div>
      <p>{tr(story.history)}</p>
    </section>
    <section className="club-story-places">
      <div className="club-story-heading"><h2>{tr(story.placesTitle)}</h2><a href="galerie.html">{tr(data.navigation.find(item=>item.id==='gallery').label)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div>
      <div className="club-story-grid">{story.places.slice(1).map(place=><figure key={place.id} data-reveal>
        <img src={`assets/images/${place.image}`} alt={tr(place.title)} width="1024" height="768" loading="eager" decoding="async"/>
        <figcaption><strong>{tr(place.title)}</strong><span>{tr(place.body)}</span></figcaption>
      </figure>)}</div>
    </section>
    <section className="club-story-explore" data-reveal><div><h2>{tr(story.exploreTitle)}</h2><p>{tr(story.exploreIntro)}</p></div><nav aria-label={tr(story.exploreTitle)}>{['infrastructures','schedules','membership'].map(id=>{const item=data.navigation.find(entry=>entry.id===id);return <a key={id} href={item.file}>{tr(item.label)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a>})}</nav></section>
  </div>;
}

function RulesPage({ tr }) {
  const {language}=useLanguage();
  useEffect(()=>{
    const openLinkedChapter=()=>{
      const id=decodeURIComponent(window.location.hash.slice(1));
      const target=document.getElementById(id);
      if(target?.classList.contains('rules-chapter')){
        target.open=true;
        window.requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
      }
    };
    openLinkedChapter();
    window.addEventListener('hashchange',openLinkedChapter);
    return ()=>window.removeEventListener('hashchange',openLinkedChapter);
  },[]);
  const localized=(key, original)=>language==='ar'?original:rulesTranslations[`${key}:${language==='zgh'?'ber':'fr'}`];
  const paragraph=(key, original)=><Text>{localized(key,original)}</Text>;
  return <div className="rules-page"><section className="v2-block rules-intro"><p>{tr(words.rulesNotice)}</p></section><nav className="rules-index" aria-label={tr(data.navigation.find(n=>n.id==='rules').label)}>{rulesArabic.chapters.map(chapter=><a key={chapter.id} href={`#${chapter.id}`} onClick={()=>{document.getElementById(chapter.id).open=true}} lang={language} dir={language==='ar'?'rtl':'ltr'}>{paragraph(`${chapter.id}:title`,chapter.title)}</a>)}</nav><div className="rules-chapters" lang={language} dir={language==='ar'?'rtl':'ltr'}>{rulesArabic.chapters.map((chapter,index)=><details className="rules-chapter" id={chapter.id} key={chapter.id} open={index===0}><summary>{paragraph(`${chapter.id}:title`,chapter.title)}</summary><div className="rules-chapter-body">{chapter.paragraphs.map((text,i)=><p key={i}>{paragraph(`${chapter.id}:paragraph:${i}`,text)}</p>)}{chapter.articles.map(article=><article className="rules-article" key={article.id} id={article.id}>{article.paragraphs.map((text,i)=><p key={i}>{paragraph(`${article.id}:paragraph:${i}`,text)}</p>)}</article>)}</div></details>)}</div></div>;
}

function LegalPage({ tr }) {
  const sections = [
    [words.legalPublisherTitle, words.legalPublisher],
    [words.legalHostingTitle, words.legalHosting],
    [words.legalPrivacyTitle, words.legalPrivacy]
  ];
  return <div className="legal-page"><div className="legal-grid">{sections.map(([title,body],index)=><section className="v2-block legal-card" key={index}><h2>{tr(title)}</h2><p>{tr(body)}</p></section>)}</div><section className="v2-block legal-contact"><h2>{tr(words.legalContactTitle)}</h2><p>{tr(data.text.addressPending)}</p><p><a href="tel:+212537670016" dir="ltr">05 37 67 00 16</a></p></section></div>;
}

export function V2Page({page}) {
  const {tr}=useLanguage();
  const item=data.navigation.find(n=>n.id===page);
  if(!item) throw Error(`Unknown page ${page}`);
  return <main id="main" className={`v2-page v2-page-${page}`}><div className="container"><div className="v2-intro" data-reveal><span className="eyebrow">Club AGRI</span><h1>{tr(item.label)}</h1><p>{tr(page==='packs'?words.packIntro:page==='schedules'?words.scheduleIntro:page==='news'?words.newsIntro:page==='offers'?words.offersIntro:page==='rules'?words.rulesIntro:page==='legal'?words.legalIntro:page==='login'?words.memberIntro:page==='children'?data.text.schoolsIntro:words.intro)}</p></div>
    {page==='schedules'?<Schedules tr={tr}/>:null}
    {page==='packs'?<PackExperience tr={tr}/>:null}
    {page==='news'?<div className="news-grid">{data.news.map((n,i)=><article className="news-article" id={n.id} key={n.id} data-reveal><img className="news-image" src={`assets/images/${n.image}`} alt="" loading="lazy" decoding="async"/><div className="news-copy"><span className="news-number"><bdi dir="ltr">0{i+1}</bdi></span><h2>{tr(n.title)}</h2><p>{tr(n.body)}</p><p>{tr(n.detail)}</p><a href={n.id==='ecoles'?'ecoles-enfants.html':'index.html#activites'}>{tr(words.discover)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></article>)}</div>:null}
    {page==='offers'?<div className="offers-grid">{data.offers.map(offer=><article className="offer-card" id={offer.id} key={offer.id} data-reveal><img src={`assets/images/${offer.image}`} alt="" loading="lazy" decoding="async"/><div className="offer-card-copy"><span className="offer-icon"><i className={`fa-solid ${offer.icon}`} aria-hidden="true"/></span><h2>{tr(offer.title)}</h2><p>{tr(offer.summary)}</p><ul>{data.offerFacts[offer.id].map((fact,i)=><li key={i}>{tr(fact)}</li>)}</ul><a href={offer.id==='aqua'?'packs.html#pack-aqua':offer.id==='packs-2027'?'packs.html#pack-aqua-fitness':'index.html#informations-pratiques'}>{tr(offer.id==='padel'?words.contactClub:words.discover)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></article>)}</div>:null}
    {page==='login'?<LoginPanel tr={tr}/>:null}
    {page==='club'?<ClubStory tr={tr}/>:null}
    {page==='services'?<div className="service-groups">{data.serviceGroups.map(group=><section className="service-group" key={group.id} data-reveal><img className="service-group-image" src={`assets/images/${group.image}`} alt="" loading="lazy" decoding="async"/><div className="service-group-content"><span className="service-group-icon"><i className={`fa-solid ${group.icon}`} aria-hidden="true"/></span><h2>{tr(group.title)}</h2><ul>{group.items.map(item=><li key={item.id}>{tr(item.text)}</li>)}</ul></div></section>)}</div>:null}
    {page==='infrastructures'?<div className="infrastructure-groups">{[['outdoor',['tennis','padel','football','omnisport','outdoor-pools','playground','outdoor-gym']],['indoor',['covered-pool','fitness','spa']],['other',['chess','motel','meetings']]].map(([group,ids])=><section className="infrastructure-group" id={group} key={group}><h2>{tr(data.mainMenu.find(m=>m.id==='infrastructures').children.find(c=>c.id===group).label)}</h2><div className="infrastructure-grid">{ids.map(id=>{const activity=data.activities.find(a=>a.id===id);return <article key={id} className="infrastructure-card" data-reveal><img src={`assets/images/${id==='tennis'?'tennis-feature-v2.webp':`activity-${id}-v2.webp`}`} alt="" loading="lazy" decoding="async"/><div><i className={`fa-solid ${activity.icon}`} aria-hidden="true"/><h3>{tr(activity.title)}</h3><p>{tr(activity.description)}</p></div></article>})}</div>{group==='other'&&<p className="infrastructure-support"><i className="fa-solid fa-kit-medical" aria-hidden="true"/> {tr(data.text.infirmary)} <span aria-hidden="true">·</span> <i className="fa-solid fa-mosque" aria-hidden="true"/> {tr(data.text.mosque)}</p>}</section>)}</div>:null}
    {page==='children'?<div className="infrastructure-groups school-page-groups"><section className="infrastructure-group"><h2>{tr(data.text.schoolsTitle)}</h2><div className="infrastructure-grid school-page-grid">{data.schools.map(school=>{const image={football:'activity-football-v2.webp',swimming:'club-pool.webp',tennis:'tennis-feature-v2.webp',padel:'activity-padel-v2.webp'}[school.id];return <article className="infrastructure-card" key={school.id} data-reveal><img src={`assets/images/${image}`} alt="" width="960" height="640" loading="lazy" decoding="async"/><div><i className={`fa-solid ${school.icon}`} aria-hidden="true"/><h3>{tr(school.title)}</h3><p>{tr(school.description)}</p></div></article>})}</div></section><section className="v2-block school-page-info" data-reveal><p>{tr(words.schoolInfo)}</p><h2>{tr(words.eventsTitle)}</h2><p>{tr(words.eventsIntro)}</p><div className="school-page-links"><a href="actualites.html">{tr(data.navigation.find(n=>n.id==='news').label)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a href="cours-plannings.html">{tr(data.navigation.find(n=>n.id==='schedules').label)} <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></section></div>:null}
    {page==='gallery'?<div className="v2-gallery">{data.gallery.map(a=><figure key={a.id} data-reveal><img src={`assets/images/${a.file}`} alt={tr(a.title)} loading="lazy"/><figcaption>{tr(a.title)}</figcaption></figure>)}</div>:null}
    {page==='rules'?<RulesPage tr={tr}/>:null}
    {page==='legal'?<LegalPage tr={tr}/>:null}
    {page==='membership'?<><section className="v2-block membership-pricing" data-reveal><h2>{tr(words.entrance)}</h2><div className="pack-price-grid">{data.entranceFees.map((tier,row)=><article key={tier.id}><h3>{tr([words.couple,words.adult,words.child][row])}</h3><dl>{tier.prices.map((value,col)=><React.Fragment key={col}><dt>{tr([words.active,words.retired,words.external][col])}</dt><dd><bdi dir="ltr">{value.toLocaleString('fr-FR')} DH</bdi></dd></React.Fragment>)}</dl></article>)}</div></section><section className="v2-block membership-terms" data-reveal><h2>{tr(data.text.membershipTitle)}</h2><p>{tr(words.annualTerms)}</p><p>{tr(words.descendantTerms)}</p><p>{tr(words.sourceRates)}</p><p><i className="fa-solid fa-location-dot" aria-hidden="true"/> {tr(data.text.addressPending)}</p><p><i className="fa-solid fa-phone" aria-hidden="true"/> <a href="tel:+212537670016" dir="ltr">05 37 67 00 16</a></p></section></>:null}
  </div></main>;
}
