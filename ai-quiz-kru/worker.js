const F = function () {/*<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>แบบทดสอบและเกม AI ช่วยเขียนแผน</title>
<meta name="claude:search" content="หน้าแบบทดสอบก่อนเรียนและหลังเรียน 10 ข้อ เรื่องการใช้ AI ช่วยออกแบบแผนการจัดการเรียนรู้ฐานสมรรถนะ พร้อมเฉลยและคำอธิบาย และเกมจับเวลา Prompt ดี / Prompt พัง เล่นได้ครั้งเดียว ผู้เข้าอบรมลงชื่อ ใส่รหัสเข้าแต่ละรายการจากวิทยากร ต้องทำก่อนเรียนก่อนหลังเรียน แล้วระบบส่งคะแนนให้ผู้ดูแล เล่นผ่านมือถือได้ โทนสีกรมท่า ส้ม และครีม">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;600;700&family=Sarabun:wght@400;600;700&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#F6F4EE,#101A2C);--card:light-dark(#FFFDF8,#1A2840);--ink:light-dark(#16233A,#F1EEE6);--soft:light-dark(#4A5568,#BFC9D8);--line:light-dark(#E3DDD0,#2E4060);--navy:#16233A;--acc:#E8873A;--accink:light-dark(#A84E14,#F2A766);--good:light-dark(#1E6F65,#6FD0C1);--bad:light-dark(#B0392C,#FF8B7D)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 'Sarabun',Tahoma,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:'Prompt',Tahoma,sans-serif;line-height:1.2;margin:0}
button{font:600 16px 'Prompt',Tahoma,sans-serif;cursor:pointer;border-radius:12px;min-height:44px}
button:focus-visible,input:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.wrap{max-width:860px;margin:0 auto;padding:0 16px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<style>
header{background:var(--navy);color:#F6F4EE;padding:28px 0 0}
header h1{font-size:clamp(26px,5vw,40px);font-weight:700}
header p{color:#C9D3E0;margin:6px 0 20px}
nav{display:flex;gap:6px;overflow-x:auto}
nav a{flex:none;font:600 16px 'Prompt',Tahoma,sans-serif;color:#C9D3E0;text-decoration:none;padding:12px 18px;border-radius:12px 12px 0 0}
nav a[aria-current=page]{background:var(--bg);color:var(--ink)}.rlist{display:grid;gap:12px}.ritem{display:block;background:var(--card);border:2px solid var(--line);border-radius:16px;padding:16px 20px;text-decoration:none;color:var(--ink)}.ritem:hover{border-color:var(--acc)}.ritem b{display:block;font:600 18px 'Prompt',Tahoma,sans-serif;color:var(--accink)}.ritem p{margin:4px 0 0}.ritem small{color:var(--soft);word-break:break-all}
</style>
<header>
<div class="wrap">
<h1>AI ช่วยเขียนแผนฐานสมรรถนะ</h1>
<p>ทำแบบทดสอบก่อนเรียนก่อน แล้วจึงทำหลังเรียน · เกมเล่นได้ 1 ครั้ง · คะแนนส่งถึงวิทยากร</p>
<nav>
<a href="#pre" data-v="pre">ก่อนเรียน</a><a href="#res" data-v="res">สื่อการเรียนรู้</a>
<a href="#post" data-v="post">หลังเรียน</a>
<a href="#game" data-v="game">เกม Prompt ดี / พัง</a>
<a href="#plan" data-v="plan">ส่งแผน</a>
<a href="#media" data-v="media">ส่งสื่อ</a>
</nav>
</div>
</header>

<style>
main{padding:28px 0 60px}
.intro{display:flex;flex-wrap:wrap;gap:12px;align-items:end;justify-content:space-between;margin-bottom:20px}
.intro h2{font-size:clamp(24px,4vw,32px)}
.intro p{margin:4px 0 0;color:var(--soft)}
label.nm{display:flex;flex-direction:column;font-size:14px;color:var(--soft)}
label.nm input{font:16px 'Sarabun',Tahoma,sans-serif;padding:10px 12px;border:2px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);min-height:44px;width:220px}
.q{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:20px;margin-bottom:14px}
.q h3{font-size:18px;font-weight:600;margin-bottom:12px}
.q h3 b{color:var(--accink);margin-right:6px}
.opt{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:2px solid transparent;border-radius:10px;cursor:pointer;min-height:44px}
.opt:hover{background:light-dark(#F3EEE3,#22324D)}
.opt input{margin-top:6px;accent-color:var(--acc);width:18px;height:18px;flex:none}
.opt.right{border-color:var(--good);background:light-dark(#E6F4F1,#173A37)}
.opt.wrong{border-color:var(--bad);background:light-dark(#FBEAE7,#3E2226)}
.why{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:light-dark(#F3EEE3,#22324D);color:var(--soft);font-size:15px}
.bar{position:sticky;bottom:0;background:var(--bg);padding:12px 0;display:flex;gap:12px;align-items:center;justify-content:space-between;border-top:2px solid var(--line)}
.prog{color:var(--soft);font-size:15px}
.primary{background:var(--acc);color:#16233A;border:0;padding:10px 24px}
.ghost{background:transparent;color:var(--ink);border:2px solid var(--line);padding:8px 20px}
.score{background:var(--navy);color:#F6F4EE;border-radius:18px;padding:24px;margin-bottom:20px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:20px;align-items:center}
.score .big{font:700 clamp(48px,10vw,72px)/1 'Prompt',Tahoma,sans-serif;color:#F2A766}
.score p{margin:0;color:#C9D3E0}
.score h3{font-size:22px;color:#F6F4EE;margin-bottom:6px}
.cmp{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.cmp div{display:grid;grid-template-columns:5.5em minmax(0,1fr) 3em;gap:10px;align-items:center;font-size:15px}
.cmp i{display:block;height:14px;border-radius:7px;background:#F2A766}
.cmp i.pre{background:#7FA3C9}
.who{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--card);border:2px solid var(--line);border-radius:12px;padding:8px 8px 8px 14px;margin-bottom:18px;font-size:15px;color:var(--soft)}
.who b{color:var(--ink)}
.sm{min-height:40px;padding:6px 14px;font-size:14px}
.reg,.lock{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:28px;max-width:520px;margin:0 auto}
.reg h2,.lock h2{font-size:28px;margin-bottom:8px}
.reg p,.lock p{color:var(--soft);margin:0 0 16px}
.reg label{display:flex;flex-direction:column;gap:4px;font-weight:600;margin-bottom:14px}
.reg input{font:16px 'Sarabun',Tahoma,sans-serif;padding:10px 12px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);min-height:44px}
.err{color:var(--bad)!important;min-height:1.4em;margin:0 0 8px!important}
.lock{text-align:center}.bigl{font:700 44px/1 'Prompt',Tahoma,sans-serif;color:var(--accink);margin-bottom:10px}
.btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font:600 16px 'Prompt',Tahoma,sans-serif;border-radius:12px;min-height:44px}
.send{background:var(--card);border:3px solid var(--acc);border-radius:18px;padding:20px;margin:0 0 20px}
.send.ok{border-color:var(--good)}.send.warn{border-color:var(--bad)}
.send h3{font-size:20px;margin-bottom:6px}.send p{margin:0 0 14px;color:var(--soft)}
.cert{background:var(--card);border:3px solid var(--good);border-radius:18px;padding:18px 20px;margin:0 0 20px;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between}
.cert h3{font-size:20px;margin-bottom:4px}.cert p{margin:0;color:var(--soft)}
.fl{display:flex;flex-direction:column;gap:4px;font-weight:600;margin-bottom:14px}
.fl input,.fl select,.mrow input,.mrow select{font:16px 'Sarabun',Tahoma,sans-serif;padding:10px 12px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);min-height:44px}
.chks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:4px 16px;margin:6px 0 14px}
.chks label{display:flex;gap:8px;align-items:center;min-height:36px;font-size:15px}
.chks input{accent-color:var(--acc);width:18px;height:18px}
.mrow{border:2px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
.mrow .mt{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.mrow .mt b{color:var(--accink)}
.mrow input[type=file]{padding:8px}
.cur{margin:0;padding-left:20px}
.pmode{display:flex;flex-direction:column;gap:6px;margin:0 0 14px}
.pmode label{display:flex;gap:8px;align-items:center;min-height:36px}
.pmode input{accent-color:var(--acc);width:18px;height:18px}
.slot{display:grid;grid-template-columns:minmax(0,15em) minmax(0,1fr);gap:4px 12px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}
.slot b{color:var(--accink)}
.slot small{grid-column:2;color:var(--soft)}
.slot input{font:15px 'Sarabun',Tahoma,sans-serif;padding:6px}
@media (max-width:560px){.slot{grid-template-columns:1fr}.slot small{grid-column:1}}
.send a{color:var(--accink)}
.flist{margin:6px 0 0;padding-left:20px;columns:2 220px}
.ghost.sm{padding:6px 14px}
.who a{color:var(--accink)}
</style>
<main class="wrap">
<section id="v-quiz"></section>

<style>
.game{background:var(--navy);color:#F6F4EE;border-radius:22px;padding:22px;position:relative;overflow:hidden}
.ghead{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.ghead h2{font-size:clamp(22px,4vw,30px);color:#F6F4EE}
.stats{display:flex;gap:10px}
.stat{background:#22324D;border-radius:12px;padding:6px 14px;text-align:center}
.stat b{display:block;font:700 22px 'Prompt',Tahoma,sans-serif;color:#F2A766}
.stat span{font-size:13px;color:#C9D3E0}
.timer{height:10px;border-radius:5px;background:#22324D;margin:18px 0 14px;overflow:hidden}
.timer i{display:block;height:100%;width:100%;background:#E8873A;transition:width .2s linear}
.task{font-size:16px;color:#C9D3E0;margin:0 0 6px}
.task b{color:#F6F4EE}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;margin-top:12px}
.pc{background:#FFFDF8;color:#16233A;border:3px solid transparent;border-radius:16px;padding:18px;text-align:left;font:400 17px/1.55 'Sarabun',Tahoma,sans-serif;min-height:150px;display:flex;flex-direction:column;gap:8px}
.pc .lab{font:700 15px 'Prompt',Tahoma,sans-serif;color:#A84E14}
.pc:hover:not(:disabled){border-color:#E8873A;transform:translateY(-2px)}
.pc{transition:transform .15s,border-color .15s}
.pc.win{border-color:#2FB3A0;background:#E6F7F4}
.pc.lose{opacity:.55}
.fb{margin-top:16px;border-radius:14px;padding:16px;background:#22324D;display:none}
.fb.on{display:block;animation:pop .3s ease-out}
.fb h3{font-size:20px;margin-bottom:6px}
.fb p{margin:0 0 12px;color:#C9D3E0}
.fb .ok{color:#7FE0CF}.fb .no{color:#FF9A8B}
.start{text-align:center;padding:24px 8px}
.start .bigicon{font:700 clamp(54px,12vw,96px)/1 'Prompt',Tahoma,sans-serif;color:#F2A766;margin-bottom:8px}
.start p{color:#C9D3E0;max-width:520px;margin:10px auto 20px}
.parts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 20px}
.parts span{background:#22324D;border-radius:20px;padding:6px 14px;font-size:15px}
@keyframes pop{from{opacity:0;transform:translateY(8px)}}
</style>
<section id="v-game" hidden></section>
<section id="v-sub" hidden></section><section id="v-res" hidden></section>
</main>

<script>
{
const QS=[
{q:'บทบาทของ AI ในการเขียนแผนการจัดการเรียนรู้ที่เหมาะสมที่สุดคือข้อใด',o:['เขียนแผนแทนครูทั้งหมด แล้วส่งได้ทันที','ช่วยระดมความคิดและร่างงาน โดยครูตรวจสอบและตัดสินใจ','ใช้แทนการศึกษาหลักสูตรรายวิชา','ใช้เฉพาะจัดรูปแบบเอกสารให้สวยงาม'],a:1,w:'ครูเป็น “คนขับ” AI เป็น “ผู้ช่วยนำทาง” ครูรู้จักผู้เรียน กำหนดเป้าหมาย และตรวจปรับผลงานของ AI เสมอ'},
{q:'เหตุใดจึงต้องนำไฟล์หลักสูตรรายวิชาและมาตรฐานอาชีพเข้าเป็นแหล่งข้อมูลก่อนสั่งให้ AI เขียนแผน',o:['เพื่อให้ AI ทำงานเร็วขึ้น','เพื่อให้ AI ร่างแผนโดยอิงข้อมูลหลักสูตรจริง ลดการแต่งเนื้อหาขึ้นเอง','เพื่อให้ได้แผนที่ไม่ต้องตรวจทานอีก','เพราะ AI ไม่สามารถเขียนแผนได้ถ้าไม่มีไฟล์'],a:1,w:'เมื่อมีแหล่งข้อมูลจากหลักสูตรจริง AI จะตอบโดยอ้างอิงสมรรถนะและเนื้อหาที่ถูกต้อง แต่ครูยังต้องตรวจทานเสมอ'},
{q:'เมื่อ AI ร่างแผนการจัดการเรียนรู้ออกมาแล้ว ขั้นตอนถัดไปที่เหมาะสมที่สุดคือข้อใด',o:['สั่งพิมพ์และส่งงานได้ทันที','ตรวจว่ากิจกรรมและการวัดผลสอดคล้องกับสมรรถนะ แล้วปรับให้เหมาะกับผู้เรียนของตน','สั่งให้ AI เขียนใหม่หลาย ๆ รอบแล้วเลือกฉบับที่ยาวที่สุด','คัดลอกแผนของเพื่อนมาเทียบแล้วใช้ฉบับใดก็ได้'],a:1,w:'ผลงานของ AI เป็นเพียงร่าง ครูต้องตรวจความสอดคล้องกับสมรรถนะและปรับให้เข้ากับบริบทผู้เรียนจริง'},
{q:'ลำดับความเชื่อมโยงของแผนฐานสมรรถนะข้อใดถูกต้อง',o:['ใบงาน → แผน → หน่วย → สมรรถนะ → มาตรฐานอาชีพ','มาตรฐานอาชีพ → สมรรถนะ → หน่วยการเรียนรู้ → แผน → ใบงาน','สมรรถนะ → ใบงาน → มาตรฐานอาชีพ → แผน → หน่วย','หน่วยการเรียนรู้ → มาตรฐานอาชีพ → ใบงาน → สมรรถนะ → แผน'],a:1,w:'เริ่มจากมาตรฐานอาชีพ แตกเป็นสมรรถนะ จัดเป็นหน่วยการเรียนรู้ เขียนเป็นแผน แล้วจึงทำใบงานและสื่อ'},
{q:'ครูดาวน์โหลดเล่มหลักสูตรสาขาวิชา 2567 (ไฟล์ Data4) ได้จากที่ใด',o:['bsq.vec.go.th','notebook.google','bit.ly/WorkshopNBLM','claude.ai'],a:0,w:'เข้า bsq.vec.go.th เลือกหลักสูตร ปวช. หรือ ปวส. 2567 แล้วดาวน์โหลดสาขาวิชาที่สอน'},
{q:'พื้นที่ “แหล่งข้อมูล (Sources)” ใน Gemini Notebook ใช้ทำอะไร',o:['พูดคุยถามตอบกับ AI','สร้างสื่อสรุปอัตโนมัติ','อัปโหลดเอกสารให้ AI ใช้เป็นข้อมูลอ้างอิง','ตั้งค่าบัญชีผู้ใช้'],a:2,w:'Sources เก็บ PDF บทความ วิดีโอ หรือไฟล์จาก Drive ส่วน Chat ใช้ถามตอบ และ Studio ใช้สร้างสรุปและสื่อ'},
{q:'เมื่อ Gemini Notebook ตอบพร้อมเลขอ้างอิง ครูควรทำอย่างไร',o:['เชื่อได้ทันที เพราะมีอ้างอิงแล้ว','คลิกเลขอ้างอิงเปิดดูต้นฉบับ ว่าตรงกันหรือไม่','ลบเลขอ้างอิงออกก่อนใช้งาน','ถามคำถามเดิมซ้ำจนกว่าจะได้คำตอบอื่น'],a:1,w:'AI ตอบจากแหล่งข้อมูลที่เราให้ก็จริง แต่ยังอาจตีความผิดได้ ครูต้องเปิดดูต้นฉบับเอง'},
{q:'Prompt “ท่านเป็นครูอาชีวศึกษา ออกแบบใบงาน 1 ชุด เป็นตาราง 3 คอลัมน์” ยังขาดส่วนใด',o:['บทบาท','บริบท (วิชา ระดับ ผู้เรียน)','งานที่ให้ทำ','รูปแบบผลลัพธ์'],a:1,w:'Prompt นี้มีบทบาท งาน และรูปแบบแล้ว แต่ยังไม่บอกว่าเป็นวิชาอะไร ระดับใด ผู้เรียนเป็นอย่างไร'},
{q:'ข้อใดเป็นการใช้ AI ที่ “ไม่ควรทำ”',o:['ให้ AI ร่างใบงานแล้วครูตรวจแก้ก่อนใช้','อัปโหลดรายชื่อและผลการเรียนของนักเรียนให้ AI วิเคราะห์','บอกผู้เรียนว่าสื่อชิ้นนี้ใช้ AI ช่วยทำ','ให้ AI ตรวจความสอดคล้องของแผนกับสมรรถนะ'],a:1,w:'ข้อมูลส่วนบุคคลของนักเรียนต้องได้รับการคุ้มครองตาม PDPA ไม่ควรนำเข้าเครื่องมือ AI'},
{q:'งานใดที่ครูต้องเป็นผู้ตัดสินใจเอง ไม่ควรปล่อยให้ AI ตัดสิน',o:['ร่างหัวข้อใบความรู้','เสนอไอเดียกิจกรรมหลายแบบ','กำหนดเกณฑ์การประเมินให้เหมาะกับบริบทผู้เรียนของตน','จัดข้อความให้เป็นตาราง'],a:2,w:'AI ไม่รู้จักผู้เรียนและบริบทสถานศึกษาของเรา เกณฑ์การประเมินจึงเป็นการตัดสินใจของครู'}
];
const GAME=[
{t:'ขอใบงานเรื่องความปลอดภัยในโรงฝึกงาน',g:'ท่านเป็นครูช่างยนต์ ออกแบบใบงาน 1 ชุด ให้นักเรียน ปวช.1 สำรวจจุดเสี่ยงในโรงฝึกงาน 5 จุด เป็นตาราง 3 คอลัมน์: จุดเสี่ยง · อันตราย · วิธีป้องกัน',b:'ทำใบงานความปลอดภัยให้หน่อย',k:'Prompt ที่ดีครบ 4 ส่วน: บทบาท (ครูช่างยนต์) บริบท (ปวช.1 โรงฝึกงาน) งาน (สำรวจ 5 จุด) และรูปแบบ (ตาราง 3 คอลัมน์)'},
{t:'ขอแบบทดสอบท้ายหน่วย',g:'ออกข้อสอบปรนัย 10 ข้อ 4 ตัวเลือก เรื่องการใช้มัลติมิเตอร์ สำหรับ ปวช.2 ช่างไฟฟ้า พร้อมเฉลยและเหตุผลสั้น ๆ ทุกข้อ',b:'ออกข้อสอบมาเยอะ ๆ ยาก ๆ',k:'“เยอะ ๆ ยาก ๆ” วัดไม่ได้ Prompt ที่ดีบอกจำนวนข้อ ชนิดข้อสอบ เรื่อง ระดับผู้เรียน และให้มีเฉลย'},
{t:'ขอให้ช่วยตรวจแผนการสอน',g:'ตรวจแผนที่แนบว่ากิจกรรมและการวัดผลสอดคล้องกับสมรรถนะประจำหน่วยหรือไม่ ตอบเป็นตาราง: สมรรถนะ · กิจกรรมที่ตรง · ข้อเสนอแนะ',b:'แผนนี้ดีไหม',k:'บอกให้ชัดว่าตรวจเรื่องอะไร เทียบกับอะไร และอยากได้ผลแบบไหน AI จึงตอบได้ตรงจุด'},
{t:'ขอไอเดียกิจกรรมเปิดบทเรียน',g:'เสนอกิจกรรมนำเข้าสู่บทเรียน 3 แบบ แบบละไม่เกิน 10 นาที เรื่องการบริการลูกค้า สำหรับ ปวส.1 การตลาด ไม่ใช้อุปกรณ์ราคาแพง',b:'ขอกิจกรรมสนุก ๆ สำหรับนักเรียน',k:'การบอกสิ่งที่ไม่ต้องการ (ไม่ใช้อุปกรณ์ราคาแพง) และข้อจำกัดด้านเวลา ทำให้ได้ไอเดียที่ใช้ได้จริง'},
{t:'ขอ Rubric ประเมินชิ้นงาน',g:'สร้าง Rubric 4 ระดับ ประเมินงานเชื่อมโลหะของ ปวช.3 ใน 4 ด้าน: ความปลอดภัย ความแข็งแรงของรอย ความเรียบร้อย และเวลา เป็นตาราง',b:'ทำเกณฑ์ให้คะแนนงานเชื่อม',k:'ระบุจำนวนระดับ ด้านที่ประเมิน และรูปแบบตาราง ครูจะได้ Rubric ที่นำไปใช้ได้ทันที'},
{t:'ขอให้แก้ใบงานที่ AI ทำมาแล้ว',g:'ข้อ 3 และข้อ 5 ยากเกินไปสำหรับ ปวช.1 ปรับให้ใช้คำง่ายขึ้นและเพิ่มภาพประกอบตัวอย่าง ข้ออื่นคงไว้เหมือนเดิม',b:'ทำใหม่ทั้งหมดเลย ไม่ชอบ',k:'การแก้ทีละจุดพร้อมเหตุผล ได้ผลดีกว่าการสั่งเริ่มใหม่ และไม่ทำให้ส่วนที่ดีอยู่แล้วหายไป'},
{t:'ขอให้ AI ช่วยดูผลการเรียน',g:'วิเคราะห์คะแนนรวมของห้อง (ไม่มีชื่อนักเรียน) ว่าหัวข้อใดคนได้คะแนนน้อยที่สุด แล้วเสนอกิจกรรมซ่อมเสริม 2 แบบ',b:'นี่คือรายชื่อนักเรียนพร้อมเลขประจำตัวและเกรด ช่วยดูว่าใครต้องซ่อม',k:'ห้ามใส่ข้อมูลส่วนบุคคลของนักเรียน (PDPA) ใช้ข้อมูลภาพรวมที่ไม่ระบุตัวตนแทน'},
{t:'ขอให้สรุปเอกสารหลักสูตรใน Gemini Notebook',g:'จากแหล่งข้อมูลหลักสูตรรายวิชา สรุปสมรรถนะรายวิชาทั้งหมดเป็นข้อ ๆ พร้อมระบุเลขอ้างอิงทุกข้อ',b:'เล่าเรื่องหลักสูตรอาชีวะให้ฟังหน่อย',k:'ผูกคำถามกับแหล่งข้อมูลและขอเลขอ้างอิง ครูจะตรวจกับต้นฉบับได้ทันที'}
];
const SHEET_URL='/api';
const CODES={pre:'PRE69',post:'POST69',game:'GAME69'};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function shuffle(a,seed){const r=a.slice();let s=seed;for(let i=r.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
const LABEL={pre:'แบบทดสอบก่อนเรียน',post:'แบบทดสอบหลังเรียน',game:'เกม Prompt ดี / พัง'};
const CODELABEL={pre:'รหัสก่อนเรียน',post:'รหัสหลังเรียน',game:'รหัสเกม'};
const blankOne=()=>({ans:{},done:false,score:null,sent:false,open:false,msg:'',busy:false,link:false});
const blank=()=>({pre:blankOne(),post:blankOne(),game:{...blankOne(),st:null,right:0}});

let S={view:'pre',me:null,draft:{name:''},p:blank()};
function persist(){if(S.me){store.set('aiplan-me',S.me);store.set('aiplan-p-'+S.me.id,S.p)}}

function api(params){
  const u=SHEET_URL+'?'+new URLSearchParams({...params,format:'json'}).toString();
  return fetch(u,{redirect:'follow'}).then(r=>{if(!r.ok)throw new Error('http');return r.json()});
}
function payload(kind){
  const x=S.p[kind];
  const detail=kind==='game'?('ถูก '+x.right+'/'+GAME.length):QS.map((q,i)=>x.ans[i]===q.a?'1':'0').join('');
  return {kind,id:S.me.id,name:S.me.name,score:String(x.score),max:String(kind==='game'?GAME.length*300:10),detail};
}
function linkUrl(kind){return SHEET_URL+'?'+new URLSearchParams(payload(kind)).toString()}
async function submit(kind){
  const x=S.p[kind];
  if(!SHEET_URL||x.sent)return;
  x.busy=true;x.msg='';rerender();
  try{
    const r=await api(payload(kind));
    x.busy=false;
    if(r.ok||r.code==='dup'){x.sent=true;x.msg=r.ok?'บันทึกคะแนนเรียบร้อย':'ระบบมีคะแนนรายการนี้ของท่านอยู่แล้ว'}
    else{x.msg=r.msg||'ส่งไม่สำเร็จ'}
  }catch(e){x.busy=false;x.link=true;x.msg='ส่งอัตโนมัติไม่ได้ กดปุ่มด้านล่างเพื่อส่งคะแนน'}
  persist();rerender();
}
async function syncStatus(){
  if(!SHEET_URL||!S.me)return;
  try{
    const r=await api({action:'status',id:S.me.id});
    if(!r.ok)return;
    ['pre','post','game'].forEach(k=>{
      const x=S.p[k];if(r[k]!=null){x.done=true;x.sent=true;x.open=true;if(x.score==null)x.score=r[k];if(k==='game'){x.st=null}}else if(x.sent){S.p[k]=k==='game'?{...blankOne(),st:null,right:0}:blankOne()};if(x.done&&!x.sent&&x.score!=null)setTimeout(()=>submit(k),300)
    });
    persist();rerender();
  }catch(e){}
}
function sendBox(kind){
  const x=S.p[kind];
  if(!SHEET_URL)return `<div class="send warn"><h3>ยังส่งคะแนนไม่ได้</h3><p>ระบบเก็บคะแนนยังไม่พร้อม โปรดแจ้งวิทยากร</p></div>`;
  if(x.busy)return `<div class="send"><h3>กำลังส่งคะแนน…</h3><p>รอสักครู่</p></div>`;
  if(x.sent)return `<div class="send ok"><h3>ส่งคะแนนแล้ว</h3><p>${esc(x.msg||'บันทึกคะแนนเรียบร้อย')}</p></div>`;
  return `<div class="send"><h3>ยังไม่ได้ส่งคะแนน</h3><p>${esc(x.msg)}</p>${x.link?`<a class="primary btn" href="${esc(linkUrl(kind))}" target="_blank" rel="noopener" data-send="${kind}">ส่งคะแนน</a>`:'<p>ระบบจะส่งคะแนนให้อัตโนมัติเมื่อเปิดหน้านี้อีกครั้ง</p>'}</div>`;
}
let SUB={loaded:false,plan:null,media:null};
const NF=[['N1','ปกและหลักสูตรรายวิชา'],['N2','มาตรฐานอาชีพ'],['N3','หน่วยการเรียนรู้'],['N4','ตารางวิเคราะห์หน่วยการเรียนรู้'],['N5','รายละเอียดการเรียนรู้'],['N6','ตารางวิเคราะห์พฤติกรรมการเรียนรู้'],['N7','แผนการจัดการเรียนรู้'],['N8','ใบความรู้'],['N9','ใบงาน'],['N10','ใบกิจกรรม'],['N11','ใบมอบหมายงาน']];
const MAXF=20*1024*1024;
function allDone(){return ['pre','post','game'].every(k=>S.p[k].done&&S.p[k].sent)}
function whoBar(){return `<div class="who"><span>ผู้ทำแบบทดสอบ: <b>${esc(S.me.name)}</b></span></div>`+(allDone()&&!(S.p.post.score>=7)?`<div class="send warn"><h3>ยังรับเกียรติบัตรไม่ได้</h3><p>ต้องได้คะแนนหลังเรียน 7 ข้อขึ้นไป (ท่านได้ ${esc(S.p.post.score)}/10) ต้องทำแบบทดสอบให้ผ่านเกณฑ์ 70% กดปุ่ม “ทำใหม่อีกครั้ง” ในแท็บหลังเรียน</p></div>`:allDone()&&SUB.loaded&&!(SUB.plan&&SUB.media)?`<div class="send warn"><h3>ส่งงานก่อนรับเกียรติบัตร</h3><p>ยังไม่ได้ส่ง ${[SUB.plan?'':'<a href="#plan">แผนการสอน</a>',SUB.media?'':'<a href="#media">สื่อการสอน</a>'].filter(Boolean).join(' และ ')}</p></div>`:allDone()&&SUB.loaded?`<div class="cert"><div><h3>ทำครบทั้ง 3 รายการแล้ว</h3><p>ดาวน์โหลดเกียรติบัตรของท่านเป็นไฟล์ PDF</p><p class="err" id="certerr"></p></div><button class="primary" id="certbtn">ดาวน์โหลดเกียรติบัตร (PDF)</button></div>`:'')}
function pdfFromJpeg(dataUrl,W,H){
  const bin=atob(dataUrl.split(',')[1]),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
  const enc=new TextEncoder(),parts=[],off=[];let len=0;
  const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
  const obj=(n,body)=>{off[n]=len;add(n+' 0 obj\n'+body+'\nendobj\n')};
  const pw=841.89,ph=595.28,cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
  add('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  off[4]=len;add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n');add(img);add('\nendstream\nendobj\n');
  obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
  const x=len;let t='xref\n0 6\n0000000000 65535 f \n';for(let n=1;n<=5;n++)t+=String(off[n]).padStart(10,'0')+' 00000 n \n';
  add(t+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'});
}
async function makeCert(btn){
  const er=$('#certerr');btn.disabled=true;btn.textContent='กำลังสร้างเกียรติบัตร…';if(er)er.textContent='';
  try{
    const r=await api({action:'cert',id:S.me.id});
    if(!r.ok)throw new Error(r.msg||'สร้างเกียรติบัตรไม่สำเร็จ');
    await document.fonts.load('700 40px Sarabun');await document.fonts.load('400 16px Sarabun');
    const im=new Image();im.src='/cert-bg.jpg?t='+Date.now();await im.decode();
    const W=im.naturalWidth,H=im.naturalHeight,k=W/1123,c=document.createElement('canvas');c.width=W;c.height=H;
    const g=c.getContext('2d');g.drawImage(im,0,0);g.fillStyle='#000';g.textAlign='center';g.textBaseline='middle';
    let fs=40;const setF=()=>g.font='700 '+(fs*k)+'px Sarabun, Tahoma, sans-serif';setF();
    while(g.measureText(r.name).width>740*k&&fs>22){fs-=1;setF()}
    g.fillText(r.name,585.6*k,261*k);
    g.textAlign='left';g.font='400 '+(14.5*k)+'px Sarabun, Tahoma, sans-serif';g.fillText('ลำดับที่ '+r.no,979*k,46*k);
    const blob=pdfFromJpeg(c.toDataURL('image/jpeg',0.92),W,H);
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='เกียรติบัตร-'+r.name.replace(/[\\/:*?"<>|]/g,'')+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    btn.textContent='ดาวน์โหลดอีกครั้ง';
  }catch(e){if(er)er.textContent=e.message&&e.message!=='http'?e.message:'สร้างเกียรติบัตรไม่สำเร็จ ลองใหม่อีกครั้ง';btn.textContent='ดาวน์โหลดเกียรติบัตร (PDF)'}
  btn.disabled=false;
}
function codeBox(kind){
  return whoBar()+`<div class="reg"><h2>${LABEL[kind]}</h2><label>${CODELABEL[kind]}<input id="ucode" autocomplete="off" autocapitalize="characters"></label><p class="err" id="uerr"></p><button class="primary" id="unlock" data-k="${kind}">เข้า</button></div>`;
}
function regForm(){if(S.view!=='pre')return `<div class="lock"><div class="bigl">ลงชื่อ</div><h2>ยังไม่ได้ลงชื่อ</h2><p>ลงชื่อครั้งเดียวที่แท็บแบบทดสอบก่อนเรียน แล้วแท็บหลังเรียน เกม ส่งแผน และส่งสื่อ จะใช้ชื่อนี้ให้อัตโนมัติ</p><a class="primary btn" href="#pre">ไปลงชื่อที่แท็บก่อนเรียน</a></div>`;
  const kind=S.view;
  return `<div class="reg"><h2>ลงชื่อ (ครั้งเดียว)</h2><p style="margin:0 0 12px;color:#666">ลงชื่อครั้งเดียว ใช้ต่อได้ทุกแท็บ หลังเรียนและเกมใส่แค่รหัส ส่งแผนและส่งสื่อไม่ต้องใส่อะไรเพิ่ม</p>
  <label>ชื่อ-สกุล<input id="rname" value="${esc(S.draft.name)}" autocomplete="name"></label>
  ${CODES[kind]?`<label>${CODELABEL[kind]}<input id="ucode" autocomplete="off" autocapitalize="characters"></label>`:''}
  <p class="err" id="rerr"></p><button class="primary" id="reg" data-k="${kind}">เริ่ม</button></div>`;
}
function quizOrder(kind){
  if(kind==='pre')return QS.map((q,i)=>({i,opts:q.o.map((t,k)=>({t,k}))}));
  return shuffle(QS.map((q,i)=>i),7).map(i=>({i,opts:shuffle(QS[i].o.map((t,k)=>({t,k})),i+3)}));
}
function score(kind){return QS.reduce((n,q,i)=>n+(S.p[kind].ans[i]===q.a?1:0),0)}

function renderQuiz(){
  const box=$('#v-quiz');
  if(!S.me){box.innerHTML=regForm();return}
  const kind=S.view, x=S.p[kind];
  if(kind==='post'&&!S.p.pre.done){box.innerHTML=whoBar()+`<div class="lock"><div class="bigl">ล็อก</div><h2>ต้องทำแบบทดสอบก่อนเรียนก่อน</h2><p>ทำแบบทดสอบก่อนเรียนให้เสร็จ แล้วแบบทดสอบหลังเรียนจะเปิดให้ทำ</p><a class="primary btn" href="#pre">ไปที่แบบทดสอบก่อนเรียน</a></div>`;return}
  if(!x.open&&!x.done){box.innerHTML=codeBox(kind);return}
  const done=x.done, order=quizOrder(kind), answered=Object.keys(x.ans).length;
  let h=whoBar()+`<div class="intro"><div><h2>${LABEL[kind]}</h2><p>10 ข้อ ${kind==='post'?'ได้ไม่ถึง 7 ข้อทำใหม่ได้ ':'ทำได้ครั้งเดียว '}ตอบให้ครบแล้วกดส่งคำตอบ${kind==='post'?' (ลำดับข้อสลับจากก่อนเรียน)':''}</p></div></div>`;
  if(done){
    const sc=x.score, pre=S.p.pre.score, post=S.p.post.score;
    const msg=kind==='post'&&sc<7?'ยังไม่ผ่านเกณฑ์ 70%':sc>=9?'ยอดเยี่ยม พร้อมเป็นโค้ชให้เพื่อน':sc>=7?'ผ่านเกณฑ์ เข้าใจหลักสำคัญแล้ว':'ทบทวนเฉลยด้านล่างอีกครั้ง';
    h+=`<div class="score"><div class="big">${sc}/10</div><div><h3>${msg}</h3><p>เกณฑ์ผ่าน 7 ข้อขึ้นไป</p>`;
    if(pre!=null&&post!=null)h+=`<div class="cmp"><div><span>ก่อนเรียน</span><i class="pre" style="width:${pre*10}%"></i><span>${pre}</span></div><div><span>หลังเรียน</span><i style="width:${post*10}%"></i><span>${post}</span></div></div><p style="margin-top:8px">${post>pre?'พัฒนาขึ้น +'+(post-pre)+' ข้อ':post===pre?'คะแนนเท่าเดิม':'ลดลง '+(pre-post)+' ข้อ'}</p>`;
    h+=`</div></div>`+sendBox(kind);
  }
  if(done&&kind==='post'&&x.sent&&x.score<7)h+=`<div class="send warn"><h3>ต้องทำแบบทดสอบให้ผ่านเกณฑ์ 70%</h3><p>ท่านได้ ${x.score}/10 คะแนน ต้องได้ 7 ข้อขึ้นไปจึงจะผ่านและรับเกียรติบัตรได้ ระบบจะเก็บคะแนนครั้งล่าสุด</p><button class="primary" id="retake">ทำใหม่อีกครั้ง</button></div>`; if(done&&(!Object.keys(x.ans).length||(kind==='post'&&x.score<7))){box.innerHTML=h;return}
  order.forEach((it,n)=>{
    const q=QS[it.i], my=x.ans[it.i];
    h+=`<div class="q"><h3><b>${n+1}.</b>${esc(q.q)}</h3>`;
    it.opts.forEach(o=>{
      let c='';if(done){if(o.k===q.a)c='right';else if(o.k===my)c='wrong'}
      h+=`<label class="opt ${c}"><input type="radio" name="q${it.i}" value="${o.k}" ${my===o.k?'checked':''} ${done?'disabled':''}><span>${esc(o.t)}${done&&o.k===q.a?' — คำตอบที่ถูก':''}${done&&c==='wrong'?' — คำตอบของท่าน':''}</span></label>`;
    });
    if(done)h+=`<p class="why">${esc(q.w)}</p>`;
    h+=`</div>`;
  });
  if(!done)h+=`<div class="bar"><span class="prog">ตอบแล้ว ${answered}/10 ข้อ</span><button class="primary" id="send" ${answered<10?'disabled style="opacity:.5"':''}>ส่งคำตอบ</button></div>`;
  box.innerHTML=h;
}

function renderGame(){
  const box=$('#v-game');
  if(!S.me){box.innerHTML=regForm();return}
  const G=S.p.game, g=G.st;
  if(G.done){
    const rank=G.right===GAME.length?'ปรมาจารย์ Prompt':G.right>=6?'นักเขียน Prompt ฝีมือดี':G.right>=4?'กำลังมาแรง':'ฝึกอีกนิด';
    box.innerHTML=whoBar()+`<div class="game"><div class="start"><div class="bigicon">${G.score}</div><h2>${G.right?rank:'เล่นเกมนี้แล้ว'}</h2><p>${G.right?'ตอบถูก '+G.right+' จาก '+GAME.length+' รอบ · ':''}เกมนี้เล่นได้ครั้งเดียว</p></div></div>`+sendBox('game');
    return;
  }
  if(!g&&!G.open){box.innerHTML=codeBox('game');return}
  if(!g){
    box.innerHTML=whoBar()+`<div class="game"><div class="start"><div class="bigicon">Prompt ดี / พัง</div><h2>เลือกคำสั่งที่ดีกว่า ให้ทันเวลา</h2><p>${GAME.length} รอบ รอบละ 15 วินาที ตอบถูกได้ 100 คะแนน บวกโบนัสเวลาที่เหลือ ตอบถูกติดกัน 3 ครั้งขึ้นไปได้เพิ่ม 50 <b style="color:#F2A766">เล่นได้ครั้งเดียว</b> กดเริ่มเมื่อพร้อม</p><div class="parts"><span>บทบาท</span><span>บริบท</span><span>งาน</span><span>รูปแบบ</span></div><button class="primary" id="gstart">เริ่มเกม</button></div></div>`;
    return;
  }
  const it=GAME[g.r], left=g.goodLeft[g.r];
  const A=left?it.g:it.b, B=left?it.b:it.g, pick=g.pick;
  const cls=k=>{if(pick==null)return '';return ((k===0)===left)?'win':'lose'};
  let fb='';
  if(pick!=null){
    const ok=pick!=='late'&&((pick===0)===left);
    fb=`<div class="fb on"><h3 class="${ok?'ok':'no'}">${pick==='late'?'หมดเวลา!':ok?'ถูกต้อง +'+g.last:'ยังไม่ใช่'}</h3><p>${esc(it.k)}</p><button class="primary" id="gnext">${g.r+1<GAME.length?'รอบต่อไป':'ดูผลคะแนน'}</button></div>`;
  }
  box.innerHTML=whoBar()+`<div class="game"><div class="ghead"><h2>รอบ ${g.r+1}/${GAME.length}</h2><div class="stats"><div class="stat"><b>${g.score}</b><span>คะแนน</span></div><div class="stat"><b>${g.streak}</b><span>ถูกติดกัน</span></div><div class="stat"><b id="gt">${Math.ceil(g.t)}</b><span>วินาที</span></div></div></div>
  <div class="timer"><i id="tb" style="width:${g.t/15*100}%"></i></div>
  <p class="task">สถานการณ์: <b>${esc(it.t)}</b></p><p class="task">Prompt ไหนดีกว่า?</p>
  <div class="pair"><button class="pc ${cls(0)}" data-k="0" ${pick!=null?'disabled':''}><span class="lab">A</span>${esc(A)}</button><button class="pc ${cls(1)}" data-k="1" ${pick!=null?'disabled':''}><span class="lab">B</span>${esc(B)}</button></div>${fb}</div>`;
}

let tick=null;
function startTimer(){
  clearInterval(tick);
  tick=setInterval(()=>{
    const g=S.p.game.st;if(!g||g.pick!=null||S.view!=='game'){clearInterval(tick);return}
    g.t=Math.max(0,g.t-0.2);
    const tb=$('#tb'),gt=$('#gt');if(tb)tb.style.width=(g.t/15*100)+'%';if(gt)gt.textContent=Math.ceil(g.t);
    if(Math.round(g.t*5)%5===0)persist();
    if(g.t<=0){g.pick='late';g.streak=0;clearInterval(tick);persist();renderGame()}
  },200);
}
async function loadSubs(){
  if(!SHEET_URL||!S.me)return;
  try{const r=await api({action:'subs',id:S.me.id});if(r.ok){SUB={loaded:true,plan:r.plan,media:r.media};rerender()}}catch(e){}
}
const when=t=>t?new Date(t).toLocaleString('th-TH',{dateStyle:'medium',timeStyle:'short'}):'';
const mb=n=>(n/1048576).toFixed(1)+' MB';
function mrow(i){return `<div class="mrow"><div class="mt"><b>สื่อที่ ${i}</b><select class="mtype" aria-label="ชนิดสื่อ"><option value="link">ลิงก์</option><option value="pdf">ไฟล์ PDF</option></select></div><input class="mtitle" maxlength="120" placeholder="ชื่อสื่อ เช่น วิดีโอสาธิตการวัดแรงดัน" aria-label="ชื่อสื่อ"><button type="button" class="ghost sm mdel" aria-label="ลบรายการนี้">ลบ</button><input class="murl" type="url" maxlength="500" placeholder="https://..." aria-label="ลิงก์สื่อ" style="grid-column:1/-1"><input class="mfile" type="file" accept=".pdf,application/pdf" hidden aria-label="ไฟล์ PDF" style="grid-column:1/-1"></div>`}
function renderSub(){
  const box=$('#v-sub');
  if(!S.me){box.innerHTML=regForm();return}
  const k=S.view,cur=SUB[k];
  let h=whoBar();
  if(!SUB.loaded){box.innerHTML=h+'<p>กำลังโหลด…</p>';return}
  if(k==='plan'){
    h+=`<div class="intro"><div><h2>ส่งแผนการจัดการเรียนรู้</h2><p>แผน 1 หน่วย ครบแบบฟอร์ม N1–N11 ส่งแยก 11 ไฟล์ รวมเป็นไฟล์เดียว หรือส่งเป็นลิงก์ก็ได้ (ไฟล์ PDF, Word หรือ ZIP ไฟล์ละไม่เกิน 20 MB)</p></div></div>`;
    const pm=cur?(cur.mode==='sep'?'sep':cur.mode==='link'?'link':'one'):'sep',sep=pm==='sep', cf=n=>cur&&cur.files?cur.files.find(x=>x.n===n):null;
    if(cur)h+=`<div class="send ok"><h3>ส่งแผนแล้ว</h3><p>${esc(cur.subject)} · ${esc(cur.unit)} · ${esc(when(cur.at))}</p>${cur.mode==='sep'?`<ol class="flist">${cur.files.map(x=>`<li>${esc(x.n)} ${flink(x.fid,x.fname)}</li>`).join('')}</ol>`:cur.mode==='link'?`<p><a href="${esc(cur.url)}" target="_blank" rel="noopener" style="word-break:break-all">${esc(cur.url)}</a></p>`:`<p>${flink(cur.fid,cur.fname)} (${mb(cur.size)})</p>`}<p style="margin-top:8px">กดชื่อไฟล์เพื่อเปิดดู · ส่งใหม่ได้ ไฟล์ใหม่จะแทนไฟล์เดิม</p></div>`;
    h+=`<div class="q"><label class="fl">รายวิชา<input id="psubj" maxlength="120" value="${esc(cur?cur.subject:'')}"></label><label class="fl">ชื่อหน่วยการเรียนรู้<input id="punit" maxlength="120" value="${esc(cur?cur.unit:'')}"></label><div class="pmode" role="radiogroup" aria-label="รูปแบบการส่งไฟล์"><label><input type="radio" name="pmode" value="sep" ${sep?'checked':''}> แยกไฟล์ตามแบบฟอร์ม N1–N11 (11 ไฟล์)</label><label><input type="radio" name="pmode" value="one" ${pm==='one'?'checked':''}> ไฟล์เดียวรวม N1–N11</label><label><input type="radio" name="pmode" value="link" ${pm==='link'?'checked':''}> ส่งเป็นลิงก์ (เช่น Google Drive, OneDrive, Canva)</label></div><div id="psep" ${sep?'':'hidden'}>${NF.map(n=>{const c=cf(n[0]);return `<div class="slot"><b>${n[0]} ${esc(n[1])}</b><input type="file" class="pf" data-n="${n[0]}" accept=".pdf,.doc,.docx,.zip" aria-label="ไฟล์ ${n[0]}">${c?`<small>ไฟล์เดิม: ${flink(c.fid,c.fname)} (ไม่เลือกไฟล์ใหม่ = ใช้ไฟล์เดิม)</small>`:''}</div>`}).join('')}</div><div id="pone" ${pm==='one'?'':'hidden'}><label class="fl">ไฟล์แผนการสอน (รวม N1–N11)<input id="pfile" type="file" accept=".pdf,.doc,.docx,.zip"></label>${cur&&cur.mode==='one'?`<p style="margin:-8px 0 12px;color:var(--soft)">ไฟล์เดิม: ${flink(cur.fid,cur.fname)} (ไม่เลือกไฟล์ใหม่ = ใช้ไฟล์เดิม)</p>`:''}<p style="margin:0;font-weight:600">ยืนยันว่าในไฟล์มีแบบฟอร์มครบ</p><div class="chks">${NF.map(n=>`<label><input type="checkbox" class="pn" value="${n[0]}"> ${n[0]} ${esc(n[1])}</label>`).join('')}</div></div><div id="plink" ${pm==='link'?'':'hidden'}><label class="fl">ลิงก์แผนการสอน (รวม N1–N11)<input id="purl" type="url" maxlength="1000" placeholder="https://..." value="${esc(cur&&cur.mode==='link'?cur.url:'')}"></label><p style="margin:-8px 0 12px;color:var(--soft)">ตั้งค่าแชร์เป็น “ทุกคนที่มีลิงก์ดูได้” ก่อนส่ง วิทยากรจึงจะเปิดดูได้</p><p style="margin:0;font-weight:600">ยืนยันว่าในลิงก์มีแบบฟอร์มครบ</p><div class="chks">${NF.map(n=>`<label><input type="checkbox" class="pnl" value="${n[0]}"> ${n[0]} ${esc(n[1])}</label>`).join('')}</div></div><p class="err" id="serr"></p><button class="primary" id="splan">${cur?'ส่งแผนใหม่':'ส่งแผน'}</button></div>`;
  }else{
    h+=`<div class="intro"><div><h2>ส่งสื่อการสอน</h2><p>อย่างน้อย 2 สื่อ เป็นลิงก์หรือไฟล์ PDF (ไฟล์ละไม่เกิน 20 MB)</p></div></div>`;
    if(cur)h+=`<div class="send ok"><h3>ส่งสื่อแล้ว ${cur.items.length} รายการ</h3><ol class="cur">${cur.items.map(m=>`<li>${esc(m.title)} · ${m.type==='link'?`<a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">ลิงก์</a>`:flink(m.fid,m.fname)+' ('+mb(m.size)+')'}</li>`).join('')}</ol><p style="margin-top:8px">${esc(when(cur.at))} · ส่งใหม่ได้ ชุดใหม่จะแทนชุดเดิมทั้งหมด</p></div>`;
    h+=`<div class="q"><div id="mlist">${mrow(1)}${mrow(2)}</div><button type="button" class="ghost" id="madd">+ เพิ่มสื่อ</button><p class="err" id="serr" style="margin-top:12px!important"></p><button class="primary" id="smedia">${cur?'ส่งสื่อใหม่':'ส่งสื่อ'}</button></div>`;
  }
  box.innerHTML=h;
}
function flink(fid,fn){return `<a href="/api/file?${new URLSearchParams({fid,id:S.me.id})}" target="_blank" rel="noopener">${esc(fn)}</a>`}
function renum(){document.querySelectorAll('#mlist .mrow').forEach((r,i)=>{r.querySelector('.mt b').textContent='สื่อที่ '+(i+1)})}
async function upload(f){
  const r=await fetch('/api/upload?'+new URLSearchParams({id:S.me.id,fname:f.name}),{method:'POST',body:f,headers:{'content-type':f.type||'application/octet-stream'}});
  const j=await r.json().catch(()=>({ok:false,msg:'อัปโหลดไม่สำเร็จ'}));
  if(!j.ok)throw new Error(j.msg||'อัปโหลดไม่สำเร็จ');return j.fid;
}
async function sendWork(kind,btn){
  const er=$('#serr');er.textContent='';
  const fail=m=>{er.textContent=m;btn.disabled=false;btn.textContent=kind==='plan'?'ส่งแผน':'ส่งสื่อ'};
  const body={kind,id:S.me.id,name:S.me.name};const files=[];
  if(kind==='plan'){
    body.subject=$('#psubj').value.trim();body.unit=$('#punit').value.trim();
    if(!body.subject||!body.unit)return fail('กรอกรายวิชาและชื่อหน่วยการเรียนรู้');
    const cur=SUB.plan,okf=(f,l)=>!/\.(pdf|docx?|zip)$/i.test(f.name)?l+': ต้องเป็นไฟล์ PDF, Word หรือ ZIP':f.size>MAXF?l+': ไฟล์ใหญ่เกิน 20 MB':'';
    body.mode=document.querySelector('input[name=pmode]:checked').value;
    if(body.mode==='link'){body.url=$('#purl').value.trim();body.n=[...document.querySelectorAll('.pnl:checked')].map(x=>x.value);if(!/^https?:\/\/\S+$/i.test(body.url))return fail('ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://');if(body.n.length<NF.length)return fail('ติ๊กยืนยันให้ครบ N1–N11')}else if(body.mode==='sep'){
      body.n=NF.map(n=>n[0]);body.files=[];
      for(const inp of document.querySelectorAll('.pf')){
        const n=inp.dataset.n,f=inp.files[0],old=cur&&cur.files?cur.files.find(x=>x.n===n):null,it={n};
        if(f){const e=okf(f,n);if(e)return fail(e);files.push([it,'fid',f])}else if(old)it.fid=old.fid;else return fail('ยังไม่ได้เลือกไฟล์ '+n);
        body.files.push(it);
      }
    }else{
      const f=$('#pfile').files[0];body.n=[...document.querySelectorAll('.pn:checked')].map(x=>x.value);
      if(f){const e=okf(f,'ไฟล์แผน');if(e)return fail(e);files.push([body,'fid',f])}else if(cur&&cur.mode!=='sep')body.fid=cur.fid;else return fail('ยังไม่ได้เลือกไฟล์แผนการสอน');
      if(body.n.length<NF.length)return fail('ติ๊กยืนยันให้ครบ N1–N11');
    }
  }else{
    const rows=[...document.querySelectorAll('#mlist .mrow')];body.items=[];
    if(rows.length<2)return fail('ต้องมีสื่ออย่างน้อย 2 รายการ');
    for(const [i,r] of rows.entries()){
      const it={title:r.querySelector('.mtitle').value.trim(),type:r.querySelector('.mtype').value};
      if(!it.title)return fail('สื่อที่ '+(i+1)+': กรอกชื่อสื่อ');
      if(it.type==='link'){it.url=r.querySelector('.murl').value.trim();if(!/^https?:\/\/\S+$/i.test(it.url))return fail('สื่อที่ '+(i+1)+': ลิงก์ต้องขึ้นต้นด้วย https://')}
      else{const f=r.querySelector('.mfile').files[0];if(!f)return fail('สื่อที่ '+(i+1)+': ยังไม่ได้เลือกไฟล์ PDF');if(!/\.pdf$/i.test(f.name))return fail('สื่อที่ '+(i+1)+': ต้องเป็นไฟล์ PDF');if(f.size>MAXF)return fail('สื่อที่ '+(i+1)+': ไฟล์ใหญ่เกิน 20 MB');files.push([it,'fid',f])}
      body.items.push(it);
    }
  }
  btn.disabled=true;
  try{
    for(const [i,[o,key,f]] of files.entries()){btn.textContent='กำลังอัปโหลดไฟล์ '+(i+1)+'/'+files.length+'…';o[key]=await upload(f)}
    btn.textContent='กำลังบันทึก…';
    const r=await fetch('/api/submit',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>({ok:false,msg:'ส่งไม่สำเร็จ'}));
    if(!j.ok)return fail(j.msg||'ส่งไม่สำเร็จ');
    SUB[kind]=j.sub;renderSub();scrollTo({top:0,behavior:'smooth'});
  }catch(e){fail(e.message||'ส่งไม่สำเร็จ ลองใหม่อีกครั้ง')}
}
let RES=null;function host(u){try{return new URL(u).hostname}catch(e){return ''}}async function loadRes(){try{const r=await api({action:'res'});if(r.ok)RES=r.items}catch(e){RES=RES||[]}if(S.view==='res')renderRes()}function renderRes(){const box=$('#v-res');if(RES===null){box.innerHTML='<p>กำลังโหลด…</p>';return}box.innerHTML='<div class="intro"><div><h2>สื่อการเรียนรู้</h2><p>เอกสารและลิงก์ประกอบการอบรมจากวิทยากร กดเพื่อเปิดในแท็บใหม่</p></div></div>'+(RES.length?'<div class="rlist">'+RES.map(x=>`<a class="ritem" href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.title)}</b>${x.note?`<p>${esc(x.note)}</p>`:''}<small>${esc(host(x.url))}</small></a>`).join('')+'</div>':'<div class="lock"><h2>ยังไม่มีสื่อ</h2><p>วิทยากรจะเพิ่มสื่อการเรียนรู้ที่นี่</p></div>')}function rerender(){if(S.view==='res')return renderRes();if(S.view==='game')renderGame();else if(S.view==='plan'||S.view==='media')renderSub();else renderQuiz()}
function show(){
  const v=['pre','res','post','game','plan','media'].includes(location.hash.slice(1))?location.hash.slice(1):S.view;
  S.view=v;
  document.querySelectorAll('nav a').forEach(a=>{if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const sub=v==='plan'||v==='media';
  $('#v-res').hidden=v!=='res';$('#v-quiz').hidden=v==='game'||sub||v==='res';$('#v-game').hidden=v!=='game';$('#v-sub').hidden=!sub;
  if(v==='res'){clearInterval(tick);renderRes();loadRes()}else if(sub){clearInterval(tick);renderSub()}else if(v==='game'){renderGame();const g=S.p.game.st;if(S.me&&g&&g.pick==null&&!S.p.game.done)startTimer()}else{clearInterval(tick);renderQuiz()}
}

document.addEventListener('change',e=>{
  const m=e.target.name&&e.target.name.match(/^q(\d+)$/);
  if(m&&S.me){const x=S.p[S.view];if(x.done)return;x.ans[+m[1]]=+e.target.value;persist();const n=Object.keys(x.ans).length;const p=document.querySelector('.prog');if(p)p.textContent='ตอบแล้ว '+n+'/10 ข้อ';const b=$('#send');if(b&&n===10){b.disabled=false;b.style.opacity=1}}
});
document.addEventListener('input',e=>{if(e.target.id==='rname')S.draft.name=e.target.value});
document.addEventListener('change',e=>{if(e.target.name==='pmode'){const v=e.target.value;$('#psep').hidden=v!=='sep';$('#pone').hidden=v!=='one';$('#plink').hidden=v!=='link';return}if(e.target.classList&&e.target.classList.contains('mtype')){const r=e.target.closest('.mrow'),pdf=e.target.value==='pdf';r.querySelector('.murl').hidden=pdf;r.querySelector('.mfile').hidden=!pdf}});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-send]');
  if(a){const x=S.p[a.dataset.send];x.sent=true;x.msg='เปิดแท็บส่งคะแนนแล้ว ตรวจว่าขึ้นข้อความ “บันทึกเรียบร้อย”';persist();setTimeout(rerender,300);return}
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='reg'){
    const k=t.dataset.k, name=S.draft.name.trim().replace(/\s+/g,' '), v=(($('#ucode')||{}).value||'').trim().toUpperCase();
    if(name.length<2){$('#rerr').textContent='กรอกชื่อ-สกุล';return}
    if(CODES[k]&&v!==CODES[k].toUpperCase()){$('#rerr').textContent='รหัสไม่ถูกต้อง';return}
    const id=name.replace(/\s+/g,'');
    S.me={id,name};S.p=store.get('aiplan-p-'+id)||blank();
    if(CODES[k]&&!(k==='post'&&!S.p.pre.done))S.p[k].open=true;
    SUB={loaded:false,plan:null,media:null};persist();show();syncStatus();loadSubs();
  }
  else if(t.id==='unlock'){
    const k=t.dataset.k,inp=$('#ucode'),v=(inp?inp.value:'').trim().toUpperCase();
    if(v&&v===CODES[k].toUpperCase()){S.p[k].open=true;persist();show()}else{$('#uerr').textContent='รหัสไม่ถูกต้อง';if(inp)inp.select()}
  }
  else if(t.id==='send'){const k=S.view,x=S.p[k];if(x.done||Object.keys(x.ans).length<10)return;x.done=true;x.score=score(k);persist();renderQuiz();scrollTo({top:0,behavior:'smooth'});submit(k)}
  else if(t.id==='resend'){submit(t.dataset.k)}
  else if(t.id==='certbtn'){makeCert(t)} else if(t.id==='splan'){sendWork('plan',t)} else if(t.id==='smedia'){sendWork('media',t)} else if(t.id==='madd'){const l=$('#mlist');if(l.children.length>=10)return;l.insertAdjacentHTML('beforeend',mrow(l.children.length+1))} else if(t.classList.contains('mdel')){const l=$('#mlist');if(l.children.length<=2){$('#serr').textContent='ต้องมีสื่ออย่างน้อย 2 รายการ';return}t.closest('.mrow').remove();renum()} else if(t.id==='retake'){const x=S.p.post;if(!(x.done&&x.sent&&x.score<7))return;S.p.post={...blankOne(),open:true};persist();renderQuiz();scrollTo({top:0,behavior:'smooth'})}
  else if(t.id==='gstart'){if(S.p.game.st||S.p.game.done)return;S.p.game.st={r:0,score:0,streak:0,right:0,t:15,pick:null,last:0,goodLeft:GAME.map((_,i)=>((i*7+3)%5)%2===0)};persist();renderGame();startTimer()}
  else if(t.id==='gnext'){const G=S.p.game,g=G.st;g.r++;g.t=15;g.pick=null;
    if(g.r>=GAME.length){G.done=true;G.score=g.score;G.right=g.right}
    persist();renderGame();if(!G.done)startTimer();else submit('game')}
  else if(t.classList.contains('pc')){
    const g=S.p.game.st;if(!g||g.pick!=null)return;
    const k=+t.dataset.k,left=g.goodLeft[g.r],ok=(k===0)===left;
    g.pick=k;clearInterval(tick);
    if(ok){g.streak++;g.right++;g.last=100+Math.round(g.t*10)+(g.streak>=3?50:0);g.score+=g.last}else{g.streak=0;g.last=0}
    persist();renderGame();
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.target.id==='ucode'||e.target.id==='rname')){const b=$('#unlock')||$('#reg');if(b)b.click()}});
addEventListener('hashchange',show);{const m=store.get('aiplan-me');if(m&&m.id&&m.name){S.me=m;S.p=store.get('aiplan-p-'+m.id)||blank();setTimeout(()=>{syncStatus();loadSubs()},0)}}
show();
}

</script>
</body>
</html>
*/};
const A = function () {/*<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ผู้ดูแล: คะแนนแบบทดสอบ</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Prompt:wght@600;700&family=Sarabun:wght@400;600;700&display=swap">
<style>
body{margin:0;background:#F6F4EE;color:#16233A;font:16px/1.6 'Sarabun',Tahoma,sans-serif}
header{background:#16233A;color:#F6F4EE;padding:24px 16px}
h1,h2{font-family:'Prompt',Tahoma,sans-serif;margin:0}
h1{font-size:28px}
.wrap{max-width:1100px;margin:0 auto;padding:0 16px}
main{padding:24px 0 60px}
.card{background:#FFFDF8;border:2px solid #E3DDD0;border-radius:16px;padding:20px;margin-bottom:16px}
input{font:16px 'Sarabun',Tahoma,sans-serif;padding:10px 12px;border:2px solid #E3DDD0;border-radius:10px;min-height:44px}
button{font:600 16px 'Prompt',Tahoma,sans-serif;background:#E8873A;color:#16233A;border:0;border-radius:12px;padding:10px 20px;min-height:44px;cursor:pointer}
button.ghost{background:transparent;border:2px solid #E3DDD0}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.stat b{display:block;font:700 34px 'Prompt',Tahoma,sans-serif;color:#A84E14}
.scroll{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #E3DDD0;white-space:nowrap}
#subs td{white-space:normal;vertical-align:top;min-width:140px}
#subs a{color:#A84E14}
button.sm{padding:4px 12px;min-height:36px;font-size:14px}
th{background:#16233A;color:#F6F4EE;font-family:'Prompt',Tahoma,sans-serif;font-weight:600}
.up{color:#1E6F65;font-weight:600}.down{color:#B0392C;font-weight:600}
.err{color:#B0392C}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
button.del{background:transparent;color:#B0392C;border:2px solid #E3C3BD;padding:4px 12px;min-height:36px;font-size:14px}
button.danger{background:#B0392C;color:#FFFDF8}
.dlg{position:fixed;inset:0;background:rgba(22,35,58,.55);display:flex;align-items:center;justify-content:center;padding:16px}
.dlg[hidden]{display:none}
.dlg .card{max-width:440px;width:100%;margin:0}
.chk{display:flex;flex-direction:column;gap:6px;margin:12px 0}
.chk label{display:flex;gap:8px;align-items:center;min-height:36px}
.msg{color:#1E6F65;font-weight:600}
</style></head><body>
<header><div class="wrap"><h1>คะแนนแบบทดสอบและเกม</h1><p style="margin:4px 0 0;color:#C9D3E0">หน้าสำหรับวิทยากร</p></div></header>
<main class="wrap">
<div class="card" id="login"><h2 style="font-size:20px;margin-bottom:10px">ใส่รหัสผ่านผู้ดูแล</h2><div class="row"><input id="key" type="password" autocomplete="current-password"><button id="go">ดูคะแนน</button></div><p class="err" id="err"></p></div>
<div id="out" hidden>
<div class="stats" id="stats"></div>
<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="font-size:20px">คะแนนรายคน</h2><div class="row"><button class="ghost" id="reload">รีเฟรช</button><button id="csv">ดาวน์โหลด CSV</button></div></div><div class="scroll"><table id="tbl"></table></div></div>
<p class="msg" id="msg"></p>
<div class="card"><h2 style="font-size:20px;margin-bottom:10px">งานที่ส่ง (แผนการสอนและสื่อการสอน)</h2><div class="scroll"><table id="subs"></table></div></div>
<div class="card"><h2 style="font-size:20px;margin-bottom:6px">ผู้สนใจคอร์ส (ทีเซอร์ Claude AI)</h2><p style="margin:0 0 10px">คำตอบจากหน้าสุดท้ายของ <a href="/teaser" target="_blank" rel="noopener" style="color:#A84E14">/teaser</a> ว่าใครสนใจคอร์สไหน</p><div id="tz"></div><div class="row" style="margin-top:10px"><button id="tzcsv">ดาวน์โหลด CSV</button><button class="danger" id="tzwipe">ล้างข้อมูลทีเซอร์</button></div></div><div class="card"><h2 style="font-size:20px;margin-bottom:6px">สื่อการเรียนรู้</h2><p style="margin:0 0 10px">ลิงก์ที่เพิ่มที่นี่จะแสดงในแท็บ “สื่อการเรียนรู้” ของหน้าแบบทดสอบ ต่อจากแท็บก่อนเรียน</p><div class="row" style="margin-bottom:6px"><input id="rt" placeholder="ชื่อสื่อ เช่น สไลด์ประกอบการบรรยาย" style="flex:2 1 220px"><input id="ru" type="url" placeholder="https://..." style="flex:2 1 220px"><input id="rn" placeholder="คำอธิบาย (ไม่บังคับ)" style="flex:3 1 260px"><button id="radd">เพิ่มสื่อ</button></div><p class="err" id="rerr"></p><div class="scroll"><table id="res"></table></div></div><div class="card"><h2 style="font-size:20px;margin-bottom:10px">การส่งที่ถูกปฏิเสธ</h2><div class="scroll"><table id="rej"></table></div></div>
<div class="card"><h2 style="font-size:20px;margin-bottom:6px">ล้างข้อมูลทั้งหมด</h2><p style="margin:0 0 10px">ลบคะแนน งานที่ส่ง และการส่งที่ถูกปฏิเสธของทุกคน ใช้เมื่อเริ่มรุ่นอบรมใหม่ ลบแล้วกู้คืนไม่ได้ ควรดาวน์โหลด CSV ก่อน</p><button class="danger" id="wipe">ล้างข้อมูลทั้งหมด</button></div>
</div>
</main>
<div class="dlg" id="dlg" hidden><div class="card"><h2 style="font-size:20px;margin-bottom:6px" id="dt"></h2><p id="dd" style="margin:0"></p><div class="chk" id="dk"></div><p class="err" id="de"></p><div class="row" style="justify-content:flex-end"><button class="ghost" id="dc">ยกเลิก</button><button class="danger" id="dy">ลบ</button></div></div></div>
<script>
{
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let data=null,key='';
async function load(){
  $('#err').textContent='';
  const r=await fetch('/api/admin',{headers:{'x-admin-key':key}});
  const j=await r.json().catch(()=>({ok:false,msg:'อ่านข้อมูลไม่ได้'}));
  if(!j.ok){$('#err').textContent=j.msg||'รหัสผ่านไม่ถูกต้อง';$('#out').hidden=true;return}
  data=j;$('#login').hidden=true;$('#out').hidden=false;render();
}
function render(){
  const P={};
  data.rows.forEach(r=>{const p=P[r.id]||(P[r.id]={id:r.id,name:r.name});p[r.kind]=r.score;p[r.kind+'At']=r.at;if(r.kind==='pre')p.name=r.name});
  const list=Object.values(P).sort((a,b)=>a.name.localeCompare(b.name,'th'));const C={};(data.certs||[]).forEach(c=>C[c.id]=c);const SK={};(data.subs||[]).forEach(s=>{(SK[s.id]=SK[s.id]||{})[s.kind]=1});window._C=C;const cst=p=>{const c=C[p.id];if(c)return `<b>ลำดับที่ ${esc(c.no)}</b><br><small>${esc(new Date(c.at).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'}))}</small><br><button class="ghost sm" data-cert="${esc(p.id)}">ดาวน์โหลด</button>`;const m=[];if(p.pre==null)m.push('ก่อนเรียน');if(p.post==null)m.push('หลังเรียน');else if(p.post<7)m.push('หลังเรียนไม่ถึง 7');if(p.game==null)m.push('เกม');const s=SK[p.id]||{};if(!s.plan)m.push('แผน');if(!s.media)m.push('สื่อ');return m.length?`<span class="down">ยังไม่ได้</span><br><small>ขาด: ${esc(m.join(', '))}</small>`:'<span class="up">ครบเงื่อนไข</span><br><small>ยังไม่กดรับ</small>'};
  const pre=list.filter(p=>p.pre!=null),post=list.filter(p=>p.post!=null),both=list.filter(p=>p.pre!=null&&p.post!=null),game=list.filter(p=>p.game!=null);
  const avg=a=>a.length?(a.reduce((s,x)=>s+x,0)/a.length).toFixed(1):'–';
  $('#stats').innerHTML=[['ผู้เข้าอบรม',list.length],['ทำก่อนเรียน',pre.length],['ทำหลังเรียน',post.length],['เฉลี่ยก่อนเรียน',avg(pre.map(p=>p.pre))],['เฉลี่ยหลังเรียน',avg(post.map(p=>p.post))],['พัฒนาการเฉลี่ย',both.length?((both.reduce((s,p)=>s+p.post-p.pre,0)/both.length)>=0?'+':'')+(both.reduce((s,p)=>s+p.post-p.pre,0)/both.length).toFixed(1):'–'],['เล่นเกม',game.length],['ส่งแผน',(data.subs||[]).filter(s=>s.kind==='plan').length],['ส่งสื่อ',(data.subs||[]).filter(s=>s.kind==='media').length],['รับเกียรติบัตร',(data.certs||[]).length]].map(([l,v])=>`<div class="card stat" style="margin:0"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join('');
  $('#tbl').innerHTML='<tr><th>ชื่อ-สกุล</th><th>ก่อนเรียน (10)</th><th>หลังเรียน (10)</th><th>พัฒนาการ</th><th>คะแนนเกม</th><th>เกียรติบัตร</th><th>จัดการ</th></tr>'+list.map(p=>{const d=p.pre!=null&&p.post!=null?p.post-p.pre:null;return `<tr><td>${esc(p.name)}</td><td>${esc(p.pre??'–')}</td><td>${esc(p.post??'–')}</td><td class="${d>0?'up':d<0?'down':''}">${d==null?'–':(d>0?'+':'')+d}</td><td>${esc(p.game??'–')}</td><td style="white-space:normal;min-width:130px">${cst(p)}</td><td><button class="ghost sm" data-rn="${esc(p.id)}">แก้ชื่อ</button> <button class="del" data-id="${esc(p.id)}">ลบ</button></td></tr>`}).join('')+(list.length?'':'<tr><td colspan="7">ยังไม่มีข้อมูล</td></tr>');
  const TZ=data.teaser||{c:[],s:[]},TCN=['งานวิจัย','สื่อการสอน','ตัดต่อวีดีโอ','สร้างระบบ'],tcn=[];TZ.s.forEach(r=>{let a=[];try{a=JSON.parse(r.sel||'[]')}catch(x){}r._c=a.map(i=>TCN[i]).filter(Boolean).join(', ');a.forEach(i=>tcn[i]=(tcn[i]||0)+1)});window._TZ=TZ;$('#tz').innerHTML='<p><b>ตอบแล้ว '+TZ.s.length+' คน</b> · '+TCN.map((n,i)=>esc(n)+' '+(tcn[i]||0)).join(' · ')+'</p><div class="scroll"><table><tr><th>ชื่อ-สกุล</th><th>สถานศึกษา</th><th>คอร์สที่สนใจ</th><th>อื่นๆ</th><th>เวลา</th></tr>'+(TZ.s.length?TZ.s.map(r=>'<tr><td>'+esc(r.name||'–')+'</td><td style="white-space:normal">'+esc(r.school||'–')+'</td><td style="white-space:normal">'+esc(r._c||'–')+'</td><td style="white-space:normal">'+esc(r.other||'')+'</td><td>'+esc(new Date(r.at).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'}))+'</td></tr>').join(''):'<tr><td colspan="5">ยังไม่มีคำตอบ</td></tr>')+'</table></div>';$('#res').innerHTML='<tr><th>ชื่อสื่อ</th><th>ลิงก์</th><th>คำอธิบาย</th><th>จัดการ</th></tr>'+((data.res||[]).length?data.res.map(x=>`<tr><td>${esc(x.title)}</td><td><a href="${esc(x.url)}" target="_blank" rel="noopener" style="color:#A84E14">${esc(x.url)}</a></td><td style="white-space:normal">${esc(x.note)}</td><td><button class="del" data-rid="${esc(x.rid)}">ลบ</button></td></tr>`).join(''):'<tr><td colspan="4">ยังไม่มีสื่อ</td></tr>');$('#rej').innerHTML='<tr><th>เวลา</th><th>รายการ</th><th>ชื่อ-สกุล</th><th>คะแนน</th><th>เหตุผล</th></tr>'+(data.rejects.length?data.rejects.map(r=>`<tr><td>${esc(new Date(r.at).toLocaleString('th-TH'))}</td><td>${esc({pre:'ก่อนเรียน',post:'หลังเรียน',game:'เกม'}[r.kind]||r.kind)}</td><td>${esc(r.name)}</td><td>${esc(r.score)}</td><td>${esc(r.reason)}</td></tr>`).join(''):'<tr><td colspan="5">ไม่มี</td></tr>');
  const W={};(data.subs||[]).forEach(s=>{const w=W[s.id]||(W[s.id]={id:s.id,name:s.name});w[s.kind]={...JSON.parse(s.data),at:s.at}});
  const wl=Object.values(W).sort((a,b)=>a.name.localeCompare(b.name,'th'));window._W=W;
  const t=x=>x?new Date(x).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'}):'';
  const fb=(fid,fn,lab)=>(/\.pdf$/i.test(fn)?`<button class="ghost sm" data-fid="${esc(fid)}" data-fn="${esc(fn)}" data-act="view">${esc(lab)} ดู</button> `:`${esc(lab)} `)+`<button class="ghost sm" data-fid="${esc(fid)}" data-fn="${esc(fn)}" data-act="dl" title="${esc(fn)}" aria-label="ดาวน์โหลด ${esc(fn)}">ดาวน์โหลด</button>`;
  $('#subs').innerHTML='<tr><th>ชื่อ-สกุล</th><th>แผนการสอน (N1–N11)</th><th>สื่อการสอน</th><th>จัดการ</th></tr>'+(wl.length?wl.map(w=>{
    const pl=w.plan?`${esc(w.plan.subject)}<br>${esc(w.plan.unit)}<br>${w.plan.mode==='sep'?w.plan.files.map(x=>fb(x.fid,x.fname,x.n)).join('<br>'):w.plan.mode==='link'?`<a href="${esc(w.plan.url)}" target="_blank" rel="noopener">เปิดลิงก์แผน</a>`:fb(w.plan.fid,w.plan.fname,'แผนรวม')}<br><small>${esc(t(w.plan.at))}</small>`:'<span class="down">ยังไม่ส่ง</span>';
    const md=w.media?w.media.items.map((m,i)=>`${i+1}. ${esc(m.title)} `+(m.type==='link'?`<a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">เปิดลิงก์</a>`:fb(m.fid,m.fname,'PDF'))).join('<br>')+`<br><small>${esc(t(w.media.at))}</small>`:'<span class="down">ยังไม่ส่ง</span>';
    return `<tr><td>${esc(w.name)}</td><td>${pl}</td><td>${md}</td><td><button class="del" data-wid="${esc(w.id)}">ลบ</button></td></tr>`}).join(''):'<tr><td colspan="4">ยังไม่มีงานส่ง</td></tr>');
  window._list=list;
}
function csv(){
  const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
  const lines=[['ชื่อ-สกุล','ก่อนเรียน','หลังเรียน','พัฒนาการ','คะแนนเกม','เวลาส่งก่อนเรียน','เวลาส่งหลังเรียน','เวลาส่งเกม','เลขเกียรติบัตร'].map(q).join(',')];
  window._list.forEach(p=>lines.push([p.name,p.pre,p.post,p.pre!=null&&p.post!=null?p.post-p.pre:'',p.game,p.preAt,p.postAt,p.gameAt,(window._C[p.id]||{}).no].map(q).join(',')));
  const b=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kanaen-ai-quiz.csv';document.body.appendChild(a);a.click();a.remove();
}
$('#go').addEventListener('click',()=>{key=$('#key').value;load()});
$('#key').addEventListener('keydown',e=>{if(e.key==='Enter'){key=$('#key').value;load()}});
function pdfFromJpeg(dataUrl,W,H){  const bin=atob(dataUrl.split(',')[1]),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);  const enc=new TextEncoder(),parts=[],off=[];let len=0;  const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};  const obj=(n,body)=>{off[n]=len;add(n+' 0 obj\n'+body+'\nendobj\n')};  const pw=841.89,ph=595.28,cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';  add('%PDF-1.4\n');  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');  obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');  off[4]=len;add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n');add(img);add('\nendstream\nendobj\n');  obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');  const x=len;let t='xref\n0 6\n0000000000 65535 f \n';for(let n=1;n<=5;n++)t+=String(off[n]).padStart(10,'0')+' 00000 n \n';  add(t+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');  return new Blob(parts,{type:'application/pdf'});}async function adminCert(btn){const c=window._C[btn.dataset.cert];if(!c)return;const lab=btn.textContent;btn.disabled=true;btn.textContent='กำลังสร้าง…';try{await document.fonts.load('700 40px Sarabun');await document.fonts.load('400 16px Sarabun');const im=new Image();im.src='/cert-bg.jpg?t='+Date.now();await im.decode();const W=im.naturalWidth,H=im.naturalHeight,k=W/1123,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.drawImage(im,0,0);g.fillStyle='#000';g.textAlign='center';g.textBaseline='middle';let fs=40;const setF=()=>g.font='700 '+(fs*k)+'px Sarabun, Tahoma, sans-serif';setF();while(g.measureText(c.name).width>740*k&&fs>22){fs-=1;setF()}g.fillText(c.name,585.6*k,261*k);g.textAlign='left';g.font='400 '+(14.5*k)+'px Sarabun, Tahoma, sans-serif';g.fillText('ลำดับที่ '+c.no,979*k,46*k);const blob=pdfFromJpeg(cv.toDataURL('image/jpeg',0.92),W,H);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='เกียรติบัตร-'+c.no+'-'+String(c.name).replace(/[\\/:*?"<>|]/g,'')+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch(x){$('#msg').textContent='สร้างเกียรติบัตรไม่สำเร็จ ลองใหม่อีกครั้ง'}btn.disabled=false;btn.textContent=lab}$('#tbl').addEventListener('click',e=>{const b=e.target.closest('button[data-cert]');if(b)adminCert(b)});$('#tzcsv').addEventListener('click',()=>{const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};const L=[['ชื่อ-สกุล','สถานศึกษา','คอร์สที่สนใจ','อื่นๆ','เวลา'].map(q).join(',')];((window._TZ||{}).s||[]).forEach(r=>L.push([r.name,r.school,r._c,r.other,r.at].map(q).join(',')));const b=new Blob(['\ufeff'+L.join('\r\n')],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='phu-sonjai-course.csv';document.body.appendChild(a);a.click();a.remove()});$('#tzwipe').addEventListener('click',()=>ask('ล้างข้อมูลทีเซอร์','ลบรายชื่อเช็กชื่อและคำตอบแบบสำรวจทั้งหมดของหน้าทีเซอร์ ลบแล้วกู้คืนไม่ได้',[],()=>del({teaser:true})));$('#tbl').addEventListener('click',async e=>{const b=e.target.closest('button[data-rn]');if(!b)return;const p=(window._list||[]).find(x=>x.id===b.dataset.rn);if(!p)return;const n=prompt('แก้ชื่อ-นามสกุลของ '+p.name+'\n(ชื่อบนเกียรติบัตรจะเปลี่ยนตาม เลขลำดับเดิม)',p.name);if(n==null)return;const v=n.trim().replace(/\s+/g,' ');if(v.length<2||v===p.name)return;b.disabled=true;const r=await fetch('/api/admin/delete',{method:'POST',headers:{'x-admin-key':key,'content-type':'application/json'},body:JSON.stringify({rename:true,id:p.id,name:v})});const j=await r.json().catch(()=>({ok:false,msg:'บันทึกไม่สำเร็จ'}));$('#msg').textContent=j.msg||'';b.disabled=false;if(j.ok)load()});$('#reload').addEventListener('click',load);
$('#csv').addEventListener('click',csv);
const KN={pre:'ก่อนเรียน',post:'หลังเรียน',game:'เกม',plan:'แผนการสอน',media:'สื่อการสอน'};
let pending=null;
function ask(title,desc,kinds,onyes){
  $('#dt').textContent=title;$('#dd').textContent=desc;$('#de').textContent='';
  $('#dk').innerHTML=kinds.map(k=>`<label><input type="checkbox" value="${k}" checked> ${esc(KN[k])}</label>`).join('');
  pending=onyes;$('#dlg').hidden=false;$('#dc').focus();
}
function close(){$('#dlg').hidden=true;pending=null}
$('#dc').addEventListener('click',close);
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#dlg').hidden)close()});
$('#dy').addEventListener('click',async()=>{if(!pending)return;const kinds=[...document.querySelectorAll('#dk input:checked')].map(i=>i.value);if($('#dk').children.length&&!kinds.length){$('#de').textContent='เลือกอย่างน้อย 1 รายการ';return}const f=pending;close();await f(kinds)});
async function del(body){
  const r=await fetch('/api/admin/delete',{method:'POST',headers:{'x-admin-key':key,'content-type':'application/json'},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({ok:false,msg:'ลบไม่สำเร็จ'}));
  $('#msg').textContent=j.ok?j.msg:'';if(!j.ok)$('#err').textContent=j.msg||'ลบไม่สำเร็จ';
  await load();
}
$('#subs').addEventListener('click',async e=>{
  const f=e.target.closest('button[data-fid]');
  if(f){const lab=f.textContent,view=f.dataset.act==='view',win=view?window.open('','_blank'):null;f.disabled=true;f.textContent='กำลังโหลด…';try{const r=await fetch('/api/admin/file?fid='+encodeURIComponent(f.dataset.fid),{headers:{'x-admin-key':key}});if(!r.ok)throw 0;const b=await r.blob();const u=URL.createObjectURL(b);if(win){win.location.href=u}else{const a=document.createElement('a');a.href=u;a.download=f.dataset.fn;document.body.appendChild(a);a.click();a.remove()}setTimeout(()=>URL.revokeObjectURL(u),600000)}catch(x){if(win)win.close();$('#msg').textContent='โหลดไฟล์ไม่สำเร็จ'}f.disabled=false;f.textContent=lab;return}
  const b=e.target.closest('button[data-wid]');if(!b)return;
  const w=window._W[b.dataset.wid];if(!w)return;
  ask('ลบงานของ '+w.name,'เลือกรายการที่จะลบ ผู้เข้าอบรมส่งใหม่ได้ ลบแล้วกู้คืนไม่ได้',['plan','media'].filter(k=>w[k]),ks=>del({id:w.id,kinds:ks}));
});
async function resApi(body){const r=await fetch('/api/admin/res',{method:'POST',headers:{'x-admin-key':key,'content-type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({ok:false,msg:'บันทึกไม่สำเร็จ'}));$('#rerr').textContent=j.ok?'':(j.msg||'บันทึกไม่สำเร็จ');$('#msg').textContent=j.ok?j.msg:'';if(j.ok)await load();return j.ok}$('#radd').addEventListener('click',async()=>{const t=$('#radd');t.disabled=true;if(await resApi({op:'add',title:$('#rt').value,url:$('#ru').value,note:$('#rn').value})){$('#rt').value='';$('#ru').value='';$('#rn').value=''}t.disabled=false});$('#res').addEventListener('click',e=>{const b=e.target.closest('button[data-rid]');if(!b)return;const x=(data.res||[]).find(r=>String(r.rid)===b.dataset.rid);if(!x)return;ask('ลบสื่อ '+x.title,'สื่อนี้จะหายจากแท็บสื่อการเรียนรู้ของผู้เข้าอบรม',[],()=>resApi({op:'del',rid:x.rid}))});$('#tbl').addEventListener('click',e=>{
  const b=e.target.closest('button.del');if(!b)return;
  const p=window._list.find(x=>x.id===b.dataset.id);if(!p)return;
  const kinds=['pre','post','game'].filter(k=>p[k]!=null);
  ask('ลบข้อมูลของ '+p.name,'เลือกรายการที่จะลบ ผู้เข้าอบรมจะทำรายการที่ลบได้ใหม่ ลบแล้วกู้คืนไม่ได้',kinds,ks=>del({id:p.id,kinds:ks}));
});
$('#wipe').addEventListener('click',()=>ask('ล้างข้อมูลทั้งหมด?','คะแนนของผู้เข้าอบรม '+window._list.length+' คน และรายการที่ถูกปฏิเสธจะถูกลบทั้งหมด กู้คืนไม่ได้',[],()=>del({all:true})));
}
</script></body></html>
*/};
const body = f => { const s = f.toString(); return s.slice(s.indexOf('/*') + 2, s.lastIndexOf('*/')); };
const HTML = body(F), ADMIN = body(A);
const KINDS = { pre: 'ก่อนเรียน', post: 'หลังเรียน', game: 'เกม' };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const clean = v => String(v == null ? '' : v).trim().slice(0, 120);
async function scoreOf(db, kind, id) {
  const r = await db.prepare('SELECT score FROM scores WHERE kind = ? AND id = ?').bind(kind, id).first();
  return r ? r.score : null;
}
async function reject(db, kind, id, name, score, reason) {
  await db.prepare('INSERT INTO rejects (at, kind, id, name, score, reason) VALUES (?, ?, ?, ?, ?, ?)').bind(new Date().toISOString(), kind, id, name, isFinite(score) ? score : null, reason).run();
}
async function api(request, env) {
  const db = env.DB;
  if (!db) return json({ ok: false, code: 'nodb', msg: 'ระบบเก็บคะแนนยังไม่พร้อม' }, 500);
  const p = new URL(request.url).searchParams;
  const id = clean(p.get('id')).replace(/\s+/g, '');
  if (p.get('action') === 'res') { const r = await db.prepare('SELECT rid, title, url, note FROM res ORDER BY rid').all(); return json({ ok: true, items: r.results }); } if (p.get('action') === 'status') {
    if (!id) return json({ ok: false, code: 'bad', msg: 'ไม่พบชื่อ' });
    const rows = await db.prepare('SELECT kind, score FROM scores WHERE id = ?').bind(id).all();
    const out = { ok: true, code: 'status', pre: null, post: null, game: null };
    rows.results.forEach(r => { out[r.kind] = r.score; });
    return json(out);
  }
  if (p.get('action') === 'subs') {
    if (!id) return json({ ok: false, msg: 'ไม่พบชื่อ' });
    const rows = (await db.prepare('SELECT kind, data, at FROM subs WHERE id = ?').bind(id).all()).results;
    const out = { ok: true, plan: null, media: null };
    rows.forEach(r => { out[r.kind] = { ...JSON.parse(r.data), at: r.at }; });
    return json(out);
  }
  if (p.get('action') === 'cert') {
    if (!id) return json({ ok: false, msg: 'ไม่พบชื่อ' });
    const rows = (await db.prepare('SELECT kind, name, score FROM scores WHERE id = ?').bind(id).all()).results;
    if (!['pre', 'post', 'game'].every(k => rows.some(r => r.kind === k))) return json({ ok: false, msg: 'ต้องทำครบทั้ง 3 รายการก่อน' });
    const sk = (await db.prepare('SELECT kind FROM subs WHERE id = ?').bind(id).all()).results.map(r => r.kind);
    if (!sk.includes('plan') || !sk.includes('media')) return json({ ok: false, msg: 'ต้องส่งแผนการสอนและสื่อการสอนก่อนจึงจะรับเกียรติบัตรได้' });
    const pr = rows.find(r => r.kind === 'post'); if (!pr || pr.score < 7) return json({ ok: false, msg: 'คะแนนหลังเรียนต้องได้ 7 ข้อขึ้นไปจึงจะรับเกียรติบัตรได้' }); const name = (rows.find(r => r.kind === 'pre') || rows[0]).name;
    await db.prepare('INSERT OR IGNORE INTO certs (id, name, no, at) SELECT ?, ?, COALESCE(MAX(no), 1185) + 1, ? FROM certs').bind(id, name, new Date().toISOString()).run();
    const c = await db.prepare('SELECT name, no FROM certs WHERE id = ?').bind(id).first();
    return json({ ok: true, name: c.name, no: c.no });
  }
  const kind = clean(p.get('kind'));
  if (!KINDS[kind]) return json({ ok: false, code: 'bad', msg: 'ข้อมูลไม่ถูกต้อง' });
  const name = clean(p.get('name'));
  const score = Number(p.get('score'));
  const max = Number(p.get('max'));
  if (!id || !name || !p.has('score') || !isFinite(score)) return json({ ok: false, code: 'bad', msg: 'ข้อมูลไม่ครบ' });
  const lim = kind === 'game' ? 2400 : 10;
  if (score < 0 || score > lim) { await reject(db, kind, id, name, score, 'คะแนนผิดปกติ'); return json({ ok: false, code: 'bad', msg: 'คะแนนไม่ถูกต้อง' }); }
  const prev = await scoreOf(db, kind, id); if (prev !== null && kind === 'post' && prev < 7) { await db.prepare('UPDATE scores SET score = ?, max = ?, detail = ?, at = ? WHERE kind = ? AND id = ?').bind(score, isFinite(max) ? max : null, clean(p.get('detail')), new Date().toISOString(), kind, id).run(); return json({ ok: true, code: 'saved', msg: 'บันทึกคะแนนหลังเรียนครั้งใหม่เรียบร้อย' }); } if (prev !== null) { await reject(db, kind, id, name, score, 'ส่งซ้ำ'); return json({ ok: false, code: 'dup', msg: 'ส่ง' + KINDS[kind] + 'แล้ว ระบบเก็บเฉพาะครั้งแรก' }); }
  if (kind === 'post' && (await scoreOf(db, 'pre', id)) === null) { await reject(db, kind, id, name, score, 'ยังไม่มีคะแนนก่อนเรียน'); return json({ ok: false, code: 'nopre', msg: 'ยังไม่มีคะแนนก่อนเรียน ส่งก่อนเรียนก่อน' }); }
  const res = await db.prepare('INSERT OR IGNORE INTO scores (kind, id, name, score, max, detail, at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(kind, id, name, score, isFinite(max) ? max : null, clean(p.get('detail')), new Date().toISOString()).run();
  if (!res.meta.changes) return json({ ok: false, code: 'dup', msg: 'ส่ง' + KINDS[kind] + 'แล้ว' });
  return json({ ok: true, code: 'saved', msg: 'บันทึกคะแนนเรียบร้อย' });
}
async function admin(request, env) {
  if (!env.ADMIN_KEY) return json({ ok: false, msg: 'ยังไม่ได้ตั้งรหัสผ่านผู้ดูแล (ADMIN_KEY) ใน Cloudflare' });
  const k = request.headers.get('x-admin-key') || '';
  if (k !== env.ADMIN_KEY) return json({ ok: false, msg: 'รหัสผ่านไม่ถูกต้อง' }, 403);
  const rows = await env.DB.prepare('SELECT kind, id, name, score, max, detail, at FROM scores ORDER BY at').all();
  const rej = await env.DB.prepare('SELECT at, kind, id, name, score, reason FROM rejects ORDER BY at DESC LIMIT 200').all();
  const subs = await env.DB.prepare('SELECT id, kind, name, data, at FROM subs ORDER BY at').all();
  const res = await env.DB.prepare('SELECT rid, title, url, note, at FROM res ORDER BY rid').all(); return json({ ok: true, rows: rows.results, rejects: rej.results, subs: subs.results, res: res.results, certs: (await env.DB.prepare('SELECT id, name, no, at FROM certs ORDER BY no').all()).results, teaser: { c: (await env.DB.prepare('SELECT name, at FROM tcheck ORDER BY at').all()).results, s: (await env.DB.prepare('SELECT name, school, sel, other, at FROM tsurvey ORDER BY at').all()).results } });
}
async function adminDelete(request, env) {
if (!env.ADMIN_KEY) return json({ ok: false, msg: 'ยังไม่ได้ตั้งรหัสผ่านผู้ดูแล (ADMIN_KEY) ใน Cloudflare' });
if ((request.headers.get('x-admin-key') || '') !== env.ADMIN_KEY) return json({ ok: false, msg: 'รหัสผ่านไม่ถูกต้อง' }, 403);
if (request.method !== 'POST') return json({ ok: false, msg: 'ต้องใช้ POST' }, 405);
const b = await request.json().catch(() => ({}));
if (b.rename === true) { const id = clean(b.id), name = String(b.name == null ? '' : b.name).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); if (!id || name.length < 2) return json({ ok: false, msg: 'กรอกชื่อ-นามสกุลให้ถูกต้อง' }); const r = await env.DB.prepare('UPDATE scores SET name = ? WHERE id = ?').bind(name, id).run(); await env.DB.prepare('UPDATE subs SET name = ? WHERE id = ?').bind(name, id).run(); await env.DB.prepare('UPDATE certs SET name = ? WHERE id = ?').bind(name, id).run(); return json({ ok: true, msg: 'แก้ชื่อเป็น ' + name + ' แล้ว' + (r.meta.changes ? '' : ' (ไม่พบคะแนนของคนนี้)') }); } if (b.teaser === true) { await env.DB.prepare('DELETE FROM tcheck').run(); await env.DB.prepare('DELETE FROM tsurvey').run(); return json({ ok: true, msg: 'ล้างข้อมูลทีเซอร์แล้ว' }); } if (b.all === true) {
const r = await env.DB.prepare('DELETE FROM scores').run();
await env.DB.prepare('DELETE FROM rejects').run();
await env.DB.prepare('DELETE FROM certs').run();
await env.DB.prepare('DELETE FROM subs').run();
await env.DB.prepare('DELETE FROM files').run();
await env.DB.prepare('DELETE FROM fmeta').run();
return json({ ok: true, msg: 'ล้างข้อมูลทั้งหมดแล้ว (' + r.meta.changes + ' รายการ)' });
}
const id = clean(b.id);
const kinds = Array.isArray(b.kinds) ? b.kinds.filter(k => KINDS[k] || SUBK[k]) : [];
if (!id || !kinds.length) return json({ ok: false, msg: 'ไม่ได้เลือกข้อมูลที่จะลบ' });
let n = 0;
for (const k of kinds) {
if (SUBK[k]) { const o = await env.DB.prepare('SELECT data FROM subs WHERE id = ? AND kind = ?').bind(id, k).first(); if (o) { await dropFiles(env.DB, JSON.parse(o.data)); await env.DB.prepare('DELETE FROM subs WHERE id = ? AND kind = ?').bind(id, k).run(); n++; } continue; }
const r = await env.DB.prepare('DELETE FROM scores WHERE id = ? AND kind = ?').bind(id, k).run();
n += r.meta.changes;
}
if (['pre', 'post', 'game'].every(k => kinds.includes(k))) { await env.DB.prepare('DELETE FROM rejects WHERE id = ?').bind(id).run(); await env.DB.prepare('DELETE FROM certs WHERE id = ?').bind(id).run(); }
return json({ ok: true, msg: 'ลบแล้ว ' + n + ' รายการ (' + kinds.map(k => KINDS[k] || SUBK[k]).join(', ') + ')' });
}
const SUBK = { plan: 'แผนการสอน', media: 'สื่อการสอน' };
const NFORMS = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'N9', 'N10', 'N11'];
const MAXF = 20 * 1024 * 1024, CHUNK = 900000;
async function dropFiles(db, data) {
  const ids = [];
  if (data && data.fid) ids.push(data.fid);
  if (data && Array.isArray(data.items)) data.items.forEach(x => { if (x.fid) ids.push(x.fid); });
  if (data && Array.isArray(data.files)) data.files.forEach(x => { if (x.fid) ids.push(x.fid); });
  for (const f of ids) { await db.prepare('DELETE FROM files WHERE fid = ?').bind(f).run(); await db.prepare('DELETE FROM fmeta WHERE fid = ?').bind(f).run(); }
}
async function uploadFile(request, env) {
  if (request.method !== 'POST') return json({ ok: false, msg: 'ต้องใช้ POST' }, 405);
  const p = new URL(request.url).searchParams;
  const id = clean(p.get('id')).replace(/\s+/g, ''), fname = clean(p.get('fname')) || 'file';
  if (!id) return json({ ok: false, msg: 'ไม่พบชื่อ' });
  if (!/\.(pdf|docx?|zip)$/i.test(fname)) return json({ ok: false, msg: 'รับเฉพาะไฟล์ PDF, Word หรือ ZIP' });
  if (Number(request.headers.get('content-length') || 0) > MAXF) return json({ ok: false, msg: 'ไฟล์ใหญ่เกิน 20 MB' });
  const b = new Uint8Array(await request.arrayBuffer());
  if (!b.length) return json({ ok: false, msg: 'ไฟล์ว่าง' });
  if (b.length > MAXF) return json({ ok: false, msg: 'ไฟล์ใหญ่เกิน 20 MB' });
  const fid = crypto.randomUUID();
  for (let i = 0, part = 0; i < b.length; i += CHUNK, part++) await env.DB.prepare('INSERT INTO files (fid, part, data) VALUES (?, ?, ?)').bind(fid, part, b.slice(i, i + CHUNK).buffer).run();
  await env.DB.prepare('INSERT INTO fmeta (fid, id, fname, size, at) VALUES (?, ?, ?, ?, ?)').bind(fid, id, fname, b.length, new Date().toISOString()).run();
  return json({ ok: true, fid });
}
async function submitWork(request, env) {
  const db = env.DB;
  if (request.method !== 'POST') return json({ ok: false, msg: 'ต้องใช้ POST' }, 405);
  const b = await request.json().catch(() => null);
  if (!b) return json({ ok: false, msg: 'ข้อมูลไม่ถูกต้อง' });
  const kind = clean(b.kind), name = clean(b.name).replace(/\s+/g, ' '), id = clean(b.id).replace(/\s+/g, '');
  if (!SUBK[kind] || !id || !name) return json({ ok: false, msg: 'ข้อมูลไม่ครบ' });
  const meta = async fid => fid ? await db.prepare('SELECT fid, fname, size FROM fmeta WHERE fid = ? AND id = ?').bind(String(fid), id).first() : null;
  let data;
  if (kind === 'plan') {
    const unit = clean(b.unit), subject = clean(b.subject), ns = Array.isArray(b.n) ? b.n.map(String) : [];
    if (!unit || !subject) return json({ ok: false, msg: 'กรอกรายวิชาและชื่อหน่วยการเรียนรู้' });
    if (b.mode === 'link') { if (NFORMS.some(n => !ns.includes(n))) return json({ ok: false, msg: 'ต้องยืนยันว่ามีแบบฟอร์มครบ N1–N11' }); const url = String(b.url || '').trim().slice(0, 1000); if (!/^https?:\/\/\S+$/i.test(url)) return json({ ok: false, msg: 'ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://' }); data = { subject, unit, mode: 'link', url }; } else if (b.mode === 'sep') {
      const fl = Array.isArray(b.files) ? b.files : [], out = [];
      for (const n of NFORMS) {
        const x = fl.find(f => f && f.n === n), m = await meta(x && x.fid);
        if (!m) return json({ ok: false, msg: 'ไม่พบไฟล์ ' + n + ' อัปโหลดใหม่อีกครั้ง' });
        out.push({ n, fid: m.fid, fname: m.fname, size: m.size });
      }
      data = { subject, unit, mode: 'sep', files: out };
    } else {
      if (NFORMS.some(n => !ns.includes(n))) return json({ ok: false, msg: 'ต้องยืนยันว่ามีแบบฟอร์มครบ N1–N11' });
      const m = await meta(b.fid);
      if (!m) return json({ ok: false, msg: 'ไม่พบไฟล์แผนการสอน อัปโหลดใหม่อีกครั้ง' });
      data = { subject, unit, mode: 'one', fid: m.fid, fname: m.fname, size: m.size };
    }
  } else {
    const items = Array.isArray(b.items) ? b.items : [];
    if (items.length < 2 || items.length > 10) return json({ ok: false, msg: 'ต้องมีสื่ออย่างน้อย 2 รายการ (ไม่เกิน 10)' });
    const out = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i] || {}, title = clean(it.title);
      if (!title) return json({ ok: false, msg: 'สื่อที่ ' + (i + 1) + ': กรอกชื่อสื่อ' });
      if (it.type === 'link') {
        const url = String(it.url || '').trim().slice(0, 500);
        if (!/^https?:\/\/\S+$/i.test(url)) return json({ ok: false, msg: 'สื่อที่ ' + (i + 1) + ': ลิงก์ไม่ถูกต้อง' });
        out.push({ title, type: 'link', url });
      } else if (it.type === 'pdf') {
        const m = await meta(it.fid);
        if (!m || !/\.pdf$/i.test(m.fname)) return json({ ok: false, msg: 'สื่อที่ ' + (i + 1) + ': ไม่พบไฟล์ PDF อัปโหลดใหม่อีกครั้ง' });
        out.push({ title, type: 'pdf', fid: m.fid, fname: m.fname, size: m.size });
      } else return json({ ok: false, msg: 'สื่อที่ ' + (i + 1) + ': ชนิดสื่อไม่ถูกต้อง' });
    }
    data = { items: out };
  }
  const old = await db.prepare('SELECT data FROM subs WHERE id = ? AND kind = ?').bind(id, kind).first();
  if (old) {
    const keep = new Set([data.fid, ...(data.items || []).map(x => x.fid), ...(data.files || []).map(x => x.fid)].filter(Boolean));
    const od = JSON.parse(old.data);
    await dropFiles(db, { fid: keep.has(od.fid) ? null : od.fid, items: (od.items || []).filter(x => !keep.has(x.fid)), files: (od.files || []).filter(x => !keep.has(x.fid)) });
  }
  const at = new Date().toISOString();
  await db.prepare('INSERT OR REPLACE INTO subs (id, kind, name, data, at) VALUES (?, ?, ?, ?, ?)').bind(id, kind, name, JSON.stringify(data), at).run();
  return json({ ok: true, msg: 'ส่ง' + SUBK[kind] + 'เรียบร้อย', sub: { ...data, at } });
}
const MIME = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', zip: 'application/zip' };
function streamFile(env, fid, m, dl) {
  const n = Math.ceil(m.size / CHUNK), ext = (m.fname.match(/\.(\w+)$/) || [])[1] || '';
  let part = 0;
  const stream = new ReadableStream({ async pull(c) {
    if (part >= n) { c.close(); return; }
    const r = await env.DB.prepare('SELECT data FROM files WHERE fid = ? AND part = ?').bind(fid, part).first();
    part++;
    if (!r) { c.close(); return; }
    c.enqueue(new Uint8Array(r.data));
  } });
  const inline = !dl && ext.toLowerCase() === 'pdf';
  return new Response(stream, { headers: { 'content-type': MIME[ext.toLowerCase()] || 'application/octet-stream', 'content-length': String(m.size), 'content-disposition': (inline ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(m.fname), 'x-content-type-options': 'nosniff', 'cache-control': 'private, no-store' } });
}
async function adminRes(request, env) { if (!env.ADMIN_KEY || (request.headers.get('x-admin-key') || '') !== env.ADMIN_KEY) return json({ ok: false, msg: 'รหัสผ่านไม่ถูกต้อง' }, 403); if (request.method !== 'POST') return json({ ok: false, msg: 'ต้องใช้ POST' }, 405); const b = await request.json().catch(() => ({})); if (b.op === 'del') { await env.DB.prepare('DELETE FROM res WHERE rid = ?').bind(Number(b.rid) || 0).run(); return json({ ok: true, msg: 'ลบสื่อแล้ว' }); } const title = String(b.title || '').trim().slice(0, 200), url = String(b.url || '').trim().slice(0, 1000), note = String(b.note || '').trim().slice(0, 500); if (!title) return json({ ok: false, msg: 'กรอกชื่อสื่อ' }); if (!/^https?:\/\/\S+$/i.test(url)) return json({ ok: false, msg: 'ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://' }); await env.DB.prepare('INSERT INTO res (title, url, note, at) VALUES (?, ?, ?, ?)').bind(title, url, note, new Date().toISOString()).run(); return json({ ok: true, msg: 'เพิ่มสื่อแล้ว' }); } async function adminFile(request, env) {
  if (!env.ADMIN_KEY || (request.headers.get('x-admin-key') || '') !== env.ADMIN_KEY) return json({ ok: false, msg: 'รหัสผ่านไม่ถูกต้อง' }, 403);
  const fid = new URL(request.url).searchParams.get('fid') || '';
  const m = await env.DB.prepare('SELECT fname, size FROM fmeta WHERE fid = ?').bind(fid).first();
  if (!m) return json({ ok: false, msg: 'ไม่พบไฟล์' }, 404);
  return streamFile(env, fid, m, false);
}
async function userFile(request, env) {
  const p = new URL(request.url).searchParams, fid = p.get('fid') || '', id = clean(p.get('id')).replace(/\s+/g, '');
  const m = await env.DB.prepare('SELECT fname, size FROM fmeta WHERE fid = ? AND id = ?').bind(fid, id).first();
  if (!m) return new Response('ไม่พบไฟล์', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return streamFile(env, fid, m, p.get('dl') === '1');
}
async function teaserPage(env) { const r = (await env.DB.prepare('SELECT data FROM assets WHERE name = ? ORDER BY part').bind('teaser').all()).results; if (!r.length) return new Response('ยังไม่มีหน้าทีเซอร์', { status: 404 }); return page(r.map(x => typeof x.data === 'string' ? x.data : new TextDecoder().decode(new Uint8Array(x.data))).join('')); } async function teaserApi(request, env) { const db = env.DB, tidy = v => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim(); if (request.method === 'POST') { const b = await request.json().catch(() => ({})); const dev = tidy(b.dev).slice(0, 40); if (!/^[a-z0-9-]{8,40}$/i.test(dev)) return json({ ok: false, msg: 'ข้อมูลไม่ถูกต้อง' }); const at = new Date().toISOString(); if (b.kind === 'checkin') { const name = tidy(b.name).replace(/\s+/g, ' ').slice(0, 40); if (!name) return json({ ok: false, msg: 'พิมพ์ชื่อเล่นก่อน' }); await db.prepare('INSERT INTO tcheck (dev, name, at) VALUES (?, ?, ?) ON CONFLICT(dev) DO UPDATE SET name = excluded.name').bind(dev, name, at).run(); return json({ ok: true }); } if (b.kind === 'survey') { const sel = [...new Set((Array.isArray(b.sel) ? b.sel : []).map(Number).filter(n => Number.isInteger(n) && n >= 0 && n < 10))]; const other = tidy(b.other).slice(0, 120), name = tidy(b.name).replace(/\s+/g, ' ').slice(0, 80), school = tidy(b.school).replace(/\s+/g, ' ').slice(0, 120); if (!name || !school) return json({ ok: false, msg: 'ใส่ชื่อ-สกุลและสถานศึกษาก่อนส่ง' }); if (!sel.length && !other) return json({ ok: false, msg: 'เลือกอย่างน้อย 1 ข้อ' }); await db.prepare('INSERT INTO tsurvey (dev, name, school, sel, other, at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(dev) DO UPDATE SET name = excluded.name, school = excluded.school, sel = excluded.sel, other = excluded.other, at = excluded.at').bind(dev, name, school, JSON.stringify(sel), other, at).run(); return json({ ok: true }); } return json({ ok: false, msg: 'ข้อมูลไม่ถูกต้อง' }); } const c = (await db.prepare('SELECT name, at FROM tcheck ORDER BY at LIMIT 500').all()).results; const s = (await db.prepare('SELECT sel, other FROM tsurvey ORDER BY at LIMIT 1000').all()).results; const counts = []; s.forEach(r => { let a = []; try { a = JSON.parse(r.sel || '[]'); } catch (e) {} a.forEach(i => { counts[i] = (counts[i] || 0) + 1; }); }); for (let i = 0; i < counts.length; i++) counts[i] = counts[i] || 0; return json({ ok: true, checkins: c, survey: { n: s.length, counts, others: s.map(r => r.other).filter(Boolean) } }); } async function teaserImport(env) { const r = await fetch('https://raw.githubusercontent.com/Khampuong/Tool-kru-ai/ai-quiz-kru/ai-quiz-kru/teaser.html', { cf: { cacheTtl: 0 } }); if (!r.ok) return json({ ok: false, msg: 'ดึงไฟล์ไม่ได้ (' + r.status + ')' }); const h = await r.text(); if (!/^<!DOCTYPE html>/i.test(h) || h.length > 900000) return json({ ok: false, msg: 'ไฟล์ไม่ถูกต้อง' }); await env.DB.prepare('DELETE FROM assets WHERE name = ?').bind('teaser').run(); await env.DB.prepare('INSERT INTO assets (name, part, data) VALUES (?, ?, ?)').bind('teaser', 0, h).run(); return json({ ok: true, msg: 'อัปเดตหน้าทีเซอร์แล้ว ' + h.length + ' ตัวอักษร' }); } async function certBg(env) {
  const rows = (await env.DB.prepare('SELECT data FROM assets WHERE name = ? ORDER BY part').bind('certbg').all()).results;
  if (!rows.length) return new Response('ยังไม่มีภาพเกียรติบัตร', { status: 404 });
  const bufs = rows.map(r => new Uint8Array(r.data)), out = new Uint8Array(bufs.reduce((n, b) => n + b.length, 0));
  let o = 0; for (const b of bufs) { out.set(b, o); o += b.length; }
  return new Response(out, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'no-cache' } });
}
async function certImport(request, env) {
  const u = new URL(request.url).searchParams.get('u') || '';
  let src; try { src = new URL(u); } catch (e) { return json({ ok: false, msg: 'ลิงก์ไม่ถูกต้อง' }); }
  if (src.protocol !== 'https:' || src.hostname !== 'export-download.canva.com') return json({ ok: false, msg: 'รับเฉพาะลิงก์ส่งออกจาก Canva' });
  const has = await env.DB.prepare('SELECT COUNT(*) AS n FROM assets WHERE name = ?').bind('certbg').first();
  const isAdmin = env.ADMIN_KEY && request.headers.get('x-admin-key') === env.ADMIN_KEY;
  if (has.n && !isAdmin) return json({ ok: false, msg: 'มีภาพเกียรติบัตรอยู่แล้ว' }, 403);
  const r = await fetch(src.toString());
  if (!r.ok) return json({ ok: false, msg: 'ดาวน์โหลดภาพไม่ได้ (' + r.status + ')' });
  const b = new Uint8Array(await r.arrayBuffer());
  if (b[0] !== 0xFF || b[1] !== 0xD8) return json({ ok: false, msg: 'ไฟล์ไม่ใช่ JPG' });
  await env.DB.prepare('DELETE FROM assets WHERE name = ?').bind('certbg').run();
  const size = 900000;
  for (let i = 0, part = 0; i < b.length; i += size, part++) await env.DB.prepare('INSERT INTO assets (name, part, data) VALUES (?, ?, ?)').bind('certbg', part, b.slice(i, i + size).buffer).run();
  return json({ ok: true, msg: 'บันทึกภาพเกียรติบัตรแล้ว ' + b.length + ' ไบต์' });
}
const page = h => new Response(h, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    try {
      if (path === '/api') return await api(request, env);
      if (path === '/api/admin') return await admin(request, env);
if (path === '/api/admin/delete') return await adminDelete(request, env);
      if (path === '/cert-bg.jpg') return await certBg(env); if (path === '/teaser') return await teaserPage(env); if (path === '/api/t') return await teaserApi(request, env); if (path === '/api/teaser-import') return await teaserImport(env);
      if (path === '/api/certbg-import') return await certImport(request, env);
      if (path === '/api/upload') return await uploadFile(request, env);
      if (path === '/api/submit') return await submitWork(request, env);
      if (path === '/api/admin/file') return await adminFile(request, env); if (path === '/api/admin/res') return await adminRes(request, env);
      if (path === '/api/file') return await userFile(request, env);
      if (path === '/admin') return page(ADMIN);
      return page(HTML);
    } catch (e) {
      return json({ ok: false, code: 'error', msg: 'เกิดข้อผิดพลาด ลองใหม่อีกครั้ง' }, 500);
    }
  }
};
