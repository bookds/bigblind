# BigBlind — Poker Trainer 🃏

เทรนเนอร์ฝึกตัดสินใจโป๊กเกอร์ (ภาษาไทย) — mobile-first, ไม่มี build step

**🏆 MTT** — 30 มือต่อเนื่องเล่นได้ตั้งแต่ preflop ถึง showdown/fold + spot เดี่ยวอีกชุดใหญ่
ครอบคลุม ICM (bubble / final table / heads-up), bluff, bluff-catch, thin value, cooler

**💵 Cash** — 6-max 100bb, **มือเต็มล้วน**: 8 มือ / 36 จุดตัดสินใจ เล่นตั้งแต่ action แรกจนจบมือทุกมือ
ครอบคลุม value line 3 street, 3-bet bluff ที่ต้องรู้จักหยุด, squeeze, combo draw, 4-bet pot,
bluff-catch (ทั้งมือที่ต้อง call และมือที่ต้อง fold)

เปิดเล่น: เปิด `index.html` ตรงๆ หรือ `python3 -m http.server`

## ตรวจกฎกติกา (DEV)

data ทุกมือถูกตรวจด้วยสคริปต์ก่อนใช้งาน — แก้ data แล้วต้องรันให้ผ่านทั้ง 3 ตัว

```bash
node pot_check.js        # pot/toCall ทุก step ตรงกับ action ที่เล่นจริงไหม
node audit.js            # ไพ่ซ้ำ, stack ติดลบ, ลำดับ action, ตัวเลือกถูกกติกา + จ่ายไหว,
                         # โครงสร้าง chain, และเฉลย showdown ตรงกับไพ่จริงไหม
node showdown_check.js   # brute-force 990 combos ต่อ river spot — ใครชนะใครแพ้
```

`audit.js` บังคับกติกาของคลัง cash ว่าต้องเป็น "มือเต็ม" เท่านั้น: จุดเริ่มมือต้องมี `nextSpotId`,
step กลางต้อง `hidden:true` และมีพ่อแม่พอดี 1 ตัว, step สุดท้ายต้องมี `reveal` + `result`
ซึ่งจะถูกเอาไปเทียบกับผลจริงที่คำนวณจากไพ่ (`showdown_check.compare`)
