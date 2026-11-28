const $=s=>document.querySelector(s);
const cats=["ทั้งหมด",...new Set(HERBS.flatMap(h=>[h.cat,...(h.also||[])]))];
const CAN="มะเร็ง (ข้อมูลสำหรับผู้ป่วย)";
const CANWARN="🎗️ ยังไม่มีสมุนไพรชนิดใดพิสูจน์ได้ว่ารักษามะเร็งในคน งานวิจัยส่วนใหญ่เป็นการทดลองในห้องปฏิบัติการหรือสัตว์ ห้ามหยุด/เลื่อนการรักษาหลักเพราะสมุนไพร สมุนไพรหลายชนิดรบกวนยาเคมีบำบัด ฉายแสง ยาต้านการแข็งตัวของเลือด หรือทำให้ตับ/ไตเสียหาย ต้องแจ้งทีมแพทย์ผู้รักษาก่อนใช้ทุกชนิด ระวังโฆษณา \"รักษามะเร็งหายขาด\"";
const NOTE={[CAN]:CANWARN,
"ริดสีดวง/ทวารหนัก":"หมายเหตุ: ถ่ายเป็นเลือด/ถ่ายดำ ต้องพบแพทย์เพื่อแยกโรคร้ายแรง ไม่ควรรักษาเองต่อเนื่อง",
"เลิกบุหรี่":"🚭 สายด่วนเลิกบุหรี่ 1600 สมุนไพรเป็นเพียงตัวช่วย ควรใช้ร่วมกับโปรแกรมเลิกบุหรี่",
"กระเพาะอาหาร":"หมายเหตุ: อาเจียนเป็นเลือด ถ่ายดำ ปวดท้องรุนแรง หรืออาการเรื้อรัง ต้องพบแพทย์","ตา":"👁️ หมายเหตุ: ห้ามใส่หรือล้างตาด้วยสมุนไพร ตาแดง ปวดตา มองไม่ชัดเฉียบพลัน หรืออุบัติเหตุที่ตา ให้พบจักษุแพทย์ทันที",
"ตับ/พิษ":"🚨 ได้รับสารพิษ/ยาเกินขนาด โทร 1669 หรือศูนย์พิษวิทยา 1367 ทันที สมุนไพรไม่ใช้แทนการรักษา และสมุนไพรบางชนิดทำให้ตับอักเสบได้ ผู้มีโรคตับต้องปรึกษาแพทย์",
"หัวใจ/หลอดเลือด":"❤️ เจ็บแน่นหน้าอก ใจสั่น เหนื่อยผิดปกติ หน้ามืด หรืออ่อนแรงครึ่งซีก โทร 1669 ทันที ห้ามหยุดยาโรคหัวใจ/ความดันเองเพราะใช้สมุนไพร",
"สตรี/แม่ให้นม":"หมายเหตุ: หญิงตั้งครรภ์/ให้นมบุตรควรปรึกษาแพทย์ก่อนใช้สมุนไพรทุกชนิด เลือดออกผิดปกติหรือปวดท้องน้อยรุนแรงต้องพบแพทย์",
"ไข้/ภูมิคุ้มกัน":"หมายเหตุ: ไม่มีสมุนไพรที่รับรองว่าป้องกันหรือรักษาโรคติดเชื้อได้ ไม่ใช้แทนวัคซีนหรือยาตามแพทย์สั่ง ไข้สูงหรือไข้ไม่ลดควรพบแพทย์",
"ลำไส้/ท้องผูก":"หมายเหตุ: ยาระบายใช้ระยะสั้นเท่านั้น ท้องผูกเรื้อรัง ปวดท้องรุนแรง หรือถ่ายเป็นเลือดต้องพบแพทย์",
"หู คอ จมูก":"หมายเหตุ: ห้ามหยอดน้ำมันสมุนไพรเข้าหู/จมูก ปวดหู มีหนอง คอบวมกลืนลำบาก ต้องพบแพทย์","อุบัติเหตุ/แผล":"🚑 อุบัติเหตุรุนแรง (เลือดไหลไม่หยุด กระดูกหัก ศีรษะกระแทก หมดสติ หายใจลำบาก ไฟไหม้/น้ำร้อนลวกกว้างหรือลึก ถูกงูพิษกัด) โทร 1669 ทันที สมุนไพรใช้ได้เฉพาะแผลเล็กน้อยภายนอก ห้ามใช้แทนการปฐมพยาบาลและการพบแพทย์",
"ปัสสาวะ/ไต":"หมายเหตุ: ผู้ป่วยโรคไต/หัวใจ ต้องปรึกษาแพทย์ก่อนใช้สมุนไพรที่ขับปัสสาวะ",
"น้ำตาล/ความดัน":"หมายเหตุ: ห้ามหยุดหรือลดยาเบาหวาน/ความดันเองเพราะใช้สมุนไพร อาจเสี่ยงน้ำตาลหรือความดันต่ำเกินไป",
"ระบบประสาท/การนอน":"หมายเหตุ: นอนไม่หลับเรื้อรัง/วิตกกังวลรุนแรงควรพบแพทย์ ห้ามขับขี่หากง่วงซึม",
"สุขภาพเพศชาย":"หมายเหตุ: ระวังผลิตภัณฑ์ไม่ขึ้นทะเบียนที่ลักลอบผสมยา ปัญหาสมรรถภาพควรปรึกษาแพทย์","ชะลอวัย":"หมายเหตุ: ยังไม่มีหลักฐานทางวิทยาศาสตร์เพียงพอว่าสมุนไพรชนิดใดทำให้ \"ย้อนวัย\" ได้ ที่กล่าวถึงคือสารต้านอนุมูลอิสระตามธรรมชาติและการดูแลสุขภาพ/ผิวพรรณทั่วไป การนอนพอ ออกกำลังกาย กินผักผลไม้ และกันแดดสำคัญกว่า"};
const BASETITLE=document.title;
let catsOpen=false;let cat="ทั้งหมด",q=new URLSearchParams(location.search).get("q")||"";
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#s1").textContent=HERBS.length;$("#s2").textContent=cats.length-1;

function render(){
  $("#cats").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("")+`<button class="more" id="more">${catsOpen?"ย่อ ▲":"ดูทั้งหมด ▼"}</button>`;
  $("#cats").classList.toggle("collapsed",!catsOpen);
  const k=q.trim().toLowerCase();
  const list=HERBS.filter(h=>(cat==="ทั้งหมด"||h.cat===cat||(h.also||[]).includes(cat))&&(!k||[h.name,h.en,h.use,h.cat,h.part,(h.also||[]).join(" ")].join(" ").toLowerCase().includes(k)));
  $("#count").textContent=`พบ ${list.length} รายการ`+(NOTE[cat]?" — "+NOTE[cat]:"");
  $("#aid").hidden=cat!=="อุบัติเหตุ/แผล";
  $("#grid").innerHTML=list.map(h=>`<button class="card" data-id="${h.id}"><div class="e">${h.emoji}</div><h3>${esc(h.name)}</h3><small>${esc(h.en)}</small><br><span class="tag">${esc(h.cat)}</span></button>`).join("")||"<p>ไม่พบสมุนไพรที่ค้นหา</p>";
}
$("#q").oninput=e=>{q=e.target.value;render()};
$("#cats").onclick=e=>{if(e.target.id==="more"){catsOpen=!catsOpen;render();return}if(e.target.dataset.c){cat=e.target.dataset.c;render()}};

// 3D tilt บนการ์ด
const grid=$("#grid");
grid.addEventListener("pointermove",e=>{
  if(reduce||e.pointerType==="touch")return;
  const c=e.target.closest(".card");if(!c)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.transform=`rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*14}deg) translateY(-4px)`;
  c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");
});
grid.addEventListener("pointerout",e=>{const c=e.target.closest(".card");if(c)c.style.transform=""});
function openHerb(id,push=true){
  const h=HERBS.find(x=>x.id===id);if(!h)return;
  if(push)history.replaceState(null,"","#"+id);
  document.title=`${h.name} สรรพคุณ วิธีใช้ ข้อควรระวัง | สมุนไพรไทย`;
  const d=h.dosing;
  $("#dbody").innerHTML=`<h2>${h.emoji} ${esc(h.name)}</h2><small><i>${esc(h.en)}</i></small>
  <dl><dt>ส่วนที่ใช้</dt><dd>${esc(h.part)}</dd><dt>สรรพคุณตามภูมิปัญญา</dt><dd>${esc(h.use)}</dd>
  <dt>วิธีใช้เบื้องต้น</dt><dd>${esc(h.how)}</dd></dl>
  <div class="dose ${d.ver?"ok":"na"}"><div class="dh">💊 ขนาดและวิธีรับประทาน <span class="bd">${d.ver?"มีแหล่งอ้างอิง (ตรวจสอบกับฉลาก/เภสัชกร)":"ไม่มีขนาดมาตรฐานยืนยัน"}</span></div>
  <dl><dt>ขนาดที่ใช้</dt><dd>${esc(d.dose)}</dd><dt>เวลาที่กิน</dt><dd>${esc(d.when)}</dd><dt>ขนาดสูงสุด (Max dose)</dt><dd>${esc(d.maxd)}</dd><dt>ผลข้างเคียง</dt><dd>${esc(d.side)}</dd></dl></div>
  <dl><dt>⚠️ ข้อควรระวัง</dt><dd class="cau">${esc(h.caution)}</dd></dl>
  <div class="grow"><div class="dh">🌱 วิธีปลูก</div><dl><dt>การขยายพันธุ์</dt><dd>${esc(h.grow.how)}</dd><dt>แสง/ดิน/น้ำ</dt><dd>${esc(h.grow.env)}</dd><dt>การเก็บเกี่ยว</dt><dd>${esc(h.grow.harvest)}</dd></dl><small>${esc(GROWNOTE)}</small></div>
  <div class="grow buy"><div class="dh">🛒 แหล่งหา</div><p>${esc(h.buy)}</p></div>
  ${(h.cat===CAN||(h.also||[]).includes(CAN))?`<p class="stop">${esc(CANWARN)}</p>`:""}
  <p class="stop">🛑 ${esc(STOP)}</p>
  <p class="acts"><a class="btn sm" href="herbs/${h.id}.html">ดูหน้าเต็ม</a> <button class="btn sm alt" id="shr">แชร์</button></p>`;
  $("#shr").onclick=()=>{const u=new URL("herbs/"+h.id+".html",location.href).href;
    if(navigator.share)navigator.share({title:h.name+" — สมุนไพรไทย",url:u}).catch(()=>{});
    else navigator.clipboard&&navigator.clipboard.writeText(u).then(()=>{$("#shr").textContent="คัดลอกลิงก์แล้ว ✓"});};
  $("#dlg").showModal();
}
grid.onclick=e=>{const c=e.target.closest(".card");if(c)openHerb(c.dataset.id)};
$("#x").onclick=()=>$("#dlg").close();
$("#dlg").addEventListener("close",()=>{history.replaceState(null,"",location.pathname+location.search);document.title=BASETITLE});
$("#dlg").onclick=e=>{if(e.target.id==="dlg")e.target.close()};

// วงแหวน 3D หมุนได้ (ลากเพื่อหมุน)
const ring=$("#ring"),n=HERBS.length;
const R=()=>Math.round(46/Math.tan(Math.PI/n))+34;
let radius=R();
ring.innerHTML=HERBS.map((h,i)=>`<div class="tile" data-i="${i}"><i>${h.emoji}</i><span>${esc(h.name)}</span></div>`).join("");
const tiles=[...ring.children];
tiles.forEach((t,i)=>t.style.transform=`rotateY(${i*360/n}deg) translateZ(${radius}px)`);
let ang=0,vel=reduce?0:.18,drag=false,lx=0;
const stage=$(".stage");
stage.addEventListener("pointerdown",e=>{drag=true;lx=e.clientX;stage.setPointerCapture(e.pointerId)});
stage.addEventListener("pointermove",e=>{if(!drag)return;vel=(e.clientX-lx)*.25;ang+=vel;lx=e.clientX});
const end=()=>{drag=false;if(!reduce&&Math.abs(vel)<.12)vel=.18};
stage.addEventListener("pointerup",end);stage.addEventListener("pointercancel",end);
(function loop(){
  if(!drag){ang+=vel;vel+=((reduce?0:.18)-vel)*.02}
  ring.style.transform=`translateY(-50%) rotateX(-8deg) rotateY(${ang}deg)`;
  tiles.forEach((t,i)=>{t.style.opacity=(.18+.82*(Math.cos((i*360/n+ang)*Math.PI/180)+1)/2).toFixed(2)});
  requestAnimationFrame(loop);
})();
render();

$("#q").value=q;if(q)render();
if(HERBS.some(h=>h.id===location.hash.slice(1)))openHerb(location.hash.slice(1),false);
// สมุนไพรแนะนำวันนี้
{const d=new Date(),i=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%HERBS.length,h=HERBS[i];
 $("#today").innerHTML=`<span>⭐ สมุนไพรแนะนำวันนี้</span> <button data-id="${h.id}">${h.emoji} ${esc(h.name)}</button>`;
 $("#today button").onclick=e=>openHerb(e.currentTarget.dataset.id);}
// กด / เพื่อค้นหา
addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement.tagName!=="INPUT"){e.preventDefault();$("#q").focus();$("#herbs").scrollIntoView()}});
