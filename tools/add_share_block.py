# -*- coding: utf-8 -*-
"""给专题页插入「分享」按钮：随机标语 + 带二维码的分享卡片
用法：python tools/add_share_block.py
"""
import io

P = r'D:\wake-up-girls\tools\build_topic.py'
s = io.open(P, encoding='utf-8').read()

if 'SHARE_BLOCK' in s:
    print('已存在 SHARE_BLOCK，跳过')
    raise SystemExit(0)

SHARE = r'''
SHARE_BLOCK = """
<style>
.share-bar{position:fixed;right:18px;bottom:18px;z-index:50}
#shareBtn{border:0;border-radius:999px;background:#A12627;color:#fff;
 font:700 15px/1 "Microsoft YaHei","Noto Sans SC",sans-serif;padding:14px 22px;
 cursor:pointer;box-shadow:0 6px 20px rgba(161,38,39,.28)}
#shareBtn:hover{background:#8C1F20}
.share-modal{position:fixed;inset:0;background:rgba(20,15,12,.62);display:flex;
 align-items:center;justify-content:center;padding:16px;z-index:60}
.share-modal[hidden]{display:none}
.share-box{background:#fff;border-radius:14px;max-width:520px;width:100%;
 max-height:92vh;overflow:auto;padding:16px}
.share-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.share-head strong{font-size:15px}
#shareClose{border:0;background:transparent;font-size:24px;line-height:1;cursor:pointer;color:#6B5F58}
.share-body img{width:100%;border-radius:8px;display:block;background:#F7F4EE}
.share-slogan{font-size:13px;color:#6B5F58;margin:8px 0 0;line-height:1.6}
.share-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.share-actions button{flex:1 1 45%;border:1px solid #E4DBCB;background:#FBF7EF;border-radius:8px;
 padding:11px 12px;font:600 14px/1 "Microsoft YaHei",sans-serif;cursor:pointer;color:#1D1715}
.share-actions button:hover{background:#F4EDE0}
.share-actions button.primary{background:#A12627;border-color:#A12627;color:#fff}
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
  var qrImg = null;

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

  function loadQR(cb) {
    if (qrImg) { cb(); return; }
    var im = new Image();
    im.onload = function () { qrImg = im; cb(); };
    im.src = cfg.qr;
  }

  function buildCanvas() {
    var W = 1080, H = 1350;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');

    x.fillStyle = '#F7F4EE'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#A12627'; x.fillRect(0, 0, W, 16);

    x.fillStyle = '#A12627';
    x.font = '700 30px ' + FONT;
    x.fillText('WAKE UP GIRLS · ' + (key === 'en' ? 'ONGOING TRACKER' : '阿富汗女性 · 持续追踪'), 84, 132);

    x.fillStyle = '#1D1715';
    x.font = '600 66px ' + FONT;
    var lines = wrap(x, current, 912);
    var y = 320;
    for (var i = 0; i < lines.length; i++) { x.fillText(lines[i], 84, y + i * 100); }

    y = 320 + lines.length * 100 + 40;
    x.strokeStyle = '#E4DBCB'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(84, y); x.lineTo(W - 84, y); x.stroke();

    x.fillStyle = '#4A4340'; x.font = '400 34px ' + FONT;
    for (var j = 0; j < cfg.facts.length; j++) {
      x.fillText('— ' + cfg.facts[j], 84, y + 86 + j * 56);
    }

    var qrSize = 200, qx = W - 84 - qrSize, qy = H - 96 - qrSize;
    if (qrImg) { x.drawImage(qrImg, qx, qy, qrSize, qrSize); }
    x.fillStyle = '#6B5F58'; x.font = '400 22px ' + FONT;
    x.textAlign = 'right';
    x.fillText(cfg.url, W - 84, qy - 18);
    x.fillText(key === 'en' ? 'Scan for the full record' : '扫码看完整记录', W - 84, qy + qrSize + 38);
    x.textAlign = 'left';

    x.fillStyle = '#6B5F58'; x.font = '400 22px ' + FONT;
    x.fillText(key === 'en'
      ? 'Every entry links to its original source.'
      : '每一条都附原始来源 · 持续更新', 84, H - 72);

    return c;
  }

  function render() {
    pick();
    sloganEl.textContent = current;
    loadQR(function () {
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
    var done = function () { btn.textContent = label; setTimeout(function () { btn.textContent = '分享 · 生成图片'; }, 1600); };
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

# 1) 在 CSS 定义之后插入 SHARE_BLOCK
anchor = 'PAGE = """<!doctype html>'
s = s.replace(anchor, SHARE + '\n' + anchor, 1)

# 2) PAGE 末尾加 script 引用与 SHARE 占位
s = s.replace('<style>%%CSS%%</style>',
              '<style>%%CSS%%</style>\n<script src="data/qr_topic.js"></script>', 1)
s = s.replace('</div>\n</body>\n</html>\n"""', '%%SHARE%%\n</div>\n</body>\n</html>\n"""', 1)

# 3) values 里加 SHARE
s = s.replace("'FOOT2': L['foot2'],", "'FOOT2': L['foot2'], 'SHARE': SHARE_BLOCK,", 1)

io.open(P, 'w', encoding='utf-8').write(s)
import ast
ast.parse(s)
print('已插入分享模块（SHARE_BLOCK）')
