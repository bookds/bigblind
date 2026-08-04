/* ============================================================
   BigBlind — Pot Consistency Checker (DEV / QA TOOL)
   ------------------------------------------------------------
   ดึง potEngine จริงจาก app.js (ระหว่าง marker POT-ENGINE-START/END)
   แล้วไล่ตรวจทุก spot: pot ที่คำนวณจาก action ตรงกับ field `pot` ไหม
   - spot ที่ตรง (ok)   → แอปจะโชว์ pot ต่อ street ใน hand history
   - spot ที่ไม่ตรง      → แอปซ่อน street pot (กันโชว์เลขขัดกัน)
   ตรวจทั้ง spots.js (MTT) และ spots_cash.js (Cash)
   วิธีใช้:  node pot_check.js        (สรุป + รายชื่อ spot ที่ไม่ตรง)
   ============================================================ */
const fs = require('fs');
const path = require('path');

let spotsSrc = fs.readFileSync(path.join(__dirname,'spots.js'),'utf8').replace('const SPOTS','SPOTS');
let SPOTS; eval(spotsSrc);
let cashSrc = fs.readFileSync(path.join(__dirname,'spots_cash.js'),'utf8').replace('const CASH_SPOTS','CASH_SPOTS');
let CASH_SPOTS; eval(cashSrc);

const appSrc = fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const m = appSrc.match(/\/\/ ===POT-ENGINE-START===[\s\S]*?\/\/ ===POT-ENGINE-END===/);
if(!m){ console.error('ไม่พบ POT-ENGINE markers ใน app.js'); process.exit(1); }
eval(m[0].replace('function potEngine','globalThis.potEngine = function'));

// spot ที่เป็นส่วนหนึ่งของมือต่อเนื่อง (chain) ต้องตรงเป๊ะทุกตัว — pot ผิดแปลว่า data ผิด
function chainIds(list){
  const inChain = new Set();
  list.forEach(s=>{ if(s.nextSpotId){ inChain.add(s.id); inChain.add(s.nextSpotId); } });
  return inChain;
}

let exitCode = 0;
[['MTT (spots.js)', SPOTS], ['Cash (spots_cash.js)', CASH_SPOTS]].forEach(([label, list])=>{
  const inChain = chainIds(list);
  let okCount = 0; const bad = [], badCall = [], badChain = [];
  list.forEach(s => {
    const r = potEngine(s);
    if(r.ok) okCount++;
    else {
      bad.push(`${s.id}: pot field ${s.pot} ≠ คำนวณ ${r.finalPot}`);
      if(inChain.has(s.id)) badChain.push(`${s.id}: pot field ${s.pot} ≠ คำนวณ ${r.finalPot}`);
    }
    // toCall ต้องตรงกับที่ hero ค้างจ่ายจริง (เช็คเฉพาะ spot ที่ pot ตรง — เชื่อ action data ได้)
    // ยกเว้น open spot: toCall:0 = "ไม่มีเบทให้เรียก" โดยเจตนา (engine จะเห็นแค่ blind 0.5-1)
    const openSpot = (s.toCall||0)===0 && r.heroToCall<=1;
    if(r.ok && !openSpot && Math.abs((s.toCall||0) - r.heroToCall) > 0.3)
      badCall.push(`${s.id}: toCall field ${s.toCall} ≠ คำนวณ ${r.heroToCall}`);
  });
  console.log(`\n=== ${label} ===`);
  console.log(`ตรวจ ${list.length} spots → street-pot แสดงได้ ${okCount}, ซ่อน ${bad.length} · มือต่อเนื่อง ${inChain.size} steps`);
  if(bad.length){ console.log('\nspot ที่ pot ไม่ตรง action (street pot ถูกซ่อน):'); bad.forEach(b=>console.log('  - '+b)); }
  if(badCall.length){ console.log('\n⚠ spot ที่ toCall ผิด (ต้องแก้):'); badCall.forEach(b=>console.log('  ✗ '+b)); exitCode = 2; }
  if(badChain.length){ console.error('\n⚠ CHAIN HANDS ไม่ผ่าน (ต้องแก้ data):'); badChain.forEach(b=>console.error('  ✗ '+b)); exitCode = 2; }
  else console.log('✓ chain hands ผ่านทั้งหมด');
});
process.exit(exitCode);
