/* ============================================================
   BigBlind — Full Hand Audit (DEV / QA)
   ดึง potEngine + prepareSpot จริงจาก app.js แล้ว "เล่นผ่าน" ทุก spot
   ทั้ง MTT (spots.js) และ Cash (spots_cash.js) ตรวจ:
   1. ไพ่ชนกัน (board/hero/reveal ต้องไม่ซ้ำ)
   2. stack ติดลบ — committed เกิน stack ของผู้เล่น (= bug ที่ UI โชว์)
   3. ผู้เล่นใน action ไม่มีใน stacks (โชว์ stack ไม่ได้)
   4. shove sanity — คนที่ shove ต้อง all-in (committed ≈ stack)
   5. ลำดับ action ตามตำแหน่ง (preflop: …→SB→BB last / postflop: SB→…→BTN last)
   6. chain ต่อเนื่อง: board ขยาย, stacks เท่าเดิม, hero เท่าเดิม, best ของ step ก่อน ≠ fold
   7. best/ok index, why/deep, reveal ครบ
   8. ตัวเลือกถูกกติกา: ไม่มี label ที่ทำไม่ได้ + ทุกขนาด "จ่ายไหว" (≤ ชิปที่เหลือ) + raise ต้องมากกว่าเบทเดิม
   9. เฉลย showdown: field `result` ('win'/'lose'/'chop') ต้องตรงกับผลจริงที่คำนวณจากไพ่
  10. โครงสร้าง chain-only (cash): ทุกมือต้องเล่นตั้งแต่ต้นจนจบ — จุดเริ่มต้องมี nextSpotId,
      step กลางต้อง hidden + มีพ่อแม่พอดี 1 ตัว, step สุดท้ายต้องมี reveal (เห็นผลจบมือ)
   วิธีใช้: node audit.js            (ตรวจทั้งสองคลัง)
           node audit.js cash       (ตรวจเฉพาะ cash)
   ============================================================ */
const fs=require('fs'), path=require('path');
const { compare } = require('./showdown_check.js');

const appSrc=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const m=appSrc.match(/\/\/ ===POT-ENGINE-START===[\s\S]*?\/\/ ===POT-ENGINE-END===/);
eval(m[0].replace('function potEngine','globalThis.potEngine = function'));
const dm=appSrc.match(/\/\/ ===DISTRACTOR-START===[\s\S]*?\/\/ ===DISTRACTOR-END===/);
eval(dm[0].replace('function prepareSpot','globalThis.prepareSpot = function'));

function loadSet(file, decl){
  let src=fs.readFileSync(path.join(__dirname,file),'utf8').replace(decl,'ALL');
  let ALL; eval(src); return ALL;
}

// ลำดับ act: preflop = UTG…BTN,SB,BB (BB สุดท้าย) | postflop = SB,BB,UTG…BTN (BTN สุดท้าย)
const SEAT_PRE ={UTG:0,UTG1:1,MP:2,LJ:3,HJ:4,CO:5,BTN:6,SB:7,BB:8};
const SEAT_POST={SB:0,BB:1,UTG:2,UTG1:3,MP:4,LJ:5,HJ:6,CO:7,BTN:8};
const FRAC={'⅓':1/3,'½':0.5,'⅔':2/3,'¾':0.75,'pot':1};
const OPENS=new Set(['bet','cbet','donk','raise','3bet','4bet','shove','squeeze']);
const POSTFLOP_ONLY=new Set(['Bet','C-bet','Lead','Donk','Donk Bet','Check']);
const RAISE_LABELS=new Set(['Raise','3-Bet','4-Bet','5-Bet','Check-Raise','Squeeze','Raise/Jam','Min-raise']);

function norm(c){ return c[0].toUpperCase()+c[1].toLowerCase(); }
function cardsOf(s){ return [...(s.board||[]), ...(s.hero||[]), ...((s.reveal&&s.reveal.cards)||[])]; }

// ราคาที่ต้องจ่ายจริงของตัวเลือกหนึ่ง (bb) — ใช้ตรวจว่า "จ่ายไหว" ไหม
// sub รูปแบบ '9bb' / '~6bb' = ยอด to (raise) หรือยอดจ่าย (call) · '¾ pot' = สัดส่วนของ pot
function optCost(o, spot, eng){
  const sub=(o.sub||'').trim();
  if(o.k==='fold' || o.k==='check') return 0;
  if(o.k==='shove') return eng.heroLeft;
  const fr=Object.keys(FRAC).find(f=>sub.startsWith(f));
  if(fr) return +(spot.pot*FRAC[fr]).toFixed(2);
  const n=parseFloat(sub.replace(/[^0-9.]/g,''));
  if(isNaN(n)) return o.k==='call' ? (spot.toCall||0) : NaN;
  if(o.k==='call') return Math.min(n, spot.toCall||n);
  return +(n - eng.heroCommit).toFixed(2);     // raise/bet = ยอด "to" ลบที่ลงไปแล้วใน street นี้
}

function auditSet(label, SPOTS, opt){
  const chainOnly = !!(opt&&opt.chainOnly);
  const byId={}; SPOTS.forEach(s=>byId[s.id]=s);
  const issues=[];
  const add=(id,sev,msg)=>issues.push({id,sev,msg});

  for(const s of SPOTS){
    // --- 1. card collisions ---
    const seen={};
    for(const c of cardsOf(s)){ const k=norm(c); if(seen[k]) add(s.id,'ERR',`ไพ่ซ้ำ ${k}`); seen[k]=true; }
    if(s.board) s.board.forEach(c=>{ if(!/^[2-9TJQKA][shdc]$/.test(norm(c))) add(s.id,'ERR',`board card แปลก: ${c}`); });
    if(s.hero){ if(s.hero.length!==2) add(s.id,'ERR',`hero ไม่ใช่ 2 ใบ`); s.hero.forEach(c=>{ if(!/^[2-9TJQKA][shdc]$/.test(norm(c))) add(s.id,'ERR',`hero card แปลก: ${c}`); }); }

    // --- 2/3/4. stacks & action replay ---
    const heroPos=(s.heroLine||'').split('•')[0].trim();
    const eng=potEngine(s);
    const stackMap={}; (s.stacks||[]).forEach(([p,bb])=>stackMap[p]=bb);
    (s.streets||[]).forEach((st,si)=>{
      (st.acts||[]).forEach((a,ai)=>{
        const p=a.pos==='YOU'?heroPos:a.pos;
        const grouped=/[\s…]/.test(p.trim());
        const committed=eng.rowsPerStreet[si][ai];
        if(grouped) return;
        if(stackMap[p]==null){ if(s.stacks && a.a!=='fold') add(s.id,'WARN',`${p} อยู่ใน action (${a.a}) แต่ไม่มีใน stacks`); return; }
        const remain=stackMap[p]-committed;
        if(remain < -0.05) add(s.id,'ERR',`${p} stack ติดลบ: ${stackMap[p]}bb แต่ลงไป ${committed.toFixed(1)}bb (เหลือ ${remain.toFixed(1)})`);
        // shove ถูกต้องถ้า: ตัวเอง all-in (committed≈stack) หรือ คุม hero (committed≈stack ของ hero = ดัน hero all-in)
        if(a.a==='shove'){
          const heroStk=stackMap[heroPos]!=null?stackMap[heroPos]:parseFloat((s.heroLine||'').replace(/[^0-9.]/g,''));
          const selfAllIn=Math.abs(remain)<=1.0, coversHero=heroStk&&Math.abs(committed-heroStk)<=1.0;
          if(!selfAllIn && !coversHero) add(s.id,'WARN',`${p} shove ไม่สมเหตุผล: ลง ${committed.toFixed(1)}bb (stack ${stackMap[p]}, hero ${heroStk}) — ไม่ all-in และไม่คุม hero`);
        }
      });
    });

    // --- 5. action order per street ---
    (s.streets||[]).forEach((st)=>{
      const SEAT = st.name==='Preflop' ? SEAT_PRE : SEAT_POST;
      const order=[];
      (st.acts||[]).forEach(a=>{
        const p=a.pos==='YOU'?heroPos:a.pos;
        const first=p.trim().split(/[\s…]/)[0];
        if(SEAT[first]!=null) order.push({seat:SEAT[first],act:a.a,pos:first});
      });
      let prev=-1, wrapped=false;
      for(const o of order){
        if(!wrapped){
          if(o.seat < prev) add(s.id,'WARN',`ลำดับ action ${st.name}: ${o.pos}(seat ${o.seat}) มาหลัง seat ${prev}`);
          prev=o.seat;
          if(OPENS.has(o.act)) wrapped=true;
        }
      }
    });

    // --- 7. best/ok/why/deep/reveal ---
    if(!s.opts||!s.opts.length) add(s.id,'ERR','ไม่มี opts');
    else { if(s.best==null||s.best<0||s.best>=s.opts.length) add(s.id,'ERR',`best index ผิด: ${s.best}`); (s.ok||[]).forEach(i=>{ if(i<0||i>=s.opts.length) add(s.id,'ERR',`ok index ผิด: ${i}`); }); }
    if(!s.why) add(s.id,'WARN','ไม่มี why');
    if(!s.deep) add(s.id,'WARN','ไม่มี deep');
    if(s.reveal && (!s.reveal.cards||s.reveal.cards.length!==2)) add(s.id,'ERR','reveal.cards ไม่ใช่ 2 ใบ');

    // --- 8b. ทุกตัวเลือกที่เขียนเอง ต้อง "จ่ายไหว" + raise ต้องมากกว่าเบทที่เจอ ---
    if(eng.ok && s.opts){
      const curBet=+(eng.heroCommit+(s.toCall||0)).toFixed(2);
      s.opts.forEach(o=>{
        const cost=optCost(o,s,eng);
        if(!isNaN(cost) && cost > eng.heroLeft+0.05)
          add(s.id,'ERR',`ตัวเลือก "${o.label}${o.sub?' '+o.sub:''}" ราคา ${cost}bb แต่เหลือแค่ ${eng.heroLeft}bb`);
        if(s.toCall && RAISE_LABELS.has(o.label)){
          const to=parseFloat((o.sub||'').replace(/[^0-9.]/g,''));
          if(!isNaN(to)){
            if(to <= curBet+0.01) add(s.id,'ERR',`"${o.label} ${o.sub}" ไม่ใช่การ raise (เบทปัจจุบัน ${curBet}bb)`);
            else if(to < 2*curBet-eng.heroCommit-0.01) add(s.id,'WARN',`"${o.label} ${o.sub}" ต่ำกว่า min-raise (~${(2*curBet-eng.heroCommit).toFixed(1)}bb)`);
          }
        }
      });
    }

    // --- 9. เฉลย showdown ต้องตรงกับไพ่จริง ---
    if(s.result){
      if(!s.reveal || !s.reveal.cards) add(s.id,'ERR','มี result แต่ไม่มี reveal.cards');
      else if((s.board||[]).length!==5) add(s.id,'ERR','result ต้องใช้กับ board ครบ 5 ใบเท่านั้น');
      else {
        const r=compare(s.board, s.hero, s.reveal.cards);
        if(r.result!==s.result) add(s.id,'ERR',`result "${s.result}" ผิด — จริงคือ "${r.result}" (hero ${r.hero} vs ${r.villain})`);
      }
    } else if(chainOnly && !s.nextSpotId && (s.board||[]).length===5 && s.reveal){
      add(s.id,'WARN','step สุดท้ายมี reveal แต่ไม่ได้ประกาศ result (ตรวจเฉลย showdown อัตโนมัติไม่ได้)');
    }
  }

  // --- 8. ตัวเลือกลวง (prepareSpot) ต้องถูกกติกาตามสถานการณ์ ---
  for(const s of SPOTS){
    const ps=prepareSpot(s);
    const eng=potEngine(s);
    const labels=ps.opts.map(o=>o.label);
    const post=!!(s.board&&s.board.length);
    const seen={}; ps.opts.forEach(o=>{ const k=o.label+'|'+(o.sub||''); if(seen[k]) add(s.id,'ERR',`ตัวเลือกซ้ำ: "${o.label}${o.sub?' '+o.sub:''}"`); seen[k]=true; });
    if(!post) labels.forEach(l=>{ if(POSTFLOP_ONLY.has(l)) add(s.id,'ERR',`preflop มีตัวเลือก "${l}" (ต้องเป็น Raise/Limp/All-in/Fold)`); });
    if(post && !s.toCall){
      labels.forEach(l=>{ if(l==='Fold') add(s.id,'ERR',`postflop ไม่มีเบท แต่มีตัวเลือก Fold`); });
      labels.forEach(l=>{ if(['Raise','3-Bet','4-Bet'].includes(l)) add(s.id,'WARN',`postflop first-to-act มีตัวเลือก "${l}" (ควรเป็น Bet)`); });
    }
    if(eng.ok) ps.opts.forEach(o=>{
      const cost=optCost(o,s,eng);
      if(!isNaN(cost) && cost > eng.heroLeft+0.05)
        add(s.id,'ERR',`ตัวเลือกลวง "${o.label}${o.sub?' '+o.sub:''}" ราคา ${cost}bb แต่เหลือแค่ ${eng.heroLeft}bb`);
    });
    if(ps.opts[ps.best]?.label !== s.opts[s.best]?.label) add(s.id,'ERR',`best เพี้ยนหลัง prepareSpot`);
    if(ps.opts.length<3) add(s.id,'WARN',`จำนวนตัวเลือก = ${ps.opts.length}`);
  }

  // --- 6. chain continuity ---
  const parents={};
  SPOTS.filter(s=>s.nextSpotId).forEach(s=>{
    const nx=byId[s.nextSpotId];
    if(!nx){ add(s.id,'ERR',`nextSpotId ชี้ไป ${s.nextSpotId} ที่ไม่มี`); return; }
    (parents[nx.id]=parents[nx.id]||[]).push(s.id);
    if((s.hero||[]).join()!==(nx.hero||[]).join()) add(nx.id,'ERR',`hero เปลี่ยนจาก step ก่อน (${s.hero} → ${nx.hero})`);
    if(JSON.stringify(s.stacks)!==JSON.stringify(nx.stacks)) add(nx.id,'WARN',`stacks ต่างจาก step ก่อน (${s.id})`);
    const b0=(s.board||[]).map(norm), b1=(nx.board||[]).map(norm);
    if(b1.length < b0.length) add(nx.id,'ERR',`board หดจาก step ก่อน`);
    for(let i=0;i<b0.length;i++) if(b0[i]!==b1[i]) add(nx.id,'ERR',`board card #${i+1} เปลี่ยน: ${b0[i]}→${b1[i]}`);
    if(s.opts[s.best].k==='fold') add(s.id,'WARN',`step มี nextSpotId แต่ best = fold (จะไม่มีวันไปต่อ)`);
    if(!nx.hidden) add(nx.id,'ERR',`step กลางมือต้อง hidden:true (ไม่งั้นโผล่เป็นจุดเริ่มมือได้)`);
  });

  // --- 10. โครงสร้าง "มือเต็ม" (cash): เริ่มต้น → จบมือ ---
  if(chainOnly){
    for(const s of SPOTS){
      if(s.hidden){
        const par=parents[s.id]||[];
        if(par.length===0) add(s.id,'ERR','step hidden แต่ไม่มี step ไหนชี้มา (เข้าไม่ถึง)');
        if(par.length>1) add(s.id,'ERR',`มี ${par.length} step ชี้มา (${par.join(', ')}) — chain ต้องเป็นเส้นเดียว`);
      } else if(!s.nextSpotId){
        add(s.id,'ERR','จุดเริ่มมือแต่ไม่มี nextSpotId — ไม่ใช่มือที่เล่นจนจบ');
      }
      if(!s.nextSpotId && !s.reveal) add(s.id,'ERR','step สุดท้ายของมือต้องมี reveal (เปิดไพ่/สรุปผลจบมือ)');
      if(!s.step) add(s.id,'WARN','ไม่มี field step (เช่น "2/4")');
    }
  }

  const errs=issues.filter(i=>i.sev==='ERR'), warns=issues.filter(i=>i.sev==='WARN');
  console.log(`\n########## ${label} — ตรวจ ${SPOTS.length} spots → ERROR ${errs.length}, WARNING ${warns.length}`);
  if(errs.length){ console.log('=== ERRORS (ต้องแก้) ==='); errs.forEach(i=>console.log(`  ✗ [${i.id}] ${i.msg}`)); }
  if(warns.length){ console.log('=== WARNINGS (ตรวจดู) ==='); warns.forEach(i=>console.log(`  ⚠ [${i.id}] ${i.msg}`)); }
  if(!errs.length && !warns.length) console.log('✓ ไม่พบปัญหา');
  return errs.length;
}

const only=(process.argv[2]||'').toLowerCase();
let bad=0;
if(only!=='cash') bad += auditSet('MTT (spots.js)', loadSet('spots.js','const SPOTS'));
if(only!=='mtt')  bad += auditSet('CASH (spots_cash.js)', loadSet('spots_cash.js','const CASH_SPOTS'), {chainOnly:true});
process.exit(bad?1:0);
