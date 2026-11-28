// สร้างหน้า SEO ของสมุนไพรแต่ละชนิด + sitemap.xml + robots.txt
// ใช้: node build.js   (รันใหม่ทุกครั้งที่แก้ herbs.js)
const fs=require('fs');
const BASE=process.env.SITE_BASE||'https://nopporn23.github.io/Thai_Herb/';
const DATE=new Date().toISOString().slice(0,10);
const src=fs.readFileSync('herbs.js','utf8').replace(/const (HERBS|STOP|GROWNOTE)/g,'var $1');
const {HERBS,STOP,GROWNOTE}=new Function(src+';return {HERBS,STOP,GROWNOTE}')();
const CAN='มะเร็ง (ข้อมูลสำหรับผู้ป่วย)';
const CANWARN='🎗️ ยังไม่มีสมุนไพรชนิดใดพิสูจน์ได้ว่ารักษามะเร็งในคน งานวิจัยส่วนใหญ่เป็นการทดลองในห้องปฏิบัติการหรือสัตว์ ห้ามหยุด/เลื่อนการรักษาหลักเพราะสมุนไพร สมุนไพรหลายชนิดรบกวนยาเคมีบำบัด ฉายแสง ยาต้านการแข็งตัวของเลือด หรือทำให้ตับ/ไตเสียหาย ต้องแจ้งทีมแพทย์ผู้รักษาก่อนใช้ทุกชนิด';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fs.mkdirSync('herbs',{recursive:true});
const cats=h=>[h.cat,...(h.also||[])];
const head=(t,d,url,extra='')=>`<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title><meta name="description" content="${esc(d)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:locale" content="th_TH"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}og.png">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${BASE}favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="../style.css">${extra}</head>`;
for(const h of HERBS){
  const d=h.dosing,url=`${BASE}herbs/${h.id}.html`;
  const title=`${h.name} (${h.en}) สรรพคุณ วิธีใช้ ข้อควรระวัง ผลข้างเคียง | สมุนไพรไทย`;
  const desc=`${h.name}: ${h.use} ดูส่วนที่ใช้ วิธีใช้ ขนาด ข้อควรระวัง และผลข้างเคียง (ข้อมูลเพื่อการศึกษา)`.slice(0,200);
  const rel=HERBS.filter(x=>x.id!==h.id&&cats(x).some(c=>cats(h).includes(c))).slice(0,6);
  const ld={"@context":"https://schema.org","@type":"Article",headline:`${h.name} สรรพคุณ วิธีใช้ ข้อควรระวัง`,inLanguage:"th",about:{"@type":"Thing",name:h.name,alternateName:h.en},datePublished:DATE,dateModified:DATE,mainEntityOfPage:url,publisher:{"@type":"Organization",name:"สมุนไพรไทย"}};
  const bc={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"หน้าแรก",item:BASE},{"@type":"ListItem",position:2,name:h.name,item:url}]};
  const html=head(title,desc,url,`<script type="application/ld+json">${JSON.stringify(ld)}</script><script type="application/ld+json">${JSON.stringify(bc)}</script>`)+`
<body class="pg"><header class="nav"><div class="wrap"><a class="logo" href="../">🌿 <b>สมุนไพรไทย</b></a><nav><a href="../#herbs">สมุนไพรทั้งหมด</a></nav></div></header>
<main class="wrap art"><p class="crumb"><a href="../">หน้าแรก</a> › ${esc(h.cat)} › ${esc(h.name)}</p>
<h1>${h.emoji} ${esc(h.name)}</h1><p class="sci"><i>${esc(h.en)}</i></p>
<p>${cats(h).map(c=>`<span class="tag">${esc(c)}</span>`).join(' ')}</p>
<h2>ส่วนที่ใช้</h2><p>${esc(h.part)}</p>
<h2>สรรพคุณตามภูมิปัญญา</h2><p>${esc(h.use)}</p>
<h2>วิธีใช้เบื้องต้น</h2><p>${esc(h.how)}</p>
<h2>ขนาดและวิธีรับประทาน</h2><p class="bd">${d.ver?'มีแหล่งอ้างอิง (ตรวจสอบกับฉลาก/เภสัชกร)':'ไม่มีขนาดมาตรฐานยืนยัน'}</p>
<table class="t"><tr><th>ขนาดที่ใช้</th><td>${esc(d.dose)}</td></tr><tr><th>เวลาที่กิน</th><td>${esc(d.when)}</td></tr><tr><th>ขนาดสูงสุด</th><td>${esc(d.maxd)}</td></tr><tr><th>ผลข้างเคียง</th><td>${esc(d.side)}</td></tr></table>
<h2>⚠️ ข้อควรระวัง</h2><p class="cau">${esc(h.caution)}</p>
<h2>🌱 วิธีปลูก</h2><table class="t"><tr><th>การขยายพันธุ์</th><td>${esc(h.grow.how)}</td></tr><tr><th>แสง/ดิน/น้ำ</th><td>${esc(h.grow.env)}</td></tr><tr><th>การเก็บเกี่ยว</th><td>${esc(h.grow.harvest)}</td></tr></table><p class="sci">${esc(GROWNOTE)}</p>
<h2>🛒 แหล่งหา</h2><p>${esc(h.buy)} <a href="../#sources">ดูวิธีเลือกซื้ออย่างปลอดภัย</a></p>${(h.cat===CAN||cats(h).includes(CAN))?`<p class="stop">${esc(CANWARN)}</p>`:""}<p class="stop">🛑 ${esc(STOP)}</p>
<p class="warn">ข้อมูลเพื่อการศึกษาเบื้องต้นเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์ ปรึกษาแพทย์/เภสัชกรก่อนใช้ โดยเฉพาะผู้ตั้งครรภ์ ให้นมบุตร มีโรคประจำตัว หรือใช้ยาอยู่</p>
${rel.length?`<h2>สมุนไพรที่เกี่ยวข้อง</h2><p class="rel">${rel.map(x=>`<a href="${x.id}.html">${x.emoji} ${esc(x.name)}</a>`).join('')}</p>`:''}
<p><a class="btn" href="../#${h.id}">← กลับไปค้นหาสมุนไพรอื่น</a></p></main>
<footer><div class="wrap">© สมุนไพรไทย · เพื่อการศึกษา</div></footer></body></html>`;
  fs.writeFileSync(`herbs/${h.id}.html`,html);
}
const urls=[BASE,...HERBS.map(h=>`${BASE}herbs/${h.id}.html`)];
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${u}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
// รายการลิงก์ให้ crawler เข้าถึงหน้าทุกชนิด
let ix=fs.readFileSync('index.html','utf8');
ix=ix.replace(/<!--HL-->[\s\S]*?<!--\/HL-->/,'<!--HL-->'+HERBS.map(h=>`<a href="herbs/${h.id}.html">${h.name}</a>`).join(' · ')+'<!--/HL-->');
ix=ix.replace(/คลังความรู้สมุนไพรไทย \d+ ชนิด/,`คลังความรู้สมุนไพรไทย ${HERBS.length} ชนิด`).replace(/\| คลังความรู้สมุนไพร \d+ ชนิด/,`| คลังความรู้สมุนไพร ${HERBS.length} ชนิด`).replace(/คลังความรู้ \d+ ชนิด/,`คลังความรู้ ${HERBS.length} ชนิด`);
fs.writeFileSync('index.html',ix);
console.log('pages',HERBS.length);
