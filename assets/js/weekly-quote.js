/* 每周一句：按周轮换 data/quotes.js 里的女性主义著作摘录。
 * 位置：首页首屏主标语（#weeklyQuote）。以 2026-12-21（周一）为第 0 周。
 * 中文译文为主、英文原文为辅；英文界面下反过来。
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

  function fit() {
    var isEn = document.documentElement.lang === "en";
    if (src) {
      src.textContent = isEn
        ? q.cite
        : "— " + q.author + "《" + q.title.replace(/^《|》$/g, "") + "》· " + q.cite;
    }
    /* 中文按字数，英文按约 2.15 个字符 = 1 个汉字宽度估 */
    var units = isEn ? Math.round(q.en.length / 2.15) : q.zh.length;
    box.setAttribute("data-len", units <= 12 ? "xs" : units <= 18 ? "s" : units <= 24 ? "m" : units <= 33 ? "l" : "xl");
  }

  fit();
  box.setAttribute("data-quote-id", q.id);
  box.setAttribute("data-quote-week", String(week));

  /* 语言切换时（app.js 会改 <html lang>）重新设置字号档位与出处行 */
  if (window.MutationObserver) {
    new MutationObserver(fit).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });
  }
})();
