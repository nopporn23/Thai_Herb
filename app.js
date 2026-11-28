const $=s=>document.querySelector(s);
const cats=["ทั้งหมด",...new Set(HERBS.flatMap(h=>[h.cat,...(h.also||[])]))];
const NOTE={"อุบัติเหตุ/แผล":"🚑 อุบัติเหตุรุนแรง (เลือดไหลไม่หยุด กระดูกหัก ศีรษะกระแทก หมดสติ หายใจลำบาก ไฟไหม้/น้ำร้อนลวกกว้างหรือลึก ถูกงูพิษกัด) โทร 1669 ทันที สมุนไพรใช้ได้เฉพาะแผลเล็กน้อยภายนอก ห้ามใช้แทนการปฐมพยาบาลและการพบแพทย์",
"ปัสสาวะ/ไต":"หมายเหตุ: ผู้ป่วยโรคไต/หัวใจ ต้องปรึกษาแพทย์ก่อนใช้สมุนไพรที่ขับปัสสาวะ",
"น้ำตาล/ความดัน":"หมายเหตุ: ห้ามหยุดหรือลดยาเบาหวาน/ความดันเองเพราะใช้สมุนไพร อาจเสี่ยงน้ำตาลหรือความดันต่ำเกินไป",
"ระบบประสาท/การนอน":"หมายเหตุ: นอนไม่หลับเรื้อรัง/วิตกกังวลรุนแรงควรพบแพทย์ ห้ามขับขี่หากง่วงซึม",
"สุขภาพเพศชาย":"หมายเหตุ: ระวังผลิตภัณฑ์ไม่ขึ้นทะเบียนที่ลักลอบผสมยา ปัญหาสมรรถภาพควรปรึกษาแพทย์","ชะลอวัย":"หมายเหตุ: ยังไม่มีหลักฐานทางวิทยาศาสตร์เพียงพอว่าสมุนไพรชนิดใดทำให้ \"ย้อนวัย\" ได้ ที่กล่าวถึงคือสารต้านอนุมูลอิสระตามธรรมชาติและการดูแลสุขภาพ/ผิวพรรณทั่วไป การนอนพอ ออกกำลังกาย กินผักผลไม้ และกันแดดสำคัญกว่า"};
let cat="ทั้งหมด",q="";
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#s1").textContent=HERBS.length;$("#s2").textContent=cats.length-1;

function render(){
  $("#cats").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("");
  const k=q.trim().toLowerCase();
  const list=HERBS.filter(h=>(cat==="ทั้งหมด"||h.cat===cat||(h.also||[]).includes(cat))&&(!k||[h.name,h.en,h.use,h.cat,h.part].join(" ").toLowerCase().includes(k)));
  $("#count").textContent=`พบ ${list.length} รายการ`+(NOTE[cat]?" — "+NOTE[cat]:"");
  $("#aid").hidden=cat!=="อุบัติเหตุ/แผล";
  $("#grid").innerHTML=list.map(h=>`<button class="card" data-id="${h.id}"><div class="e">${h.emoji}</div><h3>${esc(h.name)}</h3><small>${esc(h.en)}</small><br><span class="tag">${esc(h.cat)}</span></button>`).join("")||"<p>ไม่พบสมุนไพรที่ค้นหา</p>";
}
$("#q").oninput=e=>{q=e.target.value;render()};
$("#cats").onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;render()}};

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
grid.onclick=e=>{
  const c=e.target.closest(".card");if(!c)return;
  const h=HERBS.find(x=>x.id===c.dataset.id);
  const d=h.dosing;
  $("#dbody").innerHTML=`<h2>${h.emoji} ${esc(h.name)}</h2><small><i>${esc(h.en)}</i></small>
  <dl><dt>ส่วนที่ใช้</dt><dd>${esc(h.part)}</dd><dt>สรรพคุณตามภูมิปัญญา</dt><dd>${esc(h.use)}</dd>
  <dt>วิธีใช้เบื้องต้น</dt><dd>${esc(h.how)}</dd></dl>
  <div class="dose ${d.ver?"ok":"na"}"><div class="dh">💊 ขนาดและวิธีรับประทาน <span class="bd">${d.ver?"มีแหล่งอ้างอิง (ตรวจสอบกับฉลาก/เภสัชกร)":"ไม่มีขนาดมาตรฐานยืนยัน"}</span></div>
  <dl><dt>ขนาดที่ใช้</dt><dd>${esc(d.dose)}</dd><dt>เวลาที่กิน</dt><dd>${esc(d.when)}</dd><dt>ขนาดสูงสุด (Max dose)</dt><dd>${esc(d.maxd)}</dd><dt>ผลข้างเคียง</dt><dd>${esc(d.side)}</dd></dl></div>
  <dl><dt>⚠️ ข้อควรระวัง</dt><dd class="cau">${esc(h.caution)}</dd></dl>
  <p class="stop">🛑 ${esc(STOP)}</p>`;
  $("#dlg").showModal();
};
$("#x").onclick=()=>$("#dlg").close();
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
