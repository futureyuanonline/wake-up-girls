# -*- coding: utf-8 -*-
"""跨期重复检查（新闻条目去重）

原理：同一个新闻事件隔几周又被别家媒体报一次，标题措辞、来源、URL 都可能不同，
但如果同时满足下面任一条，就判为重复：

1. URL 完全相同；
2. 关键数字相同（2–3 位数字，排除年份）且主题关键词有交集
   —— 例如「171年」+「性别平等」在 002 与 013 同时出现；
3. 标题归一化后相似度 ≥ 0.82。

注意：不同机构的不同数字（如 WEF 的 120 年 vs 联合国的 171 年）不会被判重，
那属于"同主题不同口径"，应当保留。

用法：
  python tools/dedupe.py --check 013          # 检查某一期与历史全部期数是否重复
  python tools/dedupe.py --scan               # 全站扫描，列出所有疑似重复
  python tools/dedupe.py --self-test          # 自检
"""
import io
import json
import os
import re
import sys
from difflib import SequenceMatcher

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ISSUES_JS = os.path.join(ROOT, 'data', 'issues.js')

YEAR_MIN, YEAR_MAX = 1900, 2099


def norm(s):
    s = str(s or '').lower()
    s = re.sub(r'[\s\u3000]+', '', s)
    s = re.sub(r'[，。：；、！？,.:;!?（）()「」『』“”"\'’·—\-–—…]', '', s)
    return s


def significant_numbers(text):
    """取出关键数字：2–3 位、非年份；1 位数太小易误判，忽略。"""
    out = set()
    for m in re.finditer(r'\d{1,4}(?:\.\d+)?', str(text or '')):
        raw = m.group(0)
        try:
            val = float(raw)
        except ValueError:
            continue
        if val != int(val):
            continue
        n = int(val)
        if YEAR_MIN <= n <= YEAR_MAX:
            continue
        if 10 <= n <= 999:
            out.add(n)
    return out


def cjk_bigrams(text):
    """中文二元组，用于主题词交集（避免依赖分词库）。"""
    grams = set()
    for seg in re.findall(r'[\u4e00-\u9fff]{2,}', str(text or '')):
        for i in range(len(seg) - 1):
            grams.add(seg[i:i + 2])
    return grams


STOP_GRAMS = {'最新', '报告', '显示', '表示', '指出', '认为', '呼吁', '全球', '女性', '妇女', '女孩',
              '性别', '平等', '权利', '今年', '今年', '去年', '目前', '当前'}


def keywords(text):
    return cjk_bigrams(text) - STOP_GRAMS


def item_text(it):
    return ' '.join([str(it.get('t', '')), str(it.get('d', '')), str(it.get('body', ''))])


def title_sim(a, b):
    return SequenceMatcher(None, norm(a), norm(b)).ratio()


def is_duplicate(new, old):
    """返回 (是否重复, 理由, 相似度)"""
    if new.get('url') and old.get('url') and new['url'] == old['url']:
        return True, 'URL 相同', 1.0

    ns, os_ = significant_numbers(new.get('t', '')), significant_numbers(old.get('t', ''))
    shared_nums = ns & os_
    nk, ok = keywords(new.get('t', '')), keywords(old.get('t', ''))
    shared_kw = nk & ok

    score = title_sim(new.get('t', ''), old.get('t', ''))
    num_sim_floor = 0.42
    if shared_nums and shared_kw and score >= num_sim_floor:
        return True, '同一数字 %s + 主题词 %s' % (
            '/'.join(str(x) for x in sorted(shared_nums)),
            ''.join(sorted(shared_kw))[:12]), score
    if score >= 0.82:
        return True, '标题高度相似（%.2f）' % score, score
    return False, '', score


def load_issues():
    txt = io.open(ISSUES_JS, encoding='utf-8').read()
    m = re.search(r'window\.ISSUES\s*=\s*(\[[\s\S]*\])\s*;', txt)
    if not m:
        raise SystemExit('无法解析 data/issues.js')
    return json.loads(m.group(1))


def flatten(issue):
    out = []
    for s in issue.get('sections') or []:
        for it in s.get('items') or []:
            out.append((s.get('cat', ''), it))
    return out


def historical_items(issues, exclude_id=None, recent=4):
    """按时间倒序取最近 N 期（排除当期）的条目"""
    ordered = sorted(issues, key=lambda x: str(x.get('id', '')), reverse=True)
    if exclude_id:
        ordered = [i for i in ordered if str(i.get('id')) != str(exclude_id)]
    picked = ordered[:recent]
    out = []
    for iss in picked:
        for cat, it in flatten(iss):
            out.append({'issue': iss.get('id'), 'period': iss.get('period'),
                        'cat': cat, 'item': it})
    return out


def find_duplicates(new_issue, history):
    """new_issue 里与 history 重复的条目，返回 [{cat, title, matched_issue, matched_title, reason, score}]"""
    found = []
    for cat, it in flatten(new_issue):
        for h in history:
            dup, reason, score = is_duplicate(it, h['item'])
            if dup:
                found.append({'cat': cat, 'title': it.get('t', ''),
                              'matched_issue': h['issue'], 'matched_title': h['item'].get('t', ''),
                              'reason': reason, 'score': round(score, 2)})
                break
    # 同期内部重复
    flat = flatten(new_issue)
    for i in range(len(flat)):
        for j in range(i + 1, len(flat)):
            dup, reason, score = is_duplicate(flat[i][1], flat[j][1])
            if dup:
                found.append({'cat': flat[i][0], 'title': flat[i][1].get('t', ''),
                              'matched_issue': '同期', 'matched_title': flat[j][1].get('t', ''),
                              'reason': reason, 'score': round(score, 2)})
    return found


def strip_duplicates(new_issue, dup_titles):
    """从 issue 里删掉给定标题的条目；返回删除数量"""
    removed = 0
    sections = []
    for s in new_issue.get('sections') or []:
        items = [it for it in (s.get('items') or []) if it.get('t') not in dup_titles]
        removed += len(s.get('items') or []) - len(items)
        s['items'] = items
        if items:
            sections.append(s)
    new_issue['sections'] = sections
    return removed


# ---------------- CLI ----------------
def cmd_check(issue_id, recent):
    issues = load_issues()
    target = next((i for i in issues if str(i.get('id')) == str(issue_id)), None)
    if not target:
        raise SystemExit('找不到第 %s 期' % issue_id)
    hist = historical_items(issues, exclude_id=issue_id, recent=recent)
    dups = find_duplicates(target, hist)
    print('第 %s 期（%s）｜对比最近 %d 期、%d 条历史条目'
          % (issue_id, target.get('period'), recent, len(hist)))
    if not dups:
        print('  ✓ 未发现重复')
        return 0
    for d in dups:
        print('  ✗ %s ｜ 与第 %s 期「%s」重复（%s，相似度 %.2f）'
              % (d['title'], d['matched_issue'], d['matched_title'], d['reason'], d['score']))
    return len(dups)


def cmd_scan(recent):
    issues = load_issues()
    total = 0
    for iss in sorted(issues, key=lambda x: str(x.get('id'))):
        hist = historical_items(issues, exclude_id=iss.get('id'), recent=recent)
        dups = find_duplicates(iss, hist)
        if dups:
            total += len(dups)
            print('第 %s 期：%d 条疑似重复' % (iss.get('id'), len(dups)))
            for d in dups:
                print('   - %s ↔ 第 %s 期「%s」（%s）'
                      % (d['title'], d['matched_issue'], d['matched_title'], d['reason']))
    print('全站疑似重复合计：%d' % total)
    return 0


def cmd_self_test():
    hist = [{'issue': '002', 'period': 'x', 'cat': '国际',
             'item': {'t': '联合国警告：性别平等仍须171年', 'url': 'https://a.example/1'}},
            {'issue': '010', 'period': 'x', 'cat': '社会',
             'item': {'t': '阿富汗性别暴力与迫害16天行动启动', 'url': 'https://f.example/6'}}]
    cases = [
        ({'t': '最新报告：按当前速度全球性别平等还需171年', 'url': 'https://b.example/2'}, True, '同数字+主题词'),
        ({'t': '世界经济论坛：全球性别平等还需120年', 'url': 'https://c.example/3'}, False, '不同数字不同口径'),
        ({'t': '联合国警告：性别平等仍须171年', 'url': 'https://a.example/1'}, True, 'URL 相同'),
        ({'t': '肯尼亚启动卫生巾计划应对经期贫困', 'url': 'https://d.example/4'}, False, '无关条目'),
        ({'t': '埃及全国妇女委员会持续推进16天反性别暴力运动', 'url': 'https://e.example/5'}, False, '同名运动不同国家'),
    ]
    ok = True
    for idx, (item, expect, note) in enumerate(cases):
        ref = hist[1]['item'] if idx == len(cases) - 1 else hist[0]['item']
        dup, reason, score = is_duplicate(item, ref)
        flag = 'OK ' if dup == expect else 'FAIL'
        if dup != expect:
            ok = False
        print('  [%s] %-46s 期望重复=%s 实际=%s（%s）' % (flag, item['t'][:34], expect, dup, reason))
    print('自检结果：' + ('通过' if ok else '有失败项'))
    return 0 if ok else 1


def main(argv):
    recent = 20
    if '--recent' in argv:
        try:
            recent = int(argv[argv.index('--recent') + 1])
        except Exception:
            pass
    if '--self-test' in argv:
        return cmd_self_test()
    if '--scan' in argv:
        return cmd_scan(recent)
    if '--check' in argv:
        try:
            issue_id = argv[argv.index('--check') + 1]
        except Exception:
            raise SystemExit('用法：python tools/dedupe.py --check 013')
        return cmd_check(issue_id, recent)
    print(__doc__)
    return 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
