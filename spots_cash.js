/* ============================================================
   BigBlind — Cash Game Hand Library (6-max, blinds 0.5/1, 100bb)
   ------------------------------------------------------------
   กติกาของคลังนี้: มีแต่ "มือเต็ม" — เล่นตั้งแต่ action แรกของเราจนจบมือ
   (showdown หรือจุดที่มือจบเพราะเราพับ) ไม่มี spot เดี่ยวลอยๆ อีกต่อไป
     • step แรกของมือเท่านั้นที่โผล่เป็นมือใหม่ได้   → ต้องมี nextSpotId
     • step ถัดๆ ไปต้อง hidden:true และมีพ่อแม่พอดี 1 ตัว (chain เส้นเดียว)
     • step สุดท้ายต้องมี reveal (เปิดไพ่คู่ต่อสู้) + result ('win'/'lose'/'chop')
       ซึ่ง audit.js จะเอาไพ่จริงไปคำนวณว่าใครชนะ — เฉลย showdown จึงผิดไม่ได้
   ตัวเลข pot / toCall ทุก step ไล่มาจาก action จริง (ตรวจด้วย node pot_check.js)
   ทุกตัวเลือกต้องทำได้จริงตามกติกาและ "จ่ายไหว" ด้วยชิปที่เหลือ (ตรวจด้วย node audit.js)
   ============================================================ */

const CASH_SPOTS = [

/* ============================================================
   มือ 1 — BTN A♥J♣ · steal → top pair → เก็บ value 3 street → SHOWDOWN ชนะ
   ============================================================ */
{
  id:'cgh1a', cat:'preflop', step:'1/4', nextSpotId:'cgh1b',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[{name:'Preflop', note:'6-max · blinds 0.5/1 · เริ่มมือใหม่', acts:[{pos:'UTG HJ CO', a:'fold'}]}],
  q:'A♥J♣ บน BTN — fold มาถึงเรา เหลือแค่ SB/BB. เปิดมือนี้ยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise 2.5bb</b> — BTN เป็นตำแหน่งที่ทำเงินที่สุดบนโต๊ะ: open range ~45% และ AJo อยู่ลึกเข้าไปในนั้น
  <br>เราจะได้ <span class="k">position</span> ทุก street ที่เหลือ และมีแค่ 2 คน (SB/BB) ที่ต้องผ่าน — <b>1.5bb ในหม้อเป็นของฟรีที่ต้องไล่เก็บ</b>
  <br><b>• Range ที่จะเจอ:</b> BB defend กว้าง (~35-40%) → ส่วนใหญ่จบที่ heads-up postflop กับ BB ที่ range อ่อนกว่าเรา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม 2.5bb ไม่ใช่ 3bb:</b> ใน cash 6-max ออนไลน์ size 2-2.5bb จาก BTN ทำกำไรกว่า เพราะเรา open กว้าง ยอมให้ BB call เยอะได้ (เรามี position เก็บกลับ postflop)
  <br><b>• AJo อยู่ตรงไหนใน range:</b> เป็น top ~10% — ชนะ KJ/QJ/JT/AT ที่ BB defend, เสียเปรียบแค่ AQ/AK/pairs ใหญ่
  <br><b>• ทำไมไม่ limp:</b> limp ทำให้ BB เห็น flop ฟรี ตัด fold equity ทิ้ง และ pot เล็กเกินกว่าจะใช้ position ทำเงิน
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BB/SB เป็น 3-bet machine (>13%) → ยัง open ได้แต่ต้องเตรียม fold vs 3-bet. โต๊ะ 9-max ก็ยัง open (BTN คือ BTN)`
},
{
  id:'cgh1b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cgh1c',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Jd','8c','3h'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'BB call → Flop J♦8♣3♥ rainbow. เราได้ <b>top pair kicker A</b>. BB check มาหาเรา — ทำไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ⅓ pot (~2bb)</b> — board แห้งและ <span class="k">range advantage</span> เป็นของเรา: J-8-3 มี Jx/overpair ในมือ BTN มากกว่าใน BB
  <br>ขนาดเล็กคือคำตอบเพราะ BB แทบไม่มี draw ที่ต้อง "เก็บค่าผ่านทาง" (rainbow, ไม่มี straight draw ชัด) — เราอยากให้ 8x, ต่ำๆ, และ overcard ทั้งหลาย <b>call ต่อ</b>
  <br><b>• Range BB ที่ call:</b> 8x, pocket 44-TT, gutshot (QT/T9), Kx/Qx ที่ float — เกือบทั้งหมดจ่ายเราหลาย street`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไมไม่ ¾ pot:</b> board แห้ง = equity คู่ต่อสู้ต่ำอยู่แล้ว size ใหญ่ไล่ 8x/pocket ทิ้งฟรีๆ. ⅓ ทำให้เราเบทได้ทั้ง range ด้วยความถี่สูง (~70%+) และเก็บกำไรจากมือแย่ของเขา
  <br><b>• ทำไมไม่ check back:</b> check ให้ turn ฟรี = ปล่อยให้ overcard (K/Q) มาทำให้เราจ่ายยาก และเสีย 3 street value ของ TPTK
  <br><b>• J-8-3 rainbow ดีกับเรายังไง:</b> BB ที่ 3-bet มือใหญ่ไปแล้ว range call จึงเป็นมือกลาง-อ่อน → เรามี nut advantage (AA/JJ/AJ/KJ) เขามีน้อย
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า board เป็น J♠8♠3♠ หรือ J-T-9 → size ใหญ่ขึ้น (¾) เพื่อ charge draw. ถ้าเราถือ A-high เปล่าๆ → ⅓ เหมือนกันแต่เป็น bluff ที่มี backdoor`
},
{
  id:'cgh1c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cgh1d',
  stack:'100bb',
  pot:9.5, toCall:0,
  board:['Jd','8c','3h','4d'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'2'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'Turn 4♦ (ไม่เปลี่ยนอะไร). BB check อีกครั้ง — pot 9.5bb เราเหลือ 95.5bb. เดินต่อยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ½ pot (~5bb)</b> — turn brick ไม่เปลี่ยน range ใคร แต่ range ของ BB <b>แคบลงแล้ว</b> หลัง call flop: 8x, pocket กลาง, gutshot
  <br>ตอนนี้ขยับ size ขึ้นได้ (⅓ → ½) เพราะมือที่ยัง call มีความแข็งพอจะจ่าย และเราต้องเริ่ม <span class="k">build pot</span> ให้ river เก็บได้เต็ม
  <br><b>• สำคัญ:</b> AJ ยังต้องการ 3 street value — เช็คตาที่สองคือการทิ้งเงินให้ BB ได้ realize equity ฟรี`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Sizing plan ทั้งมือ:</b> ⅓ → ½ → ⅓ เป็นแผน "geometric แบบผ่อน" ที่เหมาะกับ TPTK — เก็บ 3 street จาก 8x/pocket โดยไม่ไล่เขาออกกลางทาง
  <br><b>• มือที่เราแพ้อยู่:</b> JJ/88/33/44 (set), J8s (two pair), QT ที่ตี 4-card draw ยังตามไม่ทัน — รวมกันเป็นส่วนน้อยของ range ที่ call flop
  <br><b>• ทำไมไม่ ¾ pot:</b> ยังพอทำได้ (ok) แต่ไล่ pocket 55-77 และ gutshot ออก ทั้งที่นั่นคือแหล่ง value ของเรา
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> turn เป็น K/Q/A → เราอาจ check บ้างเพราะโดน overcard บีบ range. turn เติม flush draw → bet ⅔-¾ charge`
},
{
  id:'cgh1d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:19.5, toCall:0,
  board:['Jd','8c','3h','4d','2c'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'2'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'bet',amt:'5'},{pos:'BB',a:'call'}]},
    {name:'River', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'River 2♣ brick — BB check เป็นตาที่ 3. เรายังถือ top pair kicker A. ปิดมือยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1,
  reveal:{pos:'BB', cards:['Jh','9h'], note:'call ⅓ pot แล้วเปิด J♥9♥<br>— top pair kicker แย่กว่า'},
  result:'win',
  why:`<b>เฉลย: Bet ⅓ pot (~6.5bb) = thin value</b> — BB check 3 ครั้ง = range เขา <b>capped</b> (ถ้ามี set/two pair ป่านนี้ต้อง raise หรือ lead แล้ว)
  <br>มือที่ call เราได้: Jx kicker แย่กว่า (J9/JT/QJ), 8x, pocket 55-TT ที่ไม่เชื่อ. ⅓ คือขนาดที่ทำให้เขา <b>ต้อง</b> call ด้วยมือกลาง
  <br>Check back = ทิ้งเงินฟรี ~4-5bb ทุกครั้งที่เจอสถานการณ์นี้ — นี่คือส่วนต่างระหว่างผู้เล่นชนะกับเสมอ
  <br><br>🏁 <b>จบมือ — Showdown:</b> BB call แล้วเปิด <b>J♥9♥</b> (top pair kicker 9) — เราชนะด้วย kicker A
  <br><span class="k">มือนี้เก็บ +14.5bb</span> · open BTN → c-bet เล็ก → build turn → thin value river`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไม ⅓ ไม่ใช่ ¾:</b> ¾ ไล่ J9/J T/8x ออกหมด เหลือแต่มือที่ชนะเรา (set/two pair) → เรา "เบทใหญ่เพื่อโดนแซง". thin value ต้องใช้ size เล็กเสมอ
  <br><b>• Blocker ที่ช่วย:</b> เราถือ J เอง → combo Jx ของเขาลดลง แต่ที่เหลือคือ Jx kicker แย่ทั้งหมด (เราถือ A kicker สูงสุด)
  <br><b>• ถ้าโดน check-raise river:</b> ⅓ pot ทำให้ราคา call ถูก แต่ range check-raise ตรงนี้แคบมาก (set, J8s, 65s ที่ตี straight 2-3-4-5-6) → fold ได้สบายใจ เสียแค่ 6.5
  <br><b>• สรุปตัวเลข:</b> เริ่ม 100bb → จบ ~114.5bb. ไม่มี street ไหนที่เราเบทใหญ่เกินจำเป็น — กำไรมาจาก "เบทเล็กแต่เบททุกตา"`
},

/* ============================================================
   มือ 2 — BB A♠5♠ · 3-bet bluff → barrel 2 street → river พลาด = ยอมพับหมัด
   ============================================================ */
{
  id:'cgh2a', cat:'preflop', step:'1/4', nextSpotId:'cgh2b',
  stack:'100bb',
  pot:4, toCall:1.5,
  hero:['As','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราอยู่ BB', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'}]}],
  q:'A♠5♠ ใน BB — BTN steal 2.5bb, SB fold. เราจ่ายอีก 1.5bb ได้ pot 4bb. เอายังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'1.5bb'},{k:'raise',label:'3-Bet',sub:'11bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: 3-Bet 11bb</b> — A5s คือ <span class="k">3-bet bluff</span> อันดับต้นๆ ของเกม 6-max
  <br><b>• Ace blocker:</b> เราถือ A → combo AA/AK/AQ ของ BTN ลดลง = เขา 4-bet ได้น้อยลง, fold บ่อยขึ้น
  <br><b>• ถ้าโดน call ก็ไม่ตาย:</b> suited + wheel card = ตี nut flush, two pair, straight ได้ → มี equity จริงไปเล่นต่อ
  <br><b>• ทำไมไม่ flat:</b> flat ก็ทำกำไร (ok) แต่เราต้องเล่น OOP ทั้งมือด้วยมือ A-high ที่ realize equity ยาก การเป็นฝ่ายบุกช่วยชดเชยเสียเปรียบตำแหน่ง`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม A5s ดีกว่า A9o เป็น bluff:</b> A9o ถือ blocker เหมือนกันแต่ไม่มี suited equity และ dominate โดน A-high ทุกใบที่ call. A5s ตี straight ต่ำได้ด้วย (A-2-3-4-5)
  <br><b>• Size 11bb (~4.4x) ทำไมใหญ่:</b> 3-bet OOP ต้องใหญ่กว่า IP เพื่อ (1) ตัด pot odds ของ BTN (2) ลดจำนวนคนที่ตามมาเห็น flop (3) ทำให้ SPR ต่ำ เล่นง่ายขึ้นตอน OOP
  <br><b>• Range BTN หลังโดน 3-bet:</b> 4-bet ~QQ+/AK, call ~55-QQ, ATs+, KQs, suited connectors — เรามี fold equity ~50%+ ทันทีจาก range steal ที่กว้าง
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN fold to 3-bet < 40% (station) → เปลี่ยนไป flat ดีกว่า. BTN เป็นคน 4-bet บ่อย → A5s ยัง 3-bet ได้แต่ต้องพร้อมทิ้ง`
},
{
  id:'cgh2b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cgh2c',
  stack:'100bb',
  pot:22.5, toCall:0,
  board:['Ks','9s','4d'], hero:['As','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'YOU',a:'3bet',amt:'11'},{pos:'BTN',a:'call'}]},
    {name:'Flop', note:'ตาคุณ — OOP เล่นก่อน', acts:[]}
  ],
  q:'BTN call 3-bet → Flop K♠9♠4♦. เราได้ <b>nut flush draw</b> (A♠). pot 22.5bb — เริ่ม street ยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ⅓ pot (~7.5bb)</b> — K-high คือ board ที่ดีที่สุดของคน 3-bet: <span class="k">range advantage</span> ชัด (AK/KQ/KK/AA อยู่ในมือเรา ไม่ใช่เขา)
  <br>เราจึงเบทได้เกือบทั้ง range ด้วย size เล็ก และ A♠5♠ เป็น <b>semi-bluff ที่สมบูรณ์แบบ</b>: nut flush draw + A overcard = 12+ outs ถ้าโดน call
  <br><b>• ทำไมเบทเล็กแทนที่จะเบทใหญ่ด้วย draw:</b> เพราะเราเบททั้ง range ด้วย size เดียว — ถ้าเบทใหญ่เฉพาะตอนมี draw คนอ่านออกทันที`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Equity ตอนนี้:</b> 9 outs flush + 3 outs A (บางส่วนไม่สะอาด) ≈ 35-38% vs Kx — เบทแล้วโดน call ก็ยังมีอนาคต และมี fold equity จาก 55-88/QJ ที่พลาด
  <br><b>• SPR:</b> pot 22.5, เราเหลือ 89 → SPR ~4 กำลังดีสำหรับแผน "เบท 3 street" ถ้า flush มา หรือ "barrel 2 street แล้วดูสถานการณ์" ถ้าไม่มา
  <br><b>• Range BTN ที่ call 3-bet:</b> 55-QQ, AQ/AJs, KQs/KJs, suited connectors — Kx ของเขามีจำกัด (KK/AK ส่วนใหญ่ 4-bet ไปแล้ว)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> board เป็น low connected (7-6-5) → range advantage หาย ควร check บ่อย. ถ้าเราถือ AA/KK → size ⅓ เหมือนกันเพื่อไม่ให้อ่านออก`
},
{
  id:'cgh2c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cgh2d',
  stack:'100bb',
  pot:37.5, toCall:0,
  board:['Ks','9s','4d','2h'], hero:['As','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'YOU',a:'3bet',amt:'11'},{pos:'BTN',a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'7.5'},{pos:'BTN',a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP เล่นก่อน', acts:[]}
  ],
  q:'BTN call flop → Turn 2♥ (brick). flush ยังไม่มา เราเหลือ 81.5bb pot 37.5bb — ยิงต่อไหม?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'½ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ½ pot (~19bb) = barrel ต่อ</b> — nut flush draw คือมือที่ <b>ต้อง</b> ยิง turn: เรามีทั้ง fold equity และ 9 outs สำรองถ้าโดน call
  <br>Turn brick ไม่ช่วย range ของ BTN เลย — มือที่ float flop (QJ, JT, 77) ตอนนี้ต้องจ่ายราคาแพงขึ้นเพื่อดู river
  <br><b>• ทำไมขยับเป็น ½:</b> เราต้องการ build pot ให้ river มีเงินพอเก็บ ถ้า flush มา และเพิ่มแรงกดดันตอน range เขาอ่อนที่สุด`,
  deep:`<b>เจาะลึก</b><br>
  <b>• หลักการ semi-bluff:</b> "มือที่มี equity มากที่สุดในกลุ่ม bluff คือมือที่ควรยิงต่อ" — NFD คือมือแรกในลิสต์ ส่วน QJ/JT ที่ไม่มีอะไรควร check ทิ้ง
  <br><b>• เลขคร่าวๆ:</b> เบท 19 ชิง 37.5 → ต้องการ fold ~34% ก็คุ้มทันที และถ้าโดน call เรายังมี ~20% ตี flush ที่ river + ยังมี A-high
  <br><b>• ทำไมไม่ ⅓ (12.5):</b> ทำได้ (ok) แต่ราคาถูกเกินไป — 77/QJ call สบาย และ pot ไม่โตพอจะทำกำไรจาก river
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> turn เป็น ♠ (flush มา) → เบท ¾ เพื่อ value. turn เป็น A → เราได้ top pair, เปลี่ยนเป็นเล่น pot control. BTN เป็น station → ลด bluff, check`
},
{
  id:'cgh2d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:75.5, toCall:0,
  board:['Ks','9s','4d','2h','7c'], hero:['As','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'YOU',a:'3bet',amt:'11'},{pos:'BTN',a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'7.5'},{pos:'BTN',a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU',a:'bet',amt:'19'},{pos:'BTN',a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP เล่นก่อน · เหลือ 62.5bb', acts:[]}
  ],
  q:'River 7♣ — <b>flush พลาด</b> เหลือแค่ A-high. pot 75.5bb เราเหลือ 62.5bb. ยิงกระสุนนัดสุดท้ายไหม?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'},{k:'shove',label:'All-in',sub:'62.5bb'}],
  best:0,
  reveal:{pos:'BTN', cards:['Kh','Qd'], note:'check กลับมาแล้วเปิด K♥Q♦ (top pair)<br>— jam ไปก็โดน call'},
  result:'lose',
  why:`<b>เฉลย: Check (ยอมทิ้งมือ)</b> — นี่คือบทเรียนที่แพงที่สุดใน cash game: <b>รู้ว่าเมื่อไหร่ควรหยุดยิง</b>
  <br>BTN call 3-bet → call flop → call turn บน K-high. range ที่เหลือของเขาแทบทั้งหมดคือ <span class="k">Kx</span> (KQ/KJ/KTs/K9s) และ 99/44 — <b>มือพวกนี้ไม่พับให้ river bet</b>
  <br>เราไม่มี showdown value ก็จริง แต่การ jam 62.5bb เพื่อไล่มือที่ไม่มีวันพับ = จุดที่ผู้เล่นเสียเงินมากที่สุด
  <br><br>🏁 <b>จบมือ:</b> เรา check, BTN check กลับ เปิด <b>K♥Q♦</b> top pair — เขาชนะ pot
  <br><span class="k">มือนี้เสีย 37.5bb</span> · แต่ถ้า jam ต่อจะเสีย <b>100bb</b> — การพับคือกำไร 62.5bb ที่มองไม่เห็น`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไม bluff ตรงนี้ถึงไม่ work:</b> bluff จะกำไรเมื่อ range คู่ต่อสู้ "อ่อนแอและพับได้" แต่ range ที่ call 2 street บน K-high คือ range ที่ <b>แข็งขึ้นเรื่อยๆ</b> (มือแย่พับไปตั้งแต่ flop/turn แล้ว)
  <br><b>• เราไม่ได้ block อะไรเลย:</b> A♠ ของเราบล็อก flush ที่ "ไม่มีอยู่จริง" (board มี ♠ แค่ 2 ใบ) — bluff ที่ดีต้องบล็อกมือ call ของเขา แต่เราบล็อก AK ซึ่งเป็นมือส่วนน้อย
  <br><b>• ถ้าจะ bluff ต้องมีเงื่อนไขนี้:</b> BTN fold to river bet > 55% หรือ board river ทำให้ flush/straight ที่เขาไม่มีลง (เช่น river ♠ ใบที่ 3) → ตอนนั้น jam ถึงจะมี story
  <br><b>• สรุปตัวเลข:</b> 3-bet bluff ที่ล้มเหลวไม่ใช่ความผิดพลาด — ผิดพลาดคือการ "จ่ายค่าความดื้อ" ที่ river. เริ่ม 100bb → จบ 62.5bb (ไม่ใช่ 0)`
},

/* ============================================================
   มือ 3 — CO K♠K♦ · 3-bet → A บนกระดาน → turn ตี set → เก็บกองใหญ่
   ============================================================ */
{
  id:'cgh3a', cat:'preflop', step:'1/4', nextSpotId:'cgh3b',
  stack:'100bb',
  pot:4, toCall:2.5,
  hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราอยู่ CO', acts:[{pos:'UTG',a:'fold'},{pos:'HJ',a:'raise',amt:'2.5'}]}],
  q:'K♠K♦ ที่ CO — HJ เปิด 2.5bb. มือใหญ่อันดับ 2 ของเกม เล่นยังไง?',
  opts:[{k:'call',label:'Call',sub:'2.5bb'},{k:'raise',label:'3-Bet',sub:'8.5bb'}],
  best:1,
  why:`<b>เฉลย: 3-Bet 8.5bb</b> — KK คือ value 3-bet ที่ชัดเจนที่สุด ไม่มีเหตุผลให้ slowplay
  <br><b>• ทำไมต้อง 3-bet:</b> (1) สร้าง pot ตั้งแต่ตอนที่เราเป็นต่อมากที่สุด (2) ตัด BTN/SB/BB ไม่ให้ตามมาเห็น flop ราคาถูก (3) มือที่จ่ายเราเยอะ (QQ/JJ/AK/AQ) อยู่ใน range HJ พอดี
  <br><b>• ตัวเลข multiway ที่ต้องกลัว:</b> KK vs 1 คน ≈ 82% แต่ vs 3 คน เหลือ ~55% — ทุกคนที่ตามมาคือ equity ที่หายไป`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range HJ open (หลัง UTG fold):</b> ~17-20% = 66+, ATs+, KJs+, AJo+, KQo. KK dominate ทุก combo ยกเว้น AA (6 combos จาก ~200)
  <br><b>• Size 8.5bb (~3.4x) IP:</b> 3-bet ใน position ใช้ size เล็กกว่า OOP ได้ เพราะเรามีข้อได้เปรียบ postflop อยู่แล้ว
  <br><b>• ถ้า HJ 4-bet:</b> vs regular ที่ 4-bet เฉพาะ QQ+/AK → KK ยัง 5-bet all-in ได้สบาย (แพ้แค่ AA 6 combos, ชนะ/flip กับที่เหลือ)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้ามีคน 3-bet ไปก่อนแล้วและเราเป็นคนที่ 4 → cold 4-bet. ถ้า HJ เป็น nit ที่ open 10% → ยัง 3-bet แต่ระวัง 4-bet มากขึ้น`
},
{
  id:'cgh3b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cgh3c',
  stack:'100bb',
  pot:18.5, toCall:0,
  board:['Ah','7d','2c'], hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG',a:'fold'},{pos:'HJ',a:'raise',amt:'2.5'},{pos:'YOU',a:'3bet',amt:'8.5'},{pos:'BTN SB BB',a:'fold'},{pos:'HJ',a:'call'}]},
    {name:'Flop', acts:[{pos:'HJ',a:'check'}]}
  ],
  q:'Flop <b>A♥</b>7♦2♣ — ใบที่เราไม่อยากเห็นที่สุด. HJ check มาหาเรา (เรามี position). ทำไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Bet ⅓ pot (~6bb)</b> — ฟังดูขัดใจ แต่ A-high คือ board ที่ <b>คน 3-bet ได้เปรียบ</b>: AA/AK/AQs อยู่ใน range เรามากกว่าใน range ที่ HJ แค่ call
  <br>เบทเล็กทำหน้าที่สองอย่าง: (1) เก็บ value จาก 88-QQ ที่ยัง call (2) ทำให้ HJ ที่มี Ax อ่อน (A9/ATs) ไม่กล้า raise
  <br><b>• Check ก็รับได้ (ok):</b> pot control ด้วย KK บน A-high เป็นไลน์ที่ปลอดภัย แต่เสีย value จาก pocket กลางที่จ่ายเบทเล็ก`,
  deep:`<b>เจาะลึก</b><br>
  <b>• KK บน A-high ไม่ใช่ขยะ:</b> vs range call 3-bet ของ HJ (55-QQ, AQs, KQs, JTs) มี Ax แค่ ~15-20% — เรายังเป็นต่อ range โดยรวมประมาณ 60%
  <br><b>• ทำไม size เล็กสำคัญมาก:</b> ⅓ pot ทำให้ HJ ที่ถือ QQ/JJ/TT "จ่ายไม่แพง" จนพับ — นั่นคือกลุ่มที่เราต้องการเก็บเงิน. ¾ ไล่ทุกอย่างที่แพ้เราออก เหลือแต่ Ax
  <br><b>• แผนถ้าโดน raise:</b> HJ check-raise บน A72 = Ax แข็ง/set → fold ได้เลย เสียแค่ 6bb
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> board เป็น K-high → เรามี top set, เบทใหญ่. board low (8-5-2) → KK เป็น overpair ที่แข็ง เบท ⅓-½ ได้ทั้ง value และ protect`
},
{
  id:'cgh3c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cgh3d',
  stack:'100bb',
  pot:30.5, toCall:0,
  board:['Ah','7d','2c','Kc'], hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG',a:'fold'},{pos:'HJ',a:'raise',amt:'2.5'},{pos:'YOU',a:'3bet',amt:'8.5'},{pos:'BTN SB BB',a:'fold'},{pos:'HJ',a:'call'}]},
    {name:'Flop', acts:[{pos:'HJ',a:'check'},{pos:'YOU',a:'cbet',amt:'6'},{pos:'HJ',a:'call'}]},
    {name:'Turn', acts:[{pos:'HJ',a:'check'}]}
  ],
  q:'Turn <b>K♣</b> — เราตี set! (มือเดียวที่ชนะเราคือ AA). HJ check. pot 30.5bb เราเหลือ 85.5bb',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ¾ pot (~23bb)</b> — ตอนนี้พลิกจาก "มือกลางที่กลัว A" เป็น <b>เกือบ nuts</b> และคู่ต่อสู้ที่ call flop ส่วนใหญ่ถือ Ax
  <br>ใบ K เป็นใบที่ <span class="k">ดีสำหรับเราแต่ไม่เปลี่ยนความมั่นใจของเขา</span> — คนถือ AQ/AJ ยังคิดว่าตัวเองนำ และจะจ่าย
  <br><b>• ต้องเบทใหญ่เพราะ:</b> เหลืออีกแค่ 2 street ที่จะเอาชิป 85.5bb เข้ากอง ถ้าเบทเล็กตอนนี้ river จะเก็บได้ไม่หมด`,
  deep:`<b>เจาะลึก</b><br>
  <b>• มือที่ชนะเราตอนนี้:</b> AA เท่านั้น (3 combos และส่วนใหญ่ 4-bet ไปแล้ว pre) — 77/22 ตี set เหมือนกันแต่เล็กกว่า, AK ตี two pair แต่แพ้ set
  <br><b>• Bet sizing plan:</b> pot 30.5 → เบท 23 → pot 76.5 → river เบท ~38-62 = ได้ชิปเข้ากองครบพอดีถ้าเขา call สองตา
  <br><b>• ทำไมไม่ slowplay:</b> board แห้ง (A-7-2-K rainbow-ish) ไม่มี draw ให้เขาจ่าย — ถ้าเรา check turn เขาจะ check กลับด้วย Ax แล้วเราเสีย street ทั้งใบ
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า turn เป็น ♦ ใบที่ 3 (flush ลง) → ยังเบทใหญ่แต่พร้อมชะลอถ้าโดน raise. ถ้า HJ เป็นคนที่ check-raise bluff บ่อย → check เพื่อ induce ได้เป็น mix`
},
{
  id:'cgh3d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:76.5, toCall:0,
  board:['Ah','7d','2c','Kc','4s'], hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG',a:'fold'},{pos:'HJ',a:'raise',amt:'2.5'},{pos:'YOU',a:'3bet',amt:'8.5'},{pos:'BTN SB BB',a:'fold'},{pos:'HJ',a:'call'}]},
    {name:'Flop', acts:[{pos:'HJ',a:'check'},{pos:'YOU',a:'cbet',amt:'6'},{pos:'HJ',a:'call'}]},
    {name:'Turn', acts:[{pos:'HJ',a:'check'},{pos:'YOU',a:'bet',amt:'23'},{pos:'HJ',a:'call'}]},
    {name:'River', acts:[{pos:'HJ',a:'check'}]}
  ],
  q:'River 4♠ brick — HJ check เป็นตาที่ 3. เรามี set K, เหลือ 62.5bb ใน pot 76.5bb. เก็บเท่าไร?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'shove',label:'All-in',sub:'62.5bb'}],
  best:2, ok:[3],
  reveal:{pos:'HJ', cards:['Ad','Qd'], note:'call 38bb แล้วเปิด A♦Q♦ (top pair)<br>— set K เราชนะ'},
  result:'win',
  why:`<b>เฉลย: Bet ½ pot (~38bb)</b> — เป้าหมายคือ "ราคาที่ Ax จ่ายได้โดยไม่รู้สึกผิด" ไม่ใช่ราคาที่ใหญ่ที่สุด
  <br>HJ ถือ AQ/AJ/AT มา 3 street ด้วยความคิดว่านำ — 38bb ใน pot 76.5 เป็นราคาที่ bluff-catcher แบบนั้น <b>call ได้</b>
  <br><b>• All-in ก็ใช้ได้ (ok):</b> vs station ที่จ่ายทุกอย่างด้วย top pair — จับได้ก็เต็มกอง แต่ vs regular ทั่วไป จะโดนพับบ่อยกว่าที่คุ้ม
  <br><br>🏁 <b>จบมือ — Showdown:</b> HJ call แล้วเปิด <b>A♦Q♦</b> top pair top kicker — set K เราชนะ
  <br><span class="k">มือนี้เก็บ +75.5bb</span> · 3-bet pre → เบทเล็กบน A-high → turn ตี set เบทใหญ่ → river เก็บ value พอดีคำ`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• หลักการเลือก size ที่ river:</b> ถามว่า "มือที่จะ call เราคืออะไร" — คำตอบคือ Ax. แล้วถามต่อว่า "Ax จ่ายได้สูงสุดเท่าไร" — ประมาณครึ่งกอง. นั่นคือคำตอบ ไม่ใช่การหวังว่าเขาจะ hero-call
  <br><b>• ทำไมมือนี้ทำเงินได้เยอะ:</b> เพราะเราไม่ยอมแพ้ตอน flop A มา — ถ้า check-check flop เราจะไม่มี pot ให้เก็บตอน turn ตี set
  <br><b>• ยืนยัน showdown (brute-force 990 combos):</b> A♥7♦2♣K♣4♠ — เราถือ KK = set K ชนะ 971 combos. มือที่ชนะเรามีแค่ 19 combos: AA (trips A ที่ใหญ่กว่า — 3) กับ 3-5 ที่ตี wheel straight A-2-3-4-5 (16) — ทั้งคู่แทบไม่อยู่ใน range ที่ flat 3-bet
  <br><b>• สรุปตัวเลข:</b> เริ่ม 100bb → จบ ~175.5bb ในมือเดียว. กำไรหลักไม่ได้มาจากไพ่ดี แต่มาจาก "เบททุก street ด้วย size ที่ range เขาจ่ายไหว"`
},

/* ============================================================
   มือ 4 — SB Q♥Q♦ · squeeze → A ที่ turn → river โดนบีบ = พับใหญ่ที่ถูกต้อง
   ============================================================ */
{
  id:'cgh4a', cat:'preflop', step:'1/5', nextSpotId:'cgh4b',
  stack:'100bb',
  pot:6.5, toCall:2,
  hero:['Qh','Qd'], heroLine:'SB • 100bb',
  stacks:[['CO',100],['BTN',100],['SB',100],['BB',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราอยู่ SB', acts:[{pos:'UTG HJ',a:'fold'},{pos:'CO',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'}]}],
  q:'Q♥Q♦ ใน SB — CO เปิด 2.5bb, BTN call. มี 2 คนในหม้อแล้ว เอายังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2bb'},{k:'raise',label:'Squeeze',sub:'12bb'}],
  best:2,
  why:`<b>เฉลย: Squeeze 12bb</b> — QQ ใน multiway pot ที่เราต้องเล่น OOP คือมือที่ <b>ต้องบีบให้เหลือคนเดียว</b>
  <br><span class="k">Squeeze</span> = 3-bet ตอนมีคน open + คน call แล้ว. size ต้องใหญ่ (~4.5-5x) เพราะต้องตัด pot odds ของทั้ง CO และ BTN
  <br><b>• ทำไม call ไม่ดี:</b> call 2bb แล้วเล่น 3-4 คน OOP ด้วย QQ = ฝันร้าย — overcard มา 43% ของ flop และเราไม่รู้ว่าใครถืออะไร
  <br><b>• BTN ที่ flat CO:</b> range เขาคือ pocket กลาง + suited broadway ที่ไม่กล้า 3-bet — พับเยอะเมื่อโดนบีบ`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Squeeze size:</b> สูตรคร่าวๆ = 3x ของ open + 1x ต่อคนที่ call + เพิ่มอีกนิดเมื่อ OOP → 2.5×3 + 2.5 + นิดหน่อย ≈ 12bb
  <br><b>• Dead money:</b> ในหม้อมี 6.5bb ก่อนเราลงมือ — นี่คือเหตุผลหลักที่ squeeze ทำกำไรแม้ถูกพับหมด
  <br><b>• QQ เจอ 4-bet ทำไง:</b> vs CO ที่ 4-bet หลังโดน squeeze range แน่นมาก (KK+/AK) → QQ กลายเป็น call/fold ตามผู้เล่น. 100bb: call แล้วเล่น postflop ได้
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้ามี 3 คน limp แทน (ไม่มี raise) → เราเปิดเองใหญ่ๆ (isolate). ถ้า CO เป็น nit → QQ ยัง squeeze แต่เตรียมชะลอเมื่อเจอต้าน`
},
{
  id:'cgh4b', cat:'postflop', step:'2/5', hidden:true, nextSpotId:'cgh4c',
  stack:'100bb',
  pot:27.5, toCall:0,
  board:['8s','5d','2h'], hero:['Qh','Qd'], heroLine:'SB • 100bb',
  stacks:[['CO',100],['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'CO',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'YOU',a:'squeeze',amt:'12'},{pos:'BB',a:'fold'},{pos:'CO',a:'call'},{pos:'BTN',a:'fold'}]},
    {name:'Flop', note:'ตาคุณ — OOP เล่นก่อน', acts:[]}
  ],
  q:'BTN พับ, CO call → heads-up. Flop 8♠5♦2♥ (แห้งสนิท) เรามี <b>overpair QQ</b>. pot 27.5bb',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ⅓ pot (~9bb)</b> — squeeze สำเร็จตามแผน: เหลือคนเดียวและ board ต่ำแห้งเป็นของเราเต็มๆ
  <br>range เราหลัง squeeze คือ overpair หนาแน่น (99-AA, AK) ส่วน CO ที่ call มี 66-JJ, AQ/AJs, suited connectors — <b>เราชนะเกือบทุกกลุ่ม</b>
  <br><b>• ทำไมเล็ก:</b> ไม่มี draw ให้ต้อง charge, และเราอยากให้ 66-JJ กับ AQ/AK ที่พลาด call ต่อ. ใน SPR ต่ำแบบนี้ เบทเล็ก 3 ตาก็ได้ชิปเข้ากองพอ`,
  deep:`<b>เจาะลึก</b><br>
  <b>• SPR:</b> pot 27.5, เราเหลือ 88 → SPR 3.2 — ระดับที่ overpair ต้องกล้าเล่นเพื่อ stack แต่ก็ยังพอชะลอได้ถ้าเจอสัญญาณแรง
  <br><b>• มือที่ชนะเราตอนนี้:</b> 88/55/22 (set — 9 combos), AA/KK ที่ไม่ 4-bet (น้อยมาก) — ที่เหลือคือมือที่เราต้องเก็บเงิน
  <br><b>• ⅔ pot ก็ใช้ได้ (ok):</b> vs คนที่ float เยอะ การเบทใหญ่ตอน range เราแข็งกว่าชัดๆ ก็ทำกำไร แต่เสีย value จากมือกลางที่จะพับ
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> flop A-high หรือ K-high → QQ เป็นแค่ bluff-catcher ควร check. flop 9-8-7 two-tone → เบทใหญ่ protect หรือ check บ้าง`
},
{
  id:'cgh4c', cat:'postflop', step:'3/5', hidden:true, nextSpotId:'cgh4d',
  stack:'100bb',
  pot:45.5, toCall:0,
  board:['8s','5d','2h','Ad'], hero:['Qh','Qd'], heroLine:'SB • 100bb',
  stacks:[['CO',100],['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'CO',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'YOU',a:'squeeze',amt:'12'},{pos:'BB',a:'fold'},{pos:'CO',a:'call'},{pos:'BTN',a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'9'},{pos:'CO',a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP เล่นก่อน', acts:[]}
  ],
  q:'CO call flop → Turn <b>A♦</b> — ใบที่แย่ที่สุดสำหรับ QQ. pot 45.5bb เราเหลือ 79bb. เดินยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'½ pot'}],
  best:0,
  why:`<b>เฉลย: Check (pot control)</b> — A♦ เป็นใบที่ตีเข้า range ของ CO เต็มๆ: AQ/AJs/ATs ที่ call flop ตอนนี้กลายเป็น top pair
  <br>QQ เพิ่งลดชั้นจาก "overpair ที่นำ" เป็น <span class="k">bluff-catcher</span> — เบทต่อ = เอาเงินไปให้ Ax และไล่มือที่เราชนะ (66-JJ) ออกทั้งหมด
  <br><b>• Check ไม่ใช่ความอ่อนแอ:</b> มันคือการควบคุมขนาด pot ให้เรายัง call ได้ 1 ตาโดยไม่ต้องเสี่ยงทั้งกอง`,
  deep:`<b>เจาะลึก</b><br>
  <b>• กฎ overcard:</b> ถ้า turn เปิดใบที่สูงกว่า pair ของเรา และใบนั้นอยู่ใน range คู่ต่อสู้หนาแน่น → หยุดเบท. A คือใบที่หนาแน่นที่สุดใน range ทุกคน
  <br><b>• เราบล็อกอะไรบ้าง:</b> ไม่บล็อก Ax เลย — ไม่มี A ในมือเรา = combo Ax ของเขาครบทุกใบ นี่คือเหตุผลเชิงตัวเลขที่ต้องระวัง
  <br><b>• ถ้า check แล้วเขาเบท:</b> เราจ่าย 1 ตาได้ (ราคาถูกพอ) แต่ถ้าโดนอัดทั้ง turn + river ราคาแพง = สัญญาณว่าเราแพ้แล้ว
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า turn เป็น 3♣ (brick) → เบทต่อ ⅓-½ เก็บ value. ถ้าเราถือ AQ → turn A คือ nut-ish ควรเบทเลย`
},
{
  id:'cgh4d', cat:'postflop', step:'4/5', hidden:true, nextSpotId:'cgh4e',
  stack:'100bb',
  pot:60.5, toCall:15,
  board:['8s','5d','2h','Ad'], hero:['Qh','Qd'], heroLine:'SB • 100bb',
  stacks:[['CO',100],['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'CO',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'YOU',a:'squeeze',amt:'12'},{pos:'BB',a:'fold'},{pos:'CO',a:'call'},{pos:'BTN',a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'9'},{pos:'CO',a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU',a:'check'},{pos:'CO',a:'bet',amt:'15'}]}
  ],
  q:'เรา check → CO เบท 15bb เข้า pot 45.5 (⅓ pot). จ่าย 15 เพื่อชิง 60.5 — เอาไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'15bb'},{k:'raise',label:'Raise',sub:'45bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — ราคา 15 เข้า pot 60.5 = ต้องการแค่ <span class="k">~25% equity</span> ซึ่ง QQ มีเกินแน่นอน
  <br>CO เบทเล็ก (⅓ pot) หลังเรา check = size ที่ทั้ง Ax และ bluff ใช้ — range เบทของเขากว้าง ไม่ได้แปลว่า A เสมอ
  <br><b>• มือที่เรายังชนะ:</b> 66-JJ ที่ตัดสินใจเบท, KQ/QJ ที่ bluff, 76s/97s ที่พลาด — รวมกันมากพอให้ call ตาเดียวคุ้ม
  <br><b>• ทำไมไม่ raise:</b> raise ทำให้เหลือแต่มือที่ชนะเรา (Ax ขึ้นไป) — เรากำลัง <b>bluff-catch</b> ไม่ใช่ value bet`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Pot odds:</b> 15/(60.5+15) = 19.9% เทียบ equity QQ vs range เบท turn ของ CO ≈ 40-45% → call ห่างเส้นมาก
  <br><b>• ทำไมต้อง call แค่ตาเดียวไม่ใช่ทั้งกอง:</b> แผนคือ "จ่ายราคาถูกเพื่อดู river" ไม่ใช่ "ต้องไปให้ถึง showdown ทุกราคา" — ราคาที่ river จะเป็นตัวตัดสิน
  <br><b>• ระวังกับดัก:</b> ถ้า CO เบทเล็ก turn แล้วเบทใหญ่ river นั่นคือรูปแบบ value ที่ชัดที่สุด (บีบให้เราจ่ายทีละขั้น)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า CO เบท ¾ pot ที่ turn แทน → QQ กลายเป็น marginal มาก (fold ได้ vs คนแน่น). ถ้าเราถือ Q♦ + flush draw ก็ยิ่ง call ง่าย`
},
{
  id:'cgh4e', cat:'postflop', step:'5/5', hidden:true,
  stack:'100bb',
  pot:110.5, toCall:35,
  board:['8s','5d','2h','Ad','7c'], hero:['Qh','Qd'], heroLine:'SB • 100bb',
  stacks:[['CO',100],['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'CO',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'YOU',a:'squeeze',amt:'12'},{pos:'BB',a:'fold'},{pos:'CO',a:'call'},{pos:'BTN',a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'9'},{pos:'CO',a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU',a:'check'},{pos:'CO',a:'bet',amt:'15'},{pos:'YOU',a:'call'}]},
    {name:'River', acts:[{pos:'YOU',a:'check'},{pos:'CO',a:'bet',amt:'35'}]}
  ],
  q:'River 7♣ — เรา check, CO อัด <b>35bb</b> เข้า pot 75.5. เราเหลือ 64bb. QQ ยังพอไหวไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'35bb'},{k:'shove',label:'All-in',sub:'64bb'}],
  best:0,
  reveal:{pos:'CO', cards:['As','Kc'], note:'เราพับ — CO เปิด A♠K♣ (top pair top kicker)<br>พับถูก: ประหยัด 35bb'},
  result:'lose',
  why:`<b>เฉลย: Fold</b> — ไล่ดู <span class="k">story</span> ของ CO ทั้งมือ: call squeeze OOP → call flop → เบท turn ตอน A ลง → เบทใหญ่ river
  <br>ไลน์นี้แทบไม่มี bluff เลย เพราะ (1) บอร์ดไม่มี draw ที่พลาด — ♦ มีแค่ 2 ใบ (5♦A♦) จึงไม่เคยมี flush draw ให้ bluff ตอนจบ (2) เขาเป็นฝ่ายเบทตอน A ลง = ตรงกับ Ax เป๊ะ
  <br><b>• เลขบอกว่าอะไร:</b> จ่าย 35 ชิง 110.5 = ต้องถูก 32% ของเวลา แต่ range ที่เบทใหญ่ตรงนี้มี bluff ไม่ถึง 20%
  <br><br>🏁 <b>จบมือ:</b> เราพับ CO เปิด <b>A♠K♣</b> top pair top kicker — <b>พับถูก</b>
  <br><span class="k">มือนี้เสีย 36bb</span> · แต่ถ้า call river จะเสีย 71bb — การพับคือการประหยัด 35bb`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• กฎ "นับ bluff ให้ได้ก่อน call":</b> ก่อนจะจ่าย ให้ลิสต์มือ bluff ที่เป็นไปได้จริงๆ. ที่นี่: 96s? T9s? — แทบไม่มี combo ที่เล่นไลน์นี้ ในขณะที่ Ax มีเป็นสิบ combo
  <br><b>• Board ที่ไม่มี draw = bluff น้อย:</b> คนจะ bluff river เมื่อมี draw ที่พลาด. 8♠5♦2♥A♦7♣ ไม่มี flush ที่พลาด — bluff จึงต้องเป็นการโกหกล้วนซึ่งหายาก
  <br><b>• อย่ายึดติดกับ "ลงไปเยอะแล้ว":</b> 36bb ที่ลงไปคือเงินของหม้อ ไม่ใช่ของเรา — การตัดสินใจมีแค่ "35bb นี้คุ้มไหม"
  <br><b>• สรุปมือ:</b> squeeze ถูก → c-bet ถูก → check turn ถูก → call turn ถูก → fold river ถูก. <b>เล่นถูกทุกตาแล้วยังเสียเงิน = โป๊กเกอร์ปกติ</b> สิ่งที่วัดฝีมือคือเสียน้อยที่สุดในมือที่แพ้`
},

/* ============================================================
   มือ 5 — BB 9♠8♠ · defend → combo draw check-raise → turn ตี nut straight → เก็บเต็ม
   ============================================================ */
{
  id:'cgh5a', cat:'preflop', step:'1/4', nextSpotId:'cgh5b',
  stack:'100bb',
  pot:4, toCall:1.5,
  hero:['9s','8s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราอยู่ BB', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'}]}],
  q:'9♠8♠ ใน BB — BTN steal 2.5bb. จ่ายอีก 1.5bb ได้ pot 4bb. เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'1.5bb'},{k:'raise',label:'3-Bet',sub:'11bb'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Call (defend)</b> — 98s คือมือ BB defend มาตรฐาน: จ่าย 1.5 เพื่อชิง 4 = ต้องการแค่ <span class="k">27% equity</span>
  <br>vs BTN steal range ~45% เรามี equity ~40% อยู่แล้ว และที่สำคัญกว่านั้นคือ <b>playability</b> — suited connector ตี flop ได้หลายทาง (flush draw, straight draw, two pair) ทำให้ implied odds สูง
  <br><b>• 3-Bet ก็ทำได้ (ok):</b> 98s เป็น bluff candidate ได้ แต่ combo แบบนี้ realize equity ได้ดีกว่าเมื่อ pot เล็ก — ปล่อยให้ A5s/K5s ทำหน้าที่ 3-bet bluff แทน`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม BB defend ต้องกว้าง:</b> เพราะเราลง blind 1bb ไปแล้ว ทุกครั้งที่พับคือการทิ้ง 1bb ทันที — คนที่ defend แคบเกินจะโดน BTN ปล้นจนหมด
  <br><b>• ราคาสำคัญกว่าไพ่:</b> vs open 2.5bb เรา defend ~40%+ แต่ถ้า BTN open 4bb เราต้อง defend แคบลงมาก (98s ยังพอ, 74s ทิ้ง)
  <br><b>• Suited connector ต่างจาก offsuit ยังไง:</b> 98s ตี flush draw ได้ 11% ของ flop + straight draw อีก ~20% = มี "มือที่เล่นต่อได้" บ่อยกว่า 98o เกือบเท่าตัว
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า SB ยังไม่ acted (มีคนหลังเรา) → ระวัง squeeze. ถ้า BTN เป็น nit ที่ open 20% → 98s dominate น้อยลง, ยัง call ได้แต่ระวัง postflop`
},
{
  id:'cgh5b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cgh5c',
  stack:'100bb',
  pot:7.5, toCall:2,
  board:['Js','7s','2d'], hero:['9s','8s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'YOU',a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'check'},{pos:'BTN',a:'cbet',amt:'2'}]}
  ],
  q:'Flop J♠7♠2♦ — เราได้ <b>flush draw + gutshot</b> (T ตี straight). เรา check, BTN c-bet 2bb. ทำไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2bb'},{k:'raise',label:'Check-Raise',sub:'8bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Check-Raise 8bb</b> — นี่คือ <span class="k">combo draw</span> ที่แข็งที่สุดกลุ่มหนึ่ง: 9 outs flush + 3 outs straight (T) = <b>12 outs ≈ 45%</b> ที่จะตีถึง river
  <br>เรามี equity เกือบเท่ากับมือที่นำอยู่ + fold equity จาก c-bet range ที่กว้างของ BTN (เขาเบททั้ง range บน board แบบนี้)
  <br><b>• ทำไม raise ดีกว่า call:</b> OOP ถ้าแค่ call เราจะต้องเดาทั้ง turn และ river. raise ทำให้เราเป็นฝ่ายกำหนดราคาและได้ pot ทันทีเมื่อเขาพับ
  <br><b>• Call ก็รับได้ (ok):</b> ราคาถูกมาก (2 เข้า 7.5) — เก็บ range ไว้เล่น turn ก็เป็นไลน์ที่ใช้ได้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• นับ outs ให้ถูก:</b> flush 9 ใบ + T ที่ไม่ใช่ ♠ อีก 3 ใบ = 12 clean outs. ใช้กฎ ×4 ที่ flop → ~45% ถึง river (แต่ถ้าจะเห็นแค่ turn ใช้ ×2 = ~24%)
  <br><b>• Fold equity บวกกับ equity จริง:</b> raise 8 ชิง 9.5 → ต้องการ fold ~46% ถึงจะกำไรทันที แต่เราไม่ต้องการขนาดนั้นเพราะโดน call ก็ยังมี 45%
  <br><b>• Size 8bb (4x ของ c-bet):</b> check-raise บน board ที่มี draw ต้องใหญ่พอจะ deny equity — 3x เล็กเกินไป ให้ราคาถูกกับ overcard
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้าเรามีแค่ gutshot ล้วน → call หรือ fold. ถ้า board เป็น J♠7♠2♠ (monotone) → เราถือ 2 ♠ ใน 4 ใบ = draw อ่อนลงมาก ควรแค่ call`
},
{
  id:'cgh5c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cgh5d',
  stack:'100bb',
  pot:21.5, toCall:0,
  board:['Js','7s','2d','Td'], hero:['9s','8s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'YOU',a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'check'},{pos:'BTN',a:'cbet',amt:'2'},{pos:'YOU',a:'raise',amt:'8'},{pos:'BTN',a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP เล่นก่อน', acts:[]}
  ],
  q:'Turn T♦ — เราตี <b>straight 7-8-9-10-J</b> (nuts!) แถมยังมี flush draw. pot 21.5bb เราเหลือ 89.5bb',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ¾ pot (~16bb)</b> — เรามี <span class="k">nut straight</span> (บนบอร์ด J-T-7-2 มือเดียวที่ทำ straight ได้คือ 9-8 = มือเรา)
  <br>ใบ T ยังช่วย range ของ BTN ด้วย (KQ ได้ gutshot, Tx ได้ pair, QJ/AJ ยังคิดว่านำ) — <b>นี่คือ turn ที่ต้องเบทใหญ่</b>
  <br><b>• ทำไมไม่ slowplay:</b> เราเป็นคน check-raise flop เอง range เราแข็งอยู่แล้วในสายตาเขา การ check turn จะทำให้เขา check กลับด้วย Jx และเราเสียทั้ง street
  <br><b>• ยังมี flush draw สำรอง:</b> แม้โดน raise ก็ยังมี ♠ เป็น backup — เล่นเดินหน้าได้เต็มที่`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ตรวจ nuts ให้แน่ก่อนเบทใหญ่:</b> board J♠7♠2♦T♦ — straight ต้องใช้ 9-8 (เรา) เท่านั้น. K-Q ต้องรอ 9 ที่ river. set มีได้ (JJ/TT/77/22) แต่แพ้ straight
  <br><b>• Sizing plan:</b> pot 21.5 → เบท 16 → pot 53.5 → river เบท ~40 = ได้เงินเข้ากองเยอะโดยไม่ต้อง jam ให้เขาตกใจ
  <br><b>• ระวังใบ river ที่ไม่ดี:</b> 9 หรือ K จะทำให้ KQ ตี straight ใหญ่กว่า, ♦ ใบที่ 3 ทำให้ flush ♦ ลง — อีกเหตุผลที่ต้องเก็บเงินตอนนี้
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า turn เป็น ♠ (flush เรามา) → ยังเบทใหญ่แต่ระวัง ♠ สูงกว่า. ถ้า turn brick → เบทเล็กลงเพราะเรายังเป็นแค่ draw`
},
{
  id:'cgh5d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:53.5, toCall:0,
  board:['Js','7s','2d','Td','3c'], hero:['9s','8s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'BTN',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'YOU',a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'check'},{pos:'BTN',a:'cbet',amt:'2'},{pos:'YOU',a:'raise',amt:'8'},{pos:'BTN',a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU',a:'bet',amt:'16'},{pos:'BTN',a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP เล่นก่อน · เหลือ 73.5bb', acts:[]}
  ],
  q:'River 3♣ (brick) — straight ของเรายังเป็น <b>nuts</b>. pot 53.5bb เราเหลือ 73.5bb. เก็บเท่าไร?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  reveal:{pos:'BTN', cards:['Jd','Ts'], note:'call 40bb แล้วเปิด J♦T♠ (two pair)<br>— straight เราชนะ'},
  result:'win',
  why:`<b>เฉลย: Bet ¾ pot (~40bb)</b> — river brick ไม่เปลี่ยนอะไร เรายังถือ nuts (ไม่มี flush ลง, board ไม่ pair → full house เป็นไปไม่ได้)
  <br>range ที่ call turn ของ BTN เต็มไปด้วย Jx/Tx/two pair/set — มือพวกนี้ <b>จ่ายเบทใหญ่ที่ river</b> เพราะมองไม่เห็นว่าเรามี 9-8 พอดี
  <br><b>• เบทเล็กคือความผิดพลาดที่แพงที่สุด:</b> เมื่อมี nuts และคู่ต่อสู้มีมือที่จ่ายได้ ทุก bb ที่ไม่ได้เบทคือกำไรที่หายไปตลอดกาล
  <br><br>🏁 <b>จบมือ — Showdown:</b> BTN call แล้วเปิด <b>J♦T♠</b> (two pair J กับ T) — straight เราชนะ
  <br><span class="k">มือนี้เก็บ +66.5bb</span> · defend BB → check-raise combo draw → turn ตี nuts → เก็บ 2 street ใหญ่`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ยืนยันว่าเป็น nuts จริง:</b> J♠7♠2♦T♦3♣ — flush เป็นไปไม่ได้ (♠ แค่ 2, ♦ แค่ 2), full house เป็นไปไม่ได้ (board ไม่มีคู่), straight ใหญ่กว่าต้องใช้ K-Q + 9 ซึ่งไม่มี 9 บนบอร์ด → 9-8 คือ nuts เด็ดขาด
  <br><b>• ทำไม ⅓ ถึงแย่กว่า (แม้ยัง ok):</b> two pair/set ตรงนี้ call ¾ แน่นอน — การเบท ⅓ คือการคืนเงิน ~20bb ให้เขาฟรีๆ
  <br><b>• จะ overbet ได้ไหม:</b> ได้ในทฤษฎี (เรามี nuts) แต่ต้องมี bluff ในไลน์เดียวกันด้วย ไม่งั้นคนสังเกตจะพับหมด — ¾ คือจุดที่ทำเงินสม่ำเสมอที่สุด
  <br><b>• สรุปมือ:</b> เริ่ม 100bb → จบ ~166.5bb. จุดตัดสินคือ check-raise ที่ flop ด้วย draw — ถ้าแค่ call เราจะไม่มี pot ใหญ่ให้เก็บตอนตี nuts`
},

/* ============================================================
   มือ 6 — UTG A♣K♦ · เปิด → top pair → river โดน check-raise = พับ TPTK
   ============================================================ */
{
  id:'cgh6a', cat:'preflop', step:'1/5', nextSpotId:'cgh6b',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Ac','Kd'], heroLine:'UTG • 100bb',
  stacks:[['UTG',100],['BB',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราเป็นคนแรกที่ต้องตัดสินใจ (เหลืออีก 5 คนตามหลัง)', acts:[]}],
  q:'A♣K♦ จาก UTG (6-max) — ตำแหน่งแย่ที่สุดแต่ไพ่แข็งมาก. เปิดเท่าไร?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise 2.5bb</b> — AKo เป็น top 2% ของไพ่ทั้งหมด เปิดได้จากทุกตำแหน่งรวม UTG แน่นอน
  <br><b>• สิ่งที่ต้องเตรียมใจ:</b> เราจะเล่น OOP กับทุกคนที่ตามมา — UTG range ต้องแน่น (~15-17%) เพราะมี 5 คนที่ยังไม่ได้ตัดสินใจ
  <br><b>• AK ไม่ใช่มือที่ตี:</b> AK พลาด flop ~65% ของเวลา — คุณค่าของมันคือ "ตีแล้วเป็น top pair top kicker" และแรงกดดันก่อน flop`,
  deep:`<b>เจาะลึก</b><br>
  <b>• UTG range 6-max:</b> ~77+, ATs+, KJs+, QJs, AJo+, KQo ≈ 15-17%. AKo อยู่บนสุดของ range นี้
  <br><b>• ถ้าโดน 3-bet:</b> AKo call ได้ทุกครั้งที่ 100bb (มี equity ~40% vs range 3-bet ที่แน่น) หรือ 4-bet เป็น mix vs คน 3-bet บ่อย
  <br><b>• ทำไม 2.5bb พอ:</b> ใน cash ออนไลน์ size เล็กจาก UTG ทำให้ range เราปกป้องได้ดีและ dead money จาก blinds ก็คุ้มแล้ว
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> โต๊ะที่มีคน 3-bet หนัก 2 คนหลังเรา → open ใหญ่ขึ้น (3bb) เพื่อลดจำนวนคน. โต๊ะ passive → 2-2.5bb เก็บ pot บ่อยๆ`
},
{
  id:'cgh6b', cat:'postflop', step:'2/5', hidden:true, nextSpotId:'cgh6c',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Ad','9h','6c'], hero:['Ac','Kd'], heroLine:'UTG • 100bb',
  stacks:[['UTG',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'YOU',a:'raise',amt:'2.5'},{pos:'HJ CO BTN SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'BB call → Flop A♦9♥6♣. เราได้ <b>top pair top kicker</b> และมี position. BB check — ทำไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ⅓ pot (~2bb)</b> — A-high board คือที่ที่คน open ได้เปรียบชัดเจน (Ax อยู่ใน range UTG เยอะกว่า BB มาก)
  <br>เบทเล็กเก็บ value จาก 9x/6x/pocket และ deny equity ของ overcard ฟรีๆ — ไม่ต้องเบทใหญ่เพราะ board ค่อนข้างแห้ง (มี ♥ ใบเดียว)
  <br><b>• เป้าหมายของ TPTK:</b> เก็บ 3 street เล็กๆ จากมือกลาง ไม่ใช่การไล่ทุกคนออกด้วยเบทใหญ่`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range advantage คืออะไร:</b> ถ้า board ตีเข้ากับ range เรามากกว่าเขา เราเบทได้ด้วยความถี่สูงและ size เล็ก — A-high คือกรณีตัวอย่างคลาสสิก
  <br><b>• Range BB ที่ call UTG:</b> suited connectors, suited Ax อ่อน, pocket เล็ก-กลาง, broadway บางส่วน → Ax ที่แข็งกว่าเราแทบไม่มี (AA 3 combos)
  <br><b>• ⅔ ก็ใช้ได้ (ok):</b> ถ้าคู่ต่อสู้เป็นคนที่ไม่พับ top pair เลย การเบทใหญ่ตั้งแต่ต้นก็ทำเงินได้เหมือนกัน
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า flop เป็น 9♥6♥5♥ (ไม่มี A) → AK เป็นแค่ overcard, เบทเป็น bluff ที่ต้องระวัง. ถ้า board A♥9♥6♥ → size ใหญ่ขึ้นเพื่อ charge flush draw`
},
{
  id:'cgh6c', cat:'postflop', step:'3/5', hidden:true, nextSpotId:'cgh6d',
  stack:'100bb',
  pot:9.5, toCall:0,
  board:['Ad','9h','6c','5d'], hero:['Ac','Kd'], heroLine:'UTG • 100bb',
  stacks:[['UTG',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'YOU',a:'raise',amt:'2.5'},{pos:'HJ CO BTN SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'2'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'Turn 5♦ — BB check อีกครั้ง. เรายังมี TPTK. pot 9.5bb เราเหลือ 95.5bb',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Bet ½ pot (~5bb)</b> — TPTK ยังนำ range ของ BB อยู่ชัดเจน และมือที่ call flop (9x, 6x, gutshot 78/87) ยังจ่ายต่อได้
  <br>ใบ 5♦ เติม straight draw เล็กน้อย (7-8 ต้องการ 7 หรือ 8) — เหตุผลเพิ่มที่ควรเบทเพื่อ <span class="k">charge draw</span> ไม่ให้เห็น river ฟรี
  <br><b>• Check ก็รับได้ (ok):</b> vs คู่ต่อสู้ที่ passive มาก การ check turn เพื่อ induce bluff ที่ river เป็นไลน์ที่ใช้ได้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Draw ที่เพิ่งเกิด:</b> board A-9-6-5 → 7-8 ตี straight ได้ที่ river (ต้องการทั้ง 7 และ 8 ในมือ = มีจริงใน BB defend range เช่น 87s), 78 ก็ยังเป็น open-ended
  <br><b>• ทำไมขยับจาก ⅓ เป็น ½:</b> range เขาแคบลงหลัง call flop = แข็งขึ้นเล็กน้อย = จ่ายได้มากขึ้น และเราต้องเริ่ม build pot
  <br><b>• สิ่งที่ต้องจำไว้:</b> ถ้า river เปิด 7 หรือ 8 ให้ระวังทันที — นี่คือ "ใบอันตราย" ที่บันทึกไว้ล่วงหน้าได้
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า turn เป็น K → เราได้ two pair, เบทใหญ่ขึ้น. ถ้า turn เติม flush draw → ⅔-¾ เพื่อ charge`
},
{
  id:'cgh6d', cat:'postflop', step:'4/5', hidden:true, nextSpotId:'cgh6e',
  stack:'100bb',
  pot:19.5, toCall:0,
  board:['Ad','9h','6c','5d','7h'], hero:['Ac','Kd'], heroLine:'UTG • 100bb',
  stacks:[['UTG',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'YOU',a:'raise',amt:'2.5'},{pos:'HJ CO BTN SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'2'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'bet',amt:'5'},{pos:'BB',a:'call'}]},
    {name:'River', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'River <b>7♥</b> — ใบที่ทำให้ 8 ตี straight (5-6-7-8-9). BB check ตาที่ 3. เราถือ TPTK — เบทไหม?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Bet ⅓ pot (~6.5bb) = thin value ที่ต้องระวัง</b> — BB check 3 ครั้ง range เขา capped ที่ 9x/6x/Ax อ่อน ซึ่งยังจ่ายเบทเล็กได้
  <br>แต่ใบ 7♥ เป็นใบอันตราย: ใครก็ตามที่ถือ 8 ตอนนี้มี straight — <b>นี่คือเหตุผลที่ต้องลด size ลงเหลือ ⅓</b> ไม่ใช่ ⅔
  <br><b>• หลักการ:</b> board ยิ่งอันตราย value bet ยิ่งต้องเล็ก เพื่อให้ "ราคาที่เราเสียตอนโดนแซง" ถูกที่สุด
  <br><b>• Check ก็รับได้ (ok):</b> ถ้าคู่ต่อสู้เป็นคนที่ check-raise บ่อย การ check back เพื่อ showdown ฟรีก็ป้องกันความเสียหายได้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• มือที่แซงเราไปแล้ว:</b> ทุกมือที่มีเลข 8 (5-6-7-8-9 straight — 88, 86s, 87s, T8s), 4-3 ที่ตี 3-4-5-6-7, T8 ที่ตี 6-7-8-9-T, 66/99/55/77 (set), A9/A6 (two pair) — brute-force บอกว่า 277 จาก 990 combos ชนะเรา
  <br><b>• มือที่ยังจ่ายเรา:</b> 9x (A9 แพ้เรา แต่ K9/T9 จ่าย), 6x, Ax kicker แย่กว่า, pocket 22-44 ที่ hero-call
  <br><b>• ทำไมยังต้องเบท:</b> ถ้า check ทุกครั้งที่ board น่ากลัว เราจะไม่เก็บ value จาก 9x/6x เลย — และ 9x คือส่วนใหญ่ของ range ที่ call มาถึงตรงนี้
  <br><b>• เตรียมแผนล่วงหน้า:</b> ถ้าเบท ⅓ แล้วโดน raise ใหญ่ → เราจะพับ (ราคาที่เสียแค่ 6.5bb คือสิ่งที่ทำให้ไลน์นี้ปลอดภัย)`
},
{
  id:'cgh6e', cat:'postflop', step:'5/5', hidden:true,
  stack:'100bb',
  pot:56, toCall:23.5,
  board:['Ad','9h','6c','5d','7h'], hero:['Ac','Kd'], heroLine:'UTG • 100bb',
  stacks:[['UTG',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'YOU',a:'raise',amt:'2.5'},{pos:'HJ CO BTN SB',a:'fold'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'2'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'bet',amt:'5'},{pos:'BB',a:'call'}]},
    {name:'River', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'bet',amt:'6.5'},{pos:'BB',a:'raise',amt:'30'}]}
  ],
  q:'เราเบท 6.5 → BB <b>check-raise เป็น 30bb!</b> จ่ายอีก 23.5 เข้า pot 56. TPTK พอไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'23.5bb'},{k:'shove',label:'All-in',sub:'84bb'}],
  best:0,
  reveal:{pos:'BB', cards:['8s','8d'], note:'เราพับ — BB เปิด 8♠8♦ = straight 5-6-7-8-9<br>พับถูก: ประหยัด 23.5bb'},
  result:'lose',
  why:`<b>เฉลย: Fold</b> — check-raise ที่ <b>river</b> คือ action ที่มี bluff น้อยที่สุดในโป๊กเกอร์ โดยเฉพาะจากผู้เล่นที่ check-call มา 2 street
  <br>เราเบทเล็ก (⅓) เขากลับ raise ใหญ่ = เขาต้องการ value ไม่ใช่การไล่เรา. ใบ 7♥ ที่เพิ่งลงเปิดทางให้ 88/8x ตี straight พอดี
  <br><b>• เลข:</b> จ่าย 23.5 ชิง 79.5 = ต้องถูก 30% แต่ range check-raise river ตรงนี้คือ straight/set/two pair เกือบทั้งหมด — TPTK ชนะแทบไม่ได้เลย
  <br><br>🏁 <b>จบมือ:</b> เราพับ BB เปิด <b>8♠8♦</b> — straight 5-6-7-8-9 ตั้งแต่ river ลง
  <br><span class="k">มือนี้เสีย 16bb</span> · ถ้า call จะเสีย 39.5bb · ถ้า all-in จะเสียทั้ง 100bb`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไม TPTK ถึงพับได้ไม่ยากถ้าคิดเป็น range:</b> เราไม่ได้ถามว่า "ไพ่เราแข็งไหม" แต่ถามว่า "range ที่ raise เราตรงนี้มีอะไรบ้าง" — 88, 86s, 87s, 66, 99, A9 ทั้งหมดชนะเรา ส่วน bluff ต้องเป็นคนที่ check-call 2 street ด้วยขยะแล้วเพิ่งกล้าที่ river ซึ่งหายากมาก
  <br><b>• เราจ่ายค่าข้อมูลไปแค่ 6.5bb:</b> นี่คือประโยชน์ของการเบท ⅓ บน board อันตราย — ถ้าเบท ⅔ (13bb) แล้วโดน raise เราจะเสียมากกว่าและ pot odds จะล่อให้ call ผิด
  <br><b>• สัญญาณที่ต้องจำ:</b> (1) check-raise ที่ river (2) หลัง board เปลี่ยนแบบเปิดทาง straight/flush (3) จากคนที่เล่น passive มาตลอด = fold ได้เกือบตลอด
  <br><b>• สรุปมือ:</b> เริ่ม 100bb → จบ 84bb. เล่นถูกทุกตา ปิดจ็อบด้วยการ "ไม่จ่ายค่าความอยากรู้" — TPTK ไม่ใช่มือที่ต้องไปถึง showdown ทุกครั้ง`
},

/* ============================================================
   มือ 7 — BTN A♦A♠ · 4-bet pot → เดินแผน 3 street → ได้ทั้งกอง
   ============================================================ */
{
  id:'cgh7a', cat:'preflop', step:'1/5', nextSpotId:'cgh7b',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Ad','As'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราอยู่ BTN', acts:[{pos:'UTG HJ CO',a:'fold'}]}],
  q:'A♦A♠ บน BTN — fold มาถึงเรา. มือที่ดีที่สุดของเกม เริ่มยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise 2.5bb (size เดียวกับ range ทั้งหมด)</b> — จุดสำคัญไม่ใช่ว่า "raise ไหม" แต่คือ <b>raise ด้วย size เดียวกับที่เราเปิดมือธรรมดา</b>
  <br>ถ้าเราเปิด AA ด้วย 4bb แต่เปิด 76s ด้วย 2.5bb คนสังเกตจะอ่านออกทันทีและเราจะไม่มีวันได้กองจากใคร
  <br><b>• ทำไมไม่ limp-reraise:</b> เป็นไลน์ที่ดูฉลาดแต่เสีย EV — เมื่อทุกคน fold หลัง limp เราได้แค่ 1.5bb แทนที่จะได้ pot ที่ใหญ่กว่า`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Balance คือเหตุผลเดียว:</b> AA ทำกำไรจากการที่คู่ต่อสู้ไม่รู้ว่าเรามีอะไร — วิธีเดียวที่รักษาสิ่งนี้คือ "ทำเหมือนทุกมือ"
  <br><b>• AA จาก BTN ได้เปรียบสองชั้น:</b> ไพ่ดีที่สุด + ตำแหน่งดีที่สุด. โอกาสที่ blinds จะ 3-bet มาก็ยิ่งดี เพราะเราตั้ง 4-bet pot ที่เราเป็นต่อมหาศาลได้
  <br><b>• สถิติที่ควรรู้:</b> AA ชนะ heads-up ~85% แต่ vs 4 คนเหลือ ~55% — การ raise คือการ "ซื้อความเป็นต่อ" ด้วยการตัดคนออก
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ไม่มี — AA raise เสมอ. สิ่งเดียวที่ปรับคือ size ให้ตรงกับ range ของโต๊ะนั้น`
},
{
  id:'cgh7b', cat:'preflop', step:'2/5', hidden:true, nextSpotId:'cgh7c',
  stack:'100bb',
  pot:14, toCall:8.5,
  hero:['Ad','As'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'3bet',amt:'11'}]}],
  q:'BB <b>3-bet เป็น 11bb</b> — เราจ่ายอีก 8.5 เข้า pot 14. AA เล่นยังไงต่อ?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'8.5bb'},{k:'raise',label:'4-Bet',sub:'24bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: 4-Bet 24bb</b> — ตรงนี้คือจุดที่ AA ทำเงินจริง: BB 3-bet OOP ด้วย range ที่มีทั้ง value และ bluff (A5s/K5s/suited connectors)
  <br>4-bet ทำให้ (1) pot ใหญ่ตอนเราเป็นต่อ ~85% (2) <span class="k">SPR</span> ต่ำลงเหลือ ~1.5 = เล่น postflop ง่ายมาก (3) bluff ของเขาจ่ายค่าผ่านทางหรือพับทิ้ง dead money
  <br><b>• Call ก็ทำได้ (ok):</b> เก็บ range ให้ดูอ่อน + ปล่อยให้เขา barrel — ใช้ได้ vs คนที่ bluff หนัก แต่ default คือ 4-bet`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Size 24bb (~2.2x ของ 3-bet):</b> มาตรฐานของ 4-bet IP — ใหญ่พอจะ commit เขาบางส่วน แต่เล็กพอให้ bluff ของเขายัง call/5-bet ได้
  <br><b>• SPR หลัง 4-bet ถูก call:</b> pot 48.5, เหลือ 76 → SPR 1.57 = "เบท 2-3 ตาแล้วชิปหมดพอดี" ซึ่งเป็นสถานการณ์ที่ overpair ชอบที่สุด
  <br><b>• ถ้า BB 5-bet all-in:</b> snap call ทันที (AA vs range 5-bet ใดๆ ก็เป็นต่อ)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> vs nit ที่ 3-bet เฉพาะ QQ+ → 4-bet ยังถูกแต่จะโดนพับน้อย. vs maniac → 4-bet เล็กลงหน่อยเพื่อ induce`
},
{
  id:'cgh7c', cat:'postflop', step:'3/5', hidden:true, nextSpotId:'cgh7d',
  stack:'100bb',
  pot:48.5, toCall:0,
  board:['Kc','8d','3s'], hero:['Ad','As'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'3bet',amt:'11'},{pos:'YOU',a:'4bet',amt:'24'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'BB call 4-bet → Flop K♣8♦3♠ (แห้ง). pot 48.5bb เราเหลือ 76bb (SPR 1.6). BB check',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ⅓ pot (~16bb)</b> — ใน 4-bet pot ที่ SPR 1.6 เราไม่ต้องรีบอัด: <b>เบท ⅓ สามตา = ชิปหมดกองพอดี</b>
  <br>range ที่ call 4-bet ของ BB คือ QQ-TT, AK, AQs, และ bluff ที่กล้า — K♣8♦3♠ ไม่ตีเข้ามือพวกนี้มากนัก และ AA ยังนำเกือบทั้งหมด
  <br><b>• เบทเล็กช่วยยังไง:</b> ทำให้ TT/JJ/QQ ที่กลัวยัง call ได้ และทำให้ AK (ที่ตี top pair) ไม่ต้องพับ — สองกลุ่มนี้คือเงินของเรา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• SPR กับการวางแผน:</b> SPR 1.6 หมายถึงเราจ่ายได้ ~3 ตาเล็ก หรือ 2 ตากลาง ก่อนหมดกอง — วางแผนตั้งแต่ flop ว่าจะเอาชิปเข้ากองแบบไหน
  <br><b>• มือที่ชนะเราตอนนี้:</b> KK (3 combos, ส่วนมาก 5-bet ไปแล้ว), 88/33 (set) — น้อยมากจนเรา "เล่นเพื่อ stack" ได้เต็มที่
  <br><b>• ทำไมไม่ check เพื่อ trap:</b> SPR ต่ำแบบนี้การ check เสียหนึ่ง street เต็มๆ และไม่ได้ทำให้ range เราปลอดภัยขึ้นเลย
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า flop เป็น K♠Q♠J♠ → AA ต้องระวังมาก อาจ check. ถ้า flop A-x-x (เราตี set) → เบทเล็กเหมือนกันเพื่อให้เขาตามมา`
},
{
  id:'cgh7d', cat:'postflop', step:'4/5', hidden:true, nextSpotId:'cgh7e',
  stack:'100bb',
  pot:80.5, toCall:0,
  board:['Kc','8d','3s','5h'], hero:['Ad','As'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'3bet',amt:'11'},{pos:'YOU',a:'4bet',amt:'24'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'16'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'Turn 5♥ brick — BB check อีกครั้ง. pot 80.5bb เราเหลือ 60bb. เดินแผนต่อยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'shove',label:'All-in',sub:'60bb'}],
  best:2, ok:[3],
  why:`<b>เฉลย: Bet ½ pot (~40bb)</b> — เหลือ 60bb ใน pot 80.5 การเบท 40 ทำให้ river เหลือ 20bb ที่ <b>all-in ได้แบบที่เขาต้อง call</b>
  <br>นี่คือการวางแผน <span class="k">geometric</span>: แบ่งชิปที่เหลือให้ลงกองครบใน 2 ตา แทนที่จะ jam ทีเดียวจนเขาพับ
  <br><b>• All-in ตอนนี้ก็ได้ (ok):</b> 60 เข้า pot 80.5 = ¾ pot ซึ่งก็สมเหตุผล แต่ Kx/QQ/JJ พับได้ง่ายกว่าเมื่อเจอ jam
  <br><b>• อย่าลืม:</b> BB call 4-bet แล้ว call flop = range เขาแข็งพอที่จะจ่ายอีก 2 ตา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• คณิตของ geometric sizing:</b> ต้องการเอา 60bb ลงกองใน 2 ตา → เบท ~½ pot ที่ turn แล้ว jam ส่วนที่เหลือที่ river ทำให้ทั้งสองตาเป็นราคาที่ "จ่ายได้"
  <br><b>• จิตวิทยาของ jam:</b> คนพับ top pair ต่อ all-in ง่ายกว่าพับต่อเบท ½ pot สองครั้ง — การแบ่งเบทคือการ "ต้มกบ"
  <br><b>• ถ้าโดน check-raise all-in:</b> AA ยัง call (range check-raise ตรงนี้คือ set/KQ ที่กล้า + bluff — เรามี equity พอเสมอใน 4-bet pot SPR ต่ำ)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า turn เป็น Q/J (เติม straight/two pair ให้เขา) → ยังเบทแต่พร้อมชะลอ. ถ้า turn เป็น A (เราตี set) → เบทเหมือนเดิม`
},
{
  id:'cgh7e', cat:'postflop', step:'5/5', hidden:true,
  stack:'100bb',
  pot:160.5, toCall:0,
  board:['Kc','8d','3s','5h','2c'], hero:['Ad','As'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'SB',a:'fold'},{pos:'BB',a:'3bet',amt:'11'},{pos:'YOU',a:'4bet',amt:'24'},{pos:'BB',a:'call'}]},
    {name:'Flop', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'cbet',amt:'16'},{pos:'BB',a:'call'}]},
    {name:'Turn', acts:[{pos:'BB',a:'check'},{pos:'YOU',a:'bet',amt:'40'},{pos:'BB',a:'call'}]},
    {name:'River', acts:[{pos:'BB',a:'check'}]}
  ],
  q:'River 2♣ brick — BB check. pot 160.5bb เราเหลือ 20bb (กองสุดท้าย). ปิดยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'10bb'},{k:'shove',label:'All-in',sub:'20bb'}],
  best:2,
  reveal:{pos:'BB', cards:['Kh','Qh'], note:'call all-in แล้วเปิด K♥Q♥ (top pair)<br>— AA เราชนะทั้งกอง'},
  result:'win',
  why:`<b>เฉลย: All-in 20bb</b> — เหลือ 20bb ใน pot 160.5 = คู่ต่อสู้ต้องจ่ายแค่ 12% ของ pot เพื่อดูไพ่เรา <b>เขาต้อง call ด้วยทุกอย่างที่มี pair</b>
  <br>นี่คือกำไรฟรี: ไม่มีมือไหนที่ call flop + call turn ใน 4-bet pot แล้วจะพับราคานี้ — ถึงเขาจะรู้ว่าแพ้ก็ยังต้องจ่าย
  <br><b>• เบท 10 คือความผิดพลาด:</b> ทิ้ง 10bb ฟรีโดยไม่ได้อะไรเพิ่ม — เขา call 20 เท่ากับ call 10
  <br><br>🏁 <b>จบมือ — Showdown:</b> BB call all-in เปิด <b>K♥Q♥</b> top pair — AA เราชนะ
  <br><span class="k">มือนี้เก็บ +100bb (double up)</span> · open → 4-bet → เบท ⅓ → ½ → jam ตามแผนที่วางไว้ตั้งแต่ flop`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไมแผนถึงเวิร์ก:</b> ตั้งแต่ flop เรารู้ว่า SPR 1.6 = ต้องเอา 76bb ลงกองใน 3 ตา จึงแบ่งเป็น 16 → 40 → 20 ทุกตาเป็นราคาที่ Kx จ่ายได้ ไม่มีตาไหนที่ทำให้เขาตกใจพับ
  <br><b>• เปรียบเทียบถ้า jam flop:</b> jam 76 เข้า pot 48.5 = overbet ที่ KQ พับได้ง่าย → เราจะได้แค่ 48.5 แทนที่จะได้ 100
  <br><b>• ยืนยัน showdown:</b> K♣8♦3♠5♥2♣ — AA = pair of aces ชนะ KQ = pair of kings (แพ้เราถึง 860 จาก 990 combos). มือที่ชนะเราคือ set (KK/88/55/33/22), two pair และ 4-6 ที่ตี straight — ล้วนแทบไม่อยู่ใน range ที่ call 4-bet (KK ส่วนใหญ่ 5-bet ไปตั้งแต่ preflop)
  <br><b>• สรุปตัวเลข:</b> เริ่ม 100bb → จบ 200bb. บทเรียนคือ <b>"AA ไม่ได้ทำเงินเพราะเป็น AA แต่ทำเงินเพราะวางแผน sizing ให้เขาจ่ายได้ทุกตา"</b>`
},

/* ============================================================
   มือ 8 — CO J♥J♠ · overpair → K ที่ turn → bluff-catch call ที่ river
   ============================================================ */
{
  id:'cgh8a', cat:'preflop', step:'1/5', nextSpotId:'cgh8b',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Jh','Js'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[{name:'Preflop', note:'มือใหม่ · เราอยู่ CO', acts:[{pos:'UTG HJ',a:'fold'}]}],
  q:'J♥J♠ ที่ CO — UTG/HJ พับมาถึงเรา. เปิดยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise 2.5bb</b> — JJ เป็น top 3% ของไพ่ เปิดจาก CO ได้สบาย (CO open range ~27%)
  <br><b>• สิ่งที่ต้องรู้ล่วงหน้าเกี่ยวกับ JJ:</b> มันคือ "overpair ที่กลัวได้ง่าย" — flop จะมี A, K หรือ Q ประมาณ <b>57%</b> ของเวลา
  <br>การเล่น JJ ให้ดีคือการรู้ว่าเมื่อไหร่มันคือ value hand และเมื่อไหร่มันแค่ <span class="k">bluff-catcher</span>`,
  deep:`<b>เจาะลึก</b><br>
  <b>• JJ vs range ที่ call:</b> เป็นต่อ TT ลงมา, flip vs AK/AQ, เป็นรอง QQ+ — โดยรวมเป็นต่อ range CO open ที่กว้าง
  <br><b>• ถ้าโดน 3-bet:</b> JJ call ได้เกือบเสมอที่ 100bb (มี set value + equity vs bluff), 4-bet เป็น mix vs คน 3-bet บ่อย
  <br><b>• เลขที่ควรจำ:</b> pocket pair ตี set แค่ 12% ที่ flop — ส่วนใหญ่มูลค่าของ JJ มาจากการเป็น overpair/bluff-catcher ไม่ใช่การตี set
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ไม่มี — JJ open เสมอจาก CO. สิ่งที่ต่างคือแผน postflop เมื่อ overcard ลง`
},
{
  id:'cgh8b', cat:'postflop', step:'2/5', hidden:true, nextSpotId:'cgh8c',
  stack:'100bb',
  pot:6.5, toCall:0,
  board:['9d','6d','3s'], hero:['Jh','Js'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'SB BB',a:'fold'}]},
    {name:'Flop', note:'ตาคุณ — OOP เล่นก่อน (BTN มี position)', acts:[]}
  ],
  q:'BTN call → Flop 9♦6♦3♠ (มี flush draw ♦). JJ เป็น <b>overpair</b>. pot 6.5bb — เริ่มยังไง?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ⅔ pot (~4.5bb)</b> — board นี้ <b>เปียก</b>: มี flush draw ♦ และ straight draw (57/78/T8) เต็มไปหมด
  <br>JJ เป็น overpair ที่นำอยู่ตอนนี้ แต่จะโดนแซงบ่อยถ้าให้ draw เห็นไพ่ถูกๆ — <span class="k">charge the draw</span> คือหน้าที่หลักของเบทนี้
  <br><b>• กฎ sizing:</b> board แห้ง → เบทเล็ก · board เปียก + เรามีมือแข็ง → เบทใหญ่ (⅔-¾)
  <br><b>• ทำไมไม่ check:</b> เราอยู่ OOP กับคนที่มี position ถ้า check เขาจะเบทฟรีทุกตาและเราจะไม่รู้เลยว่าอยู่ตรงไหน`,
  deep:`<b>เจาะลึก</b><br>
  <b>• นับ draw ที่มาได้:</b> flush ♦ 9 outs, straight draw (78, 57, T8, 45) อีกหลาย combo — รวมแล้ว range ของ BTN มี equity สูงถ้าได้ดูไพ่ฟรี
  <br><b>• ⅓ ก็ใช้ได้ (ok):</b> ทฤษฎีสมัยใหม่ใช้ size เล็กทั้ง range บนบางบอร์ด แต่ vs ผู้เล่นทั่วไปที่ call ทุก draw การเบทใหญ่ทำเงินตรงกว่า
  <br><b>• มือที่ชนะเราตอนนี้:</b> 99/66/33 (set — 9 combos), 96s/63s (two pair) — น้อยกว่า draw ที่เราต้องเก็บเงินมาก
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> board 9♠6♣3♥ rainbow → เบท ⅓ พอ. board A♦9♦3♦ → JJ เป็นแค่ bluff-catcher ควร check`
},
{
  id:'cgh8c', cat:'postflop', step:'3/5', hidden:true, nextSpotId:'cgh8d',
  stack:'100bb',
  pot:15.5, toCall:0,
  board:['9d','6d','3s','Kc'], hero:['Jh','Js'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'SB BB',a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'4.5'},{pos:'BTN',a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP เล่นก่อน', acts:[]}
  ],
  q:'BTN call → Turn <b>K♣</b> (overcard). pot 15.5bb เราเหลือ 93bb. JJ ทำไงต่อ?',
  opts:[{k:'check',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'½ pot'}],
  best:0,
  why:`<b>เฉลย: Check</b> — ใบ K ตีเข้า range float ของ BTN เต็มๆ (KQ/KJs/KTs/K9s ล้วน call flop ได้) ในขณะที่ JJ ไม่ได้ดีขึ้นเลย
  <br>ถ้าเบทต่อ: Kx จะ call หรือ raise (เราเสียเงิน), ส่วนมือที่เราชนะ (draw ♦, 7x/8x) จะพับ — <b>เบทแล้วได้ผลลัพธ์แย่ทั้งสองทาง</b>
  <br>JJ เปลี่ยนสถานะเป็น <span class="k">bluff-catcher</span> แล้ว: หน้าที่ใหม่คือไปให้ถึง showdown ด้วยราคาที่ถูกที่สุด
  <br><b>• Check ยังได้ข้อมูล:</b> ถ้าเขาเบท เราจะรู้ว่าต้องจ่ายเท่าไรและตัดสินใจจากราคานั้น`,
  deep:`<b>เจาะลึก</b><br>
  <b>• หลักการ "หยุดเบทเมื่อเปลี่ยนสถานะ":</b> เมื่อมือเราเปลี่ยนจาก value เป็น bluff-catcher ต้องเปลี่ยนไลน์จาก bet เป็น check-call ทันที — ไม่ใช่เบทต่อเพราะ "ยังเป็น overpair อยู่นะ" (มันไม่ใช่แล้ว)
  <br><b>• เราบล็อกอะไร:</b> ไม่บล็อก Kx เลย แต่บล็อก JJ/KJ นิดหน่อย — combo Kx ของเขาอยู่ครบ
  <br><b>• ข้อดีของ check ด้วยมือกลาง:</b> ทำให้ range check ของเราไม่ได้มีแต่ขยะ (มี JJ ปนอยู่) เขาจึง bluff เราได้ไม่ฟรี
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า turn เป็น 2♣ (brick) → เบทต่อ ½ เก็บ value. ถ้า turn เป็น ♦ ใบที่ 3 → check เหมือนกันแต่ต้องพร้อมพับมากขึ้น`
},
{
  id:'cgh8d', cat:'postflop', step:'4/5', hidden:true, nextSpotId:'cgh8e',
  stack:'100bb',
  pot:23.5, toCall:8,
  board:['9d','6d','3s','Kc'], hero:['Jh','Js'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'SB BB',a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'4.5'},{pos:'BTN',a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU',a:'check'},{pos:'BTN',a:'bet',amt:'8'}]}
  ],
  q:'เรา check → BTN เบท 8bb เข้า pot 15.5 (~½ pot). จ่าย 8 ชิง 23.5 — เอาไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'8bb'},{k:'raise',label:'Raise',sub:'24bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — ราคา 8 เข้า pot 23.5 = ต้องการ <span class="k">34%</span> ซึ่ง JJ มีเกินสบายๆ vs range เบทของ BTN
  <br>เขาเบท turn ด้วยทั้ง Kx (value), flush draw ♦ (semi-bluff), และ 7x/8x/QJ ที่พลาด — <b>เกินครึ่งของ range นั้นแพ้ JJ อยู่</b>
  <br><b>• ทำไมไม่ raise:</b> raise ทำให้เหลือแต่ Kx ขึ้นไป (มือที่ชนะเรา) และไล่ bluff ทั้งหมดออก — ทำลายมูลค่าของ bluff-catcher
  <br><b>• ทำไมไม่ fold:</b> ราคานี้ถูกเกินกว่าจะทิ้ง overpair ที่ยังชนะ draw ทุกตัว`,
  deep:`<b>เจาะลึก</b><br>
  <b>• สิ่งที่ต้องวางแผนตอนนี้:</b> ถ้า call turn แล้ว river เขาเบทอีก เราจะทำยังไง — ตอบให้ได้ก่อน call. คำตอบ: ขึ้นกับใบ river และ size (river ♦ = ระวัง, brick = call ต่อได้)
  <br><b>• Range เบท turn ของ BTN หลังเรา check:</b> คนที่มี position มักเบทกว้างเมื่อเจอ check — Kx ~30%, draw ~35%, air/มือกลาง ~35%
  <br><b>• ทำไม bluff-catcher ต้องเล่น passive:</b> มูลค่าทั้งหมดของมันมาจากการ "ให้เขา bluff ต่อ" — ทุก action ที่แข็ง (raise) คือการปิดประตูตัวเอง
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้าเขาเบท ¾-pot ขึ้นไป → JJ marginal ลงมาก. ถ้ามี 2 คนในหม้อ → fold ง่ายขึ้นมาก`
},
{
  id:'cgh8e', cat:'postflop', step:'5/5', hidden:true,
  stack:'100bb',
  pot:55.5, toCall:24,
  board:['9d','6d','3s','Kc','2h'], hero:['Jh','Js'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ',a:'fold'},{pos:'YOU',a:'raise',amt:'2.5'},{pos:'BTN',a:'call'},{pos:'SB BB',a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU',a:'cbet',amt:'4.5'},{pos:'BTN',a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU',a:'check'},{pos:'BTN',a:'bet',amt:'8'},{pos:'YOU',a:'call'}]},
    {name:'River', acts:[{pos:'YOU',a:'check'},{pos:'BTN',a:'bet',amt:'24'}]}
  ],
  q:'River 2♥ — <b>flush ♦ พลาด</b>. เรา check, BTN อัด 24bb เข้า pot 31.5 (~¾). JJ จ่ายไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'24bb'},{k:'raise',label:'Raise',sub:'72bb'}],
  best:1,
  reveal:{pos:'BTN', cards:['Ad','7d'], note:'call แล้วเขาเปิด A♦7♦ — nut flush draw ที่พลาด<br>JJ จับ bluff ได้'},
  result:'win',
  why:`<b>เฉลย: Call (bluff-catch)</b> — river 2♥ ทำให้ <b>flush draw ♦ ทั้งหมดพลาด</b> — และ draw พวกนั้นคือส่วนใหญ่ของ range ที่เบท turn
  <br>คนที่ถือ A♦x♦ / Q♦J♦ / T♦8♦ ตอนนี้มีแค่ high card และ <b>ทางเดียวที่จะชนะคือ bluff</b> — เขาจึงอัดหนัก
  <br><b>• เลข:</b> จ่าย 24 ชิง 55.5 = ต้องถูก 43%... ต้องการ bluff ~43% ของ range เขา ซึ่ง <b>สมเหตุผลมาก</b> เมื่อ draw พลาดเยอะขนาดนี้
  <br><b>• สิ่งที่ต่างจากมือ 4 (QQ ที่เราพับ):</b> ตรงนั้น board ไม่มี draw ที่พลาด → bluff น้อย. ตรงนี้มี draw พลาดเต็มไปหมด → bluff เยอะ. <b>board ตัดสิน ไม่ใช่ความแข็งของไพ่เรา</b>
  <br><br>🏁 <b>จบมือ — Showdown:</b> BTN เปิด <b>A♦7♦</b> = nut flush draw ที่พลาด — JJ จับ bluff ได้
  <br><span class="k">มือนี้เก็บ +39bb</span> · เบทใหญ่ตอน board เปียก → check เมื่อ K ลง → call 2 ตาด้วย bluff-catcher`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• วิธีตัดสินใจ bluff-catch ใน 10 วินาที:</b> (1) draw อะไรเพิ่งพลาดบ้าง? (2) เขาถือ draw พวกนั้นได้กี่ combo? (3) ราคาที่เราต้องถูกคือเท่าไร? — ถ้า (2) มากกว่า (3) ก็ call
  <br><b>• ทำไม JJ ถึง call ได้ทั้งที่มี K บนบอร์ด:</b> เพราะเราไม่ได้ call เพื่อชนะ Kx — เรา call เพื่อชนะ draw ที่พลาด ซึ่งมี combo มากกว่า Kx ในไลน์นี้
  <br><b>• ยืนยัน showdown:</b> 9♦6♦3♠K♣2♥ — JJ = pair of jacks ชนะ A♦7♦ = A-high. Kx ทุกตัวจะชนะเรา แต่ Kx ส่วนใหญ่จะเบทเล็กกว่านี้ที่ river (ต้องการให้เรา call)
  <br><b>• Sizing เป็นเบาะแส:</b> ¾ pot จากคนที่ถือ Kx ธรรมดา = ใหญ่เกินไป (เขาอยากได้ call จาก 9x). size ใหญ่ = polarized = ไม่ nuts ก็ bluff
  <br><b>• สรุปมือ:</b> เริ่ม 100bb → จบ ~139bb. กำไรมาจากการ "กล้าจ่ายเมื่อเลขบอกให้จ่าย" ซึ่งเป็นทักษะเดียวกับการ "กล้าพับเมื่อเลขบอกให้พับ" ในมือ 4`
},

];
