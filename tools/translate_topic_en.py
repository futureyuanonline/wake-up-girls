# -*- coding: utf-8 -*-
"""把「阿富汗女性」相关条目翻成英文，供英文专题页使用
- 读取 data/issues.js 里的相关条目
- 读取已有译文 data/topic_en.js，只翻译新增的（增量）
- 调用 DeepSeek（.env.local 里的 LLM_* 配置）
产出：data/topic_en.js  →  window.TOPIC_EN = {"012-11": {"t": "...", "d": "..."}, ...}
用法：python tools/translate_topic_en.py [--force]
"""
import io
import json
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ISSUES = os.path.join(ROOT, 'data', 'issues.js')
OUT = os.path.join(ROOT, 'data', 'topic_en.js')
ENV = os.path.join(ROOT, '.env.local')
KEYWORDS = ['阿富汗', 'Afghan', '塔利班', 'Taliban', '喀布尔', 'Kabul', '哈扎拉', 'Hazara']

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass


def load_env():
    # 优先环境变量（GitHub Actions），其次本地 .env.local
    cfg = {k: os.environ.get(k, '') for k in
           ('LLM_API_KEY', 'LLM_BASE_URL', 'LLM_MODEL', 'LLM_MAX_TOKENS')}
    if os.path.exists(ENV):
        for line in io.open(ENV, encoding='utf-8'):
            line = line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            k, v = line.split('=', 1)
            if not cfg.get(k.strip()):
                cfg[k.strip()] = v.strip()
    return cfg


def load_issues():
    txt = io.open(ISSUES, encoding='utf-8').read()
    m = re.search(r'window\.ISSUES\s*=\s*(\[[\s\S]*\])\s*;', txt)
    if not m:
        sys.exit('无法解析 data/issues.js')
    return json.loads(m.group(1))


def load_existing():
    if not os.path.exists(OUT):
        return {}
    txt = io.open(OUT, encoding='utf-8').read()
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
                    out.append({'id': it.get('id'), 't': (it.get('t') or '').strip(),
                                'd': (it.get('d') or '').strip(), 'src': it.get('src') or ''})
    return out


def call_llm(cfg, payload_items):
    prompt = (
        'You are translating Chinese news summaries about Afghan women into concise, factual English.\n'
        'Rules: keep it neutral and precise; do not add opinions or facts; keep numbers as given; '
        'title <= 90 characters; summary <= 220 characters; use plain English.\n'
        'Return ONLY a JSON array, each item: {"id": "<given id>", "t": "<english title>", "d": "<english summary>"}.\n\n'
        'Items:\n' + json.dumps(payload_items, ensure_ascii=False)
    )
    body = json.dumps({
        'model': cfg.get('LLM_MODEL', 'deepseek-chat'),
        'messages': [{'role': 'user', 'content': prompt}],
        'temperature': 0.2,
        'max_tokens': int(cfg.get('LLM_MAX_TOKENS', '2000') or 2000),
    }).encode('utf-8')
    req = urllib.request.Request(
        cfg['LLM_BASE_URL'].rstrip('/') + '/chat/completions',
        data=body,
        headers={'Content-Type': 'application/json',
                 'Authorization': 'Bearer ' + cfg['LLM_API_KEY']},
        method='POST')
    with urllib.request.urlopen(req, timeout=180) as resp:
        data = json.loads(resp.read().decode('utf-8'))
    content = data['choices'][0]['message']['content'].strip()
    m = re.search(r'\[[\s\S]*\]', content)
    if not m:
        sys.exit('模型未返回 JSON：' + content[:300])
    return json.loads(m.group(0))


def main():
    cfg = load_env()
    for k in ('LLM_API_KEY', 'LLM_BASE_URL'):
        if not cfg.get(k):
            sys.exit('缺少配置 ' + k)

    force = '--force' in sys.argv
    items = collect(load_issues())
    existing = {} if force else load_existing()
    todo = [it for it in items if it['id'] not in existing]

    print('相关条目 %d ｜ 已有译文 %d ｜ 待翻译 %d' % (len(items), len(existing), len(todo)))
    if todo:
        result = call_llm(cfg, todo)
        by_id = {r.get('id'): r for r in result if r.get('id')}
        for it in todo:
            r = by_id.get(it['id'])
            if r and r.get('t'):
                existing[it['id']] = {'t': r.get('t', '').strip(),
                                      'd': (r.get('d') or '').strip()}
        time.sleep(0.3)

    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write('/* 英文译文（由 tools/translate_topic_en.py 生成，勿手改） */\n')
        fh.write('window.TOPIC_EN = %s;\n' % json.dumps(existing, ensure_ascii=False, indent=2))
    print('已写入 %s ｜ 译文 %d 条' % (os.path.relpath(OUT, ROOT), len(existing)))
    for k in list(existing)[:3]:
        print('   %s → %s' % (k, existing[k]['t'][:70]))


if __name__ == '__main__':
    main()
