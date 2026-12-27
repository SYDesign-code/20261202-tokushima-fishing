/* 閲覧時にだけ、お知らせページの先頭3件を埋め込む。
   HTML編集画面には静的な案内文だけを置く。 */
(function () {
  var target = document.getElementById("home-notice-preview");
  if (!target) return;
  var frame = document.createElement("iframe");
  frame.className = "home-notice-frame";
  frame.setAttribute("src", "news.html#notice-preview");
  frame.setAttribute("title", "最新のお知らせ3件");
  frame.setAttribute("width", "100%");
  frame.setAttribute("height", "80");
  frame.setAttribute("frameborder", "0");
  while (target.firstChild) {
    target.removeChild(target.firstChild);
  }
  target.appendChild(frame);
}());
