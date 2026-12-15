const clubs = [
  {number:"4", name:"徳島城東会", link:""},
  {number:"5", name:"徳島うろう会", link:""},
  {number:"7", name:"阿南黒潮会", link:""},
  {number:"1", name:"生比奈釣クラブ", link:""},
  {number:"15", name:"糸びす会", link:""},
  {number:"22", name:"魁会", link:""},
  {number:"25", name:"暁潮会", link:""},
  {number:"31", name:"紅竿会", link:""},
  {number:"37", name:"鱗友会", link:""},
  {number:"39", name:"王子製紙釣部", link:""},
  {number:"40", name:"県庁漁友会", link:""},
  {number:"46", name:"徳島新聞愛釣会", link:""},
  {number:"99", name:"海正クラブ", link:""},
  {number:"105", name:"とくぎん釣クラブ", link:""},
  {number:"129", name:"浦島釣クラブ", link:""},
  {number:"158", name:"福井友磯会", link:""},
  {number:"164", name:"カミツリ釣親睦会", link:""},
  {number:"193", name:"えべっさん", link:""},
  {number:"195", name:"四電工いなずま会", link:""},
  {number:"201", name:"NANAC", link:""}
];

const grid = document.getElementById("clubGrid");
const search = document.getElementById("clubSearch");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");
const clear = document.getElementById("clearSearch");
let activeFilter = "all";

function renderClubs(){
  const keyword = search.value.trim().toLocaleLowerCase();
  const filtered = clubs.filter(club => {
    const matchesText = `${club.number} ${club.name}`.toLocaleLowerCase().includes(keyword);
    const matchesFilter = activeFilter === "all" || Boolean(club.link);
    return matchesText && matchesFilter;
  });
  count.textContent = filtered.length;
  grid.innerHTML = filtered.map(club => `
    <article class="club-card">
      <div class="card-top">
        <span class="club-number">NO. ${club.number}</span>
        <span class="club-tag">徳島県釣り連盟 所属</span>
      </div>
      <h3>${escapeHTML(club.name)}</h3>
      <div class="card-bottom">
        <span>所属クラブ</span>
        ${club.link ? `<a class="club-site" href="${club.link}" target="_blank" rel="noopener noreferrer">公式サイト・ブログ ↗</a>` : `<span class="no-link">Webサイト情報なし</span>`}
      </div>
    </article>`).join("");
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}
function escapeHTML(value){
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
search.addEventListener("input", renderClubs);
clear.addEventListener("click", () => { search.value = ""; renderClubs(); search.focus(); });
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    activeFilter = button.dataset.filter;
    renderClubs();
  });
});
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".global-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
renderClubs();
