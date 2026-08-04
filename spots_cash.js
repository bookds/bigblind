/* ============================================================
   BigBlind — Cash Game Spot Library (6-max, 100bb default)
   ============================================================ */

const CASH_SPOTS = [

/* ==================== PREFLOP ==================== */
{
  id:'cg_pf1', cat:'preflop', step:'1/4', nextSpotId:'cg_fl1',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Ah','Jc'], heroLine:'BTN • 100bb (6-max)',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'}]}],
  q:'A♥J♣ บน BTN — ทุกคน fold มาถึงเรา จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise</b> — AJo บน BTN เป็น open ที่ชัดเจน BTN opening range ~45% รวม AJo ทุก combo
  <br>มีแค่ SB/BB เหลือ และเรามี <span class="k">position</span> ตลอดเกม postflop ถ้าโดน call
  <br><b>• Range SB/BB:</b> defend range ของ BB กว้าง (~35-40%) ดังนั้นเราจะโดน call และ OOP ต่อกัน — แต่ AJo แข็งพอและ BTN position ช่วยชดเชย`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range คู่ต่อสู้ (BB defend):</b> BB defend กว้างมาก vs BTN — KJo, QTo, 65s, 97s, Axs ล้วน defend ได้. AJo dominate ส่วนใหญ่ (KJ, QJ, JT) และ flip vs pairs เล็ก
  <br><b>• ทางเลือกอื่น:</b> fold คือทิ้ง EV ฟรี AJo มี equity ดีกว่า average BTN open range
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> SB/BB เป็น 3-bet machine (>12%) → ลด size หรือ open-fold บาง combos. 9-max → AJo ใกล้ borderline จาก BTN`
},
{
  id:'cg_pf2', cat:'preflop', step:'1/3', nextSpotId:'cg_h2b',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Ad','Qc'], heroLine:'UTG • 100bb (6-max)',
  streets:[{name:'Preflop', note:'คุณเปิดเป็นคนแรก (5 คนตามหลัง)', acts:[]}],
  stacks:[['UTG',100],['BB',100]],
  q:'A♦Q♣ จาก UTG 6-max — เปิดหรือ fold?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise</b> — AQo เป็น open ชัดเจนจาก UTG 6-max (top ~15-17% range)
  <br>AQo อยู่ well above threshold: dominate AJ/AT/KQ/QJ, flip vs 99-JJ, เป็นรองแค่ KK/AA/AK
  <br><b>• Range คู่ต่อสู้ 3-bet:</b> ถ้าโดน 3-bet แบบ IP (CO/BTN) จาก UTG open เราเจอ range แน่น (~QQ+, AKs) — AQo อยู่ขอบที่ต้อง fold vs 3-bet (close spot)`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range คู่ต่อสู้ (3-bet vs UTG):</b> CO/BTN 3-bet vs UTG มักเป็น linear value range (QQ+, AKs, AKo บางส่วน) — AQo vs range นั้นมีประมาณ 30-35% equity เท่านั้น ถ้า stack 100bb: fold 3-bet
  <br><b>• ทางเลือกอื่น:</b> raise แล้ว fold 3-bet ใหญ่ เป็น standard line ที่ถูกต้อง
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> 9-max UTG → AQo อยู่นอก range ของบาง player. เจอ 3-bet เล็ก (9bb) OOP → call ยากกว่า. AQs (suited) → มี equity + nut potential เพิ่ม`
},
{
  id:'cg_pf3', cat:'preflop', step:'1/4', nextSpotId:'cg_h3b',
  stack:'100bb',
  pot:4, toCall:1.5,
  hero:['9h','7h'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'}]}],
  q:'9♥7♥ ใน BB — BTN เปิด 2.5bb, SB fold จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'1.5bb'},{k:'raise',label:'3-Bet',sub:'9bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — 97s มี <span class="k">pot odds</span> ดีและ playability สูง
  <br>ต้องจ่าย 1.5bb เข้า pot 5.5bb (27%) — 97s มี ~36-38% equity vs BTN wide steal range (~45%) ถ้าโดน call
  <br><b>• Range BTN:</b> open กว้างมาก (K5s, Q7s, 54s ล้วนอยู่ใน range) — 97s เป็นต่อหรือ flip กับหลาย combo`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BTN เมื่อ open 45%:</b> รวม suited connectors ทุก combo, Axs, Kxs, broadway combinations. 97s flop ได้ดีมาก: ต่อ straight (86 หรือ T8), flush (hearts), two pair — vs range กว้างของ BTN implied odds สูง
  <br><b>• ทำไมไม่ 3-bet:</b> 97s เป็น semi-bluff 3-bet ได้ แต่ OOP ทำให้ realize equity ยาก. Call ดีกว่าเพราะใช้ implied odds
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN open tight (25%) → fold (equity ลดลง, อยู่นอก calling range). BTN fold to 3bet มาก → 3-bet bluff คุ้มขึ้น`
},
{
  id:'cg_pf4', cat:'preflop', step:'1/4', nextSpotId:'cg_h4b',
  stack:'100bb',
  pot:4, toCall:2.5,
  hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG', a:'fold'},{pos:'HJ', a:'raise', amt:'2.5'}]}],
  q:'K♠K♦ ที่ CO — HJ เปิด 2.5bb จะทำอย่างไร?',
  opts:[{k:'call',label:'Call',sub:'2.5bb'},{k:'raise',label:'3-Bet',sub:'8bb'}],
  best:1,
  why:`<b>เฉลย: 3-Bet</b> — KK เป็น <span class="k">value 3-bet</span> ชัดเจน ไม่ควร slowplay preflop
  <br>3-bet สร้าง pot ขนาดที่เหมาะสมและ build stacks vs HJ's range. HJ มี TT-QQ, AK, AQ ที่จะ 4-bet หรือ call — ล้วนเสียเปรียบเรา
  <br><b>• Range HJ หลัง 3-bet:</b> 4-bet: AA, AK, KK (dead card). Call: QQ-TT, AQs, AJs. ทั้งหมดเสียเปรียบ KK มาก`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range HJ open (UTG fold → HJ เปิด):</b> ประมาณ top 17-20%: 77+, ATs+, AJo+, KQs, KQo. KK dominate ทุก combo ยกเว้น AA (6 combos)
  <br><b>• ทำไมไม่ Call (slowplay):</b> Call ทำ pot เล็กเกินไปและให้ BTN/SB/BB เข้ามาด้วย (multiway equity ลด + set mining odds ดีขึ้นสำหรับเขา)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> HJ เป็น nit มาก (open 12%) → 3-bet ยังถูกต้องแต่เขา 4-bet มากขึ้น. ถ้า HJ 4-bets → call/5-bet shove ขึ้นอยู่กับ read`
},
{
  id:'cg_pf5', cat:'preflop', step:'1/4', nextSpotId:'cg_h5b',
  stack:'100bb',
  pot:4, toCall:2,
  hero:['Ah','5h'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'}]}],
  q:'A♥5♥ ใน SB — BTN เปิด 2.5bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2bb'},{k:'raise',label:'3-Bet',sub:'9bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: 3-Bet (Call รับได้)</b> — A5s เป็น <span class="k">premium 3-bet bluff</span> จาก SB vs BTN steal
  <br>มี Ace blocker (ลด AA/AK ของ BTN), 3-bet fold equity สูงเพราะ BTN open กว้าง, และถ้าโดน call มี equity + backdoors
  <br><b>• Range BTN หลัง 3-bet:</b> 4-bet: AA/KK/AK. Call: QQ-88, AJs, KQs, suited connectors. เราเป็นต่อหรือ flip กับ call range`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม A5s ดีกว่า A9o สำหรับ 3-bet bluff:</b> suited = มี equity path (flush draw) ถ้าโดน call. A blocker = ลด AA/AK จาก BTN (คน 4-bet). 5 = low card ลด domination. A9o flat ได้ด้วยแต่ 3-bet น้อยกว่า
  <br><b>• Call ใช้ได้ไหม:</b> ใช้ได้แต่ OOP ตลอด hand ทำให้ realize equity ยากกว่า. 3-bet ทำให้เรามี initiative และ fold equity บนหลาย flop
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN fold to 3-bet น้อยมาก (<45%) → 3-bet value น้อยลง, flat มากกว่า. BB เป็น cold-4bet maniac → careful`
},
{
  id:'cg_pf6', cat:'preflop', step:'1/4', nextSpotId:'cg_h6b',
  stack:'100bb',
  pot:6.5, toCall:1.5,
  hero:['Ac','Tc'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BTN',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'call'},{pos:'SB', a:'fold'}]}],
  q:'A♣T♣ ใน BB — CO เปิด, BTN call มาถึงเรา จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'1.5bb'},{k:'raise',label:'Squeeze',sub:'11bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Squeeze</b> — ATs เป็น squeeze ชั้นดีเมื่อมี 2 caller ที่มี range กว้าง
  <br>CO open + BTN cold-call ล้วนมี range กว้าง (มี bluffs เยอะ). Squeeze ขนาด 11bb กดดันทั้งคู่พร้อมกัน มี fold equity สูง
  <br><b>• Range CO+BTN:</b> CO มีประมาณ 22-25% range. BTN cold-call ตัดได้ premium บางส่วน แต่ยังกว้าง. Squeeze แล้วได้ fold บ่อย → +EV`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม Squeeze ดีกว่า Call:</b> Multiway OOP เป็นสถานการณ์เลวร้ายสำหรับ ATs แม้มีไพ่ดี. Squeeze บังคับให้มีคนตัดสินใจ preflop — ถ้า fold ทั้งคู่ = เก็บ 6.5bb ฟรี. ถ้าโดน call หนึ่งคน: HU IP เกือบทั้งหมด
  <br><b>• Size ที่เหมาะสม:</b> 3x BTN's call = 7.5bb อาจเล็กเกิน. 4-4.5x BTN = 10-11bb ดีกว่า (บังคับ fold equity จริง)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN เป็น fish ที่ call ทุกอย่าง → squeeze น้อยกว่า (fold equity หาย). CO/BTN ทั้งคู่ tight → call ได้ด้วย`
},
{
  id:'cg_pf7', cat:'preflop', step:'1/4', nextSpotId:'cg_h7b',
  stack:'100bb',
  pot:12.5, toCall:6.5,
  hero:['Js','Ts'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'raise', amt:'9'},{pos:'BB', a:'fold'}]}],
  q:'J♠T♠ บน BTN — เราเปิด 2.5, SB 3-bet 9bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'6.5bb'},{k:'raise',label:'4-Bet',sub:'22bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — JTs เป็น call ที่ดีมาก vs SB 3-bet (IP ตลอดเกม + implied odds สูง)
  <br>เราอยู่ใน <span class="k">IP</span> ตลอด hand หลัง flop — JTs realize equity ได้ดีมาก: ต่อ straight/flush ได้บน board หลายแบบ
  <br><b>• Range SB 3-bet:</b> SB 3-bet vs BTN มักเป็น merged range (QQ-TT, AK, AQs + bluffs เช่น A2s-A5s, K5s). JTs มี equity ดีและไม่ dominate`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range SB 3-bet vs BTN:</b> กว้างกว่า EP 3-bet มาก เพราะ BTN steal range กว้าง (45%). SB มักรวม suited connectors, suited aces เป็น 3-bet bluffs. JTs แพ้ QQ+, ties บางส่วน แต่ชนะ bluffs + has equity vs value
  <br><b>• Implied odds ของ JTs:</b> ถ้าตี nut straight หรือ flush บน rainbow boards = stack เขาได้. vs SB's QQ บน board JT9 = เก็บได้เต็ม ๆ
  <br><b>• 4-bet bluff ได้ไหม:</b> ได้ (JTs blocks nut straights, has equity ถ้าโดน call) แต่ call ปลอดภัยและ +EV กว่าสำหรับ baseline`
},
{
  id:'cg_pf8', cat:'preflop', step:'1/3', nextSpotId:'cg_h8b',
  stack:'100bb',
  pot:4, toCall:2.5,
  hero:['Tc','9c'], heroLine:'CO • 100bb',
  stacks:[['UTG',100],['CO',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG', a:'raise', amt:'2.5'},{pos:'HJ', a:'fold'}]}],
  q:'T♣9♣ ที่ CO — UTG เปิด 2.5bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2.5bb'},{k:'raise',label:'3-Bet',sub:'8bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — T9s เป็น call ที่ดี vs UTG open ด้วย <span class="k">implied odds</span> สูง
  <br>UTG range แน่น (top ~17%) แต่ T9s มี playability สูง: ต่อ straight (86, J8, Q J87), flush (clubs), two pair บน boards หลายแบบ
  <br><b>• Range UTG:</b> 77+, ATs+, AJo+, KQs, KQo. T9s มีประมาณ 33-35% equity vs range นั้น แต่ implied odds เมื่อ hit = คุ้มมาก`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม Call แทน Fold:</b> T9s vs UTG tight range: equity อาจไม่พอถ้าคิดแบบ direct pot odds (2.5 into 6.5 = 38% needed). แต่ implied odds เมื่อ flop straight/flush หรือ two pair = stack UTG ได้ (~97.5bb มากกว่า pot ปัจจุบัน)
  <br><b>• ทำไมไม่ 3-bet:</b> vs UTG tight range การ 3-bet bluff มี fold equity น้อย และถ้าโดน 4-bet เราเสียเปรียบมาก. T9s ไม่ blocker ที่ดีพอ
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN/SB/BB มีแนวโน้ม cold-4bet → ระวัง (เพิ่มความเสี่ยง). UTG fold to 3bet มาก → 3-bet bluff profitable มากขึ้น`
},
{
  id:'cg_pf9', cat:'preflop', step:'1/4', nextSpotId:'cg_h9b',
  stack:'100bb',
  pot:4, toCall:2,
  hero:['Qh','Jh'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'}]}],
  q:'Q♥J♥ ใน SB — BTN เปิด 2.5bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2bb'},{k:'raise',label:'3-Bet',sub:'9bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: 3-Bet (Call รับได้)</b> — QJs เป็น value 3-bet ที่แข็งแกร่งจาก SB vs BTN wide steal
  <br>QJs dominate มือส่วนใหญ่ใน BTN call range (QT, QJ, JT, J9s) และมี equity ดีแม้โดน 4-bet
  <br><b>• Range BTN หลัง 3-bet:</b> 4-bet: AA/KK/AK (แพง แต่ QJs มีประมาณ 30% equity + fold ได้). Call: JJ-88, AQs-ATs, KQs. QJs flip หรือเป็นต่อ`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BTN (steal กว้าง ~45%):</b> รวม KTo, Q9s, J8s, suited gappers ทุกแบบ. QJs dominate แทบทุก combo ที่ call 3-bet ของ BTN (KQ, AJ, AT มี 3 outs ต่อ BTN)
  <br><b>• Call vs 3-bet trade-off:</b> Call OOP ทำให้ realize equity ยากกว่า แต่ keep BTN's bluffs และ allow multiway (ถ้า BB also calls). 3-bet ทำ pot ใหญ่ + initiative
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN 4-bet มาก (>15%) → mix more calls (ต้องการ IP pot บน flop). เป็น 9-max แทน 6-max → BTN open tight กว่า → 3-bet มีค่าน้อยลง`
},
{
  id:'cg_pf10', cat:'preflop', step:'1/3', nextSpotId:'cg_h10b',
  stack:'100bb',
  pot:4, toCall:1.5,
  hero:['Kd','7d'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'}]}],
  q:'K♦7♦ ใน BB — CO เปิด 2.5bb, ทุกคน fold มาถึงเรา',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'1.5bb'},{k:'raise',label:'3-Bet',sub:'9bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — K7s มี pot odds ดีพอที่จะ defend จาก BB
  <br>ต้องจ่าย 1.5bb เข้า pot 5.5bb = 27%. K7s มี ~37% equity vs CO range (~22%) เพราะมีคู่ K, flush draw, backdoor straight
  <br><b>• Range CO:</b> open ~22-25%: 66+, A9s+, ATo+, KTs+, KJo+, QJs+. K7s มีหลาย flop ที่ดี: K-high boards (top pair), flush boards`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range CO ที่เข้ามาต่อ K7s:</b> CO มี KK, KQ, KJ, KT, K9s+ ที่ dominate เรา (~15 combos) แต่ range ส่วนใหญ่ไม่ถือ K. บน non-K boards เราเล่น flush draw หรือ check/fold
  <br><b>• ทำไมไม่ 3-bet:</b> K7s ไม่ใช่ 3-bet bluff ที่ดี (K blocker ไม่ perfect, 7 ไม่ block อะไร). 3-bet จะโดน 4-bet หรือ fold ได้ไม่ดีพอ
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> CO open tight (15%) → fold (equity ลดลง). CO open กว้าง (30%+) → call สบายขึ้น. K7o (offsuit) → fold vs CO`
},

/* ==================== FLOP ==================== */
{
  id:'cg_fl1', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_t1',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Ks','7d','2c'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♥J♣ บน BTN — Flop K♠7♦2♣ rainbow, BB check — c-bet หรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'½ pot'}],
  best:1,
  why:`<b>เฉลย: C-Bet</b> — K72 rainbow เป็น board ที่ BTN มี <span class="k">range advantage</span> ชัดเจน
  <br>BTN range มี AK, KQ, KJ, TT-KK มากกว่า BB มาก. C-bet กดดัน BB ที่ miss บอร์ด (Q-high, J-high, mid pairs)
  <br><b>• Range BB หลัง check:</b> กว้างมากรวม weak pairs, backdoor draws, ไพ่สูงที่ miss. AJ เรายังมี 6 outs (A, J) ถ้าโดน call`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BB defend vs BTN (กว้าง ~38%):</b> K7s-K2s (2 pair), 77, 22 (sets), Kx, 87s, 65s (gutshots). แต่ส่วนใหญ่ miss K72r. BB มีแค่ ~35% combos ที่ connect กับ board นี้ดี
  <br><b>• AJ เป็นอะไรที่บน K72:</b> Overcards (A,J) + backdoor straight draw. C-bet represent Kx, AK. ถ้าโดน call หรือ raise → fold หรือ reconsider equity
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board สองสี (K♠7♦2♦) → bet smaller (flush draw ใน BB range). BB เป็น frequent check-raiser → check back บ้างเพื่อ balance. Multiway pot → check มากกว่า`
},
{
  id:'cg_fl2', cat:'postflop', step:'1/3', nextSpotId:'cg_h11c',
  stack:'100bb',
  pot:8.5, toCall:3,
  board:['9d','6d','3c'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'}]}
  ],
  q:'K♦8♦ ใน BB — Flop 9♦6♦3♣, BTN c-bet 3bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'3bb'},{k:'raise',label:'Check-Raise',sub:'~14bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Check-Raise (Call รับได้)</b> — K♦8♦ มี <span class="k">flush draw 9 outs</span> + K overcards (3-6 outs) = combo draw ~12-15 outs ≈ 45-50% equity
  <br>Check-raise semi-bluff บน 9♦6♦3♣: fold equity สูงเพราะ BTN มีหลาย air combos ใน c-bet range
  <br><b>• Range BTN c-bet:</b> กว้างมากบน 963 (low board hits BB range มากกว่า BTN) — BTN มี Ax, KK-TT, overcards เยอะที่ fold to check-raise`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BTN c-bet บน 963hh (two-tone):</b> BTN bet กว้าง (>60% freq) เพราะ "they should have equity on any board". แต่ range จริงๆ มีแค่ sets (99, 66, 33), overpairs (TT-AA), 87s/75s (draws), Ax. ส่วนใหญ่ fold to large check-raise
  <br><b>• Check-raise sizing:</b> ราคา 14-16bb ดี: ถ้า fold = เก็บ 8.5bb ฟรี, ถ้าโดน call = pot 28bb+ และ 9 outs ~37% equity บน turn. vs overpairs = มีโอกาส 2 barrel jam turn
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN bet small (2bb = ⅓ pot) → call มากกว่า (pot odds ดีกว่า, ไม่คุ้มเสี่ยง CR). BTN c-bet freq ต่ำ (40%) → call มากขึ้น (range แน่นกว่า)`
},
{
  id:'cg_fl3', cat:'postflop', step:'1/3', nextSpotId:'cg_h12c',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Qh','6d','4c'], hero:['As','Qd'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♠Q♦ ที่ CO — Flop Q♥6♦4♣ rainbow, BB check — ทำอย่างไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'½ pot'}],
  best:1,
  why:`<b>เฉลย: C-Bet</b> — TPTK (Top Pair Top Kicker) บน Q64r: bet เพื่อ value และ protect
  <br>Q64r = board ที่ CO มี range advantage ดี (AQ, KQ, QJ มากกว่า BB). Bet ½ pot ดึง second pair (66, 44), gutshots (57, 35), overpairs ที่ lower (JJ, TT)
  <br><b>• Range BB:</b> ถือ Qx เพียงบางส่วน, 66/44 เป็น sets (แพ้เรา), gutshots, middle pairs. C-bet เก็บ value จาก wide range`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BB check บน Q64r:</b> BB defend กว้าง (38%) รวม Q9s, Q8s, 87s (gutshot), 65s (pair+draw), JJ-TT (float), Kx (backdoor). เราเป็นต่อเกือบทุก combo ใน range นั้น → bet ดึง value ได้ดี
  <br><b>• Size ½ pot = 2.75bb:</b> small enough ที่ BB จะ call กับ second pair + draws กว้าง. Large enough ที่เก็บ value จาก JJ/TT
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board สองสี (Q♥6♦4♦) → bet เพิ่มความเร่งด่วน, same size. BB เป็น donk-lead player → เตรียม call raise. vs dry A-high board: check-back มักดีกว่า (สร้าง pot เล็ก)`
},
{
  id:'cg_fl4', cat:'postflop',
  stack:'100bb',
  pot:8.5, toCall:3,
  board:['As','7d','2c'], hero:['Jc','Jd'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'}]}
  ],
  q:'J♣J♦ ใน BB — Flop A♠7♦2♣, BTN c-bet 3bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'3bb'},{k:'raise',label:'Raise',sub:'9bb'}],
  best:0, ok:[1],
  reveal:{pos:'BTN', cards:['Ah','Kh'], note:'เปิด A♥K♥ = top pair top kicker<br>— fold JJ ของเราถูกต้อง'},
  why:`<b>เฉลย: Fold (Call อยู่บนขอบ)</b> — JJ บน A-high board เป็น <span class="k">dangerous spot</span>
  <br>Ace hit BTN range หนักมาก: AK (12), AQ (12), AJ (12), AT (12), A2s (3) = ~51 combos ที่ beat JJ ทันที. BTN ยัง c-bet กว้างบน A-high board (represent เป็นง่าย)
  <br><b>• Range BTN c-bet บน A72:</b> Ax จำนวนมาก + overpairs (KK, QQ ที่ยังดี) + bluffs. JJ มีประมาณ 26-30% equity vs range ทั้งหมด — แต่ OOP ทำให้ realize ยาก`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BTN บน A72r (c-bet ~75%):</b> AK ชนะ, AQ ชนะ, KK/QQ ชนะ JJ, TT-88 เสียต่อ JJ, bluffs เสียต่อ JJ. Breakdown คร่าวๆ: ~55% ของ c-bet range beat JJ → equity เราแค่ 30-35%
  <br><b>• ทำไม Call ได้บนขอบ:</b> pot odds 3/11.5 = 26%. ถ้า JJ มี equity 30% และ implied odds บางส่วน → marginal call. แต่ OOP + Ace scary turn/river = fold เป็นคำตอบที่ conservative และถูกต้อง
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN c-bet freq สูงมาก (>80%) กับ small size → call ได้ด้วย. BTN เป็น nit ที่ c-bet only value → fold ชัดเจน. เรา IP แทน OOP → call ได้สบายกว่า`
},
{
  id:'cg_fl5', cat:'postflop',
  stack:'100bb',
  pot:17, toCall:6.5,
  board:['Js','8d','2s'], hero:['Ts','9s'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'raise', amt:'9'}]}
  ],
  q:'T♠9♠ บน BTN — Flop J♠8♦2♠, เรา c-bet, BB check-raise 9bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'6.5bb'},{k:'raise',label:'3-Bet Jam'}],
  best:2, ok:[1],
  reveal:{pos:'BB', cards:['Jh','Th'], note:'call all-in ด้วย top pair J<br>— เรามี 15 outs (~54%) เป็นต่อเล็กน้อย'},
  why:`<b>เฉลย: 3-Bet Jam (Call รับได้)</b> — T♠9♠ บน J♠8♦2♠ มี combo draw สุดแรง: OESD (7 หรือ Q ทำ straight) + flush draw (spade ทำ flush) ≈ 15 outs
  <br>15 outs ≈ 54% equity vs BB's check-raise range (ส่วนใหญ่เป็น made hand: sets, two pair, J-pair)
  <br><b>• Range BB check-raise:</b> Sets (JJ, 88, 22), J8s (two pair), J2s (two pair), spade draw, 76s (OESD). เราเป็นต่อหรือ near-50% vs ทุก combo`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Equity breakdown vs BB check-raise:</b> vs JJ (set) ≈ 47% (flush + OESD). vs J8s (two pair) ≈ 52%. vs QTs (flush draw, semi-bluff) ≈ 65%. vs Jx (one pair) ≈ 58%. Average ~54% → ชัดเจนว่า +EV jam
  <br><b>• ทำไม Jam แทน Call:</b> Jam = realize equity ทั้งหมด + fold equity บาง combos. Call = เสี่ยง turn ที่ไม่ดี (blank ลด draw odds, expensive) + บางครั้ง BB checks turn ทำให้ realize ยากขึ้น
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board dry (J♠8♦2♣ rainbow, no spade) → เหลือแค่ OESD ~32% equity → call หรือ fold แทน jam. BB check-raise เล็กมาก (6bb) → call ดีกว่า jam`
},
{
  id:'cg_fl6', cat:'postflop', step:'1/3', nextSpotId:'cg_h15c',
  stack:'100bb',
  pot:19, toCall:0,
  board:['Kd','Jc','4s'], hero:['As','Ad'], heroLine:'SB • 100bb',
  stacks:[['SB',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'A♠A♦ ใน SB (3-bet pot) — Flop K♦J♣4♠, ตาเปิด — bet หรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'½ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: C-Bet ½ pot (Check ก็ได้)</b> — AA ยังเป็น top hand แต่ KJ4 hit BTN flat range ดีมาก
  <br>BTN flat 3-bet กับ KQ, KJ, JJ, TT — ล้วน connect กับ board นี้. Bet ดึง value จาก KQ, TT, Jx
  <br><b>• Range BTN flat 3-bet:</b> KQ (12), KJs (4), JJ (6), TT (6), 99 (6), AJs (4) — ทุก combo ที่กล้า call 3-bet กับ KJ4 บน board = call bet เราได้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม check ก็สมเหตุสมผล:</b> Board KJ4 dangerous มาก vs BTN range ที่ flat — ถ้า check แล้ว BTN bet มา = เราเจอ over-pair หรือ two pair. Check-call ดีกว่า check-fold แน่นอน. แต่ bet = ได้ value จาก draws และ underpairs
  <br><b>• ข้อดีของ c-bet ½ pot (9.5bb):</b> TT-99 จะ call (เราเอา 2 streets vs overpairs). KQ จะ call/raise (เราดีใจทั้งสองกรณี). JJ สอง pair call ก็ยังตามหลังเรา
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board สองสี (K♦J♦4♠) → bet เพื่อ protect flush equity. BTN เป็น trapper → check prudent. บน board A-high แทน K-high → bet ¾ pot (AA = top pair top kicker)`
},
{
  id:'cg_fl7', cat:'postflop', step:'1/3', nextSpotId:'cg_h16c',
  stack:'100bb',
  pot:8.5, toCall:3,
  board:['Td','6d','2c'], hero:['8h','7h'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'bet', amt:'3'}]}
  ],
  q:'8♥7♥ บน BTN — Flop T♦6♦2♣, BB donk lead 3bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'3bb'},{k:'raise',label:'Raise',sub:'9bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — 87s มี equity บน T62: gutshot straight draw (9 ทำ 6-7-8-9-T) + backdoor flush (hearts) ≈ 10-12 effective outs
  <br>BB donk lead บน T62: range ไม่แน่น — รวม Tx (top pair), 66/22 (sets), draws (97s, 75s, flush draws). Call ดี: implied odds สูงถ้า hit
  <br><b>• Range BB donk:</b> Tx ส่วนใหญ่, some draws. 87s มี equity พอ + implied odds ถ้าตี straight หรือ 8-pair บาง boards`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม donk lead บน T62:</b> BB มักมี Tx, 66/22, draws ที่ต้องการ protect หรือ charge ไว้ก่อน BTN c-bets. 87s อยู่ที่ "float" zone: ไม่ได้ hit แต่มี equity + fold equity บน turn
  <br><b>• ทำไมไม่ raise:</b> 87s เป็นแค่ gutshot (4 outs direct) + backdoor. Raise = over-bluff กับ marginal equity. Call ดีกว่าเพราะ IP และรอดู turn ก่อน
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า 87s = flush draw ด้วย (8♦7♦) + board สองสี → raise semi-bluff ดีมาก. BB donk กับ small size บน scary board → raise to take pot บ่อยกว่า`
},
{
  id:'cg_fl8', cat:'postflop', step:'1/3', nextSpotId:'cg_h17c',
  stack:'100bb',
  pot:19.5, toCall:0,
  board:['Qc','7d','3s'], hero:['As','Kc'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'raise', amt:'9'},{pos:'SB', a:'fold'},{pos:'BB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'A♠K♣ ที่ CO (3-bet pot, OOP) — Flop Q♣7♦3♠ rainbow — check หรือ bet?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'½ pot'}],
  best:0,
  why:`<b>เฉลย: Check</b> — AK miss บน Q73r ใน 3-bet pot OOP: <span class="k">pot control</span> ดีที่สุด
  <br>Q73 hit BTN flat range ดีมาก: QJ, QT, Q9s ล้วน call 3-bet จาก BTN. C-bet จะโดน call จาก Qx ทุกครั้งที่เราเป็นรอง (ยกเว้น AK beat 22/33)
  <br><b>• Range BTN หลัง flat 3-bet:</b> QQ (6), KK (6), JJ (6), QJs (4), QTs (4), KQs (4), 77/33 (sets). Q73 = paradise สำหรับ BTN range นี้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม AK ไม่ควร c-bet บน Q73 OOP:</b> เราเหลือแค่ 6 outs (A=3, K=3). pot odds ถ้าโดน raise = ต้องจ่ายแพง. BTN flat range มี Qx เยอะมาก (~30 combos) ที่ call c-bet และเราแพ้ทุก street
  <br><b>• หลัง Check:</b> ถ้า BTN checks back → ฟรี turn (อาจ A หรือ K). ถ้า BTN bets → fold (AK หมด equity). Check-fold ดีกว่า bet-fold เพราะไม่เสีย chips พิเศษ
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board A♣Q♦3♠ → bet (เราตี top pair). Board Q♣7♦3♦ (สองสี) → bet small (represent draws). BTN range ไม่มี Qx (tight 3-bet call range) → c-bet ได้`
},
{
  id:'cg_fl9', cat:'postflop', step:'1/3', nextSpotId:'cg_h18c',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Qh','9d','4c'], hero:['Kc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'K♣Q♠ บน BTN — Flop Q♥9♦4♣, BB check — ทำอย่างไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'½ pot'},{k:'raise',label:'C-Bet',sub:'¾ pot'}],
  best:1,
  why:`<b>เฉลย: C-Bet ½ pot</b> — TPTK (KQ บน Q-high board) เป็น value ที่ชัดเจน แต่ ½ pot ดีกว่า ¾ pot
  <br>½ pot ดึง second pair (99, 44, Qx weaker), gutshots (JT, T8, 87), overpairs ที่ต่ำกว่า. ¾ pot ทำให้ call range แคบลงโดยไม่จำเป็น
  <br><b>• Range BB check:</b> รวม 99 (set, slow play), 44, J9s, T8s (gutshots), Kx (backdoor), 76s. KQ = top pair ที่ดีที่สุด ต้องเก็บ value จาก range กว้างนี้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม ½ pot แทน ¾ pot:</b> Q94 มี draws (JT ทำ straight, 87s gutshot). ½ pot ดึง draw + second pair ในราคาที่ พวกเขาต้องตัดสินใจยาก. ¾ pot อาจ fold weak draws และเราเสีย value จาก hands ที่ will call แต่ fold to bigger
  <br><b>• เมื่อ BB check-raise:</b> KQ vs check-raise บน Q94 → ส่วนใหญ่ชนะ (99/44 เป็น set ที่ beat เรา). Call check-raise แล้ว re-evaluate turn. vs small check-raise → call. vs jam → fold (sets beat us)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board Q♥9♦4♦ (สองสี) → bet ¾ pot (protect vs flush draw). BB เป็น frequent check-raiser → mix check-back บ้าง เพื่อ balance. มี straddle หรือ dead money → adjust sizing`
},
{
  id:'cg_fl10', cat:'postflop', step:'1/2', nextSpotId:'cg_h19c',
  stack:'100bb',
  pot:27.5, toCall:9,
  board:['5d','Kh','7c'], hero:['5c','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'9'}]}
  ],
  q:'5♣5♠ ใน BB (3-bet pot) — Flop 5♦K♥7♣, เราตี set! BTN c-bet 9bb — ทำอย่างไร?',
  opts:[{k:'call',label:'Call',sub:'9bb'},{k:'raise',label:'Check-Raise',sub:'~28bb'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Check-Raise</b> — Set of fives บน K75r = มือแข็งมาก ควร build pot
  <br>Check-raise to ~28bb: บังคับ BTN ตัดสินใจด้วย KQ, KJ, Kx ที่มี "top pair กดดัน". Implied odds ถ้า call = pot 56bb+ กับ effective stack ~82bb
  <br><b>• Range BTN c-bet (3-bet pot, K75):</b> AK (value), KQ/KJ (call), TT-AA (overpairs, call), 77 (set, แพ้เรา), AQ/AJ (bluff-ish). Check-raise สร้าง pot vs ทุก hand นั้น`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม Check-Raise แทน Call:</b> Call = give free card ถ้า BTN checks turn (7♣ board อาจไม่ scary). CR สร้าง commitment vs Kx (เขาจะ call แน่ เพราะ top pair 100bb deep). ถ้า BTN has 77 = ชนกัน get stacks ทั้งหมด
  <br><b>• Sizing ~3x:</b> 9 → 28bb: ถ้า BTN calls → pot 56bb, SPR 1.2 = almost committed. Turn shove ง่ายมาก. ถ้า BTN 4-bets → shove cheerfully (ชนะ KK เกือบ, เสียแค่ AA/77)
  <br><b>• Call ได้ไหม:</b> ใช้ได้ ถ้า BTN เป็น player ที่ barrel 3-streets แน่นอน. Call ทำให้ range ของเรา กว้างกว่า (ไม่ always CR sets) → harder to read on future streets`
},

/* ==================== TURN ==================== */
{
  id:'cg_t1', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h1d',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Ks','7d','2c','Th'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♥J♣ บน BTN — Turn T♥ (board K♠7♦2♣T♥), BB check — double barrel หรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'}],
  best:1,
  why:`<b>เฉลย: Bet (Double Barrel)</b> — Turn T♥ เป็น <span class="k">good barrel card</span> สำหรับ BTN range
  <br>T hit BTN range: KTs, QTs, AT, JT, TT ล้วนใน BTN open range. AJ เรามี gutshot (Q ทำ AKQJT straight) + backdoor flush + overcards
  <br><b>• Range BB หลัง call flop K72:</b> กว้างรวม Kx weaker, 77/22 (sets), middle pairs (66-44), draws. T บน turn: ไม่ได้ help BB มาก → still scared of BTN's range`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BB call flop K72 แล้วตรวจ turn T:</b> K7s, K2s (two pair), 77/22 (เดิม), 65s (gut), Jx (Jack pair, fearing T). Turn T ทำให้ BB ต้องถาม "does BTN have KT, AT, TT?" — หลาย combo fold turn
  <br><b>• AJ equity บน KT72:</b> gutshot (Q = 4 outs) + A,J overcards (6 outs อาจ help) = semi-bluff ที่ reasonable. ถ้าโดน raise → fold (สงสัยว่าเจอ two pair+)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn brick (2♦ pair board) → check มากกว่า (BB range ไม่ fold much). BB donk turn → fold (BB รู้ว่า T ช่วยเขา). Board KT7♦2♦ (flush complete) → check (AJ miss flush draw)`
},
{
  id:'cg_t2', cat:'postflop', step:'1/2', nextSpotId:'cg_h20d',
  stack:'100bb',
  pot:11.5, toCall:0,
  board:['9d','6d','3c','2d'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'},{pos:'YOU', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'K♦8♦ ใน BB — Turn 2♦ ทำให้ตี flush! (board 9♦6♦3♣2♦) — ทำอย่างไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ½ pot</b> — King-high flush เป็น value hand แรง ควร bet เพื่อ build pot
  <br>Bet ½ pot (5.75bb) ดึง: Tx/9x pair ที่ call ด้วย top pair, Jx/Qx pair ที่ think เราบลัฟ, A♦x (worse flush draw ที่ hit flush weaker)
  <br><b>• Range BTN หลัง c-bet call บน 963:</b> 9x (top pair, call!), overpairs (TT-AA, call!), Ax♦ (flush draw ที่ worse, call!), 87s/75s (draws miss). เรา bet และเก็บ value จากทุก combo นั้น`,
  deep:`<b>เจาะลึก</b><br>
  <b>• K♦8♦ flush strength:</b> K-high flush = second nut (only A♦x beats us). BTN range ที่มี A♦x: A♦9♦, A♦6♦, A♦3♦ (flop บาง) + A♦2♦ (turn) — ประมาณ 4-6 combos. เราเสียแค่ combos เหล่านั้น (~10% ของ call range)
  <br><b>• Check vs Bet:</b> Check = give free card to BTN with Jx/Qx ที่อาจ fold ถ้า bet. Bet = ดึง call จาก worse hand มากกว่า. OOP bet ½ pot ดีกว่า ¾ (กว้าง call range)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้ามี A♦ blocker (เช่น K♦A♦) → bet larger เพราะ nut flush ไม่มีใครถือ. BTN plays passively (ไม่ bet flush draws) → check ดีกว่า เพราะ range เขาแคบ`
},
{
  id:'cg_t3', cat:'postflop', step:'1/2', nextSpotId:'cg_h21d',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Js','8d','3c','Ah'], hero:['Qc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'Q♣Q♠ บน BTN — Turn A♥ ลง (board J♠8♦3♣A♥), BB check — ทำอย่างไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'}],
  best:0,
  why:`<b>เฉลย: Check</b> — Ace บน turn เป็น <span class="k">danger card</span> สำหรับ QQ ที่ bet flop
  <br>BB defend range กว้างรวม Ax ทุกแบบ: A8s, A3s, AJ, AT ล้วนใน calling range. Turn Ace = BB อาจ hit มือที่ beat QQ ได้
  <br><b>• Range BB หลัง call J83 แล้วเห็น Ace:</b> AJ (two pair), A8 (two pair), A3 (two pair), Ax-pair-now ทุก combo = เป็นต่อ QQ แล้ว → Check back ดีกว่า bet into เขา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BB บน J83A:</b> Ax combos hit (~40% ของ defend range). QQ ตอนนี้ beat แค่: JJ (under set), 88/33 (lower set, แต่ A overcards... still beat), bluffs, middle pairs. แพ้: AJ, A8, A3, Ax (one pair top pair)
  <br><b>• Check-call vs Check-fold turn:</b> Check แล้ว call river เล็กๆ เป็น option ถ้า read ว่า BB บลัฟ. Check-fold ถ้า BB overbets river
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> เรามี AA แทน QQ → bet ใหญ่ (ตี top set). Turn K แทน A → bet ½ pot (KK ใน range, QQ ยัง okay). BB เป็น fit-or-fold → bet (พวกเขา fold AK ที่ไม่ hit flop)`
},
{
  id:'cg_t4', cat:'postflop', step:'1/2', nextSpotId:'cg_h22d',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['9c','8d','2s','7c'], hero:['Jh','Th'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'J♥T♥ บน BTN — Turn 7♣ (ตี straight 7-8-9-T-J!), BB check — ทำอย่างไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ¾ pot</b> — J-high straight บน 9872 เป็น value hand สุดแรง — bet ใหญ่เพื่อ build pot
  <br>BB range บน flop 982 include: 9x pairs, 8x pairs, draws (JT, 76, 65) — ทุก combo ที่มีอยู่ใน hand เกือบ call bet ใหญ่เพราะ board ไม่ scary สำหรับเขา
  <br><b>• Range BB หลัง 9-8-2 call แล้วเห็น 7:</b> 9x still strong (call), 76s ตี straight เช่นกัน (chop หรือ แพ้ถ้า JT > 76), 65s ตี straight ด้วย`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Straight เรา vs BB's potential straights:</b> JT = J-high straight (7-8-9-T-J). BB ที่ hit straight: 76s = 6-7-8-9-T (T-high = แพ้เรา!), 65s = 5-6-7-8-9 (9-high = แพ้เรา!), J6s = 6-7-8-9-T? ไม่ครบ. JT ของเราชนะ straight เกือบทุก combo
  <br><b>• ทำไม ¾ pot แทน ½ pot:</b> Board ยังไม่มี flush draw (rainbow). BB มี 9x, 8x ที่จะ call bet ใหญ่ (คิดว่าเป็น top pair). Stack ยังลึก → build pot ก่อน river shove
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn completes flush (board 9♣8♣2♠7♣) → bet ½ pot (scared of losing to flush). BB leads turn → raise (เขาตี straight หรือ two pair ที่ยังแพ้เรา)`
},
{
  id:'cg_t5', cat:'postflop', step:'1/2', nextSpotId:'cg_h23d',
  stack:'100bb',
  pot:11.5, toCall:0,
  board:['Ks','Qc','7d','3h'], hero:['Ad','Kd'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♦K♦ บน BTN — Turn 3♥ brick (board K♠Q♣7♦3♥), BB check — barrel ต่อหรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'}],
  best:1,
  why:`<b>เฉลย: Bet ½ pot (Double Barrel)</b> — TPTK (AK บน K-high board) ยังแข็งมาก แม้ Q บน board อาจ scary
  <br>3♥ เป็น brick — ไม่ complete flush draw, ไม่ connect กับ draw. BB range ที่ call flop KQ7 include: QJ, QT, JT (str draw), 87 (draw) ล้วน miss turn 3♥
  <br><b>• Range BB หลัง call K♠Q♣7♦:</b> Qx, Kx ที่ weaker, draws (JT, 86, 87). Turn 3h: ไม่มีอะไร complete → หลาย combo fold to barrel`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Board KQ73 — ใครได้เปรียบ:</b> BTN (PFR) มี AK, KQ, KJ, KK, QQ, 77, 33 ใน range. BB มี KJs, K9s, Q9s, J8s. AK = TPTK ที่ยังดีที่สุด vs BB range. Double barrel ดึงมูลค่าจาก Kx ที่ weaker และ made draws
  <br><b>• ½ pot (5.75bb) vs check:</b> Check อาจ invite bluff จาก BB หรือ turn pot ขนาดเล็กบน river ที่เราไม่แน่ใจ. Bet สร้าง clarity: ถ้าโดน raise → review (possible KQ, QQ, 77)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn Q (QQ pair) → check (BB มี trip Q หรือ full house). Turn flush card → barrel สูงกว่า ½ (protect ทันที). BB donk turn → call/raise with TPTK`
},

/* ==================== RIVER ==================== */
{
  id:'cg_r1', cat:'postflop',
  stack:'100bb',
  pot:11.5, toCall:0,
  board:['Jc','9c','4h','2d','8s'], hero:['Ac','5c'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'check'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♣5♣ บน BTN — River 8♠ (J♣9♣4♥2♦8♠), flush miss — bluff หรือ give up?',
  opts:[{k:'call',label:'Check (Give Up)'},{k:'raise',label:'Bluff Bet',sub:'½-¾ pot'}],
  best:1,
  reveal:{pos:'BB', cards:['7h','6h'], note:'fold ทิ้ง 7♥6♥ (draw ที่ miss)<br>— บลัฟของเราสำเร็จ'},
  why:`<b>เฉลย: Bluff Bet</b> — A♣ เป็น <span class="k">blocker ที่ดี</span>: ลด combo A♣x♣ ใน BB range (nut flush draw ที่ miss)
  <br>BB check 3 streets = range อ่อนแอ: ส่วนใหญ่เป็น Jx/9x mid-pair ที่ bluff catch ยาก. 8♠ river ไม่ complete draw ของ BB → หลาย hands fold
  <br><b>• Range BB บน J924-8 (check 3 streets):</b> Jx (J8s? fold turn bet ไปแล้ว mostly), 9x mid-pair, Qx/Kx float ที่ไม่ hit. ส่วนใหญ่ fold ถ้าเราเดิมพัน`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม A♣ blocker สำคัญ:</b> BB ที่ call flop J♣9♣4♥ มักมี flush draws (Kx♣, Qx♣, Tx♣). A♣ ของเราลด nut flush draw ที่ miss (A♣Kx จะโดน block) → BB range บน river อ่อนลง
  <br><b>• ทำไมไม่ check:</b> A♣5♣ = A-high เท่านั้น. At showdown แพ้ทุก pair ใน BB range. Bluff ดีกว่า check เพราะ fold equity vs Jx/9x/Kx-high ที่ check-give-up
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> River ทำ 4-card straight หรือ flush บน board → check (BB อาจ call กับ pair ที่ now beats us). BB leads river → fold (เราแพ้ call range ของเขา). A♣ blocker ไม่มี → bluff น้อยลง`
},
{
  id:'cg_r2', cat:'postflop',
  stack:'100bb',
  pot:41.5, toCall:20,
  board:['8d','5c','3s','2h','Kd'], hero:['9s','9d'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'bet', amt:'20'}]}
  ],
  q:'9♠9♦ บน BTN — River K♦ ลง, BB overbet 20bb into 21.5bb — call หรือ fold?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'20bb'}],
  best:0, ok:[1],
  reveal:{pos:'BB', cards:['4s','6s'], note:'เปิด 4♠6♠ = straight 2-3-4-5-6<br>— fold ของเราถูกต้อง'},
  why:`<b>เฉลย: Fold (Close spot)</b> — BB overbet บน K♦ river = range แคบมาก (polarized สูงสุด)
  <br>BB call สองครั้ง (flop + turn) บน 853-2 แล้ว overbet river K: range value = KK (set), K8s, K5s, K3s, K2s (two pair), 22/33/55 (sets บน lower streets)
  <br><b>• Pot odds:</b> 20/61.5 = 32.5%. 99 beat BB เฉพาะ bluffs. แต่ overbet range value:bluff มักเป็น 70:30 → 30% bluff = ต้องชนะ 33% → marginal fold`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม BB overbet river บน K:</b> K เป็น good bluff card (BTN range มี AK, KQ ที่ call — BB bluff ด้วย Ax/Jx/6x-high ที่แพ้ทุก pair). แต่ value range ของ BB ก็มี KK, K8s (call flop with backdoor straight + pair), K5s/K3s (two pair)
  <br><b>• 99 vs BB overbet range:</b> 99 beats: bluffs (Ax-high, Jx-high). 99 loses: KK (1 combo, probably fold pre), K8s, K5s, K3s, K2s, 22, 33, 55. จำนวน value > bluff → fold slightly better
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BB เป็น bluff-heavy player (bluff river บ่อย) → call ได้. River brick แทน K → call สบาย (99 ชนะมากกว่า). เรา IP กับ TT แทน 99 → call ได้ (pair สูงกว่า)`
},
{
  id:'cg_r3', cat:'postflop',
  stack:'100bb',
  pot:28.5, toCall:8,
  board:['Ah','Jd','3c','9d','Td'], hero:['Ts','Tc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'bet', amt:'8'}]}
  ],
  q:'T♠T♣ บน BTN — River T♦ ตี SET! (A♥J♦3♣9♦T♦), BB leads 8bb — ทำอย่างไร?',
  opts:[{k:'call',label:'Call',sub:'8bb'},{k:'raise',label:'Raise',sub:'~30bb'}],
  best:1,
  reveal:{pos:'BB', cards:['Ac','Jc'], note:'call raise แล้วเปิด two pair A+J<br>— trips ของเราชนะ'},
  why:`<b>เฉลย: Raise</b> — Set of Tens บน river = มือที่แข็งมาก ต้อง raise สร้าง value
  <br>BB leads 8bb into 20.5bb (small lead) = range ไม่ polarized มาก: อาจเป็น Jx/9x ที่ bluff ได้ หรือ two pair (AJ, A9, J9)
  <br><b>• Range BB ที่ lead 8bb บน AJ39T:</b> AJ (two pair, value lead), A9s (two pair), J9s (two pair, straight), Jx bluff, Tx? (เขาตีได้ TT แต่ตีเหมือนกัน). Set ของเราชนะทุก combo ยกเว้น QK (straight) = Broadway`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Broadway straight risk:</b> Board AJT93 → AKQJT = royal straight (AK) หรือ KQJ9T (KQ). KQ ใน BB range defend vs BTN: มีประมาณ 12 combos. AK → fold pre vs BTN usually (but BB can have AK). เรายังเป็นต่อ ~80% ของ BB range
  <br><b>• Raise sizing:</b> 8 → 28-30bb: ถ้า BB has AJ/A9 → call (top two pair vs river set = classic stack-off). ถ้า BB has bluff → fold (เราไม่เสียอะไร). ถ้า BB has KQ → เขา re-raise all-in → call (เรา lose แต่ uncommon)
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BB jams river แทน small lead → call (set vs jam, likely value vs more bluffs). Board 4-flush (T♦ ทำ flush board AJd-9d-Td) → raise ยังดี (set ชนะ flushes ยกเว้น higher flush)`
},
{
  id:'cg_r4', cat:'postflop',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Tc','9d','8s','4h','Js'], hero:['7s','6s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'2.5'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'check'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'7♠6♠ ใน BB — River J♠ ตี straight 7-8-9-T-J! — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  reveal:{pos:'BTN', cards:['Th','9h'], note:'call แล้วเปิด two pair T+9<br>— straight เราชนะ'},
  why:`<b>เฉลย: Bet ¾ pot</b> — J-high straight (7-8-9-T-J) เป็นมือแข็งมาก ควร bet ใหญ่
  <br>BTN ที่ check back turn บน T984 = range ไม่แข็งมาก (miss c-bet ไปแล้วก่อน). River J: BTN อาจ hold Jx ที่ call ¾ pot
  <br><b>• Range BTN check turn บน T984:</b> Tx pair, 9x pair, KJ/QJ ที่ miss flop c-bet → J บน river = top pair ใหม่ → call bet เราได้!`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Straight strength บน T984J:</b> 76 = J-high straight. Beat by: KQ (K-high straight) = มีในrange? BTN open กว้าง 45% รวม KQ. KQ = 12 combos ที่ชนะเรา. แต่ KQ hit KQJT9 straight = BTN jam ไม่ใช่ fold → ถ้าโดน raise → re-raise → ยอม lose แต่ bet ¾ ยังคุ้ม
  <br><b>• ทำไม ¾ pot แทน ½:</b> Pot เล็ก (10.5bb) → ¾ = 7.9bb. BTN ที่มี Jx (top pair) จะ call 7.9bb เข้า pot 18.4bb อย่างง่ายดาย. ½ เก็บ value น้อยกว่า. Pot ขนาดเล็กทำให้ raise ไม่ "commit" มาก
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN leads river → raise (เขามี Jx, ชนะ) หรือ call (ถ้าสงสัย KQ). River brick 5 → ½ pot value (range BTN ที่ call narrow กว่า)`
},
{
  id:'cg_r5', cat:'postflop',
  stack:'100bb',
  pot:21.5, toCall:0,
  board:['7d','3c','2s','5h','Kd'], hero:['Ac','Ah'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♣A♥ ที่ CO — River K♦ ลง (7♦3♣2♠5♥K♦), BB check — bet หรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  reveal:{pos:'BB', cards:['Kc','Qc'], note:'call แล้วเปิด top pair K<br>— AA เราชนะ'},
  why:`<b>เฉลย: Bet ½ pot</b> — AA เป็น overpair แข็งบน board 7325K ต้อง extract value
  <br>BB call 2 streets บน 732-5 = มี Kx บ้าง (K7s, K5s, K3s, K2s), pairs กลาง (66, 55, 44), draws. River K: Kx กลายเป็น top pair → call ½ pot ได้สบาย
  <br><b>• Range BB call สองครั้ง บน 7325:</b> 77/33/22/55 (sets, ชนะเรา), 65s (straight), Kx (backdoor), 64s (gut+bd). K บน river hit Kx → เขา call bet เราด้วย top pair`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Danger cards ที่ beat AA:</b> 77 (set, มี 3 combos), 33 (set), 22 (set), 55 (set), 65s (straight บน 7235 → แล้ว K ไม่ affect). ถ้า BB มี sets = เขา raise turn มักจะ (ต้องการ charge draws). ถ้ายัง call passively → อาจไม่ใช่ set
  <br><b>• ½ pot vs ¾ pot:</b> ½ ดึง Kx top pair + mid-pairs ที่ think เราบลัฟ. ¾ อาจ fold Kx weak (K2s) ที่ scared. เลือก ½ เพื่อ maximize value range ที่กว้างกว่า
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BB check-raised turn → be more careful (possible sets). River 4 แทน K → bet ¾ (board straight 2345 อาจ scare, แต่ AA ยังดีกว่า check). BB leads river → call (เขาตี Kx หรือ set)`
},


/* ============================================================
   COMPLETE CASH HANDS — step ต่อเนื่องจนถึง showdown / fold
   ------------------------------------------------------------
   ทุก spot ในบล็อกนี้เป็น "step กลาง/ท้ายมือ" (hidden:true)
   เข้าถึงได้ผ่าน nextSpotId ของ step ก่อนหน้าเท่านั้น
   ไลน์ที่เดินต่อ = คำตอบ best ของ step ก่อน (canonical line)
   ============================================================ */

/* ---------- HAND 1 (cg_pf1 → cg_fl1 → cg_t1 → ที่นี่) : AJo BTN, K72-T-Q ---------- */
{
  id:'cg_h1d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:20.5, toCall:0,
  board:['Ks','7d','2c','Th','Qd'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'River Q♦ — เราตี <b>Broadway A-K-Q-J-T (nuts)</b>! BB check เป็นครั้งที่สาม — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  reveal:{pos:'BB', cards:['Kd','Td'], note:'call แล้วเปิด two pair K+T<br>— Broadway เราชนะ'},
  why:`<b>เฉลย: Bet ¾ pot (max value)</b> — Q♦ เติมให้เราครบ <span class="k">A-K-Q-J-T</span> = nuts จริงๆ (ไม่มีใครชนะ มีแต่ AJ อีกใบที่ chop)
  <br>เราไล่ barrel มาสองสตรีทด้วย A-high + gutshot — river นี้คือสตรีทเดียวที่เราได้เงินคืนทั้งหมด. BB call flop + call turn บนบอร์ด K72 แปลว่ามี <b>Kx / Tx / กลางๆ</b> ที่ตอนนี้กลายเป็น two pair หรือ top pair ที่จ่ายเราได้
  <br><b>• ทำไมไม่ ½ pot:</b> range ของ BB หนักไปทาง Kx ที่ไม่ยอมทิ้ง — ¾ เก็บได้มากกว่าโดยไม่เพิ่ม fold มากนัก
  <br><b>• ทำไมไม่ Check:</b> check คือทิ้ง value ทั้งกอง — เรามี nuts และเขามี showdown value ที่ต้อง call`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• เราเดินมาถูกทุก street ยังไง:</b> BTN open AJo (มาตรฐาน) → c-bet K72r ที่เรามี range advantage → turn T ให้เรา gutshot ไป Broadway ทำให้ barrel เป็น semi-bluff ที่มี equity จริง → river Q มาเติม = jackpot ของไลน์นี้
  <br><b>• Range BB ที่ call ¾ pot:</b> KT/KQ (two pair), Kx (top pair), QJ/QT (two pair ใหม่), J9/T9 (straight ที่แพ้เรา). เกือบทั้ง range แพ้ A-K-Q-J-T
  <br><b>• ถ้า river เป็นใบเปล่า (เช่น 3♠):</b> เราจะเหลือ A-high — คำตอบเปลี่ยนเป็น <b>check</b> ทันที (bluff สตรีทสามใส่คนที่ call สองรอบ = จุดเสียเงินที่เจอบ่อยที่สุด)
  <br><b>• 🏁 ผลมือ:</b> BB call ด้วย K♦T♦ → เราชนะกอง ~51bb (กำไรสุทธิ ~+26bb จาก 100bb stack)`
},

/* ---------- HAND 2 (cg_pf2 → ที่นี่) : AQo UTG, 985-7 → ทิ้งให้เป็น ---------- */
{
  id:'cg_h2b', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h2c',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['9s','8h','5d'], hero:['Ad','Qc'], heroLine:'UTG • 100bb (6-max)',
  stacks:[['UTG',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'YOU', a:'raise', amt:'2.5'},{pos:'HJ CO BTN SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'Flop 9♠8♥5♦ — เรามีแค่ A-high. BB check — c-bet หรือ check back?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'⅓ pot'},{k:'raise',label:'C-Bet',sub:'¾ pot'}],
  best:0, ok:[1],
  why:`<b>เฉลย: Check</b> — 985 เป็นบอร์ดที่ <span class="k">range advantage กลับข้าง</span>: UTG open range (77+, ATs+, AJo+) แทบไม่มี 98/87/65/T9 เลย แต่ BB defend range เต็มไปด้วยมันหมด
  <br>AQo ไม่มีคู่ ไม่มี draw (แค่ backdoor) — c-bet แล้วโดน call/raise เราไม่มีอะไรเดินต่อ และ fold equity ต่ำเพราะ BB connect บอร์ดนี้บ่อย
  <br><b>• Check ได้อะไร:</b> คุม pot ให้เล็ก, เก็บ showdown value ของ A-high ไว้, ไม่ต้องเจอ check-raise ที่เราต้องทิ้งมือทันที`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ตัวเลขที่ควรรู้:</b> บอร์ด middling-connected (T หรือต่ำกว่า, เรียงกัน) คือกลุ่มที่ PFR ควร c-bet <b>ต่ำกว่า 40%</b> — ตรงข้ามกับ A-high/K-high dry board ที่ c-bet ได้เกือบทุกมือ
  <br><b>• ถ้าจะ bet ต้องเป็น ⅓ เท่านั้น:</b> ⅓ pot เป็น size เดียวที่พอมีเหตุผล (เอา equity denial จาก Kx/Qx ของ BB) — ¾ pot คือเผาเงินเปล่า
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ A♠Q♠ (backdoor flush + backdoor straight) → bet ⅓ ได้เลย. บอร์ด A95 แทน 985 → c-bet ทุกครั้ง. BB เป็นคนที่ fold to c-bet > 60% → exploit ด้วยการ bet ⅓ ทุกบอร์ด`
},
{
  id:'cg_h2c', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:9.5, toCall:4,
  board:['9s','8h','5d','7c'], hero:['Ad','Qc'], heroLine:'UTG • 100bb (6-max)',
  stacks:[['UTG',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'YOU', a:'raise', amt:'2.5'},{pos:'HJ CO BTN SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'check'}]},
    {name:'Turn', acts:[{pos:'BB', a:'bet', amt:'4'}]}
  ],
  q:'Turn 7♣ — บอร์ด 9-8-7-5 เรียงกันหมด. BB lead 4bb เข้ากอง 5.5 — เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'4bb'},{k:'raise',label:'Raise',sub:'12bb'}],
  best:0, ok:[],
  reveal:{pos:'BB', cards:['Td','6d'], note:'เปิด T♦6♦ = straight 6-7-8-9-T<br>— fold ของเราถูกต้อง'},
  why:`<b>เฉลย: Fold</b> — บอร์ด 9-8-7-5 คือ <span class="k">worst case</span> สำหรับ AQo: เรามี gutshot ที่ไม่ใช่ nut (6 ให้ 5-6-7-8-9 ซึ่งใครถือ T ก็ชนะเรา) และ A-high ไม่มีทาง win at showdown
  <br>BB lead turn หลังจากเรา check flop = ไลน์ที่แข็งมาก (straight, two pair, set, หรือ combo draw). range ที่บลัฟจริงๆ แทบไม่มีเพราะเรา check flop ไปแล้ว = เขารู้ว่าเราอ่อน เขาจึงเก็บบลัฟไว้ทำ street อื่นก็ได้
  <br><b>• Math:</b> จ่าย 4 เข้ากอง 9.5 = ขอ 30% equity. AQ high มี outs จริงแค่ 4 ใบ (6) ≈ 9% — และครึ่งหนึ่งของ 6 ยังทำให้เราแพ้ T`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไม fold ตรงนี้ถึงสำคัญ:</b> มือแบบ AQo คือมือที่ผู้เล่นส่วนใหญ่ "จ่ายเพราะไพ่สวย" — เสียเงินสะสมปีละหลาย buy-in จาก spot แบบนี้เอง. ไม่มีคู่ + ไม่มี nut draw + เจอไลน์แข็ง = fold ง่ายๆ
  <br><b>• ทางเลือก Raise 12bb:</b> เป็นบลัฟที่ representation ไม่แข็ง — เรา check flop มาแล้ว ไลน์ "check flop → raise turn" แทบไม่มี value ในความคิดของเขา เขาจะ call/3-bet ด้วย straight ทั้งหมด
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ A♠6♠ (nut gutshot + backdoor flush) → call ได้. Turn เป็น 2♣ แทน 7♣ (บอร์ดไม่เรียงเพิ่ม) → call เพราะ A-high ยังมี showdown value. BB เป็น maniac ที่ lead turn > 40% → call ลงไปหนึ่งสตรีท
  <br><b>• 🏁 ผลมือ:</b> BB เปิด T♦6♦ = straight มาแล้วตั้งแต่ turn — เราเสียแค่ 2.5bb แทนที่จะเสียทั้ง stack`
},

/* ---------- HAND 3 (cg_pf3 → ที่นี่) : 97s BB, ตี two pair → value 3 สตรีท ---------- */
{
  id:'cg_h3b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_h3c',
  stack:'100bb',
  pot:7.5, toCall:2,
  board:['9d','7c','2s'], hero:['9h','7h'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'2'}]}
  ],
  q:'Flop 9♦7♣2♠ — เราตี <b>top two pair</b>! BTN c-bet 2bb (⅓ pot) — เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2bb'},{k:'raise',label:'Check-Raise',sub:'8bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Check-Raise</b> — two pair บนบอร์ดแห้งๆ ต้อง <span class="k">build pot ตั้งแต่ flop</span> ตอนที่ range ของ BTN ยังกว้างที่สุด
  <br>SPR ตอนนี้ ~17 (97.5bb ต่อ pot 5.5) — ถ้าไม่เริ่มยัดเงินตั้งแต่ flop เราจะไม่มีทางเก็บ stack ได้ทัน 3 สตรีท และมือแบบ 97 ก็กลัวใบสูงที่ turn/river อยู่แล้ว
  <br><b>• Range BTN ที่ call check-raise:</b> 99/77/22 (set — เราแพ้), TT-AA (overpair — จ่ายเราเต็ม), 9x top pair, T8/86 (draws). value ล้วนๆ`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไมไม่ flat call:</b> flat ทำให้ pot เล็กและปล่อยให้ BTN check turn ฟรี — two pair แบบ 97 มักไม่ได้เงินถ้าไม่บังคับตั้งแต่ต้น. อีกอย่าง 97 กลัวใบ over (T/J/Q/K/A) ที่ทำให้เขาหยุดจ่าย
  <br><b>• Size 8bb (4x ของ c-bet):</b> บนบอร์ดแห้ง check-raise ควรใหญ่หน่อยเพื่อสร้าง pot ให้ทันภายใน 3 สตรีท และเพื่อให้ overpair จ่ายทั้ง stack ได้ในที่สุด
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> บอร์ด two-tone (9♦7♦2♠) → check-raise ยิ่งจำเป็น (ต้องเก็บเงินจาก flush draw + ป้องกัน). BTN c-bet ¾ pot แทน ⅓ → flat call มากขึ้น (range เขาแข็งกว่า)`
},
{
  id:'cg_h3c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h3d',
  stack:'100bb',
  pot:21.5, toCall:0,
  board:['9d','7c','2s','Kh'], hero:['9h','7h'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'2'},{pos:'YOU', a:'raise', amt:'8'},{pos:'BTN', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Turn K♥ — ใบสูงลงมา เรายังถือ two pair 9+7. BTN call check-raise มาแล้ว — bet ต่อไหม?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ¾ pot</b> — K เป็น <span class="k">scare card ที่ทำงานให้เรา</span>: เราเป็นคน check-raise flop ดังนั้น Kx อยู่ใน range เราด้วย (K9s, K7s) และเรา represent set/two pair ได้เต็มปาก
  <br>ที่สำคัญกว่า: two pair ต้อง <b>ชาร์จ draw</b> (T8, 86, JT) และเก็บเงินจาก overpair (TT-QQ) ที่ยังคิดว่าตัวเองนำ ก่อนที่ river จะมาทำลายมือเรา
  <br><b>• ถ้า check:</b> BTN check back ด้วย TT-QQ ทั้งหมด = เสีย value หนึ่งสตรีทเต็มๆ และให้ draw ดู river ฟรี`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BTN หลัง call check-raise flop:</b> 99/77/22 (set ~7 combos, เราแพ้), TT-AA (~20 combos, จ่ายเรา), 9x (~10), T8s/86s/JT (draws ~12). เราชนะประมาณ <b>75-80%</b> ของ range นั้น
  <br><b>• ¾ vs ½:</b> ¾ ตั้ง river ให้ยัดต่อได้พอดี (pot 53.5, เหลือ 73.5) และเก็บจาก overpair ที่ยังไม่ยอมทิ้งบน K turn. ½ ปลอดภัยกว่าถ้าคู่ต่อสู้ชอบ raise
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น 8 (บอร์ดต่อ straight) → bet ¾ เหมือนเดิมแต่พร้อม fold to jam. Turn เป็น 9 (เราได้ full house) → bet เล็กลงเพื่อเก็บบลัฟของเขาไว้. BTN raise turn → เรายัง call แต่ river ต้องระวัง set`
},
{
  id:'cg_h3d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:53.5, toCall:0,
  board:['9d','7c','2s','Kh','3c'], hero:['9h','7h'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'2'},{pos:'YOU', a:'raise', amt:'8'},{pos:'BTN', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'bet', amt:'16'},{pos:'BTN', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River 3♣ ใบเปล่า — two pair 9+7 ยังอยู่ กอง 53.5bb เหลือ 73.5bb — ปิดมือยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[2],
  reveal:{pos:'BTN', cards:['Ks','Qd'], note:'call แล้วเปิด top pair K<br>— two pair เราชนะ'},
  why:`<b>เฉลย: Bet ⅓ pot (thin value)</b> — 3♣ ไม่เปลี่ยนอะไร. คนที่ call check-raise flop + call bet ¾ turn มาถึง river คือ <b>Kx / overpair / set</b>
  <br>เราชนะ Kx และ overpair ทั้งหมด แพ้แค่ set (99/77/22 ≈ 7 combos). Bet ⅓ (18bb) เป็น size ที่ Kx และ QQ/JJ ยัง call ได้สบายใจ — <span class="k">thin value</span> ที่ได้จริง
  <br><b>• ทำไมไม่ ⅔:</b> ⅔ (35bb) ทำให้ Kx และ overpair ส่วนหนึ่ง fold และเปิดโอกาสให้ set jam ใส่เรา — เราจะอยู่ในสถานะที่ต้องตัดสินใจยากด้วย pot odds ที่บังคับ call
  <br><b>• ทำไมไม่ Check:</b> range เขามี showdown value เยอะเกินกว่าจะปล่อยฟรี`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ไลน์ทั้งมือ:</b> BB defend 97s ด้วย pot odds → ตี two pair → check-raise flop สร้าง pot → bet ¾ turn ชาร์จ draw + overpair → bet ⅓ river เก็บเศษสุดท้ายจาก Kx. ทุก street มีเหตุผลของมัน
  <br><b>• ทำไม size river ถึงเล็กลง:</b> range ของเขาแคบลงเรื่อยๆ ทุกสตรีท — sizing ควร "ผกผัน" กับความแข็งของ range ที่เหลือ เมื่อเขาแคบและแข็งขึ้น เราต้อง bet เล็กลงเพื่อให้ยัง call
  <br><b>• ถ้า river เป็น 9 หรือ 7:</b> เราได้ full house → bet ⅔-pot หรือมากกว่า (nuts ไม่ต้องกลัว). ถ้า river เป็น A → bet ⅓ เหมือนเดิม (Ax ของเขาเพิ่ง improve และจะจ่าย)
  <br><b>• 🏁 ผลมือ:</b> BTN call ด้วย K♠Q♦ (top pair) → เราชนะกอง ~89bb (กำไรสุทธิ ~+44bb)`
},

/* ---------- HAND 4 (cg_pf4 → ที่นี่) : KK CO 3-bet, บอร์ด A-high → bluff-catch ---------- */
{
  id:'cg_h4b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_h4c',
  stack:'100bb',
  pot:17.5, toCall:0,
  board:['Ac','8d','4s'], hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG', a:'fold'},{pos:'HJ', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'8'},{pos:'BTN SB BB', a:'fold'},{pos:'HJ', a:'call'}]},
    {name:'Flop', acts:[{pos:'HJ', a:'check'}]}
  ],
  q:'Flop A♣8♦4♠ — ใบที่เรากลัวที่สุดลงมา. HJ check — ทำอย่างไรกับ KK?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'⅓ pot'},{k:'raise',label:'C-Bet',sub:'¾ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: C-Bet ⅓ pot</b> — ฟังดูขัดใจ แต่ <span class="k">A-high board เป็นบอร์ดของ 3-bettor</span>: AA/AK/AQs อยู่ใน range เราหนาแน่นกว่า HJ ที่แค่ call 3-bet (เขา 4-bet AA/AK ไปแล้วส่วนหนึ่ง)
  <br>Bet เล็ก ⅓ (6bb) ได้สองอย่าง: <b>deny equity</b> จาก QJ/JT/TT-QQ ที่มี 2-6 outs และเก็บ fold equity ราคาถูกจาก range ที่ miss บอร์ด A-high
  <br><b>• ทำไมไม่ ¾ pot:</b> KK คือ bluff-catcher บนบอร์ดนี้ ไม่ใช่ value hand — bet ใหญ่ทำให้ pot บวมในมือที่เราไม่อยากเล่นกองใหญ่`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range HJ ที่ call 3-bet:</b> TT-QQ, AQs, AJs, KQs, 87s/76s บางส่วน. Ax ในนั้นมีน้อยกว่าที่คนคิดมาก (AK/AQo มัก 4-bet หรือ fold) → KK ยังนำ range เขาเกินครึ่ง
  <br><b>• ทำไม check ก็รับได้:</b> ถ้าคู่ต่อสู้เป็นคน check-raise บ่อยบน A-high (exploit นัก 3-bet) การ check back ทำให้เราคุม pot และ bluff-catch สองสตรีทได้สบายกว่า
  <br><b>• กฎที่เอาไปใช้ต่อ:</b> overpair ที่ "ต่ำกว่าใบสูงสุดบนบอร์ด" ≈ top pair ที่ kicker ดี — เล่นแบบ pot control ไม่ใช่แบบ monster
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> บอร์ด K84 (เราได้ set) → bet ¾ ทุกครั้ง. บอร์ด A84 two-tone → bet ⅓ เหมือนเดิมแต่เตรียม fold ให้เร็วขึ้น`
},
{
  id:'cg_h4c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h4d',
  stack:'100bb',
  pot:29.5, toCall:0,
  board:['Ac','8d','4s','9h'], hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG', a:'fold'},{pos:'HJ', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'8'},{pos:'BTN SB BB', a:'fold'},{pos:'HJ', a:'call'}]},
    {name:'Flop', acts:[{pos:'HJ', a:'check'},{pos:'YOU', a:'cbet', amt:'6'},{pos:'HJ', a:'call'}]},
    {name:'Turn', acts:[{pos:'HJ', a:'check'}]}
  ],
  q:'Turn 9♥ — HJ call flop แล้ว check อีกครั้ง. ยิงสตรีทสองไหม?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:0, ok:[],
  why:`<b>เฉลย: Check (pot control)</b> — HJ call flop บนบอร์ด A-high แล้วยัง check turn = range ของเขา<b>แน่นขึ้น</b> ไปทาง Ax / 99 / 88 / 44 / TT-QQ ที่ตั้งใจ bluff-catch
  <br>ถามตัวเองว่า <span class="k">bet turn แล้วใครจ่ายเรา?</span> — Ax ไม่ fold, TT-QQ fold (เราไม่ได้ value จากมือที่แย่กว่า), และถ้าโดน raise เราต้องทิ้ง KK ทั้งที่บางทีนำอยู่
  <br>Check ทำให้กองเล็ก (29.5bb) และเปิดทางให้เรา <b>bluff-catch river ราคาถูก</b> ซึ่งเป็นสิ่งที่ KK ทำได้ดีที่สุดในมือนี้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• หลักการ "bet ต้องมีคำตอบสองข้อ":</b> (1) มือที่แย่กว่าจะ call ไหม (2) มือที่ดีกว่าจะ fold ไหม — บนบอร์ด A849 ใส่ KK คำตอบคือ ไม่ ทั้งสองข้อ → check
  <br><b>• Check ยังได้ protection ฟรี:</b> 9♥ ไม่ช่วยใครมากนัก และการ check ทำให้ HJ กล้าบลัฟ river ด้วย QJ/JT ที่ miss — นั่นแหละคือ value จริงของ KK ในมือนี้
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น K (เราได้ set) → bet ¾ ทันที. Turn เป็น 2 และ HJ เป็นคน fold เยอะ → bet ⅓ ได้เป็น exploit. ถ้า SPR ต่ำกว่านี้ (stack 40bb) → bet/jam turn เพราะไม่มี street ให้เล่นต่อ`
},
{
  id:'cg_h4d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:51.5, toCall:22,
  board:['Ac','8d','4s','9h','Js'], hero:['Ks','Kd'], heroLine:'CO • 100bb',
  stacks:[['HJ',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG', a:'fold'},{pos:'HJ', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'8'},{pos:'BTN SB BB', a:'fold'},{pos:'HJ', a:'call'}]},
    {name:'Flop', acts:[{pos:'HJ', a:'check'},{pos:'YOU', a:'cbet', amt:'6'},{pos:'HJ', a:'call'}]},
    {name:'Turn', acts:[{pos:'HJ', a:'check'},{pos:'YOU', a:'check'}]},
    {name:'River', acts:[{pos:'HJ', a:'bet', amt:'22'}]}
  ],
  q:'River J♠ — HJ ที่ check มาสองสตรีท จู่ๆ lead 22bb (¾ pot). KK ของเราเป็นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'22bb'},{k:'raise',label:'Raise',sub:'60bb'}],
  best:0, ok:[1],
  reveal:{pos:'HJ', cards:['Ad','Jd'], note:'เปิด A♦J♦ = two pair A+J<br>— fold ของเราถูกต้อง'},
  why:`<b>เฉลย: Fold</b> — ไลน์ <span class="k">check-call flop → check turn → lead ใหญ่ river</span> เป็นไลน์ที่แข็งผิดปกติ. คนส่วนใหญ่ไม่ได้บลัฟด้วย pattern นี้ — เขา check turn เพราะกลัวโดน barrel แล้ว lead river เพราะรู้ว่าเรา check turn = อ่อน
  <br>Value range ของเขาบน A-8-4-9-J: Ax ทุกแบบ (AJ ตอนนี้ two pair, AQ, AT, A9s), 99/88/44 (set), JJ. KK แพ้ทั้งหมดนั้น — เราชนะแค่บลัฟจริงๆ ที่มีน้อยมาก
  <br><b>• Math:</b> จ่าย 22 เข้ากอง 51.5 = ต้องถูก <b>29.9%</b> ของเวลา. บลัฟใน range เขาไม่ถึง 30% ในไลน์นี้`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไม call ก็ยังพอรับได้:</b> ถ้าคู่ต่อสู้เป็นคนที่ "เห็นใครอ่อนแล้วยิง" (over-bluff river) KK ก็เป็น bluff-catcher ที่ดีที่สุดที่เราจะมีในไลน์นี้ — เป็น exploit ที่ถูกต้องกับ population บางกลุ่ม
  <br><b>• กำไรจริงของมือนี้อยู่ที่ turn:</b> การ check turn ทำให้เราเสียแค่ 14bb แทนที่จะเป็น 40-50bb ถ้ายิงสองสตรีทแล้วโดน check-raise หรือถูกบังคับ call river ด้วยกองใหญ่
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้าเขา bet ⅓ pot (17bb) แทน ¾ → call (ราคาถูกลง + range กว้างขึ้น). ถ้า river เป็น 2♠ (ไม่เติมอะไร) → call ได้มากขึ้น. ถ้าเราถือ A♠K♠ แทน KK → call ทันที
  <br><b>• 🏁 ผลมือ:</b> HJ เปิด A♦J♦ (two pair) — เราเสีย 14bb ในมือที่ผู้เล่นทั่วไปเสีย 40bb+ ด้วย "KK ทิ้งไม่ลง"`
},

/* ---------- HAND 5 (cg_pf5 → ที่นี่) : A5s SB 3-bet, nut flush draw → ตี flush ---------- */
{
  id:'cg_h5b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_h5c',
  stack:'100bb',
  pot:19, toCall:0,
  board:['9h','6h','3c'], hero:['Ah','5h'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Flop 9♥6♥3♣ — เราได้ <b>nut flush draw</b> (A♥). เป็นคน 3-bet และอยู่ OOP — เล่นยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'⅓ pot'},{k:'raise',label:'C-Bet',sub:'⅔ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: C-Bet ⅔ pot</b> — nut flush draw คือมือที่ <span class="k">อยากให้กองใหญ่</span>: 9 outs สู่ nuts (~35% ถึง river) + fold equity + ไพ่ A ที่ยังชนะได้บ้างที่ showdown
  <br>บอร์ด 963 ต่ำ = 3-bet range ของเราครอบคลุมดี (overpair TT+ ทั้งหมด) ขณะที่ BTN ที่ call 3-bet มี 9x น้อย. เรา represent ได้เต็มและมี equity จริงรองรับ
  <br><b>• ทำไม ⅔ ไม่ใช่ ⅓:</b> เราต้องการสร้าง pot ให้ทัน 3 สตรีท (SPR 4.8) — ถ้าตี flush ที่ turn เราอยากมี pot ใหญ่พอที่จะยัดหมดที่ river ได้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Equity:</b> NFD 9 outs = ~35% ถึง river vs overpair. บวก 3 outs ของ A (บางครั้งชนะ) และ backdoor straight → ~38-40% raw equity + fold equity ประมาณ 40% → semi-bluff ที่กำไรชัด
  <br><b>• Sizing เชื่อมกับแผน:</b> pot 19 → bet 12 → ถ้าถูก call pot 43, เหลือ 79 → turn bet 30 → river ยัดหมด 49. แผนสามสตรีทเดินได้พอดี. นี่คือเหตุผลจริงของการเลือก ⅔ ตั้งแต่ flop
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ K♥Q♥ (ไม่ใช่ nut FD) → bet ⅓ เพราะไม่อยากเล่นกองใหญ่กับ flush ที่ไม่ nuts. บอร์ด rainbow (9♥6♦3♣) และเราถือ AK → bet ⅓ pot ทั้ง range`
},
{
  id:'cg_h5c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h5d',
  stack:'100bb',
  pot:65, toCall:22,
  board:['9h','6h','3c'], hero:['Ah','5h'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'12'},{pos:'BTN', a:'raise', amt:'34'}]}
  ],
  q:'BTN check-raise เป็น 34bb (เราต้องจ่ายเพิ่ม 22). ยังมี nut flush draw อยู่ — ไปต่อยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'22bb'},{k:'shove',label:'All-in',sub:'79bb'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Call</b> — จ่าย 22 เข้ากอง 65 = ขอ <span class="k">25.3% equity</span> เท่านั้น. NFD เพียวๆ มี ~35% ถึง river → call กำไรชัดเจนแม้ยังไม่นับ implied odds
  <br>และ implied odds ที่นี่สูงมาก: ถ้าตี ♥ เราได้ nuts และเหลือ 57bb ต่อกอง 87 (SPR 0.65) = ยัดทั้งหมดได้แน่นอนกับ set/overpair ที่ไม่มีทางทิ้ง
  <br><b>• ทำไมไม่ jam:</b> jam 79bb เข้ากอง 65 คือเสี่ยงเยอะเพื่อชนะน้อย — range check-raise ของ BTN ที่นี่หนักไปทาง set/two pair ที่ไม่ fold. เราทิ้ง fold equity ที่ไม่มีจริงไปเปล่าๆ`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range BTN check-raise vs 3-bettor:</b> 99/66/33 (set), 9x two pair, overpair บางส่วน, และ combo draw (87♥, T8♥). กลุ่มที่ fold ต่อ jam ของเรามีน้อยมาก — fold equity จริง ~20% เท่านั้น
  <br><b>• เทียบ EV คร่าวๆ:</b> call → เห็นสองใบด้วยราคาที่ pot odds รับรอง + implied odds เต็ม. jam → ต้องชนะทันที 35-40% ถึงจะดีกว่า ซึ่งเราไม่ได้
  <br><b>• เมื่อไหร่ jam ถูก:</b> ถ้าเราถือ combo draw (flush draw + open-ender เช่น 8♥7♥) equity ขึ้นไป ~50% → jam ดีกว่า. หรือถ้า stack ตื้นกว่านี้ (50bb) → jam เพราะไม่มี street ให้เล่น
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN raise ใหญ่กว่านี้ (45bb) → pot odds แย่ลง, call ยังได้แต่ marginal. ถือ K♥Q♥ (flush draw ไม่ nut) → call แต่เล่น river ระวัง`
},
{
  id:'cg_h5d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:87, toCall:0,
  board:['9h','6h','3c','2h'], hero:['Ah','5h'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'12'},{pos:'BTN', a:'raise', amt:'34'},{pos:'YOU', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Turn 2♥ — เราตี <b>nut flush</b>! กอง 87bb เหลือคนละ 57bb (SPR 0.65) — เอายังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'shove',label:'All-in',sub:'57bb'}],
  best:2, ok:[1],
  reveal:{pos:'BTN', cards:['9s','9c'], note:'call all-in ด้วย top set<br>— nut flush เราชนะ'},
  why:`<b>เฉลย: All-in</b> — SPR 0.65 แปลว่า <span class="k">bet ไหนก็ commit อยู่ดี</span>. เมื่อเรามี nuts และเงินเหลือน้อยกว่ากอง คำถามเดียวคือ "ทำยังไงให้เขาใส่เงินได้มากที่สุด" — คำตอบคือ jam ตรงๆ
  <br>Range ของ BTN คือคนที่ check-raise flop มา: set (99/66/33), two pair, overpair. ทั้งหมดนี้ <b>call jam ที่ SPR 0.65</b> เพราะราคาบังคับและเขายังไม่เชื่อว่าเราตี flush
  <br><b>• ทำไมไม่ check (แผนหลอกให้เขายิง):</b> เขามี set ที่กลัว ♥ ใบที่สาม — เขาจะ check back บ่อยและเราเสียทั้งกอง. อย่าหลอกคนที่ยังไงก็จ่าย`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• กฎ SPR:</b> SPR &lt; 1 กับ nuts = jam เสมอ. SPR 1-3 = bet ใหญ่แล้วยัดที่ river. SPR &gt; 5 = ค่อยๆ สร้าง 3 สตรีท. มือนี้ ⅔ pot ที่ flop คือสิ่งที่พาเรามาถึง SPR 0.65 พอดี
  <br><b>• ทำไม A5s ถึงคุ้มที่จะ 3-bet ตั้งแต่ต้น:</b> A blocker ลด AA/AK ของเขา + suited ให้ equity path ที่เพิ่งใช้ไปเมื่อกี้ นี่คือเหตุผลที่ A5s &gt; A9o ในการ 3-bet bluff — ไม่ใช่แค่ทฤษฎี
  <br><b>• ถ้า turn ไม่ใช่ ♥ (เช่น Q♠):</b> เราเหลือ NFD เพียวๆ กับกอง 87 และ 57bb — ต้อง check และ fold ต่อ jam (20% equity ต่อราคาที่ขอ ~28%)
  <br><b>• 🏁 ผลมือ:</b> BTN call all-in ด้วย 9♠9♣ (top set) → nut flush ชนะ, กองรวม ~201bb (กำไรสุทธิ ~+100bb = double up)`
},


/* ---------- HAND 6 (cg_pf6 → ที่นี่) : ATs BB squeeze, top pair 3 สตรีท ---------- */
{
  id:'cg_h6b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_h6c',
  stack:'100bb',
  pot:25, toCall:0,
  board:['Ts','7d','4c'], hero:['Ac','Tc'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'call'},{pos:'SB', a:'fold'},{pos:'YOU', a:'raise', amt:'11'},{pos:'CO', a:'call'},{pos:'BTN', a:'fold'}]},
    {name:'Flop', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Squeeze สำเร็จ — BTN ทิ้ง, CO call. Flop T♠7♦4♣ เราได้ <b>top pair top kicker</b> — เล่นยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'⅓ pot'},{k:'raise',label:'C-Bet',sub:'⅔ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: C-Bet ⅔ pot</b> — TPTK บนบอร์ดแห้ง T74 rainbow ในกองที่ squeeze มาแล้ว (25bb, SPR 3.6) = <span class="k">มือที่ต้องเล่นเพื่อ stack</span>
  <br>SPR 3.6 คือช่วงที่ top pair kicker ดีที่สุดควรยัดเงินได้ทั้งหมดโดยสบายใจ. ถ้าเรา bet ⅓ หรือ check เราจะไม่มีทางเก็บ 100bb ได้ภายใน 3 สตรีท
  <br><b>• Range CO ที่ call squeeze:</b> TT-QQ, AQs, AJs, KQs, 99-88, 76s/65s. เรานำเกือบทั้งหมดยกเว้น TT (set) — และ 77/44 ที่เขาแทบไม่ call squeeze ด้วย`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ทำไม squeeze เมื่อกี้ถึงคุ้ม:</b> CO open + BTN call = range ทั้งคู่ถูก cap (ไม่มี AA/KK เต็มที่) — เมื่อ CO call squeeze range เขาแคบและ<b>อ่านง่าย</b> ทำให้ postflop เราเล่นถูกได้บ่อย นี่คือ EV จริงของ squeeze ไม่ใช่แค่การเก็บ blinds
  <br><b>• แผนสามสตรีท:</b> pot 25 → bet 16 → pot 57 → bet 19 → pot 95 → ยัดหมด 54. ยัดครบ 100bb พอดีโดยไม่ต้อง over-bet
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> บอร์ด T98 two-tone → bet ⅔ เหมือนกันแต่พร้อมชะลอที่ turn. ถือ AJ (ไม่ใช่ top pair) → check. เจอ multiway (BTN call ด้วย) → bet ⅓ และเล่นระวังกว่านี้มาก`
},
{
  id:'cg_h6c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h6d',
  stack:'100bb',
  pot:57, toCall:0,
  board:['Ts','7d','4c','2s'], hero:['Ac','Tc'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'call'},{pos:'SB', a:'fold'},{pos:'YOU', a:'raise', amt:'11'},{pos:'CO', a:'call'},{pos:'BTN', a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'16'},{pos:'CO', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Turn 2♠ ใบเปล่า — กอง 57bb เหลือคนละ 73bb. TPTK ของเราเดินต่อยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'shove',label:'All-in',sub:'73bb'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Bet ⅓ pot (19bb)</b> — SPR ตอนนี้ 1.28. เป้าหมายคือ <span class="k">ตั้ง river ให้ยัดหมดได้พอดี</span> โดยไม่ทำให้ range ที่แย่กว่าเราหนีตั้งแต่ turn
  <br>Bet เล็ก 19bb ยังให้ 99/88/JJ/QJs/98s call ได้สบาย แล้ว river กอง 95 เหลือ 54 → all-in คือ ~57% pot = size ที่ Tx และ overpair ทิ้งยาก
  <br><b>• ทำไมไม่ jam turn เลย:</b> jam 73 เข้ากอง 57 = over-bet ที่ fold ทุกมือที่แย่กว่าเรา — เราจะได้ call จาก TT/77/44 (set) เท่านั้น ซึ่งคือมือที่ชนะเรา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• หลักคิด SPR ~1.3:</b> ที่ SPR นี้ top pair top kicker คือ "มือที่ยัดหมดได้" แต่วิธียัดต้องทำให้เขา<b>อยากตาม</b> ไม่ใช่บังคับ. bet เล็กสองครั้งเก็บได้มากกว่า jam ครั้งเดียวเสมอ เมื่อ range เขาเต็มไปด้วยมือกลางๆ
  <br><b>• Check ก็รับได้เมื่อไหร่:</b> ถ้า CO เป็นคนที่ยิง river ทุกครั้งที่เรา check (บลัฟเยอะ) — check-call river จะเก็บได้มากกว่า bet-fold
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น K/Q/J (over card) → check เพื่อคุม pot (range เขา improve). Turn เป็น T (เราได้ trips) → bet ⅓ เหมือนกันเพื่อ keep range เขากว้าง`
},
{
  id:'cg_h6d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:95, toCall:0,
  board:['Ts','7d','4c','2s','Kd'], hero:['Ac','Tc'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'call'},{pos:'SB', a:'fold'},{pos:'YOU', a:'raise', amt:'11'},{pos:'CO', a:'call'},{pos:'BTN', a:'fold'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'16'},{pos:'CO', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'bet', amt:'19'},{pos:'CO', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River K♦ — ใบที่แย่ที่สุดสำหรับเรา. กอง 95bb เหลือ 54bb — ยิงต่อหรือหยุด?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'shove',label:'All-in',sub:'54bb'}],
  best:0, ok:[],
  reveal:{pos:'CO', cards:['Qh','Jh'], note:'check back — เปิด QJ (draw ที่ miss)<br>— top pair เราชนะที่ showdown'},
  why:`<b>เฉลย: Check</b> — K♦ ทำให้แผน "bet 3 สตรีทเก็บ stack" พังลง: K เป็นใบที่<span class="k">ตรงกับ range ของ CO มากกว่าเรา</span> (AK, KQs, KJs ล้วน call squeeze ได้ ส่วนเรา squeeze แล้ว KK/AK ก็มีน้อยกว่าที่คิด)
  <br>ถ้าเรายัดหมด 54bb: มือที่แย่กว่า (99, 88, QJ) fold หมด, มือที่ดีกว่า (Kx, TT) call เท่านั้น — bet ที่ได้ call เฉพาะตอนแพ้ = bet ที่ไม่ควรทำ
  <br><b>• Check ได้อะไร:</b> ชนะที่ showdown เมื่อเขามี draw ที่ miss, และประหยัด 54bb เมื่อเขามี Kx จริง`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• "Bet ที่ได้ call เฉพาะตอนแพ้" คือ concept ที่ประหยัดเงินที่สุดใน cash game:</b> ถามเสมอว่า range ที่ call เรา ชนะหรือแพ้เรา — ถ้าคำตอบคือ "ชนะเป็นส่วนใหญ่" ให้ check ทันทีไม่ว่ามือเราจะสวยแค่ไหน
  <br><b>• เก็บได้ 35bb แล้ว:</b> เราได้ value จาก flop + turn รวม 35bb จาก CO — river ไม่ใช่สตรีทที่ต้องบังคับให้ได้เพิ่ม
  <br><b>• ถ้า river เป็น 3♣ (ใบเปล่า):</b> ยัดหมด 54bb ทันที — Tx, 99, 88, JJ ยัง call ที่ราคานั้นและเราชนะทั้งหมด
  <br><b>• 🏁 ผลมือ:</b> CO check back ด้วย Q♥J♥ (gutshot ที่ miss) → TPTK ชนะกอง 95bb (กำไรสุทธิ ~+46bb)`
},

/* ---------- HAND 7 (cg_pf7 → ที่นี่) : JTs BTN call 3-bet, ตี straight ---------- */
{
  id:'cg_h7b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_h7c',
  stack:'100bb',
  pot:25, toCall:6,
  board:['9h','8c','2h'], hero:['Js','Ts'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'SB', a:'cbet', amt:'6'}]}
  ],
  q:'Flop 9♥8♣2♥ — เราได้ <b>open-ender</b> (7 หรือ Q = straight). SB c-bet 6bb — เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'6bb'},{k:'raise',label:'Raise',sub:'20bb'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Call</b> — OESD 8 outs (~32% ถึง river) + <span class="k">position ตลอดมือ</span> + stack ลึก 91bb = การ call ที่ realize equity ได้ดีที่สุด
  <br>จ่าย 6 เข้ากอง 25 = ขอแค่ 24% — เรามีมากกว่านั้นก่อนนับ implied odds ด้วยซ้ำ. และเมื่อตี straight เราจะเก็บ stack จาก overpair ของเขาได้ (เขา 3-bet มา range หนัก AA-JJ, AK)
  <br><b>• ทำไมไม่ raise:</b> raise ทำให้ range เขาแคบลงเหลือแต่มือที่แข็ง และเราเสีย fold equity ของ street หลังไปเปล่าๆ — draw ที่มี position ควร call เพื่อ "ซ่อน" ตัวเอง`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Implied odds ที่จับต้องได้:</b> เหลือ 91bb ต่อ pot 31 หลัง call — ถ้าตี straight ที่ turn เราสามารถเก็บได้อีก 40-70bb จาก AA/KK ที่ไม่มีทางเชื่อว่า JTs ตี. นี่คือเหตุผลทั้งหมดที่ call 3-bet ด้วย suited connector ตั้งแต่แรก
  <br><b>• Range SB (3-bettor):</b> AA-TT, AK, AQs, A5s-A2s (บลัฟ). บนบอร์ด 982 เขา c-bet เกือบทั้ง range → range ที่แท้จริงยังกว้าง = fold equity ของการ raise ต่ำกว่าที่คิด
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ J♥T♥ (OESD + flush draw = 15 outs) → raise/jam ได้เลย. Stack ตื้น 40bb → raise เพราะไม่มี implied odds. SB c-bet ¾ pot แทน → call ยังได้แต่ margin แคบลง`
},
{
  id:'cg_h7c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h7d',
  stack:'100bb',
  pot:31, toCall:0,
  board:['9h','8c','2h','Qd'], hero:['Js','Ts'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'SB', a:'cbet', amt:'6'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'SB', a:'check'}]}
  ],
  q:'Turn Q♦ — เราตี <b>straight 8-9-T-J-Q</b>! SB check (ครั้งแรกที่เขาชะลอ) — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ½ pot (15bb)</b> — เรามี straight ที่เกือบ nuts (แพ้แค่ KJ ที่ทำ K-Q-J-T-9 และ chop กับ JT อีกใบ)
  <br>SB check turn = เขามี overpair ที่กลัว Q หรือ AK ที่ miss. <span class="k">½ pot คือ size ที่ overpair ยัง call</span> ได้โดยไม่รู้สึกว่าโดนบีบ — ถ้า bet ใหญ่ AA/KK จะเริ่มคิดว่าเราตี Q
  <br><b>• ทำไมไม่ check back:</b> เรามี position และเกือบ nuts — check คือทิ้งสตรีทเต็มๆ และให้เขาตี river ฟรีในกรณีที่ ♥ ใบที่สามลง`,
  deep:`<b>เจาะลึก</b><br>
  <b>• เหตุผลของ size เล็ก:</b> ตอนนี้เราต้องการให้ AA/KK/QQ อยู่ในกองไปจนถึง river. bet ½ ที่ turn แล้ว bet ¾ ที่ river ทำเงินได้มากกว่า bet ¾ ทั้งสองสตรีท เพราะเขาจะทิ้ง overpair ที่ turn ถ้าเราบีบเร็วเกินไป
  <br><b>• มือที่ชนะเรา:</b> KJ (K-Q-J-T-9) — ไม่กี่ combos ใน range 3-bet ของ SB ซึ่งน้อยมาก. JT อีกใบ chop. นอกนั้นเราชนะหมด
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น 7♥ (straight เหมือนกันแต่บอร์ด flush draw หนา) → bet ¾ เพื่อชาร์จ flush draw. SB bet turn แทน check → raise ทันที (เขามี overpair ที่ commit แล้ว)`
},
{
  id:'cg_h7d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:61, toCall:0,
  board:['9h','8c','2h','Qd','3s'], hero:['Js','Ts'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['SB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'SB', a:'cbet', amt:'6'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'SB', a:'check'},{pos:'YOU', a:'bet', amt:'15'},{pos:'SB', a:'call'}]},
    {name:'River', acts:[{pos:'SB', a:'check'}]}
  ],
  q:'River 3♠ ใบเปล่า — straight ยังอยู่. SB check อีกครั้ง กอง 61bb เหลือ 70bb — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
  reveal:{pos:'SB', cards:['Ah','Ad'], note:'call แล้วเปิด AA (overpair)<br>— straight เราชนะ'},
  why:`<b>เฉลย: Bet ¾ pot (46bb)</b> — river ใบเปล่าไม่เปลี่ยน range ใคร. SB check-call turn แล้ว check river = <span class="k">overpair ที่ตั้งใจ bluff-catch</span> เกือบแน่นอน
  <br>คนที่ตั้งใจ bluff-catch จะ call bet ใหญ่พอๆ กับ bet เล็ก เพราะเขาตัดสินใจไปแล้วว่าจะจ่ายหนึ่งครั้ง — ดังนั้นเลือก size ที่ใหญ่ที่สุดที่เขายังจ่าย
  <br><b>• ทำไมไม่ ⅓:</b> ⅓ (20bb) ทิ้ง 26bb ฟรีๆ. AA/KK ไม่ได้ทิ้งเพราะ 46 แทน 20 — เขาถือ overpair ในกองที่เขาเป็นคน 3-bet เอง`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ไลน์ทั้งมือ:</b> BTN open → โดน 3-bet → call เพราะ suited connector + position + stack ลึก → flop OESD call ราคาถูก → turn ตี straight bet ½ (keep overpair) → river bet ¾ (max extract). ทุกขั้นตอนคือเหตุผลเดียวกันที่ทำให้ JTs คุ้มที่จะ call 3-bet ตั้งแต่แรก
  <br><b>• ทำไม size เพิ่มขึ้นจาก ½ เป็น ¾:</b> ที่ turn เราอยาก keep range เขากว้าง; ที่ river ไม่มีสตรีทเหลือแล้ว → บีบเต็มที่. นี่คือ pattern มาตรฐาน "เล็กก่อน ใหญ่ทีหลัง" เมื่อถือมือแข็งกับคนที่มี showdown value
  <br><b>• ถ้า river เป็น ♥ (flush ลง):</b> bet ⅓ แทน — flush ใน range ของเขาน้อย แต่การ bet ใหญ่จะทำให้ overpair fold ทันที
  <br><b>• 🏁 ผลมือ:</b> SB call ด้วย A♥A♦ → straight ชนะกอง ~153bb (กำไรสุทธิ ~+76bb)`
},

/* ---------- HAND 8 (cg_pf8 → ที่นี่) : T9s CO call UTG, flush draw → ทิ้งให้เป็น ---------- */
{
  id:'cg_h8b', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h8c',
  stack:'100bb',
  pot:9.5, toCall:3,
  board:['Kh','7c','3c'], hero:['Tc','9c'], heroLine:'CO • 100bb',
  stacks:[['UTG',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG', a:'raise', amt:'2.5'},{pos:'HJ', a:'fold'},{pos:'YOU', a:'call'},{pos:'BTN SB BB', a:'fold'}]},
    {name:'Flop', acts:[{pos:'UTG', a:'cbet', amt:'3'}]}
  ],
  q:'Flop K♥7♣3♣ — เราได้ <b>flush draw</b> (♣). UTG c-bet 3bb เข้ากอง 6.5 — เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'3bb'},{k:'raise',label:'Raise',sub:'11bb'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Call</b> — flush draw 9 outs (~35% ถึง river) กับราคา 3 เข้ากอง 9.5 = ขอ <span class="k">24%</span> — call กำไรตรงไปตรงมา
  <br>เรามี position, stack ลึก 97.5bb, และถ้าตี ♣ เราจะเก็บได้เยอะจาก Kx ที่ UTG ถืออยู่แน่ๆ (AK, KQ, KJs)
  <br><b>• ทำไมไม่ raise:</b> UTG open range แน่นมาก (top 15%) และบอร์ด K73 <b>ตรงกับ range เขามากกว่าเรา</b> — raise semi-bluff ที่นี่มี fold equity ต่ำและเราจะโดน 3-bet บ่อย`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Range advantage อยู่ข้างเขา:</b> UTG มี AK/KQ/KJs/KK เต็ม ส่วนเราที่แค่ flat call มี Kx น้อยมาก. บนบอร์ดที่ range advantage ไม่ใช่ของเรา → เล่นแบบ "call แล้วดู" ดีกว่า "raise แล้วเดา"
  <br><b>• ระวังกับดักของ flush draw:</b> 9 outs ฟังดูเยอะ แต่ที่นี่เราไม่มี nut flush draw (T♣9♣ แพ้ A♣x♣, K♣x♣, Q♣x♣) และไม่มี straight potential ที่ดี — มูลค่าจริงต่ำกว่ามือหน้าตาเหมือนกันอย่าง A♣5♣
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ A♣J♣ (nut FD + overcard) → raise ได้ (มี nut potential + blocker). บอร์ด T73 (เราได้ top pair + FD) → raise. UTG bet ¾ pot → เริ่มพิจารณา fold`
},
{
  id:'cg_h8c', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:24.5, toCall:12,
  board:['Kh','7c','3c','2d'], hero:['Tc','9c'], heroLine:'CO • 100bb',
  stacks:[['UTG',100],['CO',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG', a:'raise', amt:'2.5'},{pos:'HJ', a:'fold'},{pos:'YOU', a:'call'},{pos:'BTN SB BB', a:'fold'}]},
    {name:'Flop', acts:[{pos:'UTG', a:'cbet', amt:'3'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'UTG', a:'bet', amt:'12'}]}
  ],
  q:'Turn 2♦ ไม่ช่วยอะไร. UTG เร่ง size เป็น 12bb (เกือบ pot) — flush draw ของเราไปต่อไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'12bb'},{k:'raise',label:'Raise',sub:'34bb'}],
  best:0, ok:[1],
  reveal:{pos:'UTG', cards:['Ks','Kd'], note:'เปิด KK = top set<br>— แม้ตี ♣ ก็ยังโดน full house redraw'},
  why:`<b>เฉลย: Fold</b> — จ่าย 12 เข้ากอง 24.5 = ขอ <span class="k">32.9% equity</span>. flush draw ใบเดียวให้แค่ <b>19.6%</b> (9 outs / 46) — ขาดไปเยอะ
  <br>ที่แย่กว่านั้น: implied odds ไม่ช่วยเท่าที่คิดเพราะ (1) T♣9♣ ไม่ใช่ nut flush — ถ้า ♣ ลงแล้วเราโดน raise เราไม่รู้จะทำยังไง (2) UTG เร่ง size เกือบ pot ที่ turn บนบอร์ดแห้ง = range value แน่นมาก เขาจะไม่จ่ายเราเยอะถ้า ♣ ลงชัดๆ
  <br><b>• ตัวเลขที่ต้องจำ:</b> flush draw หนึ่งใบ = ~19-20% เสมอ. เจอ bet ≥ ⅔ pot ที่ turn โดยไม่มี implied odds ชัดเจน → fold`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ความต่างระหว่าง flop กับ turn:</b> ที่ flop เรามีสองใบให้ลุ้น (35%) และราคาถูก → call. ที่ turn เหลือใบเดียว (19.6%) และราคาแพงขึ้นสี่เท่า → fold. คนแพ้เงินมากที่สุดคือคนที่ "ตามมาแล้วก็ตามต่อ" โดยไม่คำนวณใหม่ทุกสตรีท
  <br><b>• Call พอรับได้เมื่อไหร่:</b> ถ้าคู่ต่อสู้เป็นคนที่ยัด stack ให้เราทุกครั้งที่ ♣ ลง (station) implied odds ที่ต้องการคือ ~25bb เพิ่มเติม — เป็นไปได้กับ stack 85bb ที่เหลือ แต่ต้องมั่นใจใน read จริงๆ
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ A♣J♣ (nut FD + gutshot) → call ทันที (มี nut equity + outs เพิ่ม). UTG bet ⅓ pot (4bb) แทน → call เพราะราคาขอแค่ 14%
  <br><b>• 🏁 ผลมือ:</b> UTG เปิด K♠K♦ (top set) — แม้ตี ♣ ที่ river เราก็ยังโดน full house redraw. fold ประหยัดไปทั้ง stack`
},

/* ---------- HAND 9 (cg_pf9 → ที่นี่) : QJs SB 3-bet, top two pair ---------- */
{
  id:'cg_h9b', cat:'postflop', step:'2/4', hidden:true, nextSpotId:'cg_h9c',
  stack:'100bb',
  pot:19, toCall:0,
  board:['Qc','Jd','5s'], hero:['Qh','Jh'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Flop Q♣J♦5♠ — เราตี <b>top two pair</b>! เป็นคน 3-bet และอยู่ OOP — เล่นยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'⅓ pot'},{k:'raise',label:'C-Bet',sub:'⅔ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: C-Bet ⅔ pot (12bb)</b> — top two pair ในกอง 3-bet (SPR 4.8) = มือที่ต้องการยัด stack และต้องการ<span class="k">ชาร์จ draw หนักๆ</span>
  <br>บอร์ด QJ5 เต็มไปด้วย draw ที่ BTN ถือ: KT/T9 (OESD), AK/AT (gutshot), Kx/Ax broadway. ทุกใบ T หรือ K ที่ turn คือฝันร้ายของเรา — bet ใหญ่ตั้งแต่ flop คือการเก็บเงินตอนที่เรานำมากที่สุด
  <br><b>• Range BTN ที่ call 3-bet:</b> TT-KK, AQs, AJs, KQs, KJs, T9s, 87s. Qx/Jx ทั้งหมดจ่ายเรา, draw ทั้งหมดจ่ายเรา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• นับ draw ที่ต้องชาร์จ:</b> KT, T9s, AK (gutshot), AT (gutshot) — รวมหลายสิบ combos ที่มี 4-8 outs. ปล่อยฟรีหนึ่งสตรีทคือให้ equity ฟรีประมาณ 15-25% ต่อ combo
  <br><b>• ทำไม ⅔ ไม่ใช่ pot:</b> ⅔ ยังให้ KQ/AJ/JT call ได้ (มือที่จ่ายเรา) ในขณะที่ pot-size จะ fold มือกลางๆ พวกนั้นและเหลือแต่ draw ที่ราคาไม่คุ้มสำหรับเขา
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> บอร์ด QJ5 two-tone → bet ¾-pot (draw หนักขึ้นอีก). ถือ QQ (set) → bet ⅓ ได้เพราะไม่กลัวใบไหน. ถ้าเราเป็นคน call 3-bet (ไม่ใช่คน 3-bet) → check-raise แทน`
},
{
  id:'cg_h9c', cat:'postflop', step:'3/4', hidden:true, nextSpotId:'cg_h9d',
  stack:'100bb',
  pot:43, toCall:0,
  board:['Qc','Jd','5s','Th'], hero:['Qh','Jh'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'12'},{pos:'BTN', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Turn T♥ — ใบที่เรากลัว (AK และ K9 ตี straight แล้ว). top two pair เดินต่อยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Bet ⅓ pot (14bb)</b> — T♥ เติม straight ให้ AK และ K9s เท่านั้น — <span class="k">น้อยกว่าที่ความรู้สึกบอก</span>. ส่วน range ที่เหลือของเขา (Qx, Jx, JT, QT, KQ, sets) ยังจ่ายเรา
  <br>Bet เล็กคือทางสายกลางที่ถูกต้อง: ยังเก็บ value จาก Qx/Jx/JT ที่เพิ่งได้ two pair, ยังชาร์จ K/9 ที่ยัง draw อยู่, และเสียน้อยเมื่อโดน raise จาก AK
  <br><b>• ทำไมไม่ ⅔:</b> bet ใหญ่บนใบที่ทำให้ range เราดูอ่อนลง = โดน raise จาก straight และต้องทิ้ง two pair ที่ยังนำ range เขาอยู่`,
  deep:`<b>เจาะลึก</b><br>
  <b>• นับ combo ที่ชนะเรา:</b> AK (ส่วนใหญ่ 4-bet ไปแล้ว เหลือไม่กี่ combos), K9s, TT/JJ/QQ (set). รวมแล้วน้อยกว่า 15 combos จาก range ที่ call flop bet ~45 combos → เราชนะ <b>~70%</b>
  <br><b>• ทำไมไม่ check:</b> check ทำให้เราต้อง bluff-catch สองสตรีทด้วย two pair บนบอร์ดที่มี straight — ยากกว่าและเสียมากกว่า. bet เล็กคือการ "ตั้งราคา" ให้ตัวเองแทนที่จะปล่อยให้เขาตั้ง
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น K (บอร์ด QJ5K) → check (K ตรง range เขามากกว่ามาก). Turn เป็น 2 ใบเปล่า → bet ⅔ ต่อทันที. BTN raise turn → fold ได้เลยโดยไม่เสียใจ`
},
{
  id:'cg_h9d', cat:'postflop', step:'4/4', hidden:true,
  stack:'100bb',
  pot:71, toCall:0,
  board:['Qc','Jd','5s','Th','2c'], hero:['Qh','Jh'], heroLine:'SB • 100bb',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'12'},{pos:'BTN', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'bet', amt:'14'},{pos:'BTN', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River 2♣ ใบเปล่า — two pair Q+J. กอง 71bb เหลือ 65bb — ปิดมือยังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'shove',label:'All-in',sub:'65bb'}],
  best:1, ok:[0],
  reveal:{pos:'BTN', cards:['Ks','Qs'], note:'call แล้วเปิด KQ (top pair + straight ที่ miss)<br>— two pair เราชนะ'},
  why:`<b>เฉลย: Bet ⅓ pot (24bb)</b> — 2♣ ไม่เปลี่ยนอะไร. คนที่ call flop + call turn บน QJ5T คือ <b>Qx, Jx, JT, QT, KQ, draw ที่ miss</b>
  <br>Bet ⅓ เป็น <span class="k">thin value ที่ปลอดภัย</span>: Qx/KQ ยัง call ที่ราคานั้น, และถ้าเขามี AK (straight) เขาจะ raise ซึ่งเราเสียแค่ 24bb แทนที่จะเสีย 65bb
  <br><b>• ทำไมไม่ยัดหมด:</b> all-in 65bb ได้ call เฉพาะ straight และ set = bet ที่ได้ call เฉพาะตอนแพ้. มือที่แย่กว่าเรา fold หมด
  <br><b>• ทำไมไม่ check:</b> range เขาอ่อนพอที่จะ call bet เล็ก — ทิ้ง 24bb ไปเปล่าๆ`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• หลักการ sizing ตาม range strength:</b> flop range เขากว้าง → bet ⅔. turn ใบอันตราย → bet ⅓. river range แคบแต่ยังมีมือกลางเยอะ → bet ⅓. sizing ควรตามความกว้างของ range ที่ call ไม่ใช่ตามความแข็งของมือเรา
  <br><b>• ทำไม QJs ถึงคุ้มที่จะ 3-bet จาก SB:</b> เพราะเมื่อ flop มา QJx เราได้มือที่<b>เล่นเพื่อ stack ได้จริง</b> — นี่คือ "playability" ที่ทำให้ suited broadway ดีกว่า Axo ในการ 3-bet แม้ raw equity จะใกล้กัน
  <br><b>• ถ้า river เป็น K:</b> check ทันที — K ทำให้ AK/K9 ตี straight และ Kx ตี top pair, เราจะ bluff-catch ราคาถูกแทน
  <br><b>• 🏁 ผลมือ:</b> BTN call ด้วย K♠Q♠ → two pair ชนะกอง ~119bb (กำไรสุทธิ ~+59bb)`
},

/* ---------- HAND 10 (cg_pf10 → ที่นี่) : K7s BB, top pair kicker อ่อน → bluff-catch ---------- */
{
  id:'cg_h10b', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h10c',
  stack:'100bb',
  pot:7.5, toCall:2,
  board:['Kc','9s','4d'], hero:['Kd','7d'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'CO', a:'cbet', amt:'2'}]}
  ],
  q:'Flop K♣9♠4♦ — เราได้ <b>top pair แต่ kicker 7</b>. CO c-bet 2bb (⅓ pot) — เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'2bb'},{k:'raise',label:'Check-Raise',sub:'8bb'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Call</b> — top pair kicker อ่อนคือมือที่ <span class="k">อยากให้กองเล็ก</span>: เราชนะบลัฟทั้งหมดและ 9x/4x แต่แพ้ Kx ทุกใบที่ kicker ดีกว่า (AK, KQ, KJ, KT)
  <br>Check-raise จะทำให้เหลือแต่ Kx ที่ดีกว่าเรา call — เป็นการสร้างกองใหญ่ในสถานะที่เราเป็นรอง (reverse implied odds คลาสสิก)
  <br><b>• Call ได้อะไร:</b> เก็บ range ที่อ่อนกว่าของ CO ไว้ในกอง, จ่ายถูก, และตัดสินใจใหม่ทุกสตรีทด้วยข้อมูลเพิ่ม`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Reverse implied odds คืออะไร:</b> คือมือที่ "เมื่อชนะได้นิดเดียว เมื่อแพ้เสียเยอะ". K7s บนบอร์ด K-high คือตัวอย่างสมบูรณ์แบบ — เจอ Kx ดีกว่าเราเสียทั้ง stack, เจอ air เขา fold ทันที
  <br><b>• ทำไมไม่ fold:</b> top pair ยังนำ range c-bet ของ CO อยู่มาก (เขา c-bet ⅓ ด้วยแทบทุกมือบนบอร์ด K-high dry) — fold คือทิ้ง equity ที่ชัดเจน
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ K♦Q♦ (kicker ดี) → check-raise ได้เลย. บอร์ด K97 two-tone และเรามี flush draw ด้วย → check-raise (มี equity รองรับ). CO bet ¾ pot → call ยังได้แต่วางแผน fold turn`
},
{
  id:'cg_h10c', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:16.5, toCall:7,
  board:['Kc','9s','4d','2h','Qd'], hero:['Kd','7d'], heroLine:'BB • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'CO', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'CO', a:'cbet', amt:'2'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'check'},{pos:'CO', a:'check'}]},
    {name:'River', acts:[{pos:'YOU', a:'check'},{pos:'CO', a:'bet', amt:'7'}]}
  ],
  q:'CO check turn แล้วจู่ๆ bet 7bb ที่ river Q♦ (¾ pot) — top pair kicker 7 ของเราจ่ายไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'7bb'},{k:'raise',label:'Raise',sub:'21bb'}],
  best:1, ok:[0],
  reveal:{pos:'CO', cards:['Ah','Th'], note:'เปิด A♥T♥ = gutshot ที่ miss (บลัฟ)<br>— top pair เราชนะ'},
  why:`<b>เฉลย: Call</b> — สัญญาณสำคัญคือ <span class="k">CO check turn</span>. คนที่มี Kx ดีกว่าเรา (AK/KQ/KJ) แทบไม่มีทาง check turn ฟรีในกอง heads-up ที่ตัวเองเป็น PFR
  <br>เมื่อเขา check turn แล้วมา bet river ที่ Q ลง = range แบ่งเป็นสองก้อนชัดเจน: <b>Qx ที่เพิ่ง improve</b> กับ <b>draw ที่ miss แล้วตัดสินใจบลัฟ</b>. เราชนะก้อนที่สองทั้งหมด
  <br><b>• Math:</b> จ่าย 7 เข้ากอง 16.5 = ขอถูก <b>29.8%</b> — เราต้องการแค่ให้ ~3 ใน 10 ครั้งเป็นบลัฟ ซึ่ง range ที่ check turn มาแบบนี้ให้เกินนั้นแน่นอน`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• อ่านไลน์ให้เป็น ไม่ใช่อ่านมือ:</b> "check turn แล้ว bet river" เป็น pattern ที่ทั้งบลัฟและ thin value ใช้ — แต่มือ value จริงๆ อย่าง AK/KQ เกือบทั้งหมดหายไปจาก range นี้เพราะเขาจะ barrel turn. นั่นทำให้ bluff-catch คุ้มแม้ kicker เราแย่
  <br><b>• ทำไมไม่ raise:</b> raise เพื่อ value ไม่ได้ (ไม่มีมือแย่กว่าที่จ่าย) และเพื่อบลัฟก็ไม่ได้ (เราถือ showdown value อยู่แล้ว) — raise ที่ไม่ได้ทั้ง value และ fold equity คือ raise ที่เสียเงิน
  <br><b>• ทำไม fold ก็ยังพอเข้าใจได้:</b> ถ้าคู่ต่อสู้เป็น nit ที่ไม่เคยบลัฟ river → fold ถูก. แต่ default vs population คือ call
  <br><b>• 🏁 ผลมือ:</b> CO เปิด A♥T♥ (gutshot ที่ miss) → K7s ชนะกอง 30.5bb ด้วย top pair kicker แย่ที่สุดที่จะมีได้`
},


/* ---------- HAND 11 (cg_fl2 → ที่นี่) : K8dd BB check-raise → ตี flush ---------- */
{
  id:'cg_h11c', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h11d',
  stack:'100bb',
  pot:33.5, toCall:0,
  board:['9d','6d','3c','Qs'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'},{pos:'YOU', a:'raise', amt:'14'},{pos:'BTN', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'BTN call check-raise. Turn Q♠ ไม่ช่วยเรา — ยังมี flush draw + K overcard. ยิงต่อไหม?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Bet ⅓ pot (11bb)</b> — เรา check-raise flop มาแล้ว การ <span class="k">ยอมแพ้ที่ turn ทำให้ไลน์ทั้งหมดไร้ความหมาย</span>. Q♠ เป็นใบที่ดีสำหรับเรา: มันตรงกับ range check-raise ของเรา (QQ, Q9s) มากกว่า range call ของ BTN
  <br>Bet เล็กเพราะเรามี equity เยอะอยู่แล้ว (9 outs flush + 3 outs K ≈ 27%) — ไม่จำเป็นต้องเสี่ยงมากเพื่อสร้าง fold equity ที่พอเพียง
  <br><b>• ทำไมไม่ ⅔:</b> ⅔ (22bb) ทำให้เราเสียเยอะเมื่อ BTN มี 9x/set ที่ไม่ยอมทิ้ง — และเราไม่ต้องการ pot ใหญ่เกินไปเพราะยังไม่มีมืออะไรเลย`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Semi-bluff barrel ที่ถูกต้อง:</b> เลือก size ที่ทำให้ EV รวม (fold equity + equity ตอนถูก call) เป็นบวก. ที่ ⅓ pot เราต้องการ fold แค่ ~25% ของเวลาถึงจะคุ้มก่อนนับ equity 27% ที่มีอยู่ — margin กว้างมาก
  <br><b>• Range BTN ที่ call check-raise flop:</b> 99/66/33 (set), 9x, overpair TT-AA, flush draw อื่นๆ. Q♠ ไม่ช่วย range นั้นเลย → บาง combo (TT/JJ) จะ fold ต่อ barrel
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น ♦ (เราตี flush) → bet ⅔ ทันทีเพื่อ value. Turn เป็น 9/6/3 (บอร์ด pair) → check เพราะ full house เข้ามาใน range เขา. ถ้า BTN เป็นคน raise turn บ่อย → check-call แทน`
},
{
  id:'cg_h11d', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:55.5, toCall:0,
  board:['9d','6d','3c','Qs','2d'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'},{pos:'YOU', a:'raise', amt:'14'},{pos:'BTN', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'bet', amt:'11'},{pos:'BTN', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River 2♦ — เราตี <b>K-high flush</b>! กอง 55.5bb เหลือ 72.5bb — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'shove',label:'All-in',sub:'72.5bb'}],
  best:1, ok:[2],
  reveal:{pos:'BTN', cards:['9s','9c'], note:'call แล้วเปิด top set<br>— K-high flush เราชนะ'},
  why:`<b>เฉลย: Bet ½ pot (28bb)</b> — semi-bluff ที่วางไว้สองสตรีทมาถึงจุดจ่ายเงินพอดี. K♦8♦ = <span class="k">flush ที่สองจากบน</span> (แพ้แค่ A♦x♦) — แข็งพอจะ value bet แต่ไม่แข็งพอจะยัดหมด
  <br>½ pot คือ size ที่ set (99/66/33) และ two pair ยัง call ได้ — คนพวกนี้ต้องจ่ายอย่างน้อยหนึ่งครั้งบนบอร์ดที่ ♦ ใบที่สามเพิ่งลง
  <br><b>• ทำไมไม่ยัดหมด:</b> all-in 72.5 เข้ากอง 55.5 = over-bet ที่จะได้ call เฉพาะ A♦x♦ (ชนะเรา) และ set ส่วนน้อย — ทิ้ง value จาก set/two pair ส่วนใหญ่ที่ยอมจ่ายแค่ครึ่งกอง`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ไลน์ทั้งมือ:</b> BB defend K8s → check-raise flop ด้วย flush draw (semi-bluff ที่มี equity จริง) → barrel ⅓ turn รักษาความน่าเชื่อ → river ตี flush เก็บ value ½ pot. draw ที่เล่นแบบ aggressive จะได้ทั้งกองที่ fold ได้ และกองที่ตีจริง
  <br><b>• ทำไมไม่ยัดหมดทั้งที่มี flush:</b> กฎง่ายๆ — ถือ nuts ให้ bet ใหญ่, ถือ "อันดับสอง" ให้ bet กลาง. K-high flush ไม่ใช่ nuts และ A♦x♦ อยู่ใน range call flop ของ BTN จริง
  <br><b>• ถ้า river ไม่ใช่ ♦:</b> เราเหลือ K-high — ต้องเลือกระหว่าง check (ยอมแพ้) กับยัดหมด (บลัฟสตรีทสาม). vs range ที่ call มาสองสตรีท default คือ check
  <br><b>• 🏁 ผลมือ:</b> BTN call ด้วย 9♠9♣ (top set) → flush ชนะกอง ~111bb (กำไรสุทธิ ~+55bb)`
},

/* ---------- HAND 12 (cg_fl3 → ที่นี่) : AQ CO, TPTK 3 สตรีท ---------- */
{
  id:'cg_h12c', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h12d',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Qh','6d','4c','9h'], hero:['As','Qd'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'Turn 9♥ — TPTK ยังนำอยู่ บอร์ดเริ่มมี ♥. BB check อีกครั้ง — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ½ pot (5bb)</b> — TPTK ต้องยิงสตรีทสองเพื่อ <span class="k">value + protection</span>: 9♥ เพิ่ม flush draw และ straight draw (78, T8) เข้ามาใน range ของ BB
  <br>Range ที่ call: Qx ที่ kicker แย่กว่า (QJ, QT, Q9 ตอนนี้ two pair), 9x, 66/44 (set), flush draw ♥, gutshot. เกือบทั้งหมดจ่ายเรา
  <br><b>• ทำไม ½ ไม่ใช่ ¾:</b> BB defend range กว้างและอ่อน — ½ ทำให้ Qx/9x/draw ยัง call ทั้งหมด. ¾ เริ่มไล่ mid pair ออกซึ่งเป็นกลุ่มที่เราอยากเก็บเงิน`,
  deep:`<b>เจาะลึก</b><br>
  <b>• แผน 3 สตรีท:</b> pot 5.5 → bet 2.5 → pot 10.5 → bet 5 → pot 20.5 → bet ⅓ (7) = เก็บได้ ~15bb จาก BB โดยที่ทุก bet เล็กพอให้เขาไม่หนี. นี่คือวิธีทำเงินกับ top pair ที่ยั่งยืนที่สุด
  <br><b>• ทำไมไม่ check turn:</b> BB check สองครั้ง = range อ่อน. การให้ flush draw ♥ ดู river ฟรีคือความผิดพลาดที่แพงที่สุดบนบอร์ดแบบนี้
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น ♥ ใบที่สาม (flush ลงแล้ว) → check. Turn เป็น K/A (over card) → bet ⅓ แทนเพราะ range BB improve. BB check-raise turn → fold ได้ (TPTK ไม่ใช่มือที่สู้ check-raise บนบอร์ดนี้)`
},
{
  id:'cg_h12d', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:20.5, toCall:0,
  board:['Qh','6d','4c','9h','2s'], hero:['As','Qd'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'River 2♠ — ♥ ไม่ลง draw miss หมด. TPTK เจอ check ครั้งที่สามจาก BB — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:1, ok:[2],
  reveal:{pos:'BB', cards:['Qc','8c'], note:'call แล้วเปิด Q8s (top pair kicker อ่อน)<br>— AQ เราชนะ'},
  why:`<b>เฉลย: Bet ⅓ pot (7bb)</b> — river ใบเปล่าทำให้ draw ทั้งหมด miss. range ของ BB ที่ยัง call ได้คือ <b>Qx ที่ kicker แย่กว่าเรา</b> และ 9x
  <br>⅓ pot คือ <span class="k">thin value</span> ที่ Qx จ่ายได้แบบไม่ต้องคิดนาน. ถ้าเรา bet ⅔ (14bb) Qx weak จะเริ่มทิ้งเพราะ "AQ/KQ ก็ bet แบบนี้" — แล้วเราจะได้ call เฉพาะจาก QJ+ ที่บางส่วนชนะเรา
  <br><b>• ทำไมไม่ check:</b> BB ยังมี Qx เยอะเกินกว่าจะปล่อยฟรี — ทิ้ง 7bb ที่ได้ฟรีๆ ทุกครั้งที่เจอ spot นี้`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• Thin value คือที่มาของกำไรจริงใน cash game:</b> การเก็บ 7bb จาก Qx ในมือแบบนี้ ทำซ้ำเป็นพันๆ มือ คือความต่างระหว่าง win rate 2bb/100 กับ 5bb/100 — ไม่ใช่มือ cooler ใหญ่ๆ
  <br><b>• กฎเลือก size ที่ river:</b> ถ้ามือที่แย่กว่าเรา "จ่ายได้เพราะยังไม่แน่ใจ" → bet เล็ก. ถ้ามือที่แย่กว่าเรา "ต้องจ่ายเพราะราคาบังคับ" → bet ใหญ่. Qx weak อยู่กลุ่มแรก
  <br><b>• ถ้า river เป็น ♥:</b> check ทันที — flush draw ของ BB มาถึงเป้าและ Qx ของเราไม่ใช่ bluff-catcher ที่ดีในกองที่เราเป็นคน bet มาสองสตรีท
  <br><b>• 🏁 ผลมือ:</b> BB call ด้วย Q♣8♣ → AQ ชนะกอง 34.5bb (กำไรสุทธิ ~+17bb จากการ bet 3 สตรีทเล็กๆ)`
},

/* ---------- HAND 15 (cg_fl6 → ที่นี่) : AA SB 3-bet, KJ4 → หนึ่งคู่ก็คือหนึ่งคู่ ---------- */
{
  id:'cg_h15c', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h15d',
  stack:'100bb',
  pot:37, toCall:0,
  board:['Kd','Jc','4s','7h'], hero:['As','Ad'], heroLine:'SB • 100bb',
  stacks:[['SB',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'9'},{pos:'BTN', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'Turn 7♥ ใบเปล่า — AA ยังนำ. BTN call flop มาแล้ว กอง 37bb เหลือ 82bb — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'⅔ pot'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Bet ⅔ pot (24bb)</b> — 7♥ ไม่ช่วยใคร และ AA ยังนำ range call flop ของ BTN อยู่ชัดเจน. นี่คือสตรีทที่ต้อง <span class="k">เก็บเงินจาก Kx/Jx และชาร์จ draw</span>
  <br>Range BTN ที่ call c-bet บน KJ4: Kx (KQ, KT, K9s), Jx (QJ, JT), QT/T9 (gutshot/OESD), TT-QQ. AA ชนะเกือบทั้งหมด
  <br><b>• ทำไม ⅔ ไม่ใช่ ⅓:</b> SPR หลัง flop คือ 2.2 — ต้อง bet ใหญ่ที่ turn เพื่อให้ river ยัดหมดได้เต็ม stack. bet เล็กสองครั้งจะเหลือเงินยัดไม่หมด`,
  deep:`<b>เจาะลึก</b><br>
  <b>• แผน stack:</b> pot 37 → bet 24 → pot 85, เหลือ 58 → river ยัดหมด 58 (68% pot) = แผนสมบูรณ์ที่ทำให้ Kx จ่ายทั้ง stack ได้ถ้า river ปลอดภัย
  <br><b>• ทำไมต้องระวังตั้งแต่ตอนนี้:</b> AA บนบอร์ด K-J คือ overpair ที่ "แค่หนึ่งคู่" — ทุกใบ T, Q, A ที่ river ทำให้ QT/AT ตี straight. เก็บเงินตอนที่ยังปลอดภัยคือหน้าที่ของ turn
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น T (บอร์ด KJ4T) → bet ⅓ หรือ check เพราะ AQ ตี Broadway. Turn เป็น A (เราได้ set) → bet ⅓ เพื่อ keep range เขากว้าง. BTN raise turn → call แล้วประเมิน river`
},
{
  id:'cg_h15d', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:85, toCall:0,
  board:['Kd','Jc','4s','7h','Qs'], hero:['As','Ad'], heroLine:'SB • 100bb',
  stacks:[['SB',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BB', a:'fold'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'cbet', amt:'9'},{pos:'BTN', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'bet', amt:'24'},{pos:'BTN', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River Q♠ — บอร์ด K-J-4-7-Q. AA ของเรากลายเป็นแค่หนึ่งคู่ กอง 85bb เหลือ 58bb — เอายังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'shove',label:'All-in',sub:'58bb'}],
  best:0, ok:[],
  reveal:{pos:'BTN', cards:['Kh','Qh'], note:'check back — เปิด KQ = two pair<br>— AA ของเราแพ้ที่ showdown'},
  why:`<b>เฉลย: Check</b> — Q♠ เป็นใบที่แย่ที่สุดที่จะลงได้: มันทำให้ <span class="k">AT ตี Broadway, QJ/KQ ตี two pair, QT ตี straight</span> — ทุกอย่างที่ BTN call มาสองสตรีทเพิ่ง improve ขึ้นแซงเรา
  <br>ถามคำถามเดิม: ถ้าเรา bet ใครจ่าย? — Kx weak (KT, K9s) fold, Jx fold, และคนที่ call คือ KQ/QJ/AT/QT ที่ชนะเรา. bet ที่ได้ call เฉพาะตอนแพ้
  <br><b>• สิ่งที่ check ป้องกัน:</b> เสีย 58bb เพิ่มในมือที่เราเสีย 33bb ไปแล้ว — ความต่างระหว่างมือที่ "แพ้พอควร" กับ "แพ้ทั้ง stack"`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• บทเรียนหลัก:</b> AA คือมือที่แข็งที่สุด <b>ก่อน flop</b> เท่านั้น. บนบอร์ด K-J-4-7-Q มันคือหนึ่งคู่ที่ไม่มี redraw อะไรเลย. ผู้เล่นที่เสียเงินมากที่สุดกับ AA คือคนที่ยังคิดว่ามัน "แข็ง" อยู่ที่ river
  <br><b>• เราเล่นถูกทุกสตรีทหรือเปล่า:</b> ถูก — 3-bet (ชัดเจน), c-bet flop (range advantage), bet ⅔ turn (value จริงตอนนั้น). มือนี้แพ้เพราะ river ไม่ใช่เพราะเราเล่นผิด. การแยกสองเรื่องนี้ออกจากกันคือทักษะสำคัญที่สุดของ cash game
  <br><b>• ถ้า river เป็น 2♣ (ใบเปล่า):</b> ยัดหมด 58bb ทันที — Kx/Jx call กันเป็นแถวและเราได้ stack เต็ม
  <br><b>• 🏁 ผลมือ:</b> BTN check back ด้วย K♥Q♥ (two pair) — เราแพ้กอง 85bb แต่ประหยัดไป 58bb จากการ check`
},

/* ---------- HAND 16 (cg_fl7 → ที่นี่) : 87s BTN vs donk lead → ตี straight ---------- */
{
  id:'cg_h16c', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h16d',
  stack:'100bb',
  pot:19.5, toCall:8,
  board:['Td','6d','2c','9s'], hero:['8h','7h'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'bet', amt:'3'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'bet', amt:'8'}]}
  ],
  q:'Turn 9♠ — เราตี <b>straight 6-7-8-9-T</b>! BB lead ต่อ 8bb — เล่นยังไง?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'8bb'},{k:'raise',label:'Raise',sub:'26bb'}],
  best:2, ok:[1],
  why:`<b>เฉลย: Raise 26bb</b> — เราตี straight แล้วและ BB เป็นคน lead สองสตรีท = <span class="k">เขามีมือจริง</span> (top pair, two pair, set, หรือ draw ที่แข็ง) ซึ่งทั้งหมดจ่ายเราได้
  <br>บอร์ด T-6-2-9 มี draw เยอะ (♦ flush draw, straight draw อื่น) — raise เพื่อชาร์จพวกนั้นและสร้าง pot ให้ทันเก็บ stack ที่ river
  <br><b>• ทำไมไม่ call (slowplay):</b> ♦ ใบที่สามที่ river จะฆ่ามือเราทันที และ BB จะหยุดจ่ายถ้าบอร์ดเปลี่ยน — straight ที่ไม่ใช่ nuts ควรเก็บเงินเดี๋ยวนี้`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Donk lead หมายความว่าอะไร:</b> BB ที่ lead flop vs BTN มักมีมือกลางๆ ที่กลัวโดน c-bet ไล่ (top pair kicker อ่อน, two pair, draw ที่อยากดูราคาเอง). range นี้<b>ไม่ทิ้งง่าย</b> แต่ก็ไม่แข็งพอจะ 3-bet เรา
  <br><b>• มือที่ชนะเรา:</b> J8 (J-high straight) ถ้าเขา defend J8s. 87 อีกใบ chop. นอกนั้นเราคือ effective nuts บน turn
  <br><b>• Sizing 26bb (~3.2x):</b> ใหญ่พอที่ flush draw ต้องจ่ายผิดราคา แต่ยังเล็กพอให้ top pair/two pair call. ที่ river กอง 63.5 เหลือ 68.5 → ยัดหมดได้พอดีถ้าบอร์ดปลอดภัย
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ J8s (nut straight) → raise ใหญ่กว่านี้ได้. บอร์ดสองสี ♦ และเราไม่มี ♦ → raise เหมือนเดิมแต่เตรียมชะลอเมื่อ ♦ ลง`
},
{
  id:'cg_h16d', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:63.5, toCall:0,
  board:['Td','6d','2c','9s','3d'], hero:['8h','7h'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'bet', amt:'3'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'bet', amt:'8'},{pos:'YOU', a:'raise', amt:'26'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'River 3♦ — ♦ ใบที่สามลง (flush เป็นไปได้). เรายังถือ straight. BB check — bet ไหม?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'shove',label:'All-in',sub:'68.5bb'}],
  best:1, ok:[0],
  reveal:{pos:'BB', cards:['Th','9h'], note:'call แล้วเปิด two pair T+9<br>— straight เราชนะ'},
  why:`<b>เฉลย: Bet ⅓ pot (21bb)</b> — ♦ ใบที่สามทำให้บอร์ดน่ากลัว แต่ <span class="k">range ของ BB ยังเต็มไปด้วย two pair และ set</span> ที่จ่ายเราได้ ถ้าเราเลือก size ที่ไม่ทำให้เขากลัว
  <br>⅓ pot คือ "value bet ที่ดูเหมือนอยากให้ call" — Tx/T9/99/66 จะจ่ายเพราะราคาถูกและเขายัง beat บลัฟของเราได้ในหัว
  <br><b>• ทำไมไม่ยัดหมด:</b> all-in 68.5 บนบอร์ด 3 ♦ จะได้ call เฉพาะ flush (ชนะเรา) — และ fold ทุกมือที่เราชนะ. คลาสสิกของการเปลี่ยน value bet เป็นบลัฟโดยไม่ตั้งใจ
  <br><b>• ทำไมไม่ check:</b> ทิ้ง value ~21bb จาก range ที่ยังจ่าย`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• กฎ "บอร์ดน่ากลัว = bet เล็กลง ไม่ใช่ check":</b> เมื่อ scare card ลง คนส่วนใหญ่เลือกสุดขั้ว (ยัดหมด หรือ check). คำตอบที่ทำเงินคือ bet เล็กเพื่อเก็บจาก range ที่ยังจ่ายอยู่ — เพราะ flush จริงๆ มีแค่ไม่กี่ combo
  <br><b>• นับ combo flush:</b> BB ต้องมี ♦♦ พอดี. จาก range ที่ lead flop + call raise turn มี ~6-8 combos ที่เป็น flush จริง เทียบกับ ~25 combos ที่เป็น Tx/two pair/set → เราชนะ 75%+
  <br><b>• ถ้าโดน check-raise ที่ river:</b> fold ได้เลย — ⅓ pot ที่โดน raise บนบอร์ด 3 ♦ คือ flush เกือบเสมอ และเราเสียแค่ 21bb
  <br><b>• 🏁 ผลมือ:</b> BB call ด้วย T♥9♥ (two pair) → straight ชนะกอง ~105bb (กำไรสุทธิ ~+52bb)`
},

/* ---------- HAND 17 (cg_fl8 → ที่นี่) : AK CO vs 3-bet, ตี Broadway ที่ river ---------- */
{
  id:'cg_h17c', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h17d',
  stack:'100bb',
  pot:45.5, toCall:14,
  board:['Qc','7d','3s','Jh'], hero:['As','Kc'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'raise', amt:'9'},{pos:'SB', a:'fold'},{pos:'BB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'6'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'bet', amt:'14'}]}
  ],
  q:'Turn J♥ — เราได้ <b>gutshot ไป Broadway</b> (T = A-K-Q-J-T). BTN ยิงสตรีทสอง 14bb — จ่ายไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'14bb'},{k:'raise',label:'Raise',sub:'42bb'}],
  best:1, ok:[0],
  why:`<b>เฉลย: Call</b> — จ่าย 14 เข้ากอง 45.5 = ขอ <span class="k">30.8%</span> ซึ่งดูแพงสำหรับ gutshot 4 outs (8.7%). แต่สิ่งที่ทำให้ call ถูกคือสามอย่างรวมกัน:
  <br><b>1) Nut gutshot:</b> T ให้เรา Broadway = nuts (ไม่ใช่ draw ที่ตีแล้วยังแพ้)
  <br><b>2) A-K blockers:</b> เราถือ A และ K = ลด AA, AQ, KK, AK ใน 3-bet range ของเขาไปเยอะ → บลัฟของเขามีสัดส่วนสูงขึ้น
  <br><b>3) Implied odds:</b> เหลือ 85bb ต่อกอง 59.5 — ตี T แล้วเก็บได้ทั้ง stack จาก QQ/JJ/AQ ที่ไม่มีทางเชื่อ
  <br>รวมกันแล้ว equity จริง (draw + โอกาสชนะด้วย A-high vs บลัฟ) เกิน 30.8%`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Blocker ทำงานยังไงจริงๆ:</b> range 3-bet ของ BTN vs CO open คือ QQ+, AK, AQs + บลัฟ (A5s, KJs, T9s). เมื่อเราถือ A♠K♣ combo ของ AA เหลือ 3, AK เหลือ 9, AQ เหลือ 8 — สัดส่วน value ใน range เขาลดลงชัดเจน
  <br><b>• ทำไมไม่ raise:</b> raise 42 ทำให้เราต้อง commit 85bb ด้วย A-high — เขา fold บลัฟทั้งหมด (ที่เราชนะอยู่แล้ว) และ call/jam ด้วย value ทั้งหมด (ที่เราแพ้). worst of both
  <br><b>• ทำไม fold ก็เข้าใจได้:</b> ถ้า BTN เป็นคนที่ barrel turn เฉพาะตอนมี value จริง (nit) → fold ทันที เพราะ 8.7% ไม่พอกับราคา 30.8%
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถือ A♠K♠ ที่บอร์ดมี ♠ สองใบ (gutshot + backdoor flush) → call ง่ายขึ้นมาก. BTN bet ¾ pot (34bb) → fold`
},
{
  id:'cg_h17d', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:59.5, toCall:0,
  board:['Qc','7d','3s','Jh','Td'], hero:['As','Kc'], heroLine:'CO • 100bb',
  stacks:[['CO',100],['BTN',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'raise', amt:'9'},{pos:'SB', a:'fold'},{pos:'BB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'6'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'bet', amt:'14'},{pos:'YOU', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River T♦ — เราตี <b>Broadway A-K-Q-J-T (nuts)</b>! กอง 59.5bb เหลือ 71bb. OOP ก่อน — เอายังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'shove',label:'All-in',sub:'71bb'}],
  best:0, ok:[1],
  reveal:{pos:'BTN', cards:['Ah','Ad'], note:'bet ต่อด้วย AA แล้วโดน check-raise all-in<br>— Broadway เราชนะทั้ง stack'},
  why:`<b>เฉลย: Check (แผน check-raise)</b> — เรา check มาสามสตรีทติดและ BTN ยิงมาสองสตรีท. <span class="k">คนที่ barrel มาแล้วสองครั้งจะยิงสตรีทสามเกือบทุกครั้ง</span> เมื่อเราแสดงความอ่อนแออีกรอบ
  <br>ถ้าเรา bet เอง: เขา fold บลัฟทั้งหมด (A5s, KJs ที่ miss) และ call แค่ QQ/JJ/AQ — เราได้เงินจาก value range เท่านั้น
  <br>ถ้าเรา check: เขา bet ด้วยทั้งบลัฟและ value → เราค่อย raise เก็บทั้งสองกลุ่ม. <b>Check-raise ที่ river คือไลน์ที่ทำเงินได้มากที่สุดกับ nuts เมื่ออยู่ OOP vs คน aggressive</b>
  <br><b>• ความเสี่ยง:</b> เขา check back → เราเสีย value หนึ่งสตรีท. แต่ความน่าจะเป็นที่คน 3-bet + double barrel จะ check river นั้นต่ำ`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• เมื่อไหร่ควร check-raise river แทน bet:</b> (1) เราอยู่ OOP (2) คู่ต่อสู้เป็นคนที่ bet บ่อยเมื่อเจอ check (3) เรามี nuts หรือใกล้ nuts (4) range เขามีบลัฟเยอะ. มือนี้ครบทั้งสี่ข้อ
  <br><b>• เมื่อไหร่ควร bet เอง:</b> ถ้าเขาเป็นคน passive ที่ check back river บ่อย — check-raise จะกลายเป็นการเสีย value ทั้งสตรีท
  <br><b>• สรุปไลน์ทั้งมือ:</b> call 3-bet ด้วย AK (มาตรฐาน) → check-call flop ที่ miss (A-high มี showdown value + blocker) → call turn เพราะ nut gutshot + blocker + implied odds → river ตี nuts แล้ว check-raise. ทุกขั้นตอนอาศัย "blocker + implied odds" ซึ่งเป็นเหตุผลที่ AK ไม่ควร fold vs 3-bet ตั้งแต่แรก
  <br><b>• 🏁 ผลมือ:</b> BTN bet river ด้วย A♥A♦ แล้วเราตอบ all-in — เขา call → Broadway ชนะทั้ง stack (~+91bb)`
},

/* ---------- HAND 18 (cg_fl9 → ที่นี่) : KQ BTN, river เปลี่ยนทุกอย่าง ---------- */
{
  id:'cg_h18c', cat:'postflop', step:'2/3', hidden:true, nextSpotId:'cg_h18d',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Qh','9d','4c','8h'], hero:['Kc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'Turn 8♥ — top pair K kicker ยังนำ แต่ ♥ และ straight draw เพิ่มเข้ามา. bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ½ pot (5bb)</b> — top pair kicker ดีบนบอร์ดที่เริ่มเปียก = ต้อง <span class="k">bet เพื่อ protection มากกว่าเพื่อ value</span>
  <br>8♥ เพิ่ม draw เข้ามาเยอะ: ♥ flush draw, JT/T7/76 (straight draw), 8x (two pair ใหม่). ทุก combo พวกนี้มี 8-15 outs ถ้าเราปล่อยดู river ฟรี
  <br><b>• Range BB ที่ call:</b> Qx weak (QJ, QT, Q9 = two pair แล้ว), 9x, 8x, ♥♥, straight draw. เรานำส่วนใหญ่แต่ไม่ใช่ทั้งหมด — ยิ่งต้องชาร์จ
  <br><b>• ทำไมไม่ ¾:</b> ½ พอสำหรับ protection และ keep Qx weak/9x ใน range ที่จ่ายเรา`,
  deep:`<b>เจาะลึก</b><br>
  <b>• นับ equity ที่เรายกให้ถ้า check:</b> ♥♥ (9 outs, 19.6%), JT (8 outs), T7/76 (4-8 outs), 9x (5 outs). เฉลี่ยแล้วเรายกให้ ~15-20% ของกองไปฟรีๆ — bet 5bb ป้องกันสิ่งนั้นได้คุ้มมาก
  <br><b>• ทำไมไม่ check-back เพื่อคุม pot:</b> KQ บน Q94 คือมือที่นำ range เขาชัดเจน — pot control ใช้กับมือกลางๆ อย่าง JJ/TT ไม่ใช่ top pair kicker ดี
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Turn เป็น ♥ ใบที่สาม → check (flush ลงแล้ว). Turn เป็น A → bet ⅓ (A ตรง range BB ที่ defend). BB check-raise turn → fold (KQ ไม่สู้ check-raise บนบอร์ดนี้)`
},
{
  id:'cg_h18d', cat:'postflop', step:'3/3', hidden:true,
  stack:'100bb',
  pot:20.5, toCall:0,
  board:['Qh','9d','4c','8h','Jh'], hero:['Kc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'River J♥ — ♥ ใบที่สาม + T ทำ straight ได้. BB check ครั้งที่สาม — ยิงต่อหรือ check back?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:0, ok:[],
  reveal:{pos:'BB', cards:['9h','7h'], note:'check back — เปิด 9♥7♥ = flush<br>— check ของเราประหยัดไปหนึ่ง bet เต็ม'},
  why:`<b>เฉลย: Check</b> — J♥ เป็น <span class="k">worst river card</span>: ♥ ใบที่สามลง (flush มาถึงเป้า) และ T ก็ทำ straight (KT, T9, T7) — range ที่ call เรามาสองสตรีทเต็มไปด้วย draw พวกนี้พอดี
  <br>Bet แล้วใครจ่าย? — Qx weak fold (เขาก็กลัวเหมือนเรา), flush call (ชนะเรา), straight raise (ชนะเรา). ไม่มีมือที่แย่กว่าเราที่ยัง call ได้
  <br><b>• Check ป้องกันอะไร:</b> เราเก็บ value ไปแล้ว 7.5bb จาก flop+turn. การ bet river 7-15bb แล้วโดน raise คือการเปลี่ยนมือที่ "กำไรเล็ก" เป็น "ขาดทุนใหญ่"`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• Pattern ที่ต้องจำ:</b> เมื่อ draw ที่เรา<b>ชาร์จอยู่ทั้งมือ</b> มาถึงเป้าที่ river — หยุดทันที. เราเป็นคนสร้าง range ของเขาให้เต็มไปด้วย draw ด้วยการ bet ทุกสตรีท ดังนั้นเมื่อ draw มา เรารู้ดีที่สุดว่าเขามีจริง
  <br><b>• การ bet turn ยังถูกอยู่ไหม:</b> ถูกแน่นอน — ตอนนั้นเราชาร์จ draw ที่ต้องจ่ายผิดราคา. draw จะมาบ้างเป็นเรื่องปกติ (~20%) ไม่ได้แปลว่า bet ผิด
  <br><b>• ถ้า river เป็น 2♣:</b> bet ⅓ pot ทันที — Qx weak/9x/8x จ่ายกันหมด
  <br><b>• 🏁 ผลมือ:</b> BB check back ด้วย 9♥7♥ (flush) — check ของเราประหยัดไป 7-15bb และหลบ check-raise ที่จะแพงกว่านั้นมาก`
},

/* ---------- HAND 19 (cg_fl10 → ที่นี่) : 55 BB set → ยัดหมดที่ SPR ต่ำ ---------- */
{
  id:'cg_h19c', cat:'postflop', step:'2/2', hidden:true,
  stack:'100bb',
  pot:74.5, toCall:0,
  board:['5d','Kh','7c','2h'], hero:['5c','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'raise', amt:'9'},{pos:'BTN', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'9'},{pos:'YOU', a:'raise', amt:'28'},{pos:'BTN', a:'call'}]},
    {name:'Turn', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'BTN call check-raise. Turn 2♥ — set ห้ายังนำ กอง 74.5bb เหลือคนละ 63bb (SPR 0.85) — เอายังไง?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'shove',label:'All-in',sub:'63bb'}],
  best:2, ok:[1],
  reveal:{pos:'BTN', cards:['Kc','Qd'], note:'call all-in ด้วย top pair K<br>— set ห้าเราชนะ'},
  why:`<b>เฉลย: All-in</b> — SPR 0.85 คือเขต <span class="k">"ยังไงก็ commit"</span>. เราถือ set บนบอร์ดที่มี flush draw ♥ เพิ่งเข้ามา — ไม่มีเหตุผลใดที่จะยืดออกไปอีกสตรีท
  <br>Range BTN ที่ call check-raise flop: Kx (KQ, KJ, KT, AK), 77 (set — เราแพ้), overpair TT-QQ, ♥♥ draw. ทั้งหมดนี้ <b>call jam ที่ SPR 0.85</b> เพราะราคาบังคับและ Kx คิดว่าตัวเองนำ
  <br><b>• ทำไมไม่ bet ⅓:</b> bet 25 แล้วเหลือ 38 ที่ river — ถ้า ♥ ใบที่สามลง เราจะเล่นยากมากและอาจเสีย value ทั้ง street. ยัดหมดตอนนี้เก็บได้เต็มโดยไม่ต้องเสี่ยง runout`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• กฎ SPR สำหรับ set:</b> SPR &lt; 1 = ยัดหมดทันที. SPR 1-4 = bet ใหญ่ทุกสตรีท. SPR &gt; 6 = ค่อยๆ สร้างและระวัง set over set. มือนี้ 3-bet preflop เป็นสิ่งที่ทำให้ SPR ต่ำพอดีสำหรับ set
  <br><b>• ทำไม 3-bet 55 จาก BB ถึงคุ้ม:</b> ไม่ใช่เพราะ 55 แข็ง แต่เพราะเมื่อตี set (12% ของเวลา) SPR ที่ต่ำทำให้เก็บ stack ได้เต็ม. flat call จะได้ SPR ~13 ซึ่ง set ก็ยังทำเงินได้แต่น้อยกว่ามาก
  <br><b>• ถ้า BTN fold ต่อ jam:</b> ก็ยังกำไร — เราเก็บกอง 74.5bb ที่มีเงินของเขา 37bb อยู่ในนั้น
  <br><b>• 🏁 ผลมือ:</b> BTN call ด้วย K♣Q♦ (top pair) → set ห้าชนะ, กองรวม ~200bb (กำไรสุทธิ ~+100bb = double up)`
},

/* ---------- HAND 20 (cg_t2 → ที่นี่) : K8dd flush → value river ---------- */
{
  id:'cg_h20d', cat:'postflop', step:'2/2', hidden:true,
  stack:'100bb',
  pot:23.5, toCall:0,
  board:['9d','6d','3c','2d','Ah'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'bet', amt:'6'},{pos:'BTN', a:'call'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'River A♥ — เรายังถือ <b>K-high flush</b> แต่ A ลงมา. bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  reveal:{pos:'BTN', cards:['Ac','Ks'], note:'call แล้วเปิด AK (top pair ที่เพิ่งตี river)<br>— K-high flush เราชนะ'},
  why:`<b>เฉลย: Bet ½ pot (12bb)</b> — A♥ ช่วยเรามากกว่าที่คิด: มันทำให้ <span class="k">Ax ทั้งหมดของ BTN ตี top pair</span> และกลายเป็นมือที่ call river ได้สบายใจ
  <br>ความเสี่ยงจริงคือ A♦x♦ (nut flush) — แต่มันคือไม่กี่ combos จาก range ที่ call flop bet + call turn bet. เทียบกับ Ax, 9x, two pair/set ที่จ่ายเรา
  <br><b>• ทำไม ½ ไม่ใช่ ¾:</b> K-high flush คือ "อันดับสอง" — ½ pot เก็บจาก Ax/9x ได้เต็มโดยไม่เชิญให้ A♦x♦ raise ใหญ่`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไมมือนี้เริ่มจากการ call flop ถึงถูก:</b> K♦8♦ บน 9♦6♦3♣ = flush draw ที่ราคาถูก. เมื่อ 2♦ ลงที่ turn เรา<b>เปลี่ยนบทบาททันที</b>จากคน call เป็นคน bet — การเปลี่ยน gear ตรงเวลาคือทักษะหลักของ postflop
  <br><b>• Blocker ของเรา:</b> เราถือ K♦ = block K♦x♦ ทุก combo. nut flush ที่ยังเหลือมีแค่ A♦ + ใบอื่น ซึ่งต้องอยู่ใน BTN's opening + calling range พอดี
  <br><b>• ถ้าโดน raise ที่ river:</b> call ได้ (ราคาที่เขาให้มักคุ้มกับสัดส่วนบลัฟที่เหลือ) แต่ไม่ต้อง 3-bet
  <br><b>• 🏁 ผลมือ:</b> BTN call ด้วย A♣K♠ (top pair ที่เพิ่งตี) → K-high flush ชนะกอง 47.5bb`
},

/* ---------- HAND 21 (cg_t3 → ที่นี่) : QQ BTN bluff-catch river ---------- */
{
  id:'cg_h21d', cat:'postflop', step:'2/2', hidden:true,
  stack:'100bb',
  pot:17.5, toCall:7,
  board:['Js','8d','3c','Ah','5s'], hero:['Qc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'check'}]},
    {name:'River', acts:[{pos:'BB', a:'bet', amt:'7'}]}
  ],
  q:'River 5♠ — เรา check turn ไปแล้ว. BB จู่ๆ lead 7bb (⅔ pot). QQ ของเราจ่ายไหม?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'7bb'},{k:'raise',label:'Raise',sub:'21bb'}],
  best:1, ok:[0],
  reveal:{pos:'BB', cards:['Kh','Th'], note:'เปิด K♥T♥ = gutshot ที่ miss (บลัฟ)<br>— QQ ของเราชนะ'},
  why:`<b>เฉลย: Call</b> — การที่เรา <span class="k">check turn บอกให้ BB รู้ว่าเราอ่อน</span> — และ BB ที่สังเกตเป็นจะใช้โอกาสนี้บลัฟ river ด้วย draw ที่ miss ทั้งหมด (KT, T9, 76, 42s)
  <br>QQ ของเราแพ้แค่ Ax และ Jx บางส่วน แต่ชนะ draw ที่ miss ทั้งหมดและ mid pair ที่ตัดสินใจบลัฟ
  <br><b>• Math:</b> จ่าย 7 เข้ากอง 17.5 = ขอถูก <b>28.6%</b>. range ที่ lead river หลังจากเรา check turn มีบลัฟเกิน 30% แน่นอน — และ 5♠ ไม่ช่วย value range ของเขาเลย
  <br><b>• ทำไมไม่ raise:</b> ไม่มีมือที่แย่กว่า QQ ที่จะ call raise — raise แปลง bluff-catcher เป็นบลัฟโดยเปล่าประโยชน์`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• ทำไม check turn ถึงยังเป็นการเล่นที่ถูก:</b> A♥ ที่ turn ตรงกับ range defend ของ BB มากกว่า QQ ของเรา — bet turn จะได้ call เฉพาะ Ax ที่ชนะเรา. check ทำให้กองเล็กพอที่เราจะ bluff-catch ราคาถูกที่ river ซึ่งเกิดขึ้นจริง
  <br><b>• Bluff-catch คือหน้าที่หลักของ mid overpair:</b> QQ บนบอร์ด A-high ไม่ใช่มือ value — มันคือมือที่ "ชนะบลัฟ แพ้ value" ดังนั้นแผนที่ถูกคือคุมกองให้เล็กแล้วจ่ายหนึ่งครั้ง
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> ถ้า BB bet pot (17bb) แทน ⅔ → fold (range แคบลงไปทาง value). ถ้า river เป็น K (KQ/AK ตี) → fold. ถ้าเราถือ AQ (top pair) → call ทันทีไม่ต้องคิด
  <br><b>• 🏁 ผลมือ:</b> BB เปิด K♥T♥ (gutshot ที่ miss) → QQ ชนะกอง 24.5bb ด้วยการจ่ายแค่ 7bb`
},

/* ---------- HAND 22 (cg_t4 → ที่นี่) : JT straight = nuts → over-bet river ---------- */
{
  id:'cg_h22d', cat:'postflop', step:'2/2', hidden:true,
  stack:'100bb',
  pot:26.5, toCall:0,
  board:['9c','8d','2s','7c','6h'], hero:['Jh','Th'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'8'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'River 6♥ — บอร์ด 9-8-7-6 เรียงสี่ใบ. J♥T♥ ของเรา = <b>J-high straight (nuts)</b>. bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'pot'}],
  best:2, ok:[1],
  reveal:{pos:'BB', cards:['Tc','9h'], note:'call แล้วเปิด T9 = straight T-high<br>— J-high straight เราชนะ'},
  why:`<b>เฉลย: Bet pot (26bb)</b> — เรามี <span class="k">nuts จริง</span>: บอร์ด 9-8-7-6 ทำให้ straight สูงสุดที่เป็นไปได้คือ J-T (ของเรา) — T-x ได้แค่ T-high straight, 5-x ได้ 9-high
  <br>นี่คือบอร์ดที่ range ของ BB เต็มไปด้วย straight ที่แพ้เรา (Tx, 5x) และ two pair/set ที่ทิ้งไม่ลง. เมื่อ range เขามีมือแข็งเยอะ = bet ใหญ่
  <br><b>• หลักการ polarize:</b> บอร์ดที่เรียงกันขนาดนี้ ทั้งสองฝ่ายมี straight — คนที่ถือ <b>nut straight</b> ควร over-bet เพราะคู่ต่อสู้ที่มี straight ที่ต่ำกว่า "ทิ้งไม่ได้"
  <br><b>• ทำไมไม่ ½:</b> ทิ้ง value ครึ่งหนึ่ง — T-high straight จ่าย pot-size ได้ทั้งวัน`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• เช็ค nuts ให้ชัวร์ก่อน over-bet:</b> บอร์ด 9-8-7-6-2 → straight ที่เป็นไปได้: J-T (J-high), T-5 (T-high), 5-x (9-high). เราถือ J-T = nuts, chop ได้เฉพาะ JT อีกใบ. ความมั่นใจตรงนี้คือสิ่งที่อนุญาตให้ bet pot
  <br><b>• ทำไม BB ทิ้งไม่ลง:</b> เขา call flop + call turn ด้วย Tx/two pair/set แล้ว river ทำให้เขา<b>ตี straight พอดี</b> — จิตวิทยาของคนที่เพิ่งตีมือคือจ่ายเสมอ
  <br><b>• ถ้าเราถือ T5s แทน (T-high straight):</b> bet ½ pot แทน — เราไม่ใช่ nuts และ over-bet จะโดน raise จาก JT
  <br><b>• 🏁 ผลมือ:</b> BB call pot-size ด้วย T♣9♥ (straight T-high) → J-high straight ชนะกอง ~79bb (กำไรสุทธิ ~+39bb)`
},

/* ---------- HAND 23 (cg_t5 → ที่นี่) : AK top pair, river เปิดบอร์ด Broadway ---------- */
{
  id:'cg_h23d', cat:'postflop', step:'2/2', hidden:true,
  stack:'100bb',
  pot:23.5, toCall:0,
  board:['Ks','Qc','7d','3h','Jd'], hero:['Ad','Kd'], heroLine:'BTN • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'6'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'River J♦ — บอร์ด K-Q-J ครบ Broadway (ใครมี T ก็ตี straight). TPTK ของเรา bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'⅓ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[0],
  reveal:{pos:'BB', cards:['Qd','9d'], note:'call แล้วเปิด Q♦9♦ (pair of Q + flush ที่ miss)<br>— TPTK เราชนะ'},
  why:`<b>เฉลย: Bet ⅓ pot (8bb)</b> — J♦ อันตรายจริง (AT/T9 ตี straight, ♦ ใบที่สาม) แต่ <span class="k">range ของ BB ที่ call มาสองสตรีทยังมี Qx/Jx/Kx weak เยอะกว่า straight มาก</span>
  <br>⅓ pot คือ size ที่ Qx (ตอนนี้ two pair สำหรับ QJ, หรือแค่ pair สำหรับ Qx อื่น) และ Jx จ่ายได้ — และเสียแค่ 8bb ถ้าโดน raise จาก AT
  <br><b>• ทำไมไม่ ¾:</b> bet ใหญ่บนบอร์ด K-Q-J-♦♦♦ จะ fold Qx/Jx ทั้งหมด (มือที่เราชนะ) และได้ call เฉพาะ straight/flush (มือที่ชนะเรา)
  <br><b>• ทำไมไม่ check:</b> เรายังนำ range เขาอยู่ประมาณ 65-70% — ทิ้ง thin value 8bb ไปฟรีๆ`,
  deep:`<b>เจาะลึก / สรุปมือ</b><br>
  <b>• นับ combo ที่ชนะเรา:</b> AT, T9s, ♦♦ flush — รวมประมาณ 18 combos. ส่วนที่แพ้เรา: Qx, Jx, Kx weak, 7x — รวมกว่า 40 combos. เราชนะ ~70% ของ range ที่ยัง call ได้
  <br><b>• กฎ scare card อีกครั้ง:</b> บอร์ดน่ากลัว → ลด size ไม่ใช่หยุด bet. นี่เป็นรูปแบบเดียวกับ HAND 16 — จำ pattern นี้ให้ขึ้นใจเพราะมันเกิดบ่อยมากใน cash game
  <br><b>• ถ้าโดน check-raise:</b> fold — เราเสียแค่ 8bb และ range check-raise ที่ river บนบอร์ดนี้แทบไม่มีบลัฟ
  <br><b>• 🏁 ผลมือ:</b> BB call ด้วย Q♦9♦ (pair of queens + flush draw ที่ miss) → TPTK ชนะกอง 39.5bb`
},

]; // end CASH_SPOTS
