export interface MediaPhoto {
  src: string;
  w: number;
  h: number;
}

export interface MediaVideo {
  src: string;
  poster: string;
  dur: number;
  w: number;
  h: number;
}

export interface TimelineEvent {
  date: string;
  title: string;
  note: string;
  highlight?: boolean;
  yearTag: string;
}

export interface Wish2027 {
  id: string;
  title: string;
  detail: string;
  dateHint: string;
  featured?: boolean;
}

export const GENERATED_ART = {
  heroBg: '/src/assets/images/newyear_2027_hero_bg_1798422740766.jpg',
  vinylBg: '/src/assets/images/vinyl_corner_ambiance_1798422740292.jpg',
  engagementRing: '/src/assets/images/engagement_ring_2027_1798422741341.jpg',
  burgundyRosesBg: '/src/assets/images/burgundy_3d_roses_bg_1798423791881.jpg',
  burgundyRoseCorner: '/src/assets/images/burgundy_rose_corner_1798423791425.jpg',
};

const VID_BASE = 'https://karimelgabry1-ops.github.io/LOVE.J/';

export const SITE_CONFIG = {
  whatsapp: '201055663606',
  hisName: 'كيمي',
  herName: 'جني',
  herNick: 'جنجونتي',
  newYearDate: '2027-01-01T00:00:00',
  engagementDate: '2027-07-27T00:00:00',
  headline: 'كل سنة وإنتي أول أمنية في ٢٠٢٧',
  tagline: 'كيمي هيتجوز جنجونة',
  yesMessage: 'موافقة يا كيمي.. ومستنية ٢٧/٧/٢٠٢٧ ❤️',
  portrait: '/assets/img/jenny.webp',
  defaultSong: {
    id: 'default-love-j',
    title: 'أغنية جنجونتي',
    artist: 'إهداء ليلة ٢٠٢٧',
    src: '/assets/audio/song.mp3',
    cover: '/assets/img/jenny.webp',
    labelColor: '#7A1C32',
    year: '2027',
    isDefault: true,
    note: 'الأغنية الأساسية من أرشيفنا لحد ما تضيف باقي الأسطوانات',
  },
  birthdays: [
    { who: 'كيمي', date: '2009-04-01', note: 'اليوم اللي اتولد فيه اللي بيحبك' },
    { who: 'جني', date: '2010-05-06', note: 'اليوم اللي الدنيا نورت فيه بوجودك' },
  ],
  verses: {
    gate: ['أُحِبُّكِ يا شَمسَ الزَمانِ وَبَدرَهُ', 'وَإِن لامَني فيكِ السُها وَالفَراقِدُ'],
    hero: ['لِعَينَيكِ ما يَلقى الفُؤادُ وَما لَقي', 'وَلِلحُبِّ ما لَم يَبقَ مِنّي وَما بَقي'],
    dates: ['وَأَحلى الهَوى ما شَكَّ في الوَصلِ رَبُّهُ'],
    eyes: ['وَما كُنتُ مِمَّن يَدخُلُ العِشقُ قَلبَهُ', 'وَلَكِن مَن يُبصِرْ جُفونَكِ يَعشَقِ'],
    videos: ['لَكِ يا مَنازِلُ في القُلوبِ مَنازِلُ'],
    us: ['وَما صَبابَةُ مُشتاقٍ عَلى أَمَلٍ', 'مِنَ اللِقاءِ كَمُشتاقٍ بِلا أَمَلِ'],
    end: ['كَم قَتيلٍ كَما قُتِلتُ شَهيدٍ', 'لِبَياضِ الطُلى وَوَردِ الخُدودِ'],
  },
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: '2025-03-24',
    title: '٢٤ مارس ٢٠٢٥',
    note: 'يوم ما الحكاية بدأت تاخد مكانها جوه قلبي',
    yearTag: '2025',
  },
  {
    date: '2025-04-01',
    title: '١ أبريل ٢٠٢٥',
    note: 'عيد ميلاد كيمي وسط بداية أحلى قصة',
    yearTag: '2025',
  },
  {
    date: '2026-10-23',
    title: '٢٣ أكتوبر ٢٠٢٦',
    note: 'ذكرى عزيزة في سجلنا اللي عمري ما هنساه',
    yearTag: '2026',
  },
  {
    date: '2026-11-13',
    title: '١٣ نوفمبر ٢٠٢٦',
    note: 'يوم تاني اتكتب بالدهب في قلبي',
    yearTag: '2026',
  },
  {
    date: '2026-11-27',
    title: '٢٧ نوفمبر ٢٠٢٦',
    note: 'آخر تاريخ غالي قبل ما نفتح باب السنة الجديدة',
    yearTag: '2026',
  },
  {
    date: '2027-01-01',
    title: '١ يناير ٢٠٢٧',
    note: 'أول يوم في سنتنا الجديدة.. وبداية وعد جديد بينا',
    yearTag: '2027',
    highlight: true,
  },
  {
    date: '2027-07-27',
    title: '٢٧ يوليو ٢٠٢٧',
    note: 'الوعد الأكبر وأمنيتي الوحيدة.. يوم خطوبتنا بإذن الله',
    yearTag: '2027',
    highlight: true,
  },
];

export const WISHES_2027: Wish2027[] = [
  {
    id: 'engagement-2027',
    title: 'أخطبك يوم ٢٧ / ٧ / ٢٠٢٧',
    detail: 'دي أمنيتي الوحيدة في الـ ١٧ وفي سنة ٢٠٢٧ كلها.. إن الدنيا تبقى شاهدة على أول خطوة رسمي بينا وتبقي خطيبتي قدام كل الناس.',
    dateHint: '٢٧ يوليو ٢٠٢٧',
    featured: true,
  },
  {
    id: 'never-sad',
    title: 'أكون سبب ضحكتك في كل يوم',
    detail: 'ما أسيبش ليلة تعدي وإنتي زعلانة من حاجة، وأكون دايماً الأمان اللي بتلجئي ليه في أي وقت.',
    dateHint: 'طول ٢٠٢٧',
  },
  {
    id: 'build-future',
    title: 'أجتهد وأشتغل على نفسي عشانك',
    detail: 'كل خطوة باخدها في مستقبلي ودراستي وتعب أيامي هدفها إني أستحقك وأعمل لك الحياة اللي تحلمي بيها.',
    dateHint: '٢٠٢٧ كلها',
  },
  {
    id: 'more-memories',
    title: 'نملأ الألبوم بصور وضحك جديد',
    detail: 'نحتفل بعيد ميلادنا سوا، ونسمع أغانينا المفضلة، ونضيف تواريخ جديدة تفضل عايشة معانا العمر كله.',
    dateHint: '١/٤ و ٦/٥',
  },
  {
    id: 'keep-promise',
    title: 'أفضل نفس كيمي اللي حبيتيه',
    detail: 'مهما الدنيا اتغيرت أو السنين جريت، هفضل أبصلك بنفس النظرة الأولى وبنفس الحب اللي فوق الوصف.',
    dateHint: 'لآخر العمر',
  },
];

export const QUIZ_QUESTIONS = [
  {
    q: 'تعرفي بحبك قد إيه؟',
    options: ['مش هتعرفي.. لأن حبي فوق الوصف', 'قد الدنيا', 'قد الكون'],
    correctIndex: 0,
    misses: ['لأ لأ.. مش كفاية', 'بيجري منك!', 'مش هتلحقيه..', 'حبي أكبر من كده أصلاً'],
    lastHint: 'اختاري الأولى يا قمر',
    goodHint: 'بالظبط.. فوق الوصف',
  },
  {
    q: 'أكتر حاجة بحبها فيكي؟',
    options: ['حنيتك', 'طيبتك', 'عيونك'],
    correctIndex: 2,
    misses: ['حلوين.. بس مش دول', 'جرّبي تاني', 'قريبة.. بس لأ', 'بيجري منك!'],
    lastHint: 'بصّي في المراية.. هتعرفي',
    goodHint: 'عيونك.. مفيش غيرها',
  },
];

export const HER_IMGS: MediaPhoto[] = [
  { src: '/assets/img/p001.webp', w: 720, h: 1280 },
  { src: '/assets/img/p002.webp', w: 720, h: 1280 },
  { src: '/assets/img/p003.webp', w: 720, h: 1280 },
  { src: '/assets/img/p004.webp', w: 720, h: 1280 },
  { src: '/assets/img/p005.webp', w: 720, h: 1280 },
  { src: '/assets/img/p007.webp', w: 720, h: 1280 },
  { src: '/assets/img/p008.webp', w: 787, h: 1400 },
  { src: '/assets/img/p009.webp', w: 720, h: 1280 },
  { src: '/assets/img/p010.webp', w: 720, h: 1280 },
  { src: '/assets/img/p011.webp', w: 720, h: 1280 },
  { src: '/assets/img/p013.webp', w: 960, h: 1280 },
  { src: '/assets/img/p016.webp', w: 720, h: 1280 },
  { src: '/assets/img/p017.webp', w: 720, h: 1280 },
  { src: '/assets/img/p018.webp', w: 720, h: 1280 },
  { src: '/assets/img/p019.webp', w: 720, h: 1280 },
  { src: '/assets/img/p024.webp', w: 720, h: 1280 },
  { src: '/assets/img/p025.webp', w: 720, h: 1280 },
  { src: '/assets/img/p030.webp', w: 960, h: 966 },
  { src: '/assets/img/p034.webp', w: 787, h: 1400 },
  { src: '/assets/img/p035.webp', w: 1120, h: 1400 },
  { src: '/assets/img/p036.webp', w: 1120, h: 1400 },
  { src: '/assets/img/p037.webp', w: 1120, h: 1400 },
  { src: '/assets/img/p038.webp', w: 1120, h: 1400 },
  { src: '/assets/img/p039.webp', w: 1120, h: 1400 },
  { src: '/assets/img/p040.webp', w: 1050, h: 1400 },
  { src: '/assets/img/p042.webp', w: 1397, h: 1400 },
  { src: '/assets/img/p046.webp', w: 950, h: 960 },
  { src: '/assets/img/p047.webp', w: 1050, h: 1400 },
  { src: '/assets/img/p049.webp', w: 720, h: 1280 },
  { src: '/assets/img/p051.webp', w: 720, h: 1280 },
  { src: '/assets/img/p052.webp', w: 720, h: 1280 },
  { src: '/assets/img/p053.webp', w: 720, h: 1280 },
  { src: '/assets/img/p054.webp', w: 720, h: 1280 },
];

export const EYES_IMGS: MediaPhoto[] = [
  { src: '/assets/img/p020.webp', w: 787, h: 1400 },
  { src: '/assets/img/p022.webp', w: 720, h: 1280 },
  { src: '/assets/img/p023.webp', w: 787, h: 1400 },
  { src: '/assets/img/p027.webp', w: 720, h: 1280 },
  { src: '/assets/img/p028.webp', w: 750, h: 1334 },
  { src: '/assets/img/p029.webp', w: 750, h: 1334 },
  { src: '/assets/img/p048.webp', w: 720, h: 1280 },
];

export const HIS_IMGS: MediaPhoto[] = [
  { src: '/assets/img/p006.webp', w: 720, h: 1280 },
  { src: '/assets/img/p031.webp', w: 787, h: 1400 },
  { src: '/assets/img/p041.webp', w: 1050, h: 1400 },
];

export const US_IMGS: MediaPhoto[] = [
  { src: '/assets/img/p012.webp', w: 1212, h: 1297 },
  { src: '/assets/img/p015.webp', w: 345, h: 615 },
  { src: '/assets/img/p043.webp', w: 768, h: 1376 },
  { src: '/assets/img/p044.webp', w: 768, h: 1376 },
];

const mkVid = (id: string, dur: number, w: number, h: number): MediaVideo => ({
  src: `${VID_BASE}assets/vid/${id}.mp4`,
  poster: `/assets/poster/${id}.webp`,
  dur,
  w,
  h,
});

export const HER_VIDS: MediaVideo[] = [
  mkVid('v001', 7.7, 478, 850),
  mkVid('v002', 23.1, 478, 850),
  mkVid('v003', 15.1, 478, 850),
  mkVid('v004', 5.3, 476, 848),
  mkVid('v006', 27.0, 478, 850),
  mkVid('v007', 2.6, 478, 850),
  mkVid('v008', 17.7, 478, 850),
  mkVid('v010', 3.9, 478, 850),
  mkVid('v011', 12.0, 720, 1280),
  mkVid('v012', 12.5, 478, 850),
  mkVid('v014', 3.8, 478, 850),
  mkVid('v015', 5.2, 478, 850),
  mkVid('v016', 13.0, 478, 850),
  mkVid('v017', 14.7, 476, 848),
  mkVid('v018', 5.7, 478, 850),
  mkVid('v019', 3.3, 480, 848),
  mkVid('v020', 1.8, 476, 848),
  mkVid('v021', 4.3, 478, 850),
  mkVid('v022', 2.7, 476, 848),
  mkVid('v023', 3.0, 476, 848),
  mkVid('v024', 3.2, 474, 850),
  mkVid('v026', 10.0, 480, 848),
  mkVid('v027', 19.2, 478, 850),
  mkVid('v028', 4.1, 476, 848),
  mkVid('v030', 3.2, 720, 1296),
  mkVid('v031', 3.0, 476, 848),
  mkVid('v032', 2.6, 476, 848),
  mkVid('v034', 3.3, 476, 848),
  mkVid('v035', 4.6, 476, 848),
  mkVid('v036', 33.6, 478, 850),
  mkVid('v037', 3.6, 476, 848),
  mkVid('v039', 2.5, 474, 850),
  mkVid('v040', 13.4, 478, 850),
  mkVid('v041', 3.6, 476, 848),
  mkVid('v042', 15.4, 478, 850),
  mkVid('v044', 45.9, 478, 850),
  mkVid('v045', 2.9, 478, 850),
  mkVid('v046', 7.8, 476, 848),
  mkVid('v047', 3.7, 476, 848),
  mkVid('v048', 3.1, 476, 848),
  mkVid('v049', 7.0, 480, 848),
  mkVid('v051', 6.6, 478, 850),
  mkVid('v052', 4.9, 478, 850),
  mkVid('v054', 2.7, 476, 848),
  mkVid('v055', 3.2, 476, 848),
  mkVid('v056', 4.1, 476, 848),
  mkVid('v058', 3.2, 478, 850),
  mkVid('v059', 3.7, 478, 850),
  mkVid('v061', 10.3, 478, 850),
  mkVid('v062', 3.7, 476, 848),
  mkVid('v064', 55.8, 478, 850),
  mkVid('v065', 1.8, 720, 1296),
  mkVid('v066', 24.4, 478, 850),
  mkVid('v067', 29.8, 478, 850),
  mkVid('v068', 12.8, 720, 1280),
  mkVid('v070', 6.6, 476, 848),
  mkVid('v071', 17.2, 478, 850),
  mkVid('v072', 20.1, 478, 850),
  mkVid('v073', 3.9, 478, 850),
  mkVid('v074', 3.3, 476, 848),
  mkVid('v075', 3.0, 476, 848),
  mkVid('v076', 3.4, 476, 848),
  mkVid('v077', 7.0, 478, 850),
];

export const HIS_VIDS: MediaVideo[] = [
  mkVid('v005', 2.3, 1080, 1920),
  mkVid('v009', 29.7, 1080, 1920),
  mkVid('v033', 34.9, 1080, 1920),
  mkVid('v038', 15.0, 1080, 1920),
  mkVid('v043', 40.1, 1080, 1920),
  mkVid('v050', 40.1, 1080, 1920),
  mkVid('v060', 40.1, 1080, 1920),
  mkVid('v078', 21.5, 1080, 1920),
];

export const US_VIDS: MediaVideo[] = [mkVid('v029', 21.0, 478, 850)];

export const toArabicDigits = (value: number | string): string =>
  String(value).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export const formatDuration = (sec: number): string => {
  if (!Number.isFinite(sec) || sec < 0) return '٠:٠٠';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${toArabicDigits(m)}:${s < 10 ? '٠' : ''}${toArabicDigits(s)}`;
};

export const waUrl = (text: string): string =>
  `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
