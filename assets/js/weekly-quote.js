/* 每周一句：按周轮换 data/quotes.js 里的女性主义著作摘录。
 * 以 2026-12-21（周一）为第 0 周；不分语言，中文译文为主、英文原文为辅。
 * 出处（作者、原书名、出版社/年份、页码）逐条显示；完整清单见 quotes.html。
 */
(function () {
  var list = window.WEEKLY_QUOTES || [];
  var box = document.getElementById("weeklyQuote");
  if (!box || !list.length) return;

  var now = new Date();
  var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  var base = Date.UTC(2026, 11, 21); // 2026-12-21 Monday, local date
  var week = Math.floor((today - base) / 604800000);
  var idx = ((week % list.length) + list.length) % list.length;
  var q = list[idx];

  var zh = document.getElementById("wqZh");
  var en = document.getElementById("wqEn");
  var src = document.getElementById("wqSource");
  if (zh) zh.textContent = "“" + q.zh + "”";
  if (en) en.textContent = q.en;
  if (src) src.textContent = "— " + q.author + "《" + q.title.replace(/^《|》$/g, "") + "》· " + q.cite;

  box.setAttribute("data-quote-id", q.id);
  box.setAttribute("data-quote-week", String(week));
})();
