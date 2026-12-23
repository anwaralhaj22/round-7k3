// The round's numbers (ROUND.md, «ثلاث أيام ينلعبون ورا بعض»), worked out with 4-economy/sim/model.js (xpFor, rankFor, RULES).
// check.mjs runs them again against that file: `node 9-build/check.mjs` exits 1 on any mismatch.
// Member: plan of 4 days (Sun, Tue, Thu, Sat), rank 12, the month's monster «محروق» at 1,000: Odai's fixed health for everyone (his answer 2.3,
// 18 Dec, briefs/82), not sized on the plan. Before it the round ran on ours, 480 (60 x half of 16 planned sessions).
// wd = weekday, Sunday 0 (the app's week, stats.ts:33). lit = days already done this week before the session.
(typeof window !== 'undefined' ? window : globalThis).ROUND = {
  max: 1000, pots: 6,   // briefs/82: the six pots Anwar approved, each now 1,000 / 6 (166 and two thirds; no pot shows its number, so all six stay alike)
  // briefs/82, before day 1, on Odai's live rules (4-economy/ODAI-ANSWERS-FOLD.md «عدي الحي»): the month began on Tuesday the 1st and he did every
  // day of his plan since: Tue 1, Thu 3, Sat 5, Sun 6, Tue 8, Thu 10, Sat 12, Sun 13, 8 workouts (480). The week Sun 6 to Sat 12 was all four, a full
  // week (150, it lands as the week closes); the first week was not, its Sunday was the 29th of last month and he missed it. On the 10th a record
  // (80). 480 + 150 + 80 = 710: 290 left on day 1, his 9th workout; day 2 his 10th, the Sunday between his 11th, day 3 his 12th, and it falls
  before: 8, beforeHits: [['session', 60, 8], ['week', 150, 1], ['record', 80, 1]],
  // briefs/100 (Odai Q44, Q52 «the missions stay as they are»): the live app's four, each week, no picking (1pc-app-ui Missions.tsx). What each is
  // worth is what the doing already paid (the full week's 150, a mobility session's 40, a record's 75), so a mission adds nothing on top; the
  // weak lift's has no points of its own there («ترفع رتبتك»)
  missions: { week: 150, flex: 40, record: 75, weak: 0 },
  weak: 'mobility',   // 23 Dec (Odai's 03-numbers.md 2): the month's weak spot, one kind of training that hits double all month. A sample: the server picks it
  missionNames: { week: ['خلّص كل تمارين أسبوعك', 'خلّصي كل تمارين أسبوعك'], flex: ['سوّي جلسة مرونة', 'سوّي جلسة مرونة'], record: ['اكسر رقم من أرقامك', 'اكسري رقم من أرقامك'],
    weak: ['قوّي أصعب شي عليك', 'قوّي أصعب شي عليكي'] },   // which one: his own numbers say (pages/rank.js weakest), as «أرقامك» does
  comeback: { gap: 7, perMonth: 1, xp: 0, mult: 1 },   // briefs/50 (model.js comebackGap, comebackPerMonth, xpComeback, comebackMult): after 7+ days away, a mark on a normal hit, no points, once a month
  ranks: { 1: 0, 2: 78, 3: 174, 12: 1848, 13: 2124, 14: 2418, 15: 2730 },   // 1 to 3: a new member's rank before it is placed (model.js provisionalCap 3)
  // briefs/34, the first run: a new member's first week. «بُكرة» takes one hit a session (hitSession) and falls at his days less one, one at
  // least (model.js firstWeekSlack, gap 11), paying 150 (xpFirstWeekKill); a session pays 100 (xpSession). Today is the round's Tuesday the
  // 15th. plate: the dinner the food screens show for each diet, a dish of js/food.js by its key and one its own DIET allows, an example: the round has no
  // meal generator (the app asks the server for day 1 of the plan these answers make)
  first: { today: 2, hit: 60, slack: 1, kill: 150, session: 100, moves: [['702119', 'سكوات وزن الجسم'], ['702146', 'تمرين ضغط']],
    plate: { all: 'chicken', high_protein: 'kabsa', low_carb: 'chickenN', keto: 'chickenK', mediterranean: 'fish', intermittent_fasting: 'kabsa', paleo: 'fish',
      vegetarian: 'ful', pescatarian: 'fish', vegan: 'turmus' } },
  // briefs/83, Odai 2.2 (model.js RULES.endedFree): his subscription ended and one workout a week stays his: the round's own hit (hitSession)
  // and a session's points (xpSession), a day in his week. The rest of his plan days are locked, never missed. The round plays it on day 1's
  // Tuesday, his monster as day 1 has it; «جدّد» goes back to the day his monster is at (day 1 before it, day 2 after)
  free: { hit: 60, xp: 100 },
  // briefs/86, the tools under «ابدأ» (3-app-map/sheets/D-tools.md). Points as Odai's live app pays them (23 Dec, 03-rules-and-numbers.md): a learn or mobility session 40
  // (06-sessions-*-rank-*, model.js lightXp), the posture session as mobility (his 2.8), training done elsewhere 60 up to 2 a week (his 2.7,
  // model.js outsideXp, outsidePerWeek), his own workout none, but a day of his week, a passed test 200 (300 when
  // it is a line of his rank), a passed level 150, a learned move 300. One hit a day (ours, 4-economy/ODAI-ANSWERS-FOLD.md row 2.3): on a day of his program only the program hits, so in the round
  // (every day a program day) a tool is points only, and a passed test shows the big strike's look with nothing off (testHit is what it would be).
  // On a rest day a learn or posture session hits 20 (his 2.3, 2.8; 20 is his mobility's, 4-economy/01-TODAY.md 48), the second points only;
  // there his mobility is the rest monster as it was (rest above, Q37 open). The moves are the round's clips standing in (moves/), till his come
  tools: { pay: { own: 0, light: 40, breath: 20, test: 200, testLine: 300, form: 20, outside: 60, level: 150, learned: 300 }, host: 20, hostMax: 10, mates3: 100, outsidePerWeek: 2, restHit: 20, testHit: 150, hit: { fw: 60, mob: 20, learn: 20, pos: 20, breath: 10, ev: 50 },   // model.js hitFlex, breathHit, eventHit; testHit: the program's test alone
    own: { rounds: 3, moves: [['702119', 'سكوات وزن الجسم', 12], ['702126', 'لنجز وزن الجسم', 10, 0, true], ['702182', 'ديدليفت بالدمبل', 10, 20]] },
    learn: { move: ['702147', 'تمرين ضغط بايك'], level: 2, of: 4, done: 2, need: 3, target: 8,
      moves: [['702146', 'تمرين ضغط'], ['702147', 'تمرين ضغط بايك'], ['705707', 'بريس أكتاف جالس بالدمبل']] },
    mobility: [[['702119', '702126', '702118', '702200'], 8], [['702182', '702175', '702126', '702119'], 10], [['702146', '702147', '705707', '702118'], 8]],   // [moves, minutes]: no session names, none in Odai's words yet
    posture: { day: 'القوام: الرقبة والأكتاف', score: 88, word: 'تمام', first: 'الراس لقدّام', areas: [['الراس لقدّام', 'يحتاج شغل'], ['كتف أعلى من كتف', 'انتباه']],
      sides: ['قدّام', 'ورا', 'الجنب اليسار', 'الجنب اليمين'], moves: ['702147', '702146', '702126', '702119'] },
    names: { 702118: 'قفز الفتح', 702119: 'سكوات وزن الجسم', 702126: 'لنجز وزن الجسم', 702146: 'تمرين ضغط', 702147: 'تمرين ضغط بايك', 702175: 'سكوات سومو بالدمبل',
      702182: 'ديدليفت بالدمبل', 702200: 'سكوات قفز', 705707: 'بريس أكتاف جالس بالدمبل' },   // Odai's names (00-inbox-odai/2026-12-07-move-stills/moves.csv)
    outside: { kinds: ['جري أو مشي', 'جيم', 'سباحة', 'دراجة', 'بادل أو رياضة', 'يوقا أو بيلاتس', 'كلاس', 'شي ثاني'], mins: [20, 30, 45, 60, 90] } },
  // briefs/87 T12 (3-app-map/sheets/E-hard-week.md), ours till Odai's server sends them: his weeks in a row before the round. Weeks 1 to 8 kept
  // (a shield each 4, two the most: dw-words wr_shield_rule), week 9 (Sun 29 to Sat 5) short by the Sunday he missed (above) and a shield took
  // it by itself, week 10 (6 to 12) his full week. Week 11 is days 1 and 2 (13 to 19): Saturday the 19th is not in the round (day 3's 30 needs
  // it), so it ends 3 of 4 and his last shield takes it; week 12 is day 3's. A shield or a counted week holds the row and adds nothing (the live
  // page: 4 kept, then «بالدرع», count 4); a busy week of both its shorter sessions adds one (03-weeksrow-busy-home: 4 became 5)
  weeks: { row: ['kept', 'kept', 'kept', 'kept', 'kept', 'kept', 'kept', 'kept', 'shield', 'kept'], shields: 1, per: 4, max: 2, busy: 2 },
  // T28 and B06: the shorter session and the lighter version, «بجولة أقل». Ours: the round's 32 minutes as 4 rounds of its moves (the live busy
  // card: 3 rounds, 03-weeksrow-busy-home), so one fewer is 24 and the player's 15 seconds are three quarters. Each still hits in full (Odai 2.4)
  short: { of: 4, mins: 24 },
  // briefs/42 a: the rest-day monster (4-economy/ECONOMY.md 10, model.js restXp, restPerWeek, restHits): 4 light moves knock it down, 60 twice a
  // week, no hit on the month's monster. «خلصت اليوم» (GAPS.md 14) closes the day: no points, no hit, not in the week
  rest: { moves: 4, xp: 60, perWeek: 2, month: 0, done: { xp: 0, hit: 0, week: 0 },
    list: [['702119', 'سكوات وزن الجسم'], ['702126', 'لنجز وزن الجسم'], ['702118', 'قفز الفتح'], ['702146', 'تمرين ضغط']] },   // shortcut: the round's own clips, till the app's light moves come
  restPay(takenThisWeek) { return takenThisWeek >= this.rest.perWeek ? 0 : this.rest.xp; },
  // briefs/42 b: each day's second move carries weights (Odai's stills and names, 00-inbox-odai/2026-12-07-move-stills): his last time (kg x reps)
  // and his best. A log against them (Logger.tsx): better than last +15, capped at 4 a workout; past his best a record, +75 and a hit of its
  // own of 80 (model.js xpBeat, beatCap, xpRecord, hitRecord); past his best x over, the app's cheat_jump: nothing gold till another workout repeats
  // it (GAPS.md 15). over: 1.25 (Odai Q45, 1.3 before)
  log: { beat: 15, cap: 4, record: 75, records: 2, dayCap: 150, hit: 60, hitRecord: 80, over: 1.25, step: 2.5 },   // 23 Dec: two records a day, each its own 80; records and beats pay 150 a day together, records first
  grade(w, kg, reps, pending) {   // one weighted move: 'same' | 'beat' | 'record' | 'jump' | 'repeat' (the jump waiting from his last workout, again)
    if (pending && kg >= pending) return 'repeat';
    if (kg > w.best * this.log.over) return 'jump';
    if (kg > w.best) return 'record';
    return kg > w.kg || (kg === w.kg && reps > w.reps) ? 'beat' : 'same';
  },
  logPay(kinds, day = { rec: 0, xp: 0 }) {   // a workout's moves -> its lines and hits, a jump nothing. day: what an earlier workout of the same day already took of the two records and the 150
    const L = this.log, n = f => kinds.filter(f).length, rec = Math.max(0, Math.min(L.records - day.rec, n(k => k === 'record' || k === 'repeat'), Math.floor((L.dayCap - day.xp) / L.record)));
    const beats = Math.max(0, Math.min(L.cap, n(k => k === 'beat'), Math.floor((L.dayCap - day.xp - rec * L.record) / L.beat)));
    return { lines: [['session', 100], ...(beats ? [['beat', L.beat, beats]] : []), ...(rec ? [['record', L.record, ...(rec > 1 ? [rec] : [])]] : [])],
      hits: [L.hit, ...Array(rec).fill(L.hitRecord)], record: rec, jump: kinds.includes('jump') };
  },
  dayKinds(lines) {   // what each day logged as days.js always had it (day 1 two better, day 2 one better and a record, day 3 the same)
    const b = lines.find(l => l[0] === 'beat'), n = b ? b[2] ?? 1 : 0;
    return [n ? 'beat' : 'same', lines.some(l => l[0] === 'record') ? 'record' : n > 1 ? 'beat' : 'same'];
  },
  logPreset(kind, w, pending) {   // the test button: the kg and reps one tap on «تم» saves; briefs/56: on his + and − steps from his last, so he can reach it too
    const up = x => w.kg + Math.ceil((x - w.kg) / this.log.step) * this.log.step;
    return kind === 'beat' ? [w.kg, w.reps + 2] : kind === 'record' ? [up(w.best + 0.01), w.reps]
      : kind === 'jump' || kind === 'repeat' ? [pending || up(w.best * 1.6), w.reps] : [w.kg, w.reps];
  },
  title: { 12: 'challenger', 13: 'challenger', 14: 'challenger', 21: 'fighter' },
  days: [
    { n: 1, wd: 2, lit: [0], hp: [290, 230], hits: [60], grade: 'normal', xp: [1994, 2124],
      lines: [['session', 100], ['beat', 15, 2]], piece: 'cuffs',
      moves: [['702119', 'سكوات وزن الجسم'], ['702182', 'ديدليفت بالدمبل', { kg: 20, reps: 10, best: 22.5 }]] },
    { n: 2, wd: 4, lit: [0, 2], hp: [230, 90], hits: [60, 80], grade: 'record', xp: [2124, 2314],
      lines: [['session', 100], ['beat', 15, 1], ['record', 75]],
      moves: [['702126', 'لنجز وزن الجسم'], ['702175', 'سكوات سومو بالدمبل', { kg: 16, reps: 12, best: 18 }]] },
    // between day 2 and day 3, not played: Sunday, beat last time twice: 90 -> 30 health, 2,314 -> 2,444 points
    { n: 3, wd: 2, lit: [0], hp: [30, 0], hits: [60], grade: 'last', xp: [2444, 2844],
      lines: [['session', 100], ['boss', 300]], kill: true,
      moves: [['702118', 'قفز الفتح'], ['705707', 'بريس أكتاف جالس بالدمبل', { kg: 12, reps: 10, best: 14 }]] }
  ],
  // the food tab (briefs/15): Anwar's own day in the live app (live-app-2026-12-06/08, 09; 5-art/directions/food/NOTES.md), the same plan every day;
  // swap: the one other meal from the plan with a picture (food-pages), for lunch or dinner
  food: { target: 2040,
    meals: [{ slot: 'فطور', name: 'فول مدمس بالبيض', kcal: 661, protein: 40, tray: 'ful' }, { slot: 'غدا', name: 'صينية سمك بالبطاطس', kcal: 789, protein: 80, tray: 'fish' },
      { slot: 'عشا', name: 'دجاج بالليمون مع سلطة', kcal: 592, protein: 54, tray: 'chicken' }],
    swap: { name: 'كبسة دجاج', kcal: 963, protein: 89, tray: 'kabsa' },
    // briefs/31: a meal he photographs, outside his plan. An example reading (no model runs here): the day counts the middle of the range
    outside: { name: 'شاورما دجاج', low: 620, high: 740, protein: 38, tray: 'shawarma', photo: 'photo-shawarma', typed: 'صحن شاورما دجاج' } },
  // the team's fire (briefs/14): sessions this week before your workout, in this order: you, then the four teammates (Khalid, Fahad, Majed, Saud;
  // the women's team Lama, Noura, Reem, Sara); seen = what the fire was when you last opened the team (day 3: last week's, full)
  team: { mission: 20, xp: 50, weeks: 6,   // Odai 7: 20 finished program workouts together, 50 points for each who trained
    days: [{ seen: [1, 0, 0, 0, 0], before: [1, 1, 1, 1, 0] }, { seen: [2, 1, 1, 1, 0], before: [2, 5, 4, 4, 4] },
      { seen: [3, 5, 4, 4, 4], before: [1, 1, 1, 0, 0], newWeek: true }] },
  between: { hp: [90, 30], hits: [60], xp: [2314, 2444], lines: [['session', 100], ['beat', 15, 2]] },
  // his schedule (briefs/26): the plan's weekdays, the first day of his week, and the month around the round: day 1 is Tuesday the 15th,
  // day 2 the 17th, the rest day Friday the 18th, the Sunday between the 20th, day 3 the 22nd; the month ends on the 30th
  plan: [0, 2, 4, 6], start: 0, dates: [15, 17, 22], restDate: 18, month: 30,
  counts: [3, 4, 5],   // «كم يوم في الأسبوع؟»: the app takes them from the server (BlockSheet.days). briefs/82: on the fixed 1,000 no count moves the monster
  // a workout done under a third of its time pays nothing (Odai Q16: 33%, 50 before)
  rush: 33, planned: 32,
  wdOf: date => (date + 1) % 7,   // the 15th is a Tuesday (2)
  sessionsLeft(plan, from) { let n = 0; for (let d = from; d <= this.month; d++) if (plan.includes(this.wdOf(d))) n++; return n; },
  // Gap 1 (4-economy/GAPS.md), copied from 4-economy/sim/model.js planChange(): hit 60, half the plan, 75 a planned day. Only when the count
  // of days changes (other days at the same count never touch the monster). hp only goes down, never under one hit; the kill pays on the smallest plan.
  // briefs/82: kept and checked against model.js, the round no longer calls it: Odai's 1,000 is not sized on the plan (2.3)
  planChange({ hp, leftNew, now, minPlan, weekOld, weekNew }, R = { hitSession: 60, killShare: 0.5, xpBossKill: 75 }) {
    return {
      hp: Math.min(hp, R.hitSession * Math.max(1, Math.floor(R.killShare * leftNew))),   // only down, never under one hit
      killXp: R.xpBossKill * Math.min(minPlan, now),                                     // the smallest plan since the boss came
      week: Math.min(weekOld, weekNew),                                                  // this week: the smaller target
    };
  },
  // briefs/45, copied as they are from 4-economy/sim/model.js (REVIEW-G2, G3), its RULES as defaults. The month's monster falls when the hits
  // reach its health AND he has trained minSessions times this month (the first week's «بُكرة» is not asked: it falls on its own count)
  bossFalls({ dmg, H, sessions }, R = { minSessions: 0 }) { return dmg >= H && sessions >= R.minSessions; },
  // the kill pays 75 for every 120 of the health it had, at most 75 x his smallest plan since it came (ours, G01 Q32). briefs/82: the round pays
  // day 3's 300 at any count, Odai's live kill (killXpOf gives the same 300 at 1,000 on 4 days)
  killXpOf({ H, minPlan }, R = { xpBossKill: 75, killPer: 120 }) { return R.xpBossKill * (R.killPer ? Math.min(minPlan, Math.max(1, Math.round(H / R.killPer))) : minPlan); },
  // back from the coach's pause (left: his plan days left this month, today included). Checked only: its screen comes with «يرجع بعد غياب».
  // briefs/82: the round never calls it. Odai 2.6: back from a pause the monster is untouched; «رجع بعد غياب» leaves it as he left it
  afterPause({ hp, left }, R = { resumeMinLeft: 2, resumeUnderMin: 'stay', resumeFloor: 0, hitSession: 60, killShare: 0.5 }) {
    if (left < R.resumeMinLeft) return R.resumeUnderMin === 'none' ? { boss: false, hp: 0 } : { boss: true, hp };   // briefs/59: under 2 days left the boss stays as it was
    const cut = Math.min(hp, R.hitSession * Math.max(1, Math.floor(R.killShare * left)));
    return { boss: true, hp: R.resumeFloor ? Math.min(hp, Math.max(cut, R.resumeFloor)) : cut };
  },
  // a new first day: the days between are a short week, with missions on the month's first such change only. Checked only: the round's road
  // shows this week's missions and where the next week ends, never a short week between
  shortWeekHasMissions({ earlier }, R = { bridgeMissions: true, bridgeMissionsPerMonth: 1 }) { return !!R.bridgeMissions && (!R.bridgeMissionsPerMonth || earlier < R.bridgeMissionsPerMonth); }
};
