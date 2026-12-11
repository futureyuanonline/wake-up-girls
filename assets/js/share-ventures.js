/* ===== 全球女性创业机会 · 分享图生成（Canvas，1080×1350）=====
   用法：
     var canvas = await WUGShare.build({ items, lang, title, labels, url });
     WUGShare.download(canvas, 'filename.png');
   纯前端绘制，不依赖后端；字体走系统衬线，避免跨域字体未加载。
*/
(function () {
  var W = 1080, H = 1350;
  var C = {
    wall: '#F4F1EB', paper: '#FFFFFF', ink: '#1D1715', ink2: '#5A4F49', ink3: '#8A7A72',
    gold: '#E1B62A', goldD: '#B8921A', brick: '#A12627', line: 'rgba(29,23,21,.14)'
  };
  var SERIF = '"Songti SC","Noto Serif SC","Source Han Serif SC","SimSun",serif';
  var SANS = '"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
  var STATUS_COLOR = {
    open: { bg: '#E7F6EC', fg: '#1A7F37' }, rolling: { bg: '#EEF2F7', fg: '#334B6B' },
    upcoming: { bg: '#FFF3E0', fg: '#9A5B00' }, closed: { bg: '#F2F2F2', fg: '#777777' }
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  // 换行：英文按词断行，中文按字断行；超出行数加省略号
  function wrap(ctx, text, maxWidth, maxLines) {
    var s = String(text == null ? '' : text);
    var tokens = s.match(/[A-Za-z0-9][A-Za-z0-9'\u2019&.\-]*\s*|[\s\S]/g) || [];
    var lines = [], cur = '';
    for (var i = 0; i < tokens.length; i++) {
      var test = cur + tokens[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur.replace(/\s+$/, ''));
        cur = tokens[i];
        if (lines.length === maxLines) {
          var last = lines[maxLines - 1];
          while (last && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
          lines[maxLines - 1] = last + '…';
          return lines;
        }
      } else cur = test;
    }
    if (cur.trim()) lines.push(cur.replace(/\s+$/, ''));
    return lines.slice(0, maxLines);
  }

  function loadImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function build(opts) {
    opts = opts || {};
    var items = (opts.items || []).slice(0, 3);
    var url = opts.url || 'https://yuanxiuzhong.com/ventures';
    var lang = opts.lang || 'zh-CN';
    var labels = Object.assign({ forWhom: '适合', scan: '扫码查看全部机会', mission: '她们活成了别人没写过的样子。' }, opts.labels || {});
    var title = opts.title || (lang === 'en' ? 'This Week for Women Founders' : (lang === 'zh-Hant' ? '本週女性創業機會' : '本周女性创业机会'));
    var dateStr = opts.dateStr || new Date().toISOString().slice(0, 10);
    var brandTag = lang === 'en' ? "Global Women's Issues Weekly" : (lang === 'zh-Hant' ? '全球女性議題週報' : '全球女性议题周报');
    var eyebrow = lang === 'en' ? 'OPPORTUNITIES · WEEKLY' : 'OPPORTUNITIES · 每周五更新';

    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');

    // 背景
    ctx.fillStyle = C.wall;
    ctx.fillRect(0, 0, W, H);
    // 左上装饰线
    ctx.fillStyle = C.gold;
    ctx.fillRect(72, 196, 64, 8);

    // Logo
    ctx.textAlign = 'left';
    ctx.font = '900 44px ' + SERIF;
    ctx.fillStyle = C.ink;
    ctx.fillText('WAKE UP ', 72, 118);
    var lw = ctx.measureText('WAKE UP ').width;
    ctx.fillStyle = C.brick;
    ctx.fillText('GIRLS', 72 + lw, 118);
    ctx.font = '400 21px ' + SANS;
    ctx.fillStyle = C.ink3;
    ctx.fillText(brandTag, 74, 154);

    // eyebrow
    ctx.font = '700 20px ' + SANS;
    ctx.fillStyle = C.brick;
    ctx.fillText(eyebrow, 72, 250);

    // 标题
    ctx.font = '900 68px ' + SERIF;
    ctx.fillStyle = C.ink;
    var tLines = wrap(ctx, title, W - 144, 2);
    var ty = 332;
    tLines.forEach(function (ln, i) { ctx.fillText(ln, 72, ty + i * 82); });
    var titleBottom = ty + (tLines.length - 1) * 82;

    // 日期
    ctx.font = '400 23px ' + SANS;
    ctx.fillStyle = C.ink3;
    ctx.fillText(dateStr, 72, titleBottom + 52);

    // 机会卡片（最多 3 张，定高 172，间距 18）
    var startY = titleBottom + 96;
    var cardH = 172, gap = 18;
    var cardX = 60, cardW = W - 120, padX = 36;
    items.forEach(function (it, idx) {
      var top = startY + idx * (cardH + gap);
      ctx.fillStyle = C.paper;
      roundRect(ctx, cardX, top, cardW, cardH, 16);
      ctx.fill();
      ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke();

      // 序号
      ctx.font = '900 34px ' + SERIF;
      ctx.fillStyle = C.goldD;
      ctx.textAlign = 'left';
      ctx.fillText('0' + (idx + 1), cardX + padX, top + 64);

      // 状态徽标（右侧）
      var col = STATUS_COLOR[it.status] || STATUS_COLOR.rolling;
      var statusText = String(it.statusLabel || it.status || '');
      ctx.font = '700 20px ' + SANS;
      var tw = ctx.measureText(statusText).width + 30;
      ctx.fillStyle = col.bg;
      roundRect(ctx, cardX + cardW - padX - tw, top + 30, tw, 36, 18);
      ctx.fill();
      ctx.fillStyle = col.fg;
      ctx.fillText(statusText, cardX + cardW - padX - tw + 15, top + 54);

      // 名称（最多 2 行，30px）
      var nameX = cardX + padX + 82;
      var nameW = cardW - padX * 2 - 82 - tw - 24;
      ctx.font = '900 30px ' + SERIF;
      ctx.fillStyle = C.ink;
      var nLines = wrap(ctx, it.name || '', nameW, 2);
      nLines.forEach(function (ln, i) { ctx.fillText(ln, nameX, top + 58 + i * 38); });

      // 适合谁
      ctx.font = '400 22px ' + SANS;
      ctx.fillStyle = C.ink2;
      var fY = top + 58 + (nLines.length - 1) * 38 + 34;
      var fLines = wrap(ctx, labels.forWhom + '：' + (it.forWhom || ''), cardW - padX * 2, 2);
      fLines.forEach(function (ln, i) { ctx.fillText(ln, cardX + padX, fY + i * 30); });
    });

    // 底部：二维码 + 文案
    return loadImage(opts.qrSrc || 'assets/img/qr-ventures.png').then(function (qr) {
      var qrSize = 168;
      var qrX = W - 72 - qrSize;
      var qrY = H - 72 - qrSize;
      if (qr) {
        ctx.fillStyle = C.paper;
        roundRect(ctx, qrX - 12, qrY - 12, qrSize + 24, qrSize + 24, 12);
        ctx.fill();
        ctx.drawImage(qr, qrX, qrY, qrSize, qrSize);
      }

      ctx.textAlign = 'left';
      ctx.font = '400 21px ' + SANS;
      ctx.fillStyle = C.ink3;
      ctx.fillText(labels.scan || '扫码查看全部机会', 72, qrY + 42);
      ctx.font = '600 21px ' + SANS;
      ctx.fillStyle = C.ink2;
      ctx.fillText(url.replace(/^https?:\/\//, ''), 72, qrY + 82);

      // 使命句（底部左侧，与二维码同一水平区）
      ctx.font = '600 22px ' + SERIF;
      ctx.fillStyle = C.ink3;
      ctx.fillText(labels.mission || '', 72, qrY + 132);

      // 底部金色短线
      ctx.fillStyle = C.gold;
      ctx.fillRect(72, H - 54, 120, 8);
      return canvas;
    });
  }

  function download(canvas, filename) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (!blob) return reject(new Error('canvas 导出失败'));
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename || ('wug-ventures-' + new Date().toISOString().slice(0, 10) + '.png');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
        resolve(true);
      }, 'image/png');
    });
  }

  window.WUGShare = { build: build, download: download, WIDTH: W, HEIGHT: H };
})();
