const legends = [
 {generation:1, name:"小里 哲也", club:"徳西ロー会", quote:"小里名人のこだわりの一品。", item:"愛用のウキ"},
 {generation:2, name:"故 藤井 利典", club:"大神子釣クラブ", quote:"", item:""},
 {generation:3, name:"故 鈴江 功", club:"第一磯潮会", quote:"釣りに向き合う想いを大切に。", item:"愛用品"},
 {generation:4, name:"故 中島 多々雄", club:"第一磯潮会", quote:"", item:""},
 {generation:5, name:"岩佐 修", club:"第二磯潮会", quote:"", item:""},
 {generation:6, name:"和田 純一", club:"徳島第一フィッシングクラブ", quote:"ただ釣り、えんじょい釣り。", item:"名人の言葉"},
 {generation:7, name:"松浦 勲", club:"徳西ロー会", quote:"", item:""},
 {generation:8, name:"山元 八郎", club:"徳島うろう会", quote:"努力こそ釣果を呼ぶ。", item:"愛用のウキ"}
];

const list = document.getElementById("legendList");
const count = document.getElementById("visibleCount");
const tabs = document.querySelectorAll(".generation-tab");

function render(filter="all"){
 const filtered = legends.filter(person => {
   if(filter==="all") return true;
   const start = Number(filter);
   const end = filter==="121" ? Infinity : start+29;
   return person.generation >= start && person.generation <= end;
 });
 count.textContent = filtered.length;
 list.innerHTML = filtered.length ? filtered.map(person => `
  <article class="legend-card">
    <div class="portrait"><span><b>♧</b>PHOTO<br>写真準備中</span></div>
    <div class="legend-content">
      <div>
        <span class="generation-label">${person.generation===1?"初代":person.generation+"代"} 名人</span>
        <h3 class="legend-name">${escapeHTML(person.name)}</h3>
        <p class="legend-club">元 <strong>${escapeHTML(person.club)}</strong></p>
      </div>
      <div class="legend-right">
        <p class="detail-label">MESSAGE / 名人のお言葉</p>
        <p class="quote">${person.quote ? escapeHTML(person.quote) : "お言葉は確認後に掲載します。"}</p>
        <div class="item-row"><span class="item-thumb">PHOTO</span><span class="item-name">${person.item ? escapeHTML(person.item) : "こだわりの一品（写真準備中）"}</span></div>
      </div>
    </div>
  </article>`).join("") : `<div class="empty-state">この世代の掲載情報は準備中です。</div>`;
}
function escapeHTML(value){
 return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}
tabs.forEach(tab=>tab.addEventListener("click",()=>{
 tabs.forEach(t=>t.classList.remove("active"));
 tab.classList.add("active");
 render(tab.dataset.generation);
}));
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".global-nav");
menuToggle.addEventListener("click",()=>{
 const open=nav.classList.toggle("open");
 menuToggle.setAttribute("aria-expanded",String(open));
});
render();
