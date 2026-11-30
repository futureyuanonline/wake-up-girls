# -*- coding: utf-8 -*-
"""把「阿富汗女性」专题做成显眼入口：
1) 顶部导航加「专题」（全站所有页面）
2) 首页首屏底部：把过期的 VOL.001 文案换成专题入口
3) 样式：.menu-hot / .vol-link，并 bump 缓存版本号
"""
import io
import os
import re

ROOT = r'D:\wake-up-girls'

NAV_ADD = '<a class="menu-hot" href="afghan-women.html">专题</a>\n          '

# ---------- 1) 所有页面的顶部导航 ----------
changed = []
for name in os.listdir(ROOT):
    if not name.endswith('.html'):
        continue
    p = os.path.join(ROOT, name)
    s = io.open(p, encoding='utf-8').read()
    if 'menu-cta' not in s or 'menu-hot' in s:
        continue
    s = s.replace('<a class="menu-cta"', NAV_ADD + '<a class="menu-cta"', 1)
    io.open(p, 'w', encoding='utf-8', newline='\n').write(s)
    changed.append(name)
print('导航已加「专题」的页面：', ', '.join(changed) if changed else '无')

# ---------- 2) 首页首屏底部入口 ----------
p = os.path.join(ROOT, 'index.html')
s = io.open(p, encoding='utf-8').read()

# 去掉之前加的普通链接（避免重复）
s = s.replace('<a href="afghan-women.html">持续追踪：阿富汗女性</a>\n          ', '')
s = s.replace('<a href="afghan-women.html">持续追踪：阿富汗女性</a>', '')

# 把过期的 VOL 文案换成专题入口
s = re.sub(
    r'<span class="vol">VOL\. 001 — 2026\.09</span>',
    '<a class="vol vol-link" href="afghan-women.html">长期追踪 · 阿富汗女性 →</a>',
    s)

# 顶部左侧 eyebrow 的静态兜底文案（JS 会覆盖，避免旧值闪现）
s = s.replace('>VOL. 001 · 2026年9月第三周<', '>全球女性议题周报 · 每周五出刊<')

io.open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('首页：底部入口已替换为高亮链接')

# ---------- 3) 样式 ----------
css_path = os.path.join(ROOT, 'assets', 'css', 'style.css')
css = io.open(css_path, encoding='utf-8').read()
block = """
/* ── 专题入口（阿富汗女性长期追踪） ── */
.menu-hot{
  color:#A12627 !important;
  font-weight:700;
  position:relative;
}
.menu-hot::after{
  content:"";
  position:absolute;left:0;right:0;bottom:-5px;height:2px;
  background:#A12627;opacity:.9;
}
.vol-link{
  text-decoration:none;
  color:#7A2E2E !important;
  font-weight:700;
  border-bottom:1.5px solid #C9A227;
  padding-bottom:1px;
  white-space:nowrap;
}
.vol-link:hover{border-bottom-color:#A12627}
"""
if 'menu-hot' not in css:
    css = css.rstrip() + '\n' + block
    io.open(css_path, 'w', encoding='utf-8', newline='\n').write(css)
    print('样式：已追加专题入口样式')
else:
    print('样式：已存在')

# ---------- 4) bump 缓存版本号 ----------
bumped = []
for name in os.listdir(ROOT):
    if not name.endswith('.html'):
        continue
    p = os.path.join(ROOT, name)
    s = io.open(p, encoding='utf-8').read()
    new = re.sub(r'assets/css/style\.css\?v=[A-Za-z0-9]+', 'assets/css/style.css?v=topic1', s)
    if new != s:
        io.open(p, 'w', encoding='utf-8', newline='\n').write(new)
        bumped.append(name)
print('缓存版本号已升级的页面数：', len(bumped))
