# -*- coding: utf-8 -*-
"""手动添加「女性题材」作品（非女性创作者，来自编辑片单/人工发现）。

用法（在仓库根目录）：
  python tools/add_theme_work.py \
    --title "《疯了！我女友是女性主义者》" --creator "小林启一" --year 2026 \
    --country "日本" --region "东亚" --desc "Netflix 电影，2026-12-03 上线……" \
    --tags "女性主义,恋爱喜剧" --en-title "My Crazy Feminist Girlfriend" --en-creator "Keiichi Kobayashi"
然后：
  node build_i18n.mjs && node tools/build_site.mjs

注意：分类固定为 theme（女性题材）；自动收录管线只抓到「女性创作者」，男性导演/作者
的女性题材作品走这个人工入口。描述只写可核实事实，不写剧情臆测。
"""
import argparse
import io
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORKS = os.path.join(ROOT, 'data', 'works.js')
EN = os.path.join(ROOT, 'data', 'works_en.js')


def js(s):
    return '"' + str(s).replace('\\', '\\\\').replace('"', '\\"').replace('\n', ' ') + '"'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--title', required=True, help='带书名号，如 《…》')
    ap.add_argument('--creator', required=True)
    ap.add_argument('--year', type=int, required=True)
    ap.add_argument('--country', required=True)
    ap.add_argument('--region', required=True, help='东亚/东南亚/南亚/中东/非洲/欧洲/北美/拉美/大洋洲')
    ap.add_argument('--desc', required=True, help='一句事实描述（不编造）')
    ap.add_argument('--tags', default='', help='逗号分隔')
    ap.add_argument('--award', default='')
    ap.add_argument('--en-title', default='')
    ap.add_argument('--en-creator', default='')
    ap.add_argument('--write', action='store_true', help='真正写入；默认只打印将写入的内容')
    args = ap.parse_args()

    src = io.open(WORKS, encoding='utf-8').read()
    if args.title in src:
        print('已存在，跳过：', args.title)
        return
    tags = ', '.join(js(t.strip()) for t in args.tags.split(',') if t.strip())
    entry = (
        '  { c:"theme", title:%s, creator:%s, year:%d, country:%s, region:%s,\n'
        '    d:%s,\n'
        '    tags:[%s]%s },\n'
        % (js(args.title), js(args.creator), args.year, js(args.country), js(args.region),
           js(args.desc), tags, (', a:' + js(args.award)) if args.award else '')
    )
    if not args.write:
        print('将追加：\n' + entry)
        print('（dry-run，加 --write 才写入）')
        return

    idx = src.rstrip().rfind('];')
    if idx < 0:
        raise SystemExit('works.js 结构异常')
    head = src[:idx].rstrip()
    if head.endswith('}'):
        head += ',\n'
    out = head + '\n' + entry + src[idx:]
    io.open(WORKS, 'w', encoding='utf-8', newline='').write(out)
    r = subprocess.run(['node', '--check', WORKS], capture_output=True)
    if r.returncode != 0:
        io.open(WORKS, 'w', encoding='utf-8', newline='').write(src)
        raise SystemExit('写入后语法错误，已回滚：' + r.stderr.decode('utf-8', 'replace')[:300])

    if args.en_title:
        e = io.open(EN, encoding='utf-8').read()
        anchor = 'window.WORKS_EN = {\n'
        if anchor in e and args.title not in e:
            e = e.replace(anchor, anchor + '    %s: { t: %s, c: %s },\n'
                          % (js(args.title), js(args.en_title), js(args.en_creator)), 1)
            io.open(EN, 'w', encoding='utf-8', newline='').write(e)
            print('works_en.js 已加英文映射')

    print('已写入 data/works.js：', args.title)
    print('下一步：node build_i18n.mjs && node tools/build_site.mjs')


if __name__ == '__main__':
    main()
