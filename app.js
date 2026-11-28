const $=s=>document.querySelector(s);
const cats=["ทั้งหมด",...new Set(HERBS.flatMap(h=>[h.cat,...(h.also||[])]))];
const NOTE={"ชะลอวัย":"หมายเหตุ: ยังไม่มีหลักฐานทางวิทยาศาสตร์เพียงพอว่าสมุนไพรชนิดใดทำให้ \"ย้อนวัย\" ได้ ที่กล่าวถึงคือสารต้านอนุมูลอิสระตามธรรมชาติและการดูแลสุขภาพ/ผิวพรรณทั่วไป การนอนพอ ออกกำลังกาย กินผักผลไม้ และกันแดดสำคัญกว่า"};
let cat="ทั้งหมด",q="";
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function render(){
  $("#cats").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("");
  const k=q.trim().toLowerCase();
  const list=HERBS.filter(h=>(cat==="ทั้งหมด"||h.cat===cat||(h.also||[]).includes(cat))&&(!k||[h.name,h.en,h.use,h.cat,h.part].join(" ").toLowerCase().includes(k)));
  $("#count").textContent=`พบ ${list.length} รายการ`+(NOTE[cat]?" — "+NOTE[cat]:"");
  $("#grid").innerHTML=list.map(h=>`<button class="card" data-id="${h.id}"><div class="e">${h.emoji}</div><h3>${esc(h.name)}</h3><small>${esc(h.en)}</small><br><span class="tag">${esc(h.cat)}</span></button>`).join("")||"<p>ไม่พบสมุนไพรที่ค้นหา</p>";
}
$("#q").oninput=e=>{q=e.target.value;render()};
$("#cats").onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;render()}};
$("#grid").onclick=e=>{
  const c=e.target.closest(".card");if(!c)return;
  const h=HERBS.find(x=>x.id===c.dataset.id);
  $("#dbody").innerHTML=`<h2>${h.emoji} ${esc(h.name)}</h2><small><i>${esc(h.en)}</i></small>
  <dl><dt>ส่วนที่ใช้</dt><dd>${esc(h.part)}</dd><dt>สรรพคุณตามภูมิปัญญา</dt><dd>${esc(h.use)}</dd>
  <dt>วิธีใช้เบื้องต้น</dt><dd>${esc(h.how)}</dd><dt>⚠️ ข้อควรระวัง</dt><dd class="cau">${esc(h.caution)}</dd></dl>`;
  $("#dlg").showModal();
};
$("#x").onclick=()=>$("#dlg").close();
$("#dlg").onclick=e=>{if(e.target.id==="dlg")e.target.close()};
render();
