/* 每周一句：按周轮换 data/quotes.js 里的女性主义著作摘录。
 * 位置：首页首屏主标语（#weeklyQuote）。以 2026-12-18（周五，周报出刊日）为第 0 周。
 * 即 12-25 出刊的这一期开始用第 1 条；之后每周五随周报换。
 * 中文译文为主、英文原文为辅；英文界面下反过来。
 * 出处（作者、原书名、出版社/年份、页码）逐条显示；完整清单见 quotes.html。
 */
(function () {
  var list = window.WEEKLY_QUOTES || [];
  var box = document.getElementById("weeklyQuote");
  if (!box || !list.length) return;

  var now = new Date();
  var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  var base = Date.UTC(2026, 11, 18); // 2026-12-18 Friday, aligned to the Friday issue
  var week = Math.floor((today - base) / 604800000);
  var idx = ((week % list.length) + list.length) % list.length;
  var q = list[idx];

  var zh = document.getElementById("wqZh");
  var en = document.getElementById("wqEn");
  var src = document.getElementById("wqSource");
  if (zh) {
    zh.textContent = "";
    /* 手工断行（data/quotes.js 的 lines）：在语义停顿处换行，避免把词拆开 */
    var zlines = (q.lines && q.lines.length) ? q.lines : ["“" + q.zh + "”"];
    zlines.forEach(function (line) {
      var s = document.createElement("span");
      s.className = "wq-line";
      s.textContent = line;
      zh.appendChild(s);
    });
  }
  if (en) en.textContent = q.en;

  function fit() {
    var isEn = document.documentElement.lang === "en";
    if (src) {
      src.textContent = isEn
        ? q.cite
        : "— " + q.author + "《" + q.title.replace(/^《|》$/g, "") + "》· " + q.cite;
    }
    /* 中文按「最长一行的字数」，英文按约 2.15 个字符 = 1 个汉字宽度估 */
    var zlines2 = (q.lines && q.lines.length) ? q.lines : [q.zh];
    var maxLine = zlines2.reduce(function (m, x) { return Math.max(m, x.length); }, 0);
    var units = isEn ? Math.round(q.en.length / 2.15) : maxLine;
    /* 7–8 字仍用「s」档：短句留白可以大，但不让一行只有六七个字时顶到最大号。 */
    box.setAttribute("data-len", units <= 6 ? "xs" : units <= 10 ? "s" : units <= 14 ? "m" : units <= 17 ? "l" : "xl");
  }

  fit();
  box.setAttribute("aria-label", q.zh + " — " + q.author + "《" + q.title.replace(/^《|》$/g, "") + "》");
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
