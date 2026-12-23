// first.js, owner: batch 6 (10-full-app/GAPS.md 5).
// The first-run questions (briefs/34): Odai's wizard as it is (1pc-app-ui screens/Wizard.tsx, wizardBits.tsx), every word from
// strings.ts and dw-words.ts, in his order from «إنت»: the body, the cycle (a woman not pregnant), the days and the injury, the food in
// three screens, the allergy, what he does not like, the reminders, then «يلا نبدأ». The game shows in three places only, and each
// answer builds something he meets again in the arena: his hero after «ذكر / أنثى», the week's embers on the days, the plate on the
// table on the food screens. Health answers stay words and «كمّل». The goal against the plan (onb-compare) needs the server's projection: APP.goalCheck
// (js/first-run.js); without it only «الرقم دا عكس هدفك» shows. It is not counted: the count jumped from 6 to 8 (T5-11).
// Odai's gap review 23 Dec (02 §1): the goal, the training history and the place right after «إنت»; the reminders are asked after the first workout; «نجهّزه» before «جاهز».
window.FIRST = (() => {
  const el = document.getElementById('onb');
  const WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], DL = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  const INJ = [['none', 'ما عندي'], ['back', 'ظهر'], ['knee', 'ركبة'], ['shoulder', 'كتف'], ['neck', 'رقبة'], ['elbow_wrist', 'كوع أو رسغ'], ['other', 'شي ثاني']];
  const DIETS = [['all', 'آكل كل شي'], ['high_protein', 'عالي البروتين'], ['low_carb', 'قليل الكربوهيدرات'], ['keto', 'كيتو'], ['mediterranean', 'متوسطي'],
    ['intermittent_fasting', 'صيام متقطع'], ['paleo', 'باليو'], ['vegetarian', ['نباتي', 'نباتية']], ['pescatarian', ['نباتي + سمك', 'نباتية + سمك']], ['vegan', 'فيجن']];
  const ALG = [['none', 'ما عندي'], ['gluten', 'جلوتين'], ['wheat', 'قمح'], ['milk', 'حليب ومشتقاته'], ['egg', 'بيض'], ['fish', 'سمك'], ['crustacean', 'جمبري وقشريات'],
    ['mollusc', 'رخويات'], ['tree_nut', 'مكسرات'], ['peanut', 'فول سوداني'], ['sesame', 'سمسم'], ['soy', 'صويا'], ['celery', 'كرفس'], ['mustard', 'خردل'], ['lupin', 'ترمس'],
    ['sulphite', 'كبريتيت'], ['g6pd', 'أنيميا الفول'], ['other', 'شي ثاني']];
  const NOT_ALG = ['none', 'other', 'g6pd'];
  const DIS = { fish: 'سمك', chicken: 'دجاج', red_meat: 'لحم أحمر', egg: 'بيض', cheese: 'جبنة', yogurt: 'زبادي', mushroom: 'فطر', liver: 'كبدة', onion: 'بصل', garlic: 'ثوم',
    legumes: 'بقوليات', bell_pepper: 'فلفل رومي', chili: 'فلفل حار', eggplant: 'باذنجان', okra: 'بامية', tomato: 'طماطم', rice: 'رز', milk: 'حليب', nuts: 'مكسرات',
    sesame: 'سمسم وطحينة', soy: 'صويا', other: 'شي ثاني' };
  const DIS_ROWS = [['fish', 'chicken', 'red_meat', 'egg', 'liver'], ['cheese', 'yogurt', 'milk'], ['mushroom', 'onion', 'garlic', 'bell_pepper', 'chili', 'eggplant', 'okra', 'tomato'],
    ['legumes', 'rice', 'nuts', 'sesame', 'soy', 'other']];
  const DTYPES = [['type1', 'النوع الأول'], ['type2', 'النوع الثاني'], ['gestational', 'سكري حمل'], ['unknown', 'ما أعرف']];
  const DMED = [['insulin', 'إنسولين'], ['sulfonylurea', 'دياميكرون أو أماريل أو داونيل أو نوفونورم'], ['other_tablets', 'حبوب تانية'], ['diet_only', 'ولا شي، بالأكل بس'], ['unknown', 'ما أعرف']];
  const HIST = [['none', 'لسه ما بدأت'], ['under_6m', 'أقل من 6 شهور'], ['6m_2y', 'من 6 شهور إلى سنتين'], ['over_2y', 'أكثر من سنتين']], PLACES = [['gym', 'في الجيم'], ['home', 'في البيت']];   // strings.ts history_*, place_*
  const QUICK = [1000, 1500, 1800, 2500], STEP = 100;
  const ICON = {   // the step's icon on the band (Wizard.tsx STEP_ICONS), drawn simply
    you: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.4 3.8-7 8-7s7.4 2.6 8 7"/>', body: '<path d="M5 20h14M7 20l1.4-12h7.2L17 20M9.5 8a2.5 2.5 0 0 1 5 0"/>',
    cycle: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/>', training: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    food: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2.2 1.4-3 4-3 7h3"/>', allergy: '<path d="M12 4 21 19H3Z"/><path d="M12 10v4M12 16.6v.4"/>',
    goal: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    m: '<circle cx="10" cy="14" r="5.5"/><path d="M14 10l6-6M15 4h5v5"/>', f: '<circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V22M8.5 18.5h7"/>',
    yes: '<path d="M5 12.5 10 17l9-10"/>', no: '<path d="M6 6l12 12M18 6 6 18"/>', back: '<path d="M9 5l7 7-7 7"/>' };
  const svg = (k, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const n_ = v => `<span class="num">${v}</span>`;
  const count = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n <= 10 ? `${n_(n)} ${few}` : `${n_(n)} ${many}`);
  const attr = s => String(s).replace(/"/g, '&quot;').replace(/</g, '&lt;');

  let A, at, X, moved = -1e3, fx = {}, fixing = false, making = 0;   // A: his answers; at: the step; X: the round's hooks; fx: what the next paint animates; fixing: he went back from the goal check to his weight; making: the timer of «نجهّزه»
  const g = (m, f, n = m) => (A.gender === 'm' ? m : A.gender === 'f' ? f : n);
  const woman = () => A.gender === 'f';
  const no = () => X.health === false;   // batch 6: no to the health data: nothing of the body, the injury or the food is asked (Consent.tsx healthDeclined, Wizard.tsx 435)
  // his doctor decides first (Odai 23 Dec, 02 §6; pages/profile.js doctor): no question of a food plan and no plate. The allergy stays: it is his safety, plan or not
  const EAT_ = ['diet', 'meals', 'cuisine', 'shops', 'budget', 'dis', 'dnote'], doc = () => !no() && !!APP.b2?.doctor(A, woman()), less = l => (doc() ? l.filter(s => !['food', 'food1', 'food2', 'dislike'].includes(s)) : l);
  const seq = () => less(no() ? ['you', 'goal', 'training', 'making', 'ready'] : ['you', 'goal', 'body', ...(woman() && A.pregnant !== true ? ['cycle'] : []), 'training', 'food', 'food1', 'food2', 'allergy', 'dislike', ...(check() ? ['check'] : []), 'making', 'ready']);
  const counted = () => less(no() ? ['you', 'goal', 'training'] : ['you', 'goal', 'body', ...(woman() && A.pregnant !== true ? ['cycle'] : []), 'training', 'food', 'allergy', 'dislike']);   // Wizard.tsx counted(), without its compare step: it shows to few
  const step = () => seq()[at];
  const fresh = () => ({ gender: null, cover: 'f', goal: '', history: '', place: '', kit: [], birth: '', unit: 'kg', m: {}, pregnant: undefined, sep: undefined, diabetes: undefined, dtype: [], dmed: [], kidney: undefined,
    cycle: undefined, cdate: '', days: [], inj: [], inote: '', diet: '', meals: 0, cuisine: 'saudi', shops: 'saudi', budget: '', alg: [], lactose: false, anote: '', loose: [],
    dis: [], dnote: '' });

  const iso = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`, today = () => iso(new Date());
  const age = b => (new Date(`${today()}T12:00`) - new Date(`${b}T12:00`)) / 864e5, realBirth = b => /^\d{4}-\d{2}-\d{2}$/.test(b) && age(b) >= 13 * 365.25 && age(b) <= 110 * 365.25;   // Consent.tsx realBirth: 13 the youngest
  const badBirth = b => (/^\d{4}-\d{2}-\d{2}$/.test(b) && age(b) >= 0 && age(b) < 13 * 365.25 ? 'التطبيق من 13 وفوق.' : 'تاريخ الميلاد مو صحيح.');   // Odai 23 Dec (02 §1)
  const shell = () => !!APP.b6?.shell();   // the store app does not ask of diabetes (02 §1)
  const LIM = { height: [100, 240, 'سم', 'طولك'], weight: [25, 300, 'كجم', 'وزنك'], target: [25, 300, 'كجم', 'وزنك'], waist: [40, 200, 'سم', 'الخصر'], arm: [10, 80, 'سم', 'الذراع'], thigh: [20, 130, 'سم', 'الفخذ'], hip: [50, 200, 'سم', 'الورك'] };   // batch 3's own limits (tools.js)
  const lb = k => A.unit === 'lb' && ['weight', 'target'].includes(k), kgOfA = k => { const v = APP.b3.num(A.m[k] || ''); return v === null ? null : lb(k) ? v / 2.20462 : v; };
  const wrong = k => String(A.m[k] || '').trim() !== '' && (v => v === null || v < LIM[k][0] || v > LIM[k][1])(kgOfA(k));
  const limW = k => { const [a, b, u] = LIM[k], f = v => (lb(k) ? Math.round(v * 2.20462) : v); return `${LIM[k][3]} من ${n_(f(a))} إلى ${n_(f(b))} ${lb(k) ? 'باوند' : u}`; };
  // the goal against the weight he typed: null, or { wrong } (his own number against his own goal, GoalCheck wrong_side), or { kg, weeks, rate, later } from the server for a goal
  // out of reach. No number of ours: without the server's the far goal says nothing (a question for Odai). Never to a pregnant woman nor under 18 (6379 days, Consent.tsx ADULT_DAYS)
  function check() {
    const w = kgOfA('weight'), t = kgOfA('target'), b = X.birth || A.birth;
    if (no() || A.pregnant || !realBirth(b) || age(b) < 6379 || !w || !t || wrong('weight') || wrong('target')) return null;
    const h = kgOfA('height'), low = h && !wrong('height') ? Math.ceil(18.5 * (h / 100) ** 2) : 0; if (t < low - .05 && t < w) return { low, kg: Math.min(low, w) };   // shortcut: a body mass index of 18.5, till Odai's own least comes. At or under it already: he starts at the weight he has
    if ((A.goal === 'fat' && t > w) || (A.goal === 'muscle' && t < w)) return { wrong: true };
    return APP.goalCheck?.({ weight: w, target: t, goal: A.goal }) || null;
  }
  const inU = kg => `${n_(Math.round((A.unit === 'lb' ? kg * 2.20462 : kg) * 10) / 10)} ${A.unit === 'lb' ? 'باوند' : 'كجم'}`;
  const heroSrc = () => `art/p4-${A.gender === 'm' ? 'm' : A.cover}-guard-fire.webp`;

  // ---------- pieces ----------
  const trayVar = (m, diet) => `--tray:${trayUrl(m.tray)};--nobr:${FOOD.bare(m, { diet, alg: A.alg, lactose: A.lactose }) ? `url('${new URL('art/food/no-bread.webp', document.baseURI).href}')` : 'none'}`;   // the patch over the loaf, by the diet of that plate and the allergy he has given (food.js bare)
  const trayUrl = k => `url('${new URL(`art/food/tray-${k}.webp`, document.baseURI).href}')`;   // whole address: a relative url() in a variable is read from css/first.css's folder (briefs/100 6)
  const band = (h1, sub, icon, eye) => `<div class="onb-band" data-testid="onb-band"><span class="ic">${svg(icon, 28)}</span><div>${eye ? `<small>${eye}</small>` : ''}<h1>${h1}</h1>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
  const chip = (on, label, a) => `<button class="gc" aria-pressed="${!!on}" ${a}>${label}</button>`;
  const chips = (list, picked, k, t = '') => `<div class="gcs"${t ? ` data-testid="${t}"` : ''}>${list.map(([key, ar]) => chip(picked.includes(key), Array.isArray(ar) ? g(...ar) : ar, `data-a="multi" data-k="${k}" data-v="${key}"`)).join('')}</div>`;
  const pick = (list, k) => list.map(([v, w]) => `<button class="tile" role="radio" aria-checked="${A[k] === v}" data-a="pick" data-k="${k}" data-v="${v}" data-testid="${k}-${v}">${w}</button>`).join('');
  const yn = (k, v) => `<div class="cards">${[[true, 'إيوة', 'yes'], [false, 'لا', 'no']].map(([b, w, ic]) => `<button class="card" aria-pressed="${v === b}" data-a="yn" data-k="${k}" data-v="${b ? 1 : 0}">${svg(ic, 26)}<span>${w}</span></button>`).join('')}</div>`;
  const opt = () => '<span class="opt">اختياري</span>';
  const numf = (k, label, unit) => `<label class="nf"><span>${label}</span><span class="fld"><input inputmode="decimal" dir="ltr" data-f="m.${k}" id="ob-${k}" value="${attr(A.m[k] || '')}"><em>${unit}</em></span><small class="bad" id="ob-bad-${k}"${wrong(k) ? '' : ' hidden'}>${limW(k)}</small></label>`;
  const days = sel => `<div class="week ob-week" data-testid="onb-week" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map(k => (X.start + k) % 7).map(i =>
    `<span data-od="${i}" class="${sel.includes(i) && fx.lit !== i ? 'plan' : ''}"><b>${DL[i]}</b></span>`).join('')}</div>`;
  const kcal = m => `${n_(m.kcal)} سعرة، بروتين ${n_(m.protein)} جم`;
  const plate = () => {   // the meal card over the button (meal-card), as the plate on the food tab's table: his dinner from this diet (FoodPages leadMeal)
    if (!A.diet || doc()) return '';
    const own = d => (d.ing?.some(([k]) => k === 'loaf') && FOOD.bare(d, { diet: A.diet, alg: A.alg, lactose: A.lactose }) ? { ...d, kcal: d.kcal - FOOD.LOAF[0], protein: d.protein - FOOD.LOAF[1] } : d);   // the loaf his allergy takes off the picture leaves the numbers too
    const m = own(X.plates[A.diet]), from = fx.plate ? X.plates[fx.plate] : null;
    return `<div class="ob-plate${fx.plate === '' ? ' land' : ''}" data-testid="meal-card" aria-live="polite" style="${from ? trayVar(from, fx.plate) : trayVar(m, A.diet)}"><span class="pic">${from ? `<i class="dsh"><i style="${trayVar(m, A.diet)}"></i></i>` : ''}</span>
      <span class="w"><small>عشا</small><b data-testid="meal-card-name">${m.name}</b><span>${kcal(m)}</span></span></div>`;
  };

  // ---------- the steps (Wizard.tsx, in order) ----------
  const S = {
    you: () => ({
      band: band('أهلاً', 'كم سؤال بسيط، علشان نضبط برنامجك على جسمك وأيامك.', 'you'),
      body: `<div class="hz${A.gender ? ' on' : ''}" data-testid="onb-hero">${A.gender ? `<img class="${fx.hero || ''}" src="${heroSrc()}" alt="">` : ''}</div>
        <span class="lbl">الجنس</span><div class="cards">${[['m', 'ذكر'], ['f', 'أنثى']].map(([k, w]) => `<button class="card" aria-pressed="${A.gender === k}" data-a="gender" data-v="${k}" data-testid="onb-${k === 'm' ? 'male' : 'female'}">${svg(k, 26)}<span>${w}</span></button>`).join('')}</div>
        ${woman() ? `<div data-testid="rank-cover"><span class="lbl">شكل شخصيتك</span><div class="gcs">${chip(A.cover === 'f', 'بحجاب', 'data-a="cover" data-v="f" data-testid="rank-cover-hijab"')}${chip(A.cover === 'fn', 'بدون حجاب', 'data-a="cover" data-v="fn" data-testid="rank-cover-none"')}</div></div>` : ''}
        <p class="help">علشان نكلمك صح، ونحسب احتياجك بدقة.</p>`,
      ready: !!A.gender, back: false }),
    goal: () => ({ band: band('برنامجك', 'ثلاث أسئلة، ونختار لك برنامجك.', 'goal'),
      body: `<h2 class="fst" id="ob-goal">إيش أهم هدف لك دحين؟</h2><div class="tiles one" role="radiogroup" aria-labelledby="ob-goal" data-testid="goals">${pick(TR.goals, 'goal')}</div>
        <h2 id="ob-history">${g('من متى تتمرن بانتظام؟', 'من متى تتمرني بانتظام؟')}</h2><div class="tiles" role="radiogroup" aria-labelledby="ob-history" data-testid="history">${pick(HIST, 'history')}</div>
        <h2 id="ob-place">${g('فين راح تتمرن؟', 'فين راح تتمرني؟')}</h2><div class="tiles" role="radiogroup" aria-labelledby="ob-place" data-testid="places">${pick(PLACES, 'place')}</div>
        ${A.place === 'home' ? `<div data-testid="onb-kit"><h2 id="ob-kit">إيش عندك من أدوات في البيت؟</h2><p class="sub">${g('نبني تمارينك على اللي عندك، وتقدر تغيّره بعدين من ملفك.', 'نبني تمارينك على اللي عندك، وتقدري تغيّريه بعدين من ملفك.')}</p>${chips(TR.kit, A.kit, 'kit', 'kit-choice')}</div>` : ''}
        <p class="help">هدفك ومستواك ومكانك يختاروا برنامجك.</p>`,
      ready: !!A.goal && !!A.history && !!A.place }),
    body: () => {
      const w = woman(), types = DTYPES.filter(([k]) => k !== 'gestational' || A.pregnant === true);
      const need = [!X.birth && !realBirth(A.birth) && 'تاريخ ميلادك', w && (A.pregnant === undefined || A.sep === undefined) && 'أسئلة الحمل', !shell() && A.diabetes === undefined && 'سؤال السكري'].filter(Boolean);
      const sub = need.length ? `المطلوب دحين: ${need.join('، و')}. الباقي اختياري، ونذكّرك فيه بعدين.` : 'المقاسات اختيارية، ونذكّرك فيها بعدين.';   // briefs/56: what is still needed (temporary, ODAI-WORDS.md); all in: body_sub_no_birth 703
      return { band: band('جسمك دحين', sub, 'body'),
        body: `${X.birth ? '' : `<label class="lbl" for="ob-birth">تاريخ ميلادك</label><input id="ob-birth" class="field" type="date" dir="ltr" max="${today()}" data-f="birth" data-testid="birth" value="${attr(A.birth)}"><small class="bad" id="ob-bad-birth"${A.birth && !realBirth(A.birth) ? '' : ' hidden'}>${badBirth(A.birth)}</small>`}
        <h2 class="row">قياساتك ${opt()}</h2>
        <div class="unit"><span class="lbl">وحدة الوزن</span><div class="gcs">${chip(A.unit === 'kg', '<span data-testid="onb-unit-kg">كجم</span>', 'data-a="unit" data-v="kg"')}${chip(A.unit === 'lb', '<span data-testid="onb-unit-lb">باوند</span>', 'data-a="unit" data-v="lb"')}</div></div>
        <div class="grid2">${numf('height', 'طولك', 'سم')}${numf('weight', 'وزنك', A.unit === 'kg' ? 'كجم' : 'باوند')}${numf('target', g('الوزن اللي تبغاه', 'الوزن اللي تبغيه', 'الوزن المطلوب'), A.unit === 'kg' ? 'كجم' : 'باوند')}${numf('waist', 'الخصر', 'سم')}${numf('arm', 'الذراع', 'سم')}${numf('thigh', 'الفخذ', 'سم')}${numf('hip', 'الورك', 'سم')}</div>
        ${w ? `<hr><h2 id="ob-preg">إنتي حامل؟</h2>${yn('pregnant', A.pregnant)}<h2 id="ob-sep">عندك انفصال في عضلات البطن بعد الولادة؟</h2><p class="sub">لو عندك، نبدّل لك تمارين البطن اللي تضغط عليها بتمارين آمنة.</p>
          <div class="gcs">${[['yes', 'إيوة'], ['no', 'لا'], ['unsure', 'مو متأكدة']].map(([k, t]) => chip(A.sep === k, t, `data-a="sep" data-v="${k}"`)).join('')}</div>` : ''}
        ${shell() ? '' : `<div data-testid="diabetes-q"><hr><h2 id="ob-diab">عندك سكري؟</h2>${yn('diabetes', A.diabetes)}</div>
        ${A.diabetes ? `<div data-testid="diabetes-more"><h2>إيش نوعه؟</h2>${chips(types, A.dtype, 'dtype')}<h2>${g('إيش تاخد له؟', 'إيش تاخدي له؟', 'العلاج')}</h2>${chips(DMED, A.dmed, 'dmed')}
          <h2 id="ob-kidney">عندك مشكلة في الكلى؟</h2><div class="gcs">${chip(A.kidney === true, 'إيوة', 'data-a="kidney" data-v="1"')}${chip(A.kidney === false, 'لا', 'data-a="kidney" data-v="0"')}</div></div>` : ''}`}`,
        ready: !!X.birth || realBirth(A.birth) };   // briefs/44: the band asks for the date; the tap brings what else is needed (missing())
    },
    cycle: () => ({ band: band('تبغي نضبط تمرينك على دورتك؟', '', 'cycle'),
      body: `${yn('cycle', A.cycle)}${A.cycle ? `<div class="row lbl"><label for="ob-period">متى بدأت آخر دورة؟</label>${opt()}</div><input id="ob-period" class="field" type="date" dir="ltr" max="${today()}" data-f="cdate" value="${attr(A.cdate)}">` : ''}`,
      ready: A.cycle !== undefined }),
    training: () => ({ band: band('أيام تمرينك', `برنامجك ${count(X.need, 'يوم واحد', 'يومين', 'أيام', 'يوم')} في الأسبوع. ${g('اختار الأيام اللي تناسبك.', 'اختاري الأيام اللي تناسبك.', 'الأيام اللي تناسبك.')}`, 'training'),
      body: `${days(A.days)}<div class="row lbl"><span>أيامك</span><span class="acc" data-testid="days-count">${n_(A.days.length)} من ${n_(X.need)}</span></div>
        <div class="gcs" data-testid="days">${[0, 1, 2, 3, 4, 5, 6].map(i => chip(A.days.includes(i), WD[i], `data-a="day" data-v="${i}"`)).join('')}</div>
        ${no() ? `<p class="help" data-testid="training-no-health">${g('بدون الموافقة الصحية ما نسأل عن الإصابات، فتمرينك ما ينضبط عليها. ومفتاح الموافقة في ملفك، شغّله وقت ما تبغى.', 'بدون الموافقة الصحية ما نسأل عن الإصابات، فتمرينك ما ينضبط عليها. ومفتاح الموافقة في ملفك، شغّليه وقت ما تبغي.', 'بدون الموافقة الصحية ما نسأل عن الإصابات، فالتمرين ما ينضبط عليها. ومفتاح الموافقة في الملف في أي وقت.')}</p>` : `<hr><h2 id="ob-injury">عندك إصابة أو ألم لازم نعرف عنه؟</h2><div data-testid="injuries">${chips(INJ, A.inj, 'inj')}</div>
        ${A.inj.includes('other') ? `<label class="lbl" for="ob-inote">${g('قول لنا أكثر', 'قولي لنا أكثر', 'تفاصيل أكثر')}</label><input id="ob-inote" class="field" data-f="inote" value="${attr(A.inote)}"><p class="help">راح نعدّل البرنامج حسب حالتك.</p>` : ''}`}`,
      ready: A.days.length === X.need }),
    food: () => ({ band: band('نظام أكلك', '', 'food', 'خطة التغذية'), pips: 0,
      body: `<p class="sub">${g('أكلك نبنيه على دا، وتقدر تغيره أي وقت.', 'أكلك نبنيه على دا، وتقدري تغيريه أي وقت.', 'الأكل ينبني على دا، والتغيير متاح أي وقت.')}</p>
        <div class="tiles" role="radiogroup" data-testid="diets">${DIETS.map(([k, ar]) => `<button class="tile" role="radio" aria-checked="${A.diet === k}" data-a="diet" data-v="${k}">${Array.isArray(ar) ? g(...ar) : ar}</button>`).join('')}</div>
        <p class="help">اختيار واحد. الحساسية في الخطوة الجاية.</p>`, card: plate(), ready: !!A.diet }),
    food1: () => ({ band: band('نظام أكلك', '', 'food', 'خطة التغذية'), pips: 1,
      body: `<h2>${g('كم وجبة تاكل في اليوم؟', 'كم وجبة تاكلي في اليوم؟', 'كم وجبة في اليوم؟')}</h2><p class="sub">نوزّع أكلك على عدد الوجبات دي.</p>
        <div class="tiles three" role="radiogroup" data-testid="meals">${[3, 4, 5].map(n => `<button class="tile" role="radio" aria-checked="${A.meals === n}" data-a="meals" data-v="${n}"><span class="pl">${'<i></i>'.repeat(n)}</span>${n_(n)} وجبات</button>`).join('')}</div>
        <h2>${g('إيش الأكل اللي تبغاه في خطتك؟', 'إيش الأكل اللي تبغيه في خطتك؟', 'الأكل في خطتك')}</h2><p class="sub">${g('أكل خطتك ينطبخ من المطبخ دا.', 'أكل خطتك ينطبخ من المطبخ دا.', 'أكل الخطة ينطبخ من المطبخ دا.')}</p>
        <div class="tiles" role="radiogroup">${[['saudi', 'أكل سعودي', 'أكلاتنا اللي نعرفها'], ['international', 'أكل عالمي', 'أكلات تنطبخ في أي مكان، ومكوناتها في أي سوبرماركت']].map(([k, t, s]) =>
          `<button class="tile" role="radio" aria-checked="${A.cuisine === k}" data-a="cuisine" data-v="${k}">${t}<small>${s}</small></button>`).join('')}</div>`, card: plate(), ready: !!A.meals }),
    food2: () => { const n = +A.budget || 0;
      return { band: band('نظام أكلك', '', 'food', 'خطة التغذية'), pips: 2,
        body: `<h2>مكان التسوق</h2><div class="tiles" role="radiogroup">${[['saudi', 'في السعودية'], ['abroad', 'برّا السعودية']].map(([k, t]) => `<button class="tile" role="radio" aria-checked="${A.shops === k}" data-a="shops" data-v="${k}">${t}</button>`).join('')}</div>
        ${A.shops === 'abroad' ? '<p class="help" data-testid="shops-help">برّا السعودية الأسعار تختلف، فما نحسب تكلفة ولا ميزانية. قائمة التسوق موجودة زي ما هي.</p>' : ''}
        <h2 class="row">ميزانية الأكل ${opt()}</h2><p class="sub">نختار وجباتك على قد ميزانيتك، وبروتينك وسعراتك زي ما هي. والتغيير متاح أي وقت.</p>
        <div class="bud"><button class="st" aria-label="أقل" data-a="bless" data-testid="budget-less"${n ? '' : ' disabled'}>−</button><span class="fld"><input inputmode="numeric" dir="ltr" data-f="budget" aria-label="ميزانية الأكل" value="${attr(A.budget)}"><em>ريال في الشهر</em></span><button class="st" aria-label="أكتر" data-a="bmore" data-testid="budget-more">+</button></div>
        <div class="gcs">${QUICK.map(q => chip(n === q, n_(q.toLocaleString('en-US')), `data-a="bq" data-v="${q}" data-testid="budget-quick-${q}"`)).join('')}</div>`, card: plate(), ready: true };
    },
    allergy: () => { const milk = A.alg.includes('milk'), asked = ALG.filter(([k]) => A.alg.includes(k) && !NOT_ALG.includes(k));
      return { band: band('عندك حساسية من أي أكل؟', 'أي أكل فيه شي منها ما يوصلك، ولا حتى كبديل.', 'allergy', 'خطة التغذية'),
        body: `${chips(ALG, A.alg, 'alg')}
        ${milk ? '' : `<div data-testid="lactose"><span class="lbl">مو حساسية، عدم تحمّل</span><div class="gcs"><button class="gc" role="checkbox" aria-pressed="${A.lactose}" aria-checked="${A.lactose}" data-a="lact">عدم تحمّل اللاكتوز</button></div>${A.lactose ? '<p class="help">نشيل الحليب والجبنة البيضاء الطرية، والزبادي واللبنة يفضلوا.</p>' : ''}</div>`}
        ${A.alg.includes('other') ? `<label class="lbl" for="ob-anote">${g('قول لنا إيش هي', 'قولي لنا إيش هي', 'نوع الحساسية')}</label><input id="ob-anote" class="field" data-f="anote" value="${attr(A.anote)}"><p class="help" data-testid="allergy-wait">${g('قبل ما نجهز خطتك، تأكد من اللي فهمناه.', 'قبل ما نجهز خطتك، تأكدي من اللي فهمناه.', 'قبل ما نجهز الخطة، دا اللي فهمناه.')}</p>` : ''}
        ${asked.length ? `<div data-testid="traces"><p class="help">الآثار يعني أكل مكتوب عليه "قد يحتوي"، لأنه يتجهز في مكان فيه نفس الشي.</p>${asked.map(([k, ar]) => `<div class="tc" data-testid="traces-${k}"><b>${ar}</b><p class="sub">نبعد عنك حتى الآثار ("قد يحتوي")؟</p>
          <div class="gcs">${chip(!A.loose.includes(k), 'إيوة، حتى الآثار', `data-a="trace" data-k="${k}" data-v="1"`)}${chip(A.loose.includes(k), 'لا، الآثار عادي', `data-a="trace" data-k="${k}" data-v="0"`)}</div></div>`).join('')}
          <p class="help">مع السيلياك أو أي حساسية قوية، الجواب دايمًا إيوة.</p></div>` : ''}`,
        ready: A.alg.length > 0 || A.lactose };
    },
    dislike: () => ({ band: band(g('في أكل ما تحبه؟', 'في أكل ما تحبيه؟', 'الأكل اللي ما تحبه'), 'نحاول نبعّده عنك قد ما نقدر.', 'food', 'خطة التغذية'),
      body: `<div data-testid="dislike-rows">${DIS_ROWS.map(r => chips(r.map(k => [k, DIS[k]]), A.dis, 'dis')).join('')}</div>
        ${A.dis.includes('other') ? `<input class="field" aria-label="في أكل ما تحبه؟" data-f="dnote" value="${attr(A.dnote)}">` : ''}`, ready: true, go: 'خلصت' }),
    check: () => { const c = check(), wn = c.wrong, up = A.goal === 'muscle';   // Compare (Wizard.tsx 650), its words cmp_*; two buttons (Odai 23 Dec, 02 §1)
      const sub = wn ? (up ? g('هدفك بناء العضل، والوزن اللي كتبته أقل من وزنك دحين.', 'هدفك بناء العضل، والوزن اللي كتبتيه أقل من وزنك دحين.') : g('هدفك حرق الدهون، والوزن اللي كتبته أعلى من وزنك دحين.', 'هدفك حرق الدهون، والوزن اللي كتبتيه أعلى من وزنك دحين.'))
        : c.low ? `أقل وزن صحي لطولك ${inU(c.low)}.`
        : c.kg < kgOfA('weight') ? `الجسم ينزّل دهون صح بحوالي ${inU(c.rate)} في الأسبوع. أسرع من كدا ينزل من عضلك وموية جسمك، ويرجع الوزن بسرعة. علشان كدا خطتك على ${inU(c.kg)}.`
          : `العضل الحقيقي ينبني بحوالي ${inU(c.rate)} في الأسبوع. أكثر من كدا يكون دهون مو عضل. علشان كدا خطتك على ${inU(c.kg)}.`;
      const row = (l, kg, on) => `<div class="cmp${on ? ' on' : ''}"><span>${l}</span><b>${inU(kg)}</b></div>`;
      return { band: band(wn ? 'الرقم دا عكس هدفك' : c.low ? 'الوزن دا قليل على طولك' : `هدفك في ${count(c.weeks, 'أسبوع', 'أسبوعين', 'أسابيع', 'أسبوع')}: ${inU(c.kg)}`, sub, 'goal', 'هدفك الواقعي'),
        body: `<div class="rows" data-testid="goal-compare">${row('وزنك', kgOfA('weight'))}${row(g('اللي كتبته', 'اللي كتبتيه'), kgOfA('target'), wn)}${wn || c.low ? '' : row('الواقعي', c.kg, true)}</div>${c.demo ? '<p class="help" data-testid="tmp-goal-demo">للتجربة: الأرقام مثال</p>' : ''}`,
        foot: `${wn ? `<button class="gs-go" data-a="goalFix" data-testid="tmp-goal-change">${g('غيّر وزنك المطلوب', 'غيّري وزنك المطلوب')}</button>` : `<button class="gs-go" data-a="goalTake" data-testid="compare-apply">يلا نبدأ على ${inU(c.kg)}</button>`}${c.low ? `<button class="later" data-a="goalFix" data-testid="tmp-goal-change">${g('غيّر وزنك المطلوب', 'غيّري وزنك المطلوب')}</button>` : '<button class="later" data-a="goalKeep" data-testid="tmp-goal-keep">خليه زي ما هو</button>'}`, ready: true, id: 'onb-compare' }; },
    making: () => ({ head: '', body: `<div class="rdy mk" data-testid="tmp-making"><img src="${heroSrc()}" alt=""><p role="status">لحظة، نجهّزه...</p><i class="mkb"><i></i></i></div>`, foot: ' ', ready: true, bare: true, id: 'tmp-onb-making' }),
    ready: () => ({ head: `<div class="nh rd"><img src="art/brand-logo.webp" alt="1%" class="logo"><small>برنامجك جاهز</small><h1 data-testid="intro-hi">${g('جاهز؟', 'جاهزة؟')}</h1></div>`,
      body: A.gender ? `<div class="rdy" data-testid="ready-hero"><img class="${fx.hero || ''}" src="${heroSrc()}" alt="">${A.days.length ? `<p>${[...A.days].sort((a, b) => a - b).map(i => WD[i]).join('، ')}</p>` : ''}</div>` : '',
      foot: `<button class="gs-go" data-a="go" data-testid="ready-go">يلا نبدأ</button>`, ready: true, id: 'onb-ready', bare: true })
  };

  // ---------- paint: the whole step again; only the three moments move, and only once (fx) ----------
  function paint(keep) {
    const s = step(), v = S[s](), c = counted(), ix = c.indexOf(s.startsWith('food') ? 'food' : s) + 1, main = el.querySelector('main'), y = keep && main ? main.scrollTop : 0;
    const go = v.foot || `${v.card || ''}<button class="gs-go" data-a="next" data-testid="next"${v.ready ? '' : ' disabled'}>${v.go || g('كمّل', 'كمّلي', 'الخطوة الجاية')}</button>`;
    el.innerHTML = `<div class="ob-top">${at || X.back ? `<button class="ob-back" data-a="back" aria-label="رجوع"><b>${svg('back', 20)}</b></button>` : '<span class="ob-gap"></span>'}
        ${ix ? `<div class="steps">${c.map((_, i) => `<i class="${i < ix ? 'done' : ''}"></i>`).join('')}</div><span class="step-count" data-testid="step-count">${n_(ix)} من ${n_(c.length)}</span>` : '<span class="steps"></span>'}
      </div>
      <main data-testid="${v.id || 'onb-' + s.replace(/\d$/, '')}" ${v.bare ? 'class="bare"' : ''}>${v.band || v.head || ''}${v.pips !== undefined ? `<div class="fpips">${[0, 1, 2].map(i => `<i class="${i <= v.pips ? 'on' : ''}"></i>`).join('')}</div>` : ''}${v.body}</main>
      <div class="foot">${go}</div>`;
    if (keep) el.querySelector('main').scrollTop = y;
    if (fx.lit !== undefined) spark(fx.lit);
    if (fx.full) el.querySelector('[data-testid=days-count]').animate(X.rm ? [{ opacity: .35 }, { opacity: 1 }] : [{ transform: 'none' }, { transform: 'scale(1.35)', offset: .4 }, { transform: 'none' }],
      { duration: X.rm ? 600 : 420, easing: X.rm ? 'linear' : 'ease-out' });   // briefs/44: a fifth day is refused as the app does (Wizard.tsx flip), and the count says so once
    const d = el.querySelector('.dsh > i');
    if (d) d.addEventListener('animationend', () => { el.querySelector('.ob-plate').style.cssText = d.style.cssText; d.parentNode.remove(); }, { once: true });
    clearTimeout(making); if (s === 'making') making = setTimeout(() => { if (el.classList.contains('on') && step() === 'making') { at++; paint(false); } }, X.rm ? 1200 : 2600);
    fx = {}; readyNow(); X.keep?.(A, s);   // batch 6: each answer is kept as it is given, and the step he is on
  }
  const missing = s => (s === 'training' ? (no() || A.inj.length ? '' : '#ob-injury')   // the first required question not answered, in the page's order
    : s === 'goal' ? (A.place === 'home' && !A.kit.length ? '#ob-kit' : '') : s === 'body' ? (woman() && A.pregnant === undefined ? '#ob-preg' : woman() && A.sep === undefined ? '#ob-sep' : !shell() && A.diabetes === undefined ? '#ob-diab' : !shell() && A.diabetes && A.kidney === undefined ? '#ob-kidney' : Object.keys(LIM).filter(wrong).map(k => `#ob-${k}`)[0] || '') : s === 'allergy' ? (A.alg.includes('other') && !A.anote.trim() ? '#ob-anote' : '') : '');
  function spark(i) {   // briefs/44: from the day's button up to its ember on the strip, transform and opacity only
    const cell = el.querySelector(`.ob-week [data-od="${i}"]`), from = el.querySelector(`[data-a=day][data-v="${i}"]`), lit = () => cell.classList.add('plan', 'litnow');
    if (X.rm || !cell || !from) return lit();
    const o = el.getBoundingClientRect(), k = o.width / el.offsetWidth, mid = b => { const r = b.getBoundingClientRect(); return [(r.x + r.width / 2 - o.x) / k, (r.y + r.height / 2 - o.y) / k]; };
    const [x0, y0] = mid(from), [x1, y1] = mid(cell), cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 30, e = document.createElement('i');
    e.className = 'ob-spark'; el.appendChild(e);
    e.animate(Array.from({ length: 9 }, (_, j) => { const t = j / 8, u = 1 - t; return { transform: `translate(${u * u * x0 + 2 * u * t * cx + t * t * x1}px, ${u * u * y0 + 2 * u * t * cy + t * t * y1}px) scale(${1.2 - t * .5})`, opacity: t < .9 ? 1 : 0 }; }),
      { duration: 420, easing: 'cubic-bezier(.4, 0, .7, .5)' }).onfinish = () => { e.remove(); lit(); };
  }
  const readyNow = () => { const b = el.querySelector('[data-a=next]'), o = S[step()](), p = el.querySelector('.onb-band p');
    if (b) { b.disabled = !o.ready; const w = o.ready && !!missing(step()); b.classList.toggle('wait', w); b.setAttribute('aria-disabled', String(!o.ready || w)); }   // grey till all is answered; its tap still brings the question that is left
    const bb = el.querySelector('#ob-bad-birth'); if (bb) { bb.hidden = !A.birth || realBirth(A.birth); bb.textContent = badBirth(A.birth); } Object.keys(LIM).forEach(k => { const e = el.querySelector(`#ob-bad-${k}`); if (e) e.hidden = !wrong(k); });
    if (p) p.innerHTML = o.band.match(/<p>(.*?)<\/p>/)?.[1] ?? p.innerHTML; };   // briefs/56: the band follows what he types (the date) too
  function go(to) { at = to; moved = performance.now(); X.feel('tap'); paint(false); }
  function flip(list, k) {   // Multi: «ما عندي» stands alone (wizardBits.tsx)
    const alone = { alg: ['none'], inj: ['none'], kit: ['none'], dtype: DTYPES.map(([key]) => key), dmed: ['diet_only', 'unknown'] }[k] || [];
    const p = A[k];
    if (alone.includes(list)) return (A[k] = p.includes(list) ? [] : [list]);
    const rest = p.filter(x => !alone.includes(x));
    A[k] = rest.includes(list) ? rest.filter(x => x !== list) : [...rest, list];
  }

  el.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
    const a = b.dataset.a, v = b.dataset.v, s = step();
    if (e.isTrusted && performance.now() - moved < 500 && ['next', 'back', 'go', 'goalFix', 'goalKeep', 'goalTake'].includes(a)) return;   // a second quick tap is not the next question's (player.js okAt); check.mjs taps by script, each on the step it reads
    if (a === 'next') {
      const q = missing(s);   // Anwar r3 note 17 (and briefs/44 for the body): the tap brings the question into view, and nudges it
      if (q) { X.feel('tap'); const m = el.querySelector('main'), h = el.querySelector(q); m.scrollTo({ top: m.scrollTop + (h.getBoundingClientRect().top - m.getBoundingClientRect().top) * m.offsetHeight / m.getBoundingClientRect().height - 24, behavior: X.rm ? 'auto' : 'smooth' });
        return h.animate(X.rm ? [{ opacity: .35 }, { opacity: 1 }] : [{ transform: 'none' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-2px)' }, { transform: 'none' }], { duration: 420, delay: X.rm ? 0 : 260 }); }
      if (s === 'body' && fixing) { fixing = false; const l = seq(), c = l.indexOf('cycle'); return go(c > 0 && A.cycle === undefined ? c : l.indexOf('making') - (check() ? 1 : 0)); }   // back to where he was, not the food again
      return go(at + 1);
    }
    if (a === 'back') { const p = seq()[at - 1]; fixing = false; return at ? go(at - (p === 'making' ? 2 : 1)) : X.back(); }
    if (a === 'goalFix') { fixing = true; go(seq().indexOf('body')); const t = el.querySelector('#ob-target'); t.scrollIntoView({ block: 'center' }); return t.focus({ preventScroll: true }); }
    if (a === 'goalKeep') return go(at + 1);
    if (a === 'goalTake') { const kg = check().kg; A.m.target = String(Math.round((A.unit === 'lb' ? kg * 2.20462 : kg) * 10) / 10); return go(seq().indexOf('making')); }
    if (a === 'go') { X.feel('start'); X.done(doc() ? Object.fromEntries(Object.entries(A).filter(([k]) => !EAT_.includes(k))) : A); return kept(); }
    if (a === 'gender') { if (A.gender !== v) { fx.hero = A.gender ? 'swap' : 'rise'; A.gender = v; X.feel('wear'); } }   // his hero comes up in his guard (the Rookie's set)
    else if (a === 'cover') { if (A.cover !== v) { A.cover = v; fx.hero = 'swap'; X.feel('clasp'); } }
    else if (a === 'day') { const i = +v;
      if (A.days.includes(i)) A.days = A.days.filter(x => x !== i);
      else if (A.days.length < X.need) { A.days = [...A.days, i]; fx.lit = i; X.feel('day-lit'); }   // as the app: no more than the program's days; each one lights its ember
      else fx.full = true;
      if (fx.lit === undefined) X.feel('tap'); }
    else if (a === 'diet') { if (A.diet !== v) { fx.plate = A.diet; A.diet = v; X.feel(fx.plate ? 'move' : 'clasp'); } }   // the first plate settles on the table, each next one turns in on it
    else { X.feel('tap');
      if (a === 'yn') A[b.dataset.k] = v === '1';
      else if (a === 'pick') A[b.dataset.k] = v;
      else if (a === 'sep') A.sep = v;
      else if (a === 'kidney') A.kidney = A.kidney === (v === '1') ? undefined : v === '1';
      else if (a === 'unit') A.unit = v;
      else if (a === 'multi') { flip(v, b.dataset.k); if (b.dataset.k === 'dtype') A.dtype = A.dtype.slice(-1); }
      else if (a === 'meals') A.meals = +v;
      else if (a === 'cuisine') A.cuisine = v;
      else if (a === 'shops') A.shops = v;
      else if (a === 'bq') A.budget = +A.budget === +v ? '' : v;
      else if (a === 'bless') { const n = +A.budget || 0; A.budget = n > STEP ? String(n - STEP) : ''; }
      else if (a === 'bmore') { const n = +A.budget || 0; A.budget = String(n ? n + STEP : QUICK[0]); }
      else if (a === 'lact') A.lactose = !A.lactose;
      else if (a === 'trace') { const k = b.dataset.k; A.loose = v === '1' ? A.loose.filter(x => x !== k) : [...new Set([...A.loose, k])]; }
    }
    paint(true);
  });
  el.addEventListener('input', e => {   // typing changes the answer, not the page: the field keeps its focus
    const f = e.target.dataset.f; if (!f) return;
    if (f === 'budget') e.target.value = e.target.value.replace(/\D/g, '');
    if (f.startsWith('m.')) A.m[f.slice(2)] = e.target.value; else A[f] = e.target.value;
    readyNow(); X.keep?.(A, step());
  });

  function kept(B = A) {   // B: the answers given, all of them or those before «تخطّي»   // what the food plan and the pages read later: «شي ثاني» in his words and the traces; his health answers only with his yes
    const T_ = APP.store.get('place'), day = APP.cal.today();   // batch 1's own keys and shapes (pages/goal.js, pages/place.js): the program follows them
    if (B.goal) TR.set('goal', { ...APP.store.get('goal'), g: A.goal, ...(A.history && { history: A.history }) });
    if (B.place === 'gym' ? T_?.on : B.place === 'home' && A.kit.length) TR.set('place', { ...T_, ...(A.place === 'home' && { kit: [...A.kit] }), on: A.place === 'home' ? day : null });
    if (!X.birth && realBirth(A.birth)) APP.b6.keep({ birth: A.birth });   // APP.age()
    if (!P.fr) return; if (realBirth(A.birth) && A.birth !== X.birth) P.fr.birth = A.birth;   // what he writes here; the account's own is read as it is. His age shuts the doors under 18 (js/closed.js)
    if (doc()) APP.store.set('B4', 'foodPrefs', { ...APP.store.get('foodPrefs'), again: true });   // the food questions we did not ask are asked if his plan ever opens (profile.js foodHold)
    if (!no() && (B.alg || B.anote)) P.fr.anote = A.alg.includes('other') ? A.anote.trim() : ''; if (!no() && B.loose) P.fr.loose = [...A.loose];
    const b = APP.b3; if (b?.health()) { ['inj', 'inote', 'pregnant', 'sep', 'diabetes', 'dtype', 'dmed', 'kidney', 'cycle', 'cdate'].forEach(k => { if (k in B) P.fr[k] = A[k]; });
      const v = k => (wrong(k) ? null : kgOfA(k)), r1 = x => Math.round(x * 10) / 10, M = Object.fromEntries(['waist', 'arm', 'thigh', 'hip'].filter(k => v(k)).map(k => [k, r1(v(k))]));
      if (v('weight')) b.weigh(r1(v('weight'))); if (Object.keys(M).length) b.onDay('measures', { date: b.today(), ...M });
      if (v('height') || v('target')) b.stats(o => { if (v('height')) o.height = r1(v('height')); if (v('target')) { o.target = r1(v('target')); if (v('weight')) o.from = r1(v('weight')); } }); }
    save();
  }

  const trySkip = off => { document.getElementById('c-skip').hidden = off; };
  return {
    open(hooks) { X = hooks; A = { ...fresh(), ...hooks.draft }; at = Math.max(0, seq().indexOf(hooks.step)); moved = performance.now(); fx = {}; fixing = false; el.classList.add('on'); paint(false); trySkip(false); el.setAttribute('aria-hidden', 'false'); },
    skip() {   // the trial strip's «تخطّي الأسئلة», never the member's: only what he answered goes on
      if (!el.classList.contains('on')) return; X.feel('tap'); if (!X.skip) return X.done(null); const f = fresh(); kept(X.skip(Object.fromEntries(Object.entries(A).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(f[k]))))); },
    close() { trySkip(true); clearTimeout(making); if (!el.classList.contains('on')) return; el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); },
    state: () => (el.classList.contains('on') ? { step: step(), at, answers: A } : null)
  };
})();
