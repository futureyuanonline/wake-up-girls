# -*- coding: utf-8 -*-
"""生成「阿富汗女性 · 持续追踪」页面
读取 data/issues.js，抽取全部与阿富汗相关的条目，生成：
  · data/topic_afghan.js（供其他页面复用）
  · afghan-women.html（静态页，服务端可读，利于搜索与 AI 引用）
每周出刊后自动重跑（已接入周更流水线）。
用法：python tools/build_topic.py
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://yuanxiuzhong.com'
OUT_HTML = os.path.join(ROOT, 'afghan-women.html')
OUT_JS = os.path.join(ROOT, 'data', 'topic_afghan.js')

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass

KEYWORDS = ['阿富汗', 'Afghan', '塔利班', 'Taliban', '喀布尔', 'Kabul', '哈扎拉', 'Hazara']


def load_issues():
    p = os.path.join(ROOT, 'data', 'issues.js')
    txt = io.open(p, encoding='utf-8').read()
    m = re.search(r'window\.ISSUES\s*=\s*(\[[\s\S]*\])\s*;', txt)
    if not m:
        sys.exit('无法解析 data/issues.js')
    return json.loads(m.group(1))


def norm(s, limit=None):
    s = re.sub(r'\s+', ' ', str(s or '')).strip()
    return s[:limit] if limit else s


def esc(s):
    return (str(s or '').replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;'))


def collect(issues):
    out = []
    for iss in issues:
        for sec in iss.get('sections') or []:
            for it in sec.get('items') or []:
                blob = ' '.join([str(it.get('t', '')), str(it.get('d', '')),
                                str(it.get('region', '')), str(it.get('why', ''))])
                if any(k in blob for k in KEYWORDS):
                    out.append({
                        'issue': iss.get('id'),
                        'period': iss.get('period'),
                        'date': iss.get('date'),
                        'cat': sec.get('cat'),
                        'region': it.get('region'),
                        'title': norm(it.get('t')),
                        'desc': norm(it.get('d')),
                        'src': it.get('src'),
                        'url': it.get('url'),
                        'itemId': it.get('id'),
                    })
    out.sort(key=lambda x: (str(x['issue']), str(x['itemId'])), reverse=True)
    return out


MECHANISMS = [
    ('聯合國秘書長報告（阿富汗局勢）',
     '季度報告，含女性權利章節；最新一份文號 A/80/658–S/2026/99',
     'https://reliefweb.int/report/afghanistan/situation-afghanistan-and-its-implications-international-peace-and-security-report-secretary-general-a80658-s202699-enarruzh',
     '無約束力，但為正式聯合國文件，可核查'),
    ('UNAMA（聯合國阿富汗援助團）',
     '人權與司法可及性調查：阿富汗女性獲得正式司法機制的機會比男性低近四倍',
     'https://unama.unmissions.org/en/news/women-afghanistan-nearly-four-times-less-likely-men-have-access-formal-justice',
     '無約束力；提供可引用的量化數據'),
    ('聯合國人權理事會 · 阿富汗人權特別報告員',
     '年度報告、國別來文，並在聯合國大會第三委員會接受互動對話',
     'https://spcommreports.ohchr.org/',
     '無約束力；「點名」機制，可推動問責討論'),
    ('《消除對婦女一切形式歧視公約》（CEDAW）委員會',
     '審議締約國履約情況、發表聲明',
     'https://www.ohchr.org/en/treaty-bodies/cedaw',
     '無強制執行；靠報告與建議施壓'),
    ('聯合國安理會',
     '決議與 UNAMA 授權',
     'https://www.un.org/securitycouncil/',
     '名義上最強，實際受常任理事國政治約束'),
]

CSS = """
:root{color-scheme:light}
*{box-sizing:border-box}
body{margin:0;background:#F7F4EE;color:#1D1715;
 font:16px/1.85 "Microsoft YaHei","Noto Serif SC",system-ui,sans-serif}
.wrap{max-width:820px;margin:0 auto;padding:44px 20px 90px}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#A12627;font-weight:700}
h1{font-size:clamp(26px,4.4vw,40px);line-height:1.3;margin:12px 0 10px;font-weight:800}
.lede{color:#4A4340;margin:0 0 22px}
h2{font-size:15px;letter-spacing:.06em;color:#A12627;margin:34px 0 10px;
 padding-bottom:6px;border-bottom:1.5px solid #E4DBCB}
.meta{font-size:13px;color:#6B5F58}
.note{background:#FBF3E6;border-left:3px solid #C9A227;padding:12px 16px;margin:18px 0;font-size:14px}
ol.tl{list-style:none;padding:0;margin:0}
ol.tl li{position:relative;padding:0 0 20px 24px;border-left:2px solid #EADFD0;margin-left:6px}
ol.tl li:last-child{border-left-color:transparent}
ol.tl li::before{content:"";position:absolute;left:-7px;top:6px;width:12px;height:12px;
 border-radius:50%;background:#A12627}
.t{font-weight:700;font-size:17px;line-height:1.5}
.t a{color:inherit;text-decoration:none}
.t a:hover{text-decoration:underline}
.d{color:#4A4340;margin:4px 0 6px;font-size:15px}
.tag{display:inline-block;font-size:12px;padding:1px 8px;border-radius:2px;
 background:#EFE7D8;color:#7A5C2E;margin-right:6px}
table{width:100%;border-collapse:collapse;font-size:13.5px;margin:10px 0}
th,td{border:1px solid #E4DBCB;padding:8px 10px;vertical-align:top;text-align:left}
th{background:#F1E9D9}
a{color:#A12627}
.foot{margin-top:40px;padding-top:16px;border-top:1px solid #E4DBCB;font-size:13px;color:#6B5F58}
.back{display:inline-block;margin-bottom:20px;font-size:14px;text-decoration:none;color:#A12627}
@media(max-width:600px){table{font-size:12.5px}th,td{padding:6px 8px}}
"""


def build(items):
    n = len(items)
    blocks = []
    for it in items:
        title = esc(it['title'])
        link = it['url'] or ''
        t_html = ('<a href="%s" rel="noopener nofollow" target="_blank">%s</a>' % (esc(link), title)
                  if link else title)
        blocks.append(
            '<li><div class="t">%s</div>'
            '<div class="meta">第 %s 期 · %s　|　%s · %s　|　來源：%s</div>'
            '<div class="d">%s</div></li>'
            % (t_html, esc(it['issue']), esc(it['period']), esc(it['cat']), esc(it['region']),
               esc(it['src'] or '—'), esc(it['desc']))
        )
    timeline = '\n'.join(blocks) if blocks else '<li><div class="d">本期暂无新增条目。</div></li>'

    rows = ''.join(
        '<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>'
        % (esc(a), esc(b), '<a href="%s" target="_blank" rel="noopener nofollow">官方連結</a>' % esc(url), esc(c))
        for a, b, url, c in MECHANISMS
    )

    html = '''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>阿富汗女性 · 持续追踪 ｜ Wake Up Girls</title>
<meta name="description" content="逐期记录阿富汗女性在教育、就业、公共空间、声音与姓名上的限制，以及联合国相关机制的最新动作。每条附原始来源，持续更新。">
<link rel="canonical" href="{site}/afghan-women.html">
<meta property="og:title" content="阿富汗女性 · 持续追踪 ｜ Wake Up Girls">
<meta property="og:description" content="逐期记录阿富汗女性的处境与联合国机制的动作，每条附原始来源。">
<meta property="og:type" content="website">
<meta property="og:url" content="{site}/afghan-women.html">
<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"CollectionPage","name":"阿富汗女性 · 持续追踪",
"url":"{site}/afghan-women.html","inLanguage":"zh-CN",
"isPartOf":{{"@type":"WebSite","name":"Wake Up Girls 全球女性议题周报","url":"{site}/"}}}}
</script>
<style>{css}</style>
</head>
<body>
<div class="wrap">
<a class="back" href="/">← 回到本周首页</a>
<div class="kicker">持续追踪 · 自第 010 期起</div>
<h1>阿富汗女性<br>从教育到姓名，逐条记录</h1>
<p class="lede">这一页不做评论，只做记录：塔利班自 2021 年重掌政权以来，针对阿富汗女性在教育、就业、公共空间、声音与姓名上的限制，以及联合国相关机制的公开动作。<strong>每一条都附原始来源</strong>，随每周周报持续更新。</p>

<div class="note"><strong>说明（请连同条目一起引用）：</strong>本页条目均为媒体或机构公开报道的二次整理，非一手调查；时间线不完整，遗漏与偏差难免。若引用，请以文末原始链接为准，并注明「据 XX 报道」。<br>本页也不能推出「全部阿富汗女性的处境相同」——不同地区、族群、阶层的执行强度差异很大。</div>

<h2>逐期记录（共 {n} 条，最新在前）</h2>
<ol class="tl">
{timeline}
</ol>

<h2>国际机制对照：谁在管、做了什么、有没有约束力</h2>
<table>
<tr><th style="width:26%">机制</th><th>最新动作 / 说明</th><th style="width:12%">来源</th><th style="width:22%">约束力</th></tr>
{rows}
</table>
<p class="meta">要点：以上全部为「报告、谴责、监测」类机制，<strong>没有一条可以强制执行</strong>。这也是阿富汗女性处境难以改善的结构性原因之一。</p>

<h2>如何持续追踪这一页</h2>
<ul>
<li>每周五出刊后，本页自动更新（依据当周周报中与阿富汗相关的条目）；</li>
<li>想追更系统的数据，可查 UNAMA 人权报告、联合国秘书长阿富汗报告、OHCHR 特别程序来文；</li>
<li>如发现条目有误或愿意补充一手信息，欢迎来信：<a href="mailto:futureyuan39@gmail.com">futureyuan39@gmail.com</a>，或在 <a href="/submit.html">投稿页</a> 留言。</li>
</ul>

<div class="foot">
<p>本页由 Wake Up Girls（<a href="{site}/">yuanxiuzhong.com</a>）维护 · 最近生成：{today} · 条目数：{n}</p>
<p>本站只做证据整理，不做政治动员；所有条目以原始来源为准。</p>
</div>
</div>
</body>
</html>
'''.format(site=SITE, css=CSS, n=n, timeline=timeline, rows=rows, today='2026-11-30')
    io.open(OUT_HTML, 'w', encoding='utf-8', newline='\n').write(html)

    data = {'generated': '2026-11-30', 'keywords': KEYWORDS, 'count': n, 'items': items}
    js = '/* 阿富汗女性 · 持续追踪（由 tools/build_topic.py 生成，勿手改） */\nwindow.TOPIC_AFGHAN = %s;\n' % json.dumps(
        data, ensure_ascii=False, indent=2)
    io.open(OUT_JS, 'w', encoding='utf-8', newline='\n').write(js)
    return n


def main():
    issues = load_issues()
    items = collect(issues)
    n = build(items)
    print('已生成 afghan-women.html ｜ 本期条目数 %d' % n)
    for it in items[:5]:
        print('  第%s期 %s' % (it['issue'], it['title'][:40]))


if __name__ == '__main__':
    main()
