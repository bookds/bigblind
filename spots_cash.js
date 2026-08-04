/* ============================================================
   BigBlind — Cash Game Spot Library (6-max, 100bb default)
   ============================================================ */

const CASH_SPOTS = [

/* ==================== PREFLOP ==================== */
{
  id:'cg_pf1', cat:'preflop', nextSpotId:'cg_fl1',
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
  id:'cg_pf2', cat:'preflop',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Ad','Qc'], heroLine:'UTG • 100bb (6-max)',
  streets:[{name:'Preflop', note:'คุณเปิดเป็นคนแรก (5 คนตามหลัง)', acts:[]}],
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
  id:'cg_pf3', cat:'preflop',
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
  id:'cg_pf4', cat:'preflop',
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
  id:'cg_pf5', cat:'preflop',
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
  id:'cg_pf6', cat:'preflop',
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
  id:'cg_pf7', cat:'preflop',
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
  id:'cg_pf8', cat:'preflop',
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
  id:'cg_pf9', cat:'preflop',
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
  id:'cg_pf10', cat:'preflop',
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
{
  id:'cg_pf11', cat:'preflop', nextSpotId:'cg_fl2',
  stack:'100bb',
  pot:4, toCall:1.5,
  hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO SB', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'}]}],
  q:'K♦8♦ ใน BB — BTN เปิด 2.5bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'1.5bb'},{k:'raise',label:'3-Bet',sub:'9bb'}],
  best:1,
  why:`<b>เฉลย: Call</b> — K8s มีเหตุผลพอที่จะ defend จาก BB vs BTN steal range กว้าง (45%)
  <br>ต้องจ่าย 1.5bb เข้า pot 5.5bb = 27%. K8s มี ~36% equity vs BTN กว้าง + implied odds ถ้า hit K-high flush หรือ two pair
  <br><b>• Range BTN (45%):</b> รวม K5s, K6s, suited connectors ทุกแบบ — K8s ไม่ dominated มากนัก และมี flush potential (diamonds)`,
  deep:`<b>เจาะลึก</b><br>
  <b>• K♦8♦ vs BTN range:</b> มี flush draw potential บน diamond boards = implied odds สูงถ้าตี K-high flush. K pair บน K-high board ก็ยัง good (top pair mid kicker)
  <br><b>• ทำไมไม่ 3-bet:</b> K8s ไม่ใช่ 3-bet bluff ที่ดี — K blocker ไม่ perfect (ลด KK เท่านั้น ไม่ block 3-bet calling range). 3-bet โดน call จาก KJ+ ที่ dominated
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BTN open tight (25%) → fold (equity ลด, นอก calling range). BTN fold to 3bet สูง (>70%) → 3-bet bluff ได้. K7o → fold (offsuit ลด implied odds)`
},
{
  id:'cg_pf12', cat:'preflop', nextSpotId:'cg_fl_qq',
  stack:'100bb',
  pot:1.5, toCall:0,
  hero:['Qc','Qs'], heroLine:'BTN • 100bb (6-max)',
  stacks:[['BTN',100],['SB',100],['BB',100]],
  streets:[{name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'}]}],
  q:'Q♣Q♠ บน BTN — ทุกคน fold มาถึงเรา จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'raise',label:'Raise',sub:'2.5bb'}],
  best:1,
  why:`<b>เฉลย: Raise</b> — QQ บน BTN เป็น value hand ชัดเจน ต้อง raise สร้าง pot
  <br>QQ ชนะเกือบทุก hand ใน SB/BB defend range. Raise 2.5bb เป็น standard size สำหรับ BTN in position
  <br><b>• Range SB/BB:</b> 3-bet กับ KK+, call กับ JJ-88, AQs, KQs. QQ ชนะ call range และ แพ้แค่ KK/AA (12 combos)`,
  deep:`<b>เจาะลึก</b><br>
  <b>• ถ้าโดน 3-bet:</b> QQ vs SB/BB 3-bet = 4-bet ขนาดเล็ก (22-24bb) เพื่อ build pot. ถ้าโดน jam → call (QQ มี ~40% equity vs KK, ~22% vs AA แต่ชนะ AK ส่วนใหญ่)
  <br><b>• ทำไมไม่ limp:</b> QQ เป็น premium hand — limp เสีย value และให้คู่ต่อสู้ realize equity ฟรี. Raise สร้าง pot ที่เหมาะสม
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> SB/BB 3-bet มาก (>20%) → raise ยังถูก แต่ prepare for 4-bet. เป็น 9-max BTN → same (QQ always raises)`
},

/* ==================== FLOP ==================== */
{
  id:'cg_fl1', cat:'postflop', hidden:true, nextSpotId:'cg_t1',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Ks','7d','2c'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',97],['BB',97]],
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
  id:'cg_fl2', cat:'postflop', hidden:true, nextSpotId:'cg_t2',
  stack:'100bb',
  pot:8.5, toCall:3,
  board:['9d','6d','3c'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',94],['BB',94]],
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
  id:'cg_fl3', cat:'postflop',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Qh','6d','4c'], hero:['As','Qd'], heroLine:'CO • 100bb',
  stacks:[['CO',97],['BB',97]],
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
  stacks:[['BTN',97],['BB',97]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'3'}]}
  ],
  q:'J♣J♦ ใน BB — Flop A♠7♦2♣, BTN c-bet 3bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'3bb'},{k:'raise',label:'Raise',sub:'9bb'}],
  best:0, ok:[1],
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
  stacks:[['BTN',94],['BB',94]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'raise', amt:'9'}]}
  ],
  q:'T♠9♠ บน BTN — Flop J♠8♦2♠, เรา c-bet, BB check-raise 9bb จะทำอย่างไร?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'6.5bb'},{k:'raise',label:'3-Bet Jam'}],
  best:2, ok:[1],
  why:`<b>เฉลย: 3-Bet Jam (Call รับได้)</b> — T♠9♠ บน J♠8♦2♠ มี combo draw สุดแรง: OESD (7 หรือ Q ทำ straight) + flush draw (spade ทำ flush) ≈ 15 outs
  <br>15 outs ≈ 54% equity vs BB's check-raise range (ส่วนใหญ่เป็น made hand: sets, two pair, J-pair)
  <br><b>• Range BB check-raise:</b> Sets (JJ, 88, 22), J8s (two pair), J2s (two pair), spade draw, 76s (OESD). เราเป็นต่อหรือ near-50% vs ทุก combo`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Equity breakdown vs BB check-raise:</b> vs JJ (set) ≈ 47% (flush + OESD). vs J8s (two pair) ≈ 52%. vs QTs (flush draw, semi-bluff) ≈ 65%. vs Jx (one pair) ≈ 58%. Average ~54% → ชัดเจนว่า +EV jam
  <br><b>• ทำไม Jam แทน Call:</b> Jam = realize equity ทั้งหมด + fold equity บาง combos. Call = เสี่ยง turn ที่ไม่ดี (blank ลด draw odds, expensive) + บางครั้ง BB checks turn ทำให้ realize ยากขึ้น
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board dry (J♠8♦2♣ rainbow, no spade) → เหลือแค่ OESD ~32% equity → call หรือ fold แทน jam. BB check-raise เล็กมาก (6bb) → call ดีกว่า jam`
},
{
  id:'cg_fl6', cat:'postflop',
  stack:'100bb',
  pot:19, toCall:0,
  board:['Kd','Jc','4s'], hero:['As','Ad'], heroLine:'SB • 100bb',
  stacks:[['SB',91],['BTN',91]],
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
  id:'cg_fl7', cat:'postflop',
  stack:'100bb',
  pot:8.5, toCall:3,
  board:['Td','6d','2c'], hero:['8h','7h'], heroLine:'BTN • 100bb',
  stacks:[['BTN',97],['BB',97]],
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
  id:'cg_fl8', cat:'postflop',
  stack:'100bb',
  pot:19.5, toCall:0,
  board:['Qc','7d','3s'], hero:['As','Kc'], heroLine:'CO • 100bb',
  stacks:[['CO',91],['BTN',91]],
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
  id:'cg_fl9', cat:'postflop',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Qh','9d','4c'], hero:['Kc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',97],['BB',97]],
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
  id:'cg_fl10', cat:'postflop',
  stack:'100bb',
  pot:27.5, toCall:9,
  board:['5d','Kh','7c'], hero:['5c','5s'], heroLine:'BB • 100bb',
  stacks:[['BTN',91],['BB',91]],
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
{
  id:'cg_fl_qq', cat:'postflop', hidden:true, nextSpotId:'cg_t3',
  stack:'100bb',
  pot:5.5, toCall:0,
  board:['Js','8d','3c'], hero:['Qc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',97],['BB',97]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'Q♣Q♠ บน BTN — Flop J♠8♦3♣ rainbow, BB check — c-bet หรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'C-Bet',sub:'½ pot'}],
  best:1,
  why:`<b>เฉลย: C-Bet ½ pot</b> — QQ เป็น overpair บน J83r: bet ดึง value จาก Jx, draws, underpairs
  <br>J83r = board ที่ BTN มี range advantage: KK-AA (overpairs), JJ (set), QQ (us). BB range มี Jx (J9s, JTo) + draws (T9s, 97s) + underpairs (77, 66)
  <br><b>• Range BB check บน J83r:</b> Jx top pair, medium pairs, gutshots, backdoor draws. C-bet ½ pot ดึง value จาก worse hands ส่วนใหญ่`,
  deep:`<b>เจาะลึก</b><br>
  <b>• QQ vs J83 — อะไร beat เรา:</b> JJ (6 combos), 88/33 (6 combos each) = 18 combos beat QQ. BB มักช้ากว่าหรือ check-raise ด้วย sets — ถ้าโดน check-raise ใหญ่ → fold
  <br><b>• Size ½ pot (2.75bb):</b> ดึง Jx top pair, 77/66 underpair, T9s gutshot. ราคาพอดีสำหรับ call กว้าง. ¾ pot อาจ fold too many worse hands
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> Board สองสี (J♠8♦3♦) → bet ¾ pot (protect vs flush draw). BB donk leads → call, reevaluate. BB check-raises large → fold QQ (likely set)`
},

/* ==================== TURN ==================== */
{
  id:'cg_t1', cat:'postflop', hidden:true,
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Ks','7d','2c','Th'], hero:['Ah','Jc'], heroLine:'BTN • 100bb',
  stacks:[['BTN',95],['BB',95]],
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
  id:'cg_t2', cat:'postflop', hidden:true,
  stack:'100bb',
  pot:11.5, toCall:0,
  board:['9d','6d','3c','2d'], hero:['Kd','8d'], heroLine:'BB • 100bb',
  stacks:[['BTN',94],['BB',94]],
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
  id:'cg_t3', cat:'postflop', hidden:true,
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['Js','8d','3c','Ah'], hero:['Qc','Qs'], heroLine:'BTN • 100bb',
  stacks:[['BTN',95],['BB',95]],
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
  id:'cg_t4', cat:'postflop',
  stack:'100bb',
  pot:10.5, toCall:0,
  board:['9c','8d','2s','7c'], hero:['Jh','Th'], heroLine:'BTN • 100bb',
  stacks:[['BTN',95],['BB',95]],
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
  id:'cg_t5', cat:'postflop',
  stack:'100bb',
  pot:11.5, toCall:0,
  board:['Ks','Qc','7d','3h'], hero:['Ad','Kd'], heroLine:'BTN • 100bb',
  stacks:[['BTN',94],['BB',94]],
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
  stacks:[['BTN',95],['BB',95]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'check'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♣5♣ บน BTN — River 8♠ (J♣9♣4♥2♦8♠), flush miss — bluff หรือ give up?',
  opts:[{k:'call',label:'Check (Give Up)'},{k:'raise',label:'Bluff Bet',sub:'½-¾ pot'}],
  best:1,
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
  stacks:[['BTN',80],['BB',80]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'bet', amt:'20'}]}
  ],
  q:'9♠9♦ บน BTN — River K♦ ลง, BB overbet 20bb into 21.5bb — call หรือ fold?',
  opts:[{k:'fold',label:'Fold'},{k:'call',label:'Call',sub:'20bb'}],
  best:0, ok:[1],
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
  stacks:[['BTN',80],['BB',80]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'2.5'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'bet', amt:'8'}]}
  ],
  q:'T♠T♣ บน BTN — River T♦ ตี SET! (A♥J♦3♣9♦T♦), BB leads 8bb — ทำอย่างไร?',
  opts:[{k:'call',label:'Call',sub:'8bb'},{k:'raise',label:'Raise',sub:'~30bb'}],
  best:1,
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
  stacks:[['BTN',95],['BB',95]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ CO', a:'fold'},{pos:'BTN', a:'raise', amt:'2.5'},{pos:'SB', a:'fold'},{pos:'YOU', a:'call'}]},
    {name:'Flop', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'cbet', amt:'2.5'},{pos:'YOU', a:'call'}]},
    {name:'Turn', acts:[{pos:'YOU', a:'check'},{pos:'BTN', a:'check'}]},
    {name:'River', note:'ตาคุณ — OOP ก่อน', acts:[]}
  ],
  q:'7♠6♠ ใน BB — River J♠ ตี straight 7-8-9-T-J! — bet เท่าไร?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:2, ok:[1],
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
  stacks:[['CO',89],['BB',89]],
  streets:[
    {name:'Preflop', acts:[{pos:'UTG HJ', a:'fold'},{pos:'YOU', a:'raise', amt:'2.5'},{pos:'BTN', a:'fold'},{pos:'SB', a:'fold'},{pos:'BB', a:'call'}]},
    {name:'Flop', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'cbet', amt:'3'},{pos:'BB', a:'call'}]},
    {name:'Turn', acts:[{pos:'BB', a:'check'},{pos:'YOU', a:'bet', amt:'5'},{pos:'BB', a:'call'}]},
    {name:'River', acts:[{pos:'BB', a:'check'}]}
  ],
  q:'A♣A♥ ที่ CO — River K♦ ลง (7♦3♣2♠5♥K♦), BB check — bet หรือ check?',
  opts:[{k:'call',label:'Check'},{k:'raise',label:'Bet',sub:'½ pot'},{k:'raise',label:'Bet',sub:'¾ pot'}],
  best:1, ok:[2],
  why:`<b>เฉลย: Bet ½ pot</b> — AA เป็น overpair แข็งบน board 7325K ต้อง extract value
  <br>BB call 2 streets บน 732-5 = มี Kx บ้าง (K7s, K5s, K3s, K2s), pairs กลาง (66, 55, 44), draws. River K: Kx กลายเป็น top pair → call ½ pot ได้สบาย
  <br><b>• Range BB call สองครั้ง บน 7325:</b> 77/33/22/55 (sets, ชนะเรา), 65s (straight), Kx (backdoor), 64s (gut+bd). K บน river hit Kx → เขา call bet เราด้วย top pair`,
  deep:`<b>เจาะลึก</b><br>
  <b>• Danger cards ที่ beat AA:</b> 77 (set, มี 3 combos), 33 (set), 22 (set), 55 (set), 65s (straight บน 7235 → แล้ว K ไม่ affect). ถ้า BB มี sets = เขา raise turn มักจะ (ต้องการ charge draws). ถ้ายัง call passively → อาจไม่ใช่ set
  <br><b>• ½ pot vs ¾ pot:</b> ½ ดึง Kx top pair + mid-pairs ที่ think เราบลัฟ. ¾ อาจ fold Kx weak (K2s) ที่ scared. เลือก ½ เพื่อ maximize value range ที่กว้างกว่า
  <br><b>• อะไรเปลี่ยนคำตอบ:</b> BB check-raised turn → be more careful (possible sets). River 4 แทน K → bet ¾ (board straight 2345 อาจ scare, แต่ AA ยังดีกว่า check). BB leads river → call (เขาตี Kx หรือ set)`
}

]; // end CASH_SPOTS
