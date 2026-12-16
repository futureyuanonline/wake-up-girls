# -*- coding: utf-8 -*-
"""给作品库里「没有真实封面、也没有原创海报」的条目补生成原创海报（520×780 webp）。

背景：works 数组有 189 条，但 posters 只有 160 张、covers 只有 115 张；
新增条目（索引 160 起）在作品库卡片里没有图，显示为空白。

用法：
  python tools/make_work_posters.py            # 只补缺失的
  python tools/make_work_posters.py --force    # 全部重新生成（会覆盖）

风格复用站内色板（米白墙 + 黑色块 + 强调色块 + 华文宋体标题 + 页脚标记）。
"""
import io
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORKS_JS = os.path.join(ROOT, 'data', 'works.js')
POSTERS_JS = os.path.join(ROOT, 'data', 'posters.js')
OUT_DIR = os.path.join(ROOT, 'assets', 'img', 'posters')

WALL = (244, 241, 235)
INK = (29, 23, 21)
INK_2 = (90, 79, 73)
INK_3 = (138, 122, 114)
GOLD = (225, 182, 42)
BRICK = (161, 38, 39)
TEAL = (14, 117, 135)
CORAL = (220, 135, 111)

def pick_font(paths, label):
    for _p in paths:
        if os.path.exists(_p):
            return _p
    raise SystemExit('找不到字体（%s），请安装：%s' % (label, ' / '.join(paths)))


SERIF_CN = pick_font([
    r'C:\Windows\Fonts\STSONG.TTF',
    '/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc',
    '/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',
    '/usr/share/fonts/truetype/noto/NotoSerifCJK-Regular.ttc',
], '中文衬线')
SANS_CN = pick_font([
    r'C:\Windows\Fonts\msyh.ttc',
    '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',
    '/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc',
], '中文无衬线')

W, H = 520, 780
TYPE_LABEL = {'film': ('电影', 'FILM'), 'book': ('图书', 'BOOK'), 'art': ('艺术', 'ART'), 'theme': ('女性题材', 'THEME')}
ACCENTS = [GOLD, TEAL, CORAL, BRICK]


def parse_works():
    s = io.open(WORKS_JS, encoding='utf-8').read()
    pat = re.compile(r'\{\s*c:"([^"]+)",\s*title:"([^"]+)",\s*creator:"([^"]+)",\s*year:(\d+),\s*country:"([^"]*)",\s*region:"([^"]*)"(.*?)\},', re.S)
    out = []
    for m in pat.finditer(s):
        tail = m.group(7)
        a = re.search(r'a:"([^"]*)"', tail)
        out.append({'c': m.group(1), 'title': m.group(2), 'creator': m.group(3), 'year': int(m.group(4)),
                    'country': m.group(5), 'region': m.group(6), 'a': a.group(1) if a else ''})
    return out


def font(path, size):
    return ImageFont.truetype(path, size)


def wrap(draw, text, f, max_w, max_lines=2):
    lines, cur = [], ''
    for ch in text:
        t = cur + ch
        if draw.textlength(t, font=f) > max_w and cur:
            lines.append(cur)
            cur = ch
        else:
            cur = t
    if cur:
        lines.append(cur)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while last and draw.textlength(last + '…', font=f) > max_w:
            last = last[:-1]
        lines[-1] = last + '…'
    return lines


def make(idx, w):
    accent = ACCENTS[idx % len(ACCENTS)]
    im = Image.new('RGB', (W, H), WALL)
    d = ImageDraw.Draw(im)

    # 左上黑色块 + 类型标签
    d.rectangle([0, 0, 150, 190], fill=(20, 18, 17))
    zh, en = TYPE_LABEL.get(w['c'], ('作品', 'WORK'))
    f_tag = font(SANS_CN, 13)
    d.text((26, 34), zh, font=font(SANS_CN, 16), fill=BRICK)
    d.text((26, 62), en, font=f_tag, fill=(150, 60, 55))

    # 右侧强调色块
    d.rectangle([345, 190, W, 365], fill=accent)

    # 灰色渐变条
    for x in range(0, 160):
        g = int(40 + 160 * (x / 159.0))
        d.line([(x, 385), (x, 430)], fill=(g, g, g))

    # 标题：先尝试缩小字号放进一行，放不下再折两行
    f_title = None
    for fs in (36, 34, 32, 30):
        f_try = font(SERIF_CN, fs)
        if d.textlength(w['title'], font=f_try) <= 430:
            f_title = f_try
            break
    if f_title is None:
        f_title = font(SERIF_CN, 36)
    lines = wrap(d, w['title'], f_title, 430, 2)
    y = 470
    for ln in lines:
        d.text((52, y), ln, font=f_title, fill=INK)
        y += 50

    # 金色下划线
    d.rectangle([52, y + 6, 96, y + 12], fill=accent if accent != GOLD else GOLD)

    # 创作者 · 年份 · 国家（自动缩字号）
    meta = ' · '.join([w['creator'], str(w['year']), w['country']])
    fs = 17
    while fs > 11:
        f_meta = font(SANS_CN, fs)
        if d.textlength(meta, font=f_meta) <= 430:
            break
        fs -= 1
    d.text((52, y + 34), meta, font=font(SANS_CN, fs), fill=INK_2)

    # 奖项（有则写）
    if w.get('a'):
        f_a = font(SANS_CN, 14)
        award = '★ ' + w['a']
        while d.textlength(award, font=f_a) > 430 and len(award) > 4:
            award = award[:-2] + '…'
        d.text((52, y + 62), award, font=f_a, fill=(184, 146, 26))

    # 底部：地区 + 品牌
    d.text((52, 700), '· %s ·' % w['region'], font=font(SANS_CN, 15), fill=BRICK)
    brand = 'WAKE UP GIRLS'
    f_b = font(SANS_CN, 12)
    d.text((W - 52 - d.textlength(brand, font=f_b), 730), brand, font=f_b, fill=INK_3)

    return im


def main():
    force = '--force' in sys.argv
    works = parse_works()
    print('works 条目:', len(works))

    js = io.open(POSTERS_JS, encoding='utf-8').read()
    arr = re.findall(r'"(assets/img/posters/[^"]+)"', js)
    paths = list(arr)
    # 补齐数组到 works 长度
    while len(paths) < len(works):
        paths.append('assets/img/posters/p%03d.webp' % (len(paths) + 1))

    os.makedirs(OUT_DIR, exist_ok=True)
    made = 0
    orig_count = 160   # 原始海报固定 160 张（p001-p160），不覆盖
    for idx, w in enumerate(works):
        p = os.path.join(OUT_DIR, 'p%03d.webp' % (idx + 1))
        # 原始 160 张海报（p001-p160）永远保留，不覆盖
        if idx < orig_count and os.path.exists(p):
            continue
        if os.path.exists(p) and not force:
            continue
        im = make(idx, w)
        im.save(p, 'WEBP', quality=82, method=6)
        made += 1
    print('新生成海报:', made)

    new_js = '/* 作品海报（按 WORKS 数组顺序对应，原创生成 · 浅色画廊色板） */\nwindow.POSTERS = [\n' + ',\n'.join('  "%s"' % p for p in paths) + '\n];\n'
    io.open(POSTERS_JS, 'w', encoding='utf-8', newline='\n').write(new_js)
    print('posters.js 已更新为', len(paths), '项')
    # 语法检查
    import subprocess
    r = subprocess.run(['node', '--check', POSTERS_JS], capture_output=True)
    if r.returncode != 0:
        raise SystemExit('posters.js 语法错误')
    print('OK')


if __name__ == '__main__':
    main()
