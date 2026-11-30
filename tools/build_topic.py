# -*- coding: utf-8 -*-
"""生成「阿富汗女性 · 持续追踪」三语页面（简 / 繁 / EN）
产出：
  afghan-women.html        （简体）
  afghan-women-hant.html   （繁体，见 tools/html2hant.mjs）
  afghan-women-en.html     （英文标签，条目为中文原文）
  data/topic_afghan.js
用法：python tools/build_topic.py && node tools/html2hant.mjs
"""
import datetime
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://yuanxiuzhong.com'
KEYWORDS = ['阿富汗', 'Afghan', '塔利班', 'Taliban', '喀布尔', 'Kabul', '哈扎拉', 'Hazara']

CSS = """
:root{color-scheme:light}*{box-sizing:border-box}
body{margin:0;background:#F7F4EE;color:#1D1715;font:16px/1.85 "Microsoft YaHei","Noto Serif SC",system-ui,sans-serif}
.wrap{max-width:820px;margin:0 auto;padding:40px 20px 90px}
.topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.lang a{font-size:13px;margin-left:10px;text-decoration:none;color:#6B5F58}
.lang a.on{color:#A12627;font-weight:700}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#A12627;font-weight:700}
h1{font-size:clamp(26px,4.4vw,40px);line-height:1.3;margin:12px 0 10px;font-weight:800}
.lede{color:#4A4340;margin:0 0 20px}
h2{font-size:15px;letter-spacing:.06em;color:#A12627;margin:32px 0 10px;padding-bottom:6px;border-bottom:1.5px solid #E4DBCB}
.meta{font-size:13px;color:#6B5F58}
.note{background:#FBF3E6;border-left:3px solid #C9A227;padding:12px 16px;margin:18px 0;font-size:14px}
ol.tl{list-style:none;padding:0;margin:0}
ol.tl li{position:relative;padding:0 0 20px 24px;border-left:2px solid #EADFD0;margin-left:6px}
ol.tl li:last-child{border-left-color:transparent}
ol.tl li::before{content:"";position:absolute;left:-7px;top:6px;width:12px;height:12px;border-radius:50%;background:#A12627}
.t{font-weight:700;font-size:17px;line-height:1.5}
.t a{color:inherit;text-decoration:none}
.t a:hover{text-decoration:underline}
.d{color:#4A4340;margin:4px 0 6px;font-size:15px}
table{width:100%;border-collapse:collapse;font-size:13.5px;margin:10px 0}
th,td{border:1px solid #E4DBCB;padding:8px 10px;vertical-align:top;text-align:left}
th{background:#F1E9D9}
a{color:#A12627}
.foot{margin-top:36px;padding-top:16px;border-top:1px solid #E4DBCB;font-size:13px;color:#6B5F58}
.back{display:inline-block;margin-bottom:6px;font-size:14px;text-decoration:none;color:#A12627}
.small{font-size:13px;color:#6B5F58}
@media(max-width:600px){table{font-size:12.5px}th,td{padding:6px 8px}}
"""

REDIRECT_JS = """
<script>
(function(){try{
  var l=localStorage.getItem('wug-lang');
  var cur=location.pathname.split('/').pop();
  if(l==='zh-Hant' && cur!=='afghan-women-hant'){location.replace('afghan-women-hant');return;}
  if(l==='en' && cur!=='afghan-women-en'){location.replace('afghan-women-en');return;}
  if(l==='zh-CN' && cur!=='afghan-women'){location.replace('afghan-women');return;}
}catch(e){}})();
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('.lang a[data-lang]') : null;
  if (!a) return;
  try { localStorage.setItem('wug-lang', a.getAttribute('data-lang')); } catch (err) {}
}, true);</script>
"""

ZH = {
    'lang': 'zh-CN', 'html_lang': 'zh-CN', 'canonical': 'afghan-women',
    'title': '阿富汗女性 · 持续追踪 ｜ Wake Up Girls',
    'desc': '逐期记录阿富汗女性在教育、就业、公共空间、声音与姓名上的限制，以及联合国相关机制的最新动作。每条附原始来源，持续更新。',
    'kicker': '持续追踪 · 自第 010 期起',
    'h1': '阿富汗女性<br>从教育到姓名，逐条记录',
    'lede': '这一页不做评论，只做记录：塔利班自 2021 年重掌政权以来，针对阿富汗女性在教育、就业、公共空间、声音与姓名上的限制，以及联合国相关机制的公开动作。<strong>每一条都附原始来源</strong>，随每周周报持续更新。',
    'note': '<strong>说明（请连同条目一起引用）：</strong>本页条目均为媒体或机构公开报道的二次整理，非一手调查；时间线不完整，遗漏与偏差难免。若引用，请以原始链接为准，并注明「据 XX 报道」。<br>本页也不能推出「全部阿富汗女性的处境相同」——不同地区、族群、阶层的执行强度差异很大。',
    'tl_title': '逐期记录（共 {n} 条，最新在前）',
    'tl_empty': '本期暂无新增条目。',
    'm_title': '国际机制对照：谁在管、做了什么、有没有约束力',
    'th': ['机制', '最新动作 / 说明', '来源', '约束力'],
    'm_note': '要点：以上全部为「报告、谴责、监测」类机制，<strong>没有一条可以强制执行</strong>。这也是阿富汗女性处境难以改善的结构性原因之一。',
    'how_title': '如何持续追踪这一页',
    'how': [
        '每周五出刊后，本页自动更新（依据当周周报中与阿富汗相关的条目）；',
        '想追更系统的数据，可查 UNAMA 人权报告、联合国秘书长阿富汗报告、OHCHR 特别程序来文；',
        '如发现条目有误或愿意补充一手信息，欢迎来信：<a href="mailto:futureyuan39@gmail.com">futureyuan39@gmail.com</a>，或在 <a href="/submit.html">投稿页</a> 留言。',
    ],
    'foot1': '本页由 Wake Up Girls（<a href="{site}/">yuanxiuzhong.com</a>）维护 · 最近生成：{today} · 条数：{n}',
    'foot2': '本站只做证据整理，不做政治动员；所有条目以原始来源为准。',
    'back': '← 回到本周首页', 'meta_issue': '第 {id} 期', 'src': '来源',
    'official': '官方链接', 'tri_note': '',
    'credit': '图：RAWA，1998 年于白沙瓦抗议塔利班 · 摄影：RAWA · CC BY 3.0（via Wikimedia Commons）。图片为该组织公开档案，用于历史背景说明。',
}

EN = {
    'lang': 'en', 'html_lang': 'en', 'canonical': 'afghan-women-en',
    'title': 'Afghan Women &middot; An Ongoing Record ｜ Wake Up Girls',
    'desc': 'A running record of restrictions on Afghan women — education, work, public space, voice and name — with UN mechanisms and original sources for every entry.',
    'kicker': 'ONGOING TRACKER · SINCE ISSUE 010',
    'h1': 'Afghan Women<br>Education, Voice, and Name',
    'lede': 'This page keeps a record rather than an argument: the restrictions imposed on Afghan women since the Taliban returned to power in 2021 — in education, work, public space, voice and name — together with the public actions of UN mechanisms. <strong>Every entry links to its original source.</strong>',
    'note': '<strong>Note (please cite together with entries):</strong> entries are second-hand compilations of public reporting, not first-hand investigation; the timeline is incomplete. When citing, refer to the original link and attribute accordingly. This page cannot support the claim that all Afghan women face identical conditions — enforcement varies greatly by region, ethnicity and class.',
    'tl_title': 'Records by issue ({n} entries, newest first)',
    'tl_empty': 'No new entries this week.',
    'm_title': 'UN mechanisms: who is responsible, what has been done, whether it binds',
    'th': ['Mechanism', 'Latest action / note', 'Source', 'Binding force'],
    'm_note': 'Key point: all of the above are reporting, condemnation and monitoring mechanisms. <strong>None of them is enforceable.</strong> This is one of the structural reasons why conditions for Afghan women have not improved.',
    'how_title': 'How to follow this page',
    'how': [
        'The page updates automatically after each Friday issue, based on entries related to Afghanistan;',
        'For systematic data, see UNAMA human rights reports, the UN Secretary-General’s reports on Afghanistan, and OHCHR special procedures communications;',
        'If you spot an error or wish to add first-hand information, write to <a href="mailto:futureyuan39@gmail.com">futureyuan39@gmail.com</a> or use the <a href="/submit.html">submission page</a>.',
    ],
    'foot1': 'Maintained by Wake Up Girls (<a href="{site}/">yuanxiuzhong.com</a>) · generated {today} · {n} entries',
    'foot2': 'This site compiles evidence only; it does not campaign politically. All entries defer to their original sources.',
    'back': '← Back to this week\'s issue', 'meta_issue': 'Issue {id}', 'src': 'Source',
    'credit': 'Photo: RAWA, 1998 protest against the Taliban in Peshawar · CC BY 3.0 (via Wikimedia Commons). Used for historical context.',
    'official': 'Official link',
    'tri_note': '',
}

CAT_EN = {
    '政策与法律': 'Policy & Law', '健康与权益': 'Health & Rights', '社会': 'Society',
    '国际': 'International', '文化': 'Culture', '职场平等': 'Workplace Equality',
    '生育权利': 'Reproductive Rights', '体育': 'Sport', '科技与公益': 'Tech & Public Good',
    '经济': 'Economy', '教育': 'Education', '环境': 'Environment', '司法': 'Justice',
}
REGION_EN = {
    '南亚': 'South Asia', '东亚': 'East Asia', '东南亚': 'Southeast Asia',
    '中东': 'Middle East', '非洲': 'Africa', '欧洲': 'Europe',
    '北美': 'North America', '拉美': 'Latin America', '大洋洲': 'Oceania', '全球': 'Global',
}

MECHANISMS = [
    ('联合国秘书长报告（阿富汗局势）', 'UN Secretary-General’s report on Afghanistan',
     '季度报告，含女性权利章节；最新一份文号 A/80/658–S/2026/99',
     'Quarterly report including a section on women’s rights; latest issued as A/80/658–S/2026/99',
     'https://reliefweb.int/report/afghanistan/situation-afghanistan-and-its-implications-international-peace-and-security-report-secretary-general-a80658-s202699-enarruzh',
     '无约束力，但为正式联合国文件，可核查', 'Non-binding, but a formal and verifiable UN document'),
    ('UNAMA（联合国阿富汗援助团）', 'UNAMA (UN Assistance Mission in Afghanistan)',
     '人权与司法可及性调查：阿富汗女性获得正式司法机制的机会比男性低近四倍',
     'Human rights and access-to-justice findings: Afghan women are nearly four times less likely than men to access formal justice',
     'https://unama.unmissions.org/en/news/women-afghanistan-nearly-four-times-less-likely-men-have-access-formal-justice',
     '无约束力；提供可引用的量化数据', 'Non-binding; provides citable quantitative data'),
    ('联合国人权理事会 · 阿富汗人权特别报告员', 'UN Human Rights Council · Special Rapporteur on Afghanistan',
     '年度报告、国别来文，并在联合国大会第三委员会接受互动对话',
     'Annual reports, country communications, and interactive dialogue at the UNGA Third Committee',
     'https://spcommreports.ohchr.org/',
     '无约束力；「点名」机制，可推动问责讨论', 'Non-binding; naming mechanism that can push accountability debates'),
    ('《消除对妇女一切形式歧视公约》（CEDAW）委员会', 'CEDAW Committee',
     '审议缔约国履约情况、发表声明', 'Reviews state party compliance; issues statements',
     'https://www.ohchr.org/en/treaty-bodies/cedaw',
     '无强制执行；靠报告与建议施压', 'No enforcement; pressure through reports and recommendations'),
    ('联合国安理会', 'UN Security Council',
     '决议与 UNAMA 授权', 'Resolutions and the UNAMA mandate',
     'https://www.un.org/securitycouncil/',
     '名义上最强，实际受常任理事国政治约束', 'Nominally the strongest; constrained by permanent members'),
]


SHARE_BLOCK = """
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
    <div class="share-head"><strong id="shareTitle">分享这张卡片</strong>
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

  var U = cfg.ui || {};
  function setTxt(id, txt) { var el = document.getElementById(id); if (el && txt) el.textContent = txt; }
  setTxt('shareBtn', U.btn || '分享 · 生成图片');
  setTxt('shareTitle', U.title);
  setTxt('shareSave', U.save);
  setTxt('shareRegen', U.regen);
  setTxt('shareCopySlogan', U.copySlogan);
  setTxt('shareCopyLink', U.copyLink);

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
      x.fillStyle = 'rgba(18,14,12,0.52)';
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

    var qs = 200, qx = W - 84 - qs, qy = H - 350;
    x.fillStyle = 'rgba(255,255,255,0.94)';
    x.fillRect(qx - 14, qy - 14, qs + 28, qs + 28);
    if (qrImg) { x.drawImage(qrImg, qx, qy, qs, qs); }

    x.fillStyle = 'rgba(255,249,240,0.92)';
    x.font = '600 26px ' + FONT;
    x.textAlign = 'right';
    x.fillText(cfg.url, W - 84, qy - 34);
    x.textAlign = 'left';

    x.fillStyle = 'rgba(255,249,240,0.78)';
    x.font = '400 19px ' + FONT;
    var credLines = wrap(x, cfg.credit, 620);
    for (var ci = 0; ci < credLines.length; ci++) {
      x.fillText(credLines[ci], 84, H - 58 - (credLines.length - 1 - ci) * 28);
    }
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
    var reset = function () { btn.textContent = U.btn || '分享 · 生成图片'; };
    var done = function () { btn.textContent = U.copied || label; setTimeout(reset, 1600); };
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
  document.getElementById('shareCopySlogan').addEventListener('click', function () { copy(current, U.copied || '标语已复制 ✓'); });
  document.getElementById('shareCopyLink').addEventListener('click', function () { copy(cfg.link, U.copied || '链接已复制 ✓'); });
})();
</script>
"""

PAGE = """<!doctype html>
<html lang="%%HTML_LANG%%">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>%%TITLE%%</title>
<meta name="description" content="%%DESC%%">
<link rel="canonical" href="%%SITE%%/%%CANONICAL%%">
<meta property="og:title" content="%%TITLE%%">
<meta property="og:description" content="%%DESC%%">
<meta property="og:type" content="website">
<meta property="og:url" content="%%SITE%%/%%CANONICAL%%">
%%REDIRECT%%
<style>%%CSS%%</style>
<script src="data/qr_topic.js"></script>
</head>
<body>
<div class="wrap">
<div class="topbar">
  <a class="back" href="/">%%BACK%%</a>
  <div class="lang">%%LANG_LINKS%%</div>
</div>
<div class="kicker">%%KICKER%%</div>
<h1>%%H1%%</h1>
<figure class="topic-hero">
  <img src="assets/img/afghan-protest.jpg" alt="阿富汗女性抗议塔利班" loading="lazy">
  <figcaption>%%CREDIT%%</figcaption>
</figure>

<p class="lede">%%LEDE%%</p>
<div class="note">%%NOTE%%</div>
%%TRI_NOTE%%
<h2>%%TL_TITLE%%</h2>
<ol class="tl">
%%TIMELINE%%
</ol>
<h2>%%M_TITLE%%</h2>
<table>
<tr><th style="width:24%">%%TH0%%</th><th>%%TH1%%</th><th style="width:11%">%%TH2%%</th><th style="width:20%">%%TH3%%</th></tr>
%%ROWS%%
</table>
<p class="meta">%%M_NOTE%%</p>
<h2>%%HOW_TITLE%%</h2>
<ul>%%HOWS%%</ul>
<div class="foot">
<p>%%FOOT1%%</p>
<p>%%FOOT2%%</p>
</div>
%%SHARE%%
</div>
</body>
</html>
"""


def today_cn():
    try:
        return datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime('%Y-%m-%d')
    except Exception:
        return datetime.date.today().isoformat()


def load_issues():
    p = os.path.join(ROOT, 'data', 'issues.js')
    txt = io.open(p, encoding='utf-8').read()
    m = re.search(r'window\.ISSUES\s*=\s*(\[[\s\S]*\])\s*;', txt)
    if not m:
        sys.exit('无法解析 data/issues.js')
    return json.loads(m.group(1))


def esc(s):
    return (str(s or '').replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;'))



def load_en():
    p = os.path.join(ROOT, 'data', 'topic_en.js')
    if not os.path.exists(p):
        return {}
    txt = io.open(p, encoding='utf-8').read()
    m = re.search(r'window\.TOPIC_EN\s*=\s*(\{[\s\S]*\})\s*;', txt)
    if not m:
        return {}
    try:
        return json.loads(m.group(1))
    except Exception:
        return {}


def collect(issues):
    out = []
    for iss in issues:
        for sec in iss.get('sections') or []:
            for it in sec.get('items') or []:
                blob = ' '.join([str(it.get('t', '')), str(it.get('d', '')),
                                str(it.get('region', '')), str(it.get('why', ''))])
                if any(k in blob for k in KEYWORDS):
                    out.append({
                        'issue': iss.get('id'), 'period': iss.get('period'),
                        'cat': sec.get('cat'), 'region': it.get('region'),
                        'title': re.sub(r'\s+', ' ', str(it.get('t') or '')).strip(),
                        'desc': re.sub(r'\s+', ' ', str(it.get('d') or '')).strip(),
                        'src': it.get('src'), 'url': it.get('url'), 'itemId': it.get('id'),
                    })
    out.sort(key=lambda x: (str(x['issue']), str(x['itemId'])), reverse=True)
    return out


def render(L, items, n, links, en_map=None):
    en_map = en_map or {}
    if L['lang'] == 'en' and en_map:
        items = [dict(it,
                      title=(en_map.get(it['itemId']) or {}).get('t') or it['title'],
                      desc=(en_map.get(it['itemId']) or {}).get('d') or it['desc'])
                 for it in items]
    tl = []
    for it in items:
        if L['lang'] == 'en':
            cat_disp = CAT_EN.get(it['cat'], it['cat'])
            region_disp = REGION_EN.get(it['region'], it['region'])
        else:
            cat_disp, region_disp = it['cat'], it['region']
        title = esc(it['title'])
        t_html = ('<a href="%s" rel="noopener nofollow" target="_blank">%s</a>' % (esc(it['url']), title)
                  if it['url'] else title)
        tl.append('<li><div class="t">%s</div>'
                  '<div class="meta">%s · %s　|　%s · %s　|　%s：%s</div>'
                  '<div class="d">%s</div></li>'
                  % (t_html, L['meta_issue'].format(id=esc(it['issue'])), esc(it['period']),
                     esc(cat_disp), esc(region_disp), L['src'], esc(it['src'] or '—'),
                     esc(it['desc'])))
    timeline = '\n'.join(tl) if tl else '<li><div class="d">%s</div></li>' % L['tl_empty']

    en = L['lang'] == 'en'
    rows = []
    for zh_name, en_name, zh_act, en_act, url, zh_bind, en_bind in MECHANISMS:
        rows.append('<tr><td>%s</td><td>%s</td><td><a href="%s" target="_blank" rel="noopener nofollow">%s</a></td><td>%s</td></tr>'
                    % (esc(en_name if en else zh_name), esc(en_act if en else zh_act),
                       esc(url), L['official'], esc(en_bind if en else zh_bind)))

    lang_links = ''.join('<a href="%s" class="%s" data-lang="%s">%s</a>'
                         % (href, 'on' if code == L['lang'] else '', code, label)
                         for code, label, href in links)

    values = {
        'HTML_LANG': L['html_lang'], 'TITLE': esc(L['title']), 'DESC': esc(L['desc']),
        'SITE': SITE, 'CANONICAL': L['canonical'], 'REDIRECT': REDIRECT_JS,
        'CSS': CSS, 'BACK': L['back'], 'LANG_LINKS': lang_links,
        'KICKER': L['kicker'], 'H1': L['h1'], 'LEDE': L['lede'], 'NOTE': L['note'],
        'TRI_NOTE': L['tri_note'], 'TL_TITLE': L['tl_title'].format(n=n),
        'TIMELINE': timeline, 'M_TITLE': L['m_title'],
        'TH0': L['th'][0], 'TH1': L['th'][1], 'TH2': L['th'][2], 'TH3': L['th'][3],
        'ROWS': ''.join(rows), 'M_NOTE': L['m_note'], 'HOW_TITLE': L['how_title'],
        'HOWS': ''.join('<li>%s</li>' % h for h in L['how']),
        'FOOT1': L['foot1'].format(site=SITE, today=today_cn(), n=n),
        'FOOT2': L['foot2'], 'CREDIT': L['credit'], 'SHARE': SHARE_BLOCK,
    }
    out = PAGE
    for k, v in values.items():
        out = out.replace('%%' + k + '%%', str(v))
    return out


def main():
    items = collect(load_issues())
    n = len(items)
    links = [('zh-CN', '简体', 'afghan-women'),
             ('zh-Hant', '繁體', 'afghan-women-hant'),
             ('en', 'English', 'afghan-women-en')]
    en_map = load_en()
    zh = render(dict(ZH), items, n, links)
    en = render(dict(EN), items, n, links, en_map)
    with io.open(os.path.join(ROOT, 'afghan-women.html'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(zh)
    with io.open(os.path.join(ROOT, 'afghan-women-en.html'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(en)
    data = {'generated': today_cn(), 'keywords': KEYWORDS, 'count': n, 'items': items}
    with io.open(os.path.join(ROOT, 'data', 'topic_afghan.js'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write('/* 阿富汗女性 · 持续追踪（由 tools/build_topic.py 生成，勿手改） */\nwindow.TOPIC_AFGHAN = %s;\n'
                 % json.dumps(data, ensure_ascii=False, indent=2))
    print('已生成：简体 %d 字节 ｜ 英文 %d 字节 ｜ 条目 %d'
          % (len(zh.encode('utf-8')), len(en.encode('utf-8')), n))
    print('下一步：node tools/html2hant.mjs')


if __name__ == '__main__':
    main()
