# BigBlind — Poker Trainer 🃏

เทรนเนอร์ฝึกตัดสินใจโป๊กเกอร์ (ภาษาไทย) — mobile-first, ไม่มี build step

เปิดเล่น: เปิด `index.html` ตรงๆ หรือ `python3 -m http.server`

## สองโหมด

| โหมด | คลัง | มือต่อเนื่องหลาย street |
|---|---|---|
| 🏆 **MTT** (`spots.js`) | 64 มือ / 124 จุดตัดสินใจ | 28 มือ (44%) |
| 💵 **Cash** (`spots_cash.js`) 6-max 100bb | 28 มือ / 72 จุดตัดสินใจ | 21 มือ (75%) |

- **มือต่อเนื่อง** = เล่นตั้งแต่ preflop ไล่ไป flop → turn → river จนถึง showdown หรือจนกว่าจะ fold
  ตอบไม่ใช่ fold → ไปต่อ street ถัดไปของมือเดิม (board ขยาย, pot โต, stack ลด) · ตอบ fold → จบมือทันที
- **จบมือแล้วเห็นไพ่คู่ต่อสู้** (`reveal`) พร้อมสรุปว่ากำไร/ขาดทุนเท่าไร
- ครอบคลุม ICM (bubble / final table / heads-up), value/protection, bluff, bluff-catch, thin value, pot control, SPR, blocker

## แถบสถิติ

- **Streak / Acc** — สถิติระดับ "ข้อ" (ทุก step)
- **Hands** — จำนวน**มือ**ที่เล่นจนจบ (fold หรือถึง showdown) แยกนับตามโหมด
- **แถบคลัง** ใต้ปุ่มโหมด — `คลัง N มือ · เล่นจบ N มือ · ครบ N/N` + แถบความคืบหน้า + จำนวนข้อที่ตอบ
- ป้ายเขียว **"มือนี้ x/y"** ข้างคำถาม บอกว่าอยู่ step ไหนของมือ
- เก็บลง `localStorage` — ปิดแอปแล้วกลับมาต่อได้ (ทั้งสถิติและมือที่ค้างอยู่)

## เครื่องมือ QA (ไม่ได้โหลดในแอป — รันด้วย node)

รันทั้งหมดหลังแก้ data ทุกครั้ง — ตรวจทั้ง `spots.js` และ `spots_cash.js`

```bash
node audit.js            # ไพ่ชนกัน, stack ติดลบ, ลำดับ action, ตัวเลือกลวงถูกกติกา, chain ต่อเนื่อง
node pot_check.js        # pot/toCall ที่เขียนไว้ ตรงกับที่คำนวณจาก action จริงไหม
node showdown_check.js          # brute-force ทุก river spot (990 combos) — มือไหนชนะ/เสมอ/แพ้ hero
node showdown_check.js reveal   # ไพ่ที่เปิดตอนจบมือ ชนะหรือแพ้ hero จริงตามที่เฉลยบอกไหม
node showdown_check.js cg_      # กรองเฉพาะ id ที่ขึ้นต้นด้วย cg_ (cash)
node showdown_check.js 6s 6d Kc Kh 2s / Ac Kd   # ตรวจมือเดี่ยว (board / hero)
```

`audit.js` และ `pot_check.js` ดึง `potEngine` / `prepareSpot` ตัวจริงจาก `app.js`
(ระหว่าง marker `POT-ENGINE-START/END` และ `DISTRACTOR-START/END`) — แก้ engine แล้วต้องรันซ้ำ

## โครงสร้าง spot

```js
{
  id:'cg_pf1', cat:'preflop',
  step:'1/4',                 // (ออปชั่น) อยู่ step ไหนของมือ — โชว์เป็นป้ายข้างคำถาม
  hidden:true,                // (ออปชั่น) step กลาง/ท้ายมือ — ห้ามโผล่เป็นจุดเริ่มสุ่ม
  nextSpotId:'cg_fl1',        // (ออปชั่น) step ถัดไปของมือเดิม (ตอบไม่ใช่ fold → ไปต่อ)
  pot:1.5, toCall:0,          // ต้องตรงกับที่ potEngine คำนวณได้จาก streets
  hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],   // stack "ตั้งต้น" ของมือ (คงที่ทุก step — engine หักเงินที่ลงไปให้เอง)
  board:[...], streets:[...], q:'...',
  opts:[...], best:1, ok:[2], // prepareSpot เติมตัวเลือกลวงให้ครบ 4 แล้วสลับที่ (seed จาก id)
  reveal:{pos:'BB', cards:['Kd','Td'], note:'...'},   // (ออปชั่น) เปิดไพ่ตอนจบมือ
  why:`...`, deep:`...`
}
```
