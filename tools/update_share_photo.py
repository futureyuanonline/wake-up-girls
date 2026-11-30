# -*- coding: utf-8 -*-
"""把分享卡片改成「照片背景 + 随机标语 + 二维码 + 出处」，并去掉卡片上的三条事实文字
用法：python tools/update_share_photo.py
"""
import io
import re

P = r'D:\wake-up-girls\tools\build_topic.py'
s = io.open(P, encoding='utf-8').read()

NEW_SHARE = r'''SHARE_BLOCK = """
<style>
.share-bar{position:fixed;right:18px;bottom:18px;z-index:50}
#shareBtn{border:0;border-radius:999px;background:#A12627;color:#fff;
 font:700 15px/1 "Microsoft YaHei","Noto Sans SC",sans-serif;padding:14px 22px;
 cursor:pointer;box-shadow:0 6px 20px rgba(161,38,39,.28)}
#shareBtn:hover{background:#8C1F20}
.share-modal{position:fixed;inset:0;background:rgba(20,15,12,.68);display:flex;
 align-items:center;justify-content:center;padding:16px;z-index:60}
.share-modal[hidden]{display:none}
.share-box{background:#fff;border-radius:14px;max-width:520px;width:100%;
 max-height:92vh;overflow:auto;padding:16px}
.share-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.share-head strong{font-size:15px}
#shareClose{border:0;background:transparent;font-size:24px;line-height:1;cursor:pointer;color:#6B5F58}
.share-body img{width:100%;border-radius:8px;display:block;background:#1D1715}
.share-slogan{font-size:13px;color:#6B5F58;margin:8px 0 0;line-height:1.6}
.share-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.share-actions button{flex:1 1 45%;border:1px solid #E4DBCB;background:#FBF7EF;border-radius:8px;
 padding:11px 12px;font:600 14px/1 "Microsoft YaHei",sans-serif;cursor:pointer;color:#1D1715}
.share-actions button:hover{background:#F4EDE0}
.share-actions button.primary{background:#A12627;border-color:#A12627;color:#fff}
figure.topic-hero{margin:0 0 26px}
figure.topic-hero img{width:100%;border-radius:6px;display:block}
figure.topic-hero figcaption{font-size:12px;color:#6B5F58;margin-top:7px;line-height:1.6}
</style>
<div class="share-bar"><button id="shareBtn" type="button">分享 · 生成图片</button></div>
<div class="share-modal" id="shareModal" hidden>
  <div class="share-box">
    <div class="share-head"><strong>分享这张卡片</strong>
      <button id="shareClose" type="button" aria-label="关闭">&times;</button></div>
    <div class="share-body">
      <img id="shareImg" alt="分享卡片" />
      <p class="share-slogan" id="shareSlogan"></p>
    </div>
    <div class="share-actions">
      <button class="primary" id="shareSave" type="button">保存图片</button>
      <button id="shareRegen" type="button">换一句标语</button>
      <button id="shareCopySlogan" type="button">复制标语</button>
      <button id="shareCopyLink" type="button">复制链接</button>
    </div>
  </div>
</div>
<script>
(function(){
  var D = window.SHARE_TOPIC || {};
  var p = location.pathname;
  var key = /-hant/.test(p) ? 'hant' : (/-en/.test(p) ? 'en' : 'zh');
  var cfg = D[key] || D.zh;
  if (!cfg) return;

  var modal = document.getElementById('shareModal');
  var imgEl = document.getElementById('shareImg');
  var sloganEl = document.getElementById('shareSlogan');
  var btn = document.getElementById('shareBtn');
  var FONT = '"Microsoft YaHei","Noto Sans SC","PingFang SC",sans-serif';
  var current = '';
  var qrImg = null, photo = null, photoReady = false;

  function pick() {
    current = cfg.slogans[Math.floor(Math.random() * cfg.slogans.length)];
    return current;
  }

  function wrap(ctx, text, max) {
    var lines = [], line = '';
    for (var i = 0; i < text.length; i++) {
      var t = line + text.charAt(i);
      if (ctx.measureText(t).width > max && line) { lines.push(line); line = text.charAt(i); }
      else { line = t; }
    }
    if (line) lines.push(line);
    return lines;
  }

  function loadAssets(cb) {
    var pending = 2;
    function done() { if (--pending === 0) cb(); }
    if (qrImg) { done(); } else {
      var q = new Image();
      q.onload = function () { qrImg = q; done(); };
      q.onerror = done;
      q.src = cfg.qr;
    }
    if (photo) { photoReady = true; done(); } else {
      var ph = new Image();
      ph.onload = function () { photo = ph; photoReady = true; done(); };
      ph.onerror = done;
      ph.src = cfg.photo;
    }
  }

  function drawCover(x, im, W, H) {
    var r = Math.max(W / im.width, H / im.height);
    var w = im.width * r, h = im.height * r;
    x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  }

  function buildCanvas() {
    var W = 1080, H = 1350;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');

    if (photoReady && photo) {
      drawCover(x, photo, W, H);
      x.fillStyle = 'rgba(18,14,12,0.46)';
      x.fillRect(0, 0, W, H);
      var g = x.createLinearGradient(0, H * 0.30, 0, H);
      g.addColorStop(0, 'rgba(18,14,12,0.10)');
      g.addColorStop(1, 'rgba(18,14,12,0.88)');
      x.fillStyle = g;
      x.fillRect(0, H * 0.30, W, H * 0.70);
    } else {
      x.fillStyle = '#1D1715';
      x.fillRect(0, 0, W, H);
    }

    x.fillStyle = '#C9A227';
    x.fillRect(0, 0, W, 14);

    x.fillStyle = '#F3C7C7';
    x.font = '700 30px ' + FONT;
    x.fillText(cfg.kicker, 84, 140);

    x.shadowColor = 'rgba(0,0,0,0.45)';
    x.shadowBlur = 18;
    x.fillStyle = '#FFF9F0';
    x.font = '700 68px ' + FONT;
    var lines = wrap(x, current, 900);
    var total = lines.length * 100;
    var y0 = H - 470 - total;
    for (var i = 0; i < lines.length; i++) { x.fillText(lines[i], 84, y0 + i * 100); }
    x.shadowBlur = 0;

    x.strokeStyle = 'rgba(255,255,255,0.45)';
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(84, H - 420);
    x.lineTo(84 + 180, H - 420);
    x.stroke();

    var qs = 210, qx = W - 84 - qs, qy = H - 300;
    x.fillStyle = 'rgba(255,255,255,0.94)';
    x.fillRect(qx - 14, qy - 14, qs + 28, qs + 28);
    if (qrImg) { x.drawImage(qrImg, qx, qy, qs, qs); }

    x.fillStyle = 'rgba(255,249,240,0.92)';
    x.font = '600 26px ' + FONT;
    x.textAlign = 'right';
    x.fillText(cfg.url, W - 84, qy - 34);
    x.textAlign = 'left';

    x.fillStyle = 'rgba(255,249,240,0.72)';
    x.font = '400 21px ' + FONT;
    x.fillText(cfg.credit, 84, H - 92);
    x.textAlign = 'right';
    x.fillText(cfg.scanHint, W - 84, H - 34);
    x.textAlign = 'left';

    return c;
  }

  function render() {
    pick();
    sloganEl.textContent = current;
    loadAssets(function () {
      var c = buildCanvas();
      imgEl.src = c.toDataURL('image/png');
      imgEl.dataset.done = '1';
      modal.hidden = false;
    });
  }

  function download() {
    if (!imgEl.dataset.done) return;
    var a = document.createElement('a');
    a.href = imgEl.src;
    a.download = 'wakeupgirls-' + key + '.png';
    document.body.appendChild(a); a.click(); a.remove();
  }

  function copy(text, label) {
    var reset = function () { btn.textContent = '分享 · 生成图片'; };
    var done = function () { btn.textContent = label; setTimeout(reset, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { window.prompt('手动复制：', text); });
    } else { window.prompt('手动复制：', text); }
  }

  btn.addEventListener('click', render);
  document.getElementById('shareClose').addEventListener('click', function () { modal.hidden = true; });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') modal.hidden = true; });
  document.getElementById('shareSave').addEventListener('click', download);
  document.getElementById('shareRegen').addEventListener('click', render);
  document.getElementById('shareCopySlogan').addEventListener('click', function () { copy(current, '标语已复制 ✓'); });
  document.getElementById('shareCopyLink').addEventListener('click', function () { copy(cfg.link, '链接已复制 ✓'); });
})();
</script>
"""
'''

start = s.index('SHARE_BLOCK = """')
end = s.index('"""', start + 20) + 3
s = s[:start] + NEW_SHARE.strip() + s[end:]

# 页面顶部加照片（h1 之后），带出处
hero = '''<figure class="topic-hero">
  <img src="assets/img/afghan-protest.jpg" alt="阿富汗女性抗议塔利班" loading="lazy">
  <figcaption>%%CREDIT%%</figcaption>
</figure>
'''
if 'topic-hero' not in s.split('PAGE = """')[1][:4000]:
    s = s.replace('<h1>%%H1%%</h1>', '<h1>%%H1%%</h1>\n' + hero, 1)
    s = s.replace("'FOOT2': L['foot2'],", "'FOOT2': L['foot2'], 'CREDIT': L['credit'],", 1)

io.open(P, 'w', encoding='utf-8').write(s)
import ast
ast.parse(s)
print('已更新：分享卡片改用照片背景 + 页面顶部加图（含出处）；卡片去掉三条事实文字')
