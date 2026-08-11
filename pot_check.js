/* ============================================================
   BigBlind — Pot Consistency Checker (DEV / QA TOOL)
   ------------------------------------------------------------
   ดึง potEngine จริงจาก app.js (ระหว่าง marker POT-ENGINE-START/END)
   แล้วไล่ตรวจทุก spot ทั้ง MTT (spots.js) และ Cash (spots_cash.js):
   pot ที่คำนวณจาก action ตรงกับ field `pot` ไหม + toCall ตรงกับที่ hero ค้างจ่ายไหม
   - spot ที่ตรง (ok)   → แอปจะโชว์ pot ต่อ street ใน hand history
   - spot ที่ไม่ตรง      → แอปซ่อน street pot (กันโชว์เลขขัดกัน)
   มือต่อเนื่อง (MTT h*, Cash ทั้งหมด) ต้องตรงทุกตัว — ไม่ตรง = data ผิด ต้องแก้
   วิธีใช้:  node pot_check.js
   ============================================================ */
const fs = require('fs');
const path = require('path');

const appSrc = fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const m = appSrc.match(/\/\/ ===POT-ENGINE-START===[\s\S]*?\/\/ ===POT-ENGINE-END===/);
if(!m){ console.error('ไม่พบ POT-ENGINE markers ใน app.js'); process.exit(1); }
eval(m[0].replace('function potEngine','globalThis.potEngine = function'));

function load(file, decl){
  let src = fs.readFileSync(path.join(__dirname,file),'utf8').replace(decl,'ALL');
  let ALL; eval(src); return ALL;
}

// strict = spot ที่ยอมให้ผิดไม่ได้ (มือต่อเนื่อง — ตัวเลขต่อ street ต้องไหลถูกทั้งมือ)
function check(label, SPOTS, strict){
  let okCount = 0; const bad = [], badCall = [];
  SPOTS.forEach(s => {
    const r = potEngine(s);
    if(r.ok) okCount++;
    else bad.push({id:s.id, msg:`${s.id}: pot field ${s.pot} ≠ คำนวณ ${r.finalPot}`});
    // toCall ต้องตรงกับที่ hero ค้างจ่ายจริง (เช็คเฉพาะ spot ที่ pot ตรง — เชื่อ action data ได้)
    // ยกเว้น open spot: toCall:0 = "ไม่มีเบทให้เรียก" โดยเจตนา (engine จะเห็นแค่ blind 0.5-1)
    const openSpot = (s.toCall||0)===0 && r.heroToCall<=1;
    if(r.ok && !openSpot && Math.abs((s.toCall||0) - r.heroToCall) > 0.3)
      badCall.push({id:s.id, msg:`${s.id}: toCall field ${s.toCall} ≠ คำนวณ ${r.heroToCall}`});
  });
  console.log(`\n########## ${label} — ตรวจ ${SPOTS.length} spots → street-pot แสดงได้ ${okCount}, ซ่อน ${bad.length}`);
  if(bad.length){ console.log('spot ที่ pot ไม่ตรง action (street pot ถูกซ่อน):'); bad.forEach(b=>console.log('  - '+b.msg)); }
  if(badCall.length){ console.log('⚠ spot ที่ toCall ผิด (ต้องแก้):'); badCall.forEach(b=>console.log('  ✗ '+b.msg)); }
  const mustFix = [...bad.filter(b=>strict(b.id)), ...badCall];
  if(!mustFix.length) console.log('✓ ผ่านทั้งหมด');
  return mustFix.length;
}

let bad = 0;
bad += check('MTT (spots.js)', load('spots.js','const SPOTS'), id=>/^h\d/.test(id));
bad += check('CASH (spots_cash.js)', load('spots_cash.js','const CASH_SPOTS'), ()=>true);
if(bad){ console.error(`\n✗ ต้องแก้ data ${bad} รายการ`); process.exit(2); }
