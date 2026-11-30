# -*- coding: utf-8 -*-
"""生成分享用数据：三语二维码 + 50 条标语（简体手写，繁体自动转换，英文手写）
产出 data/qr_topic.js
用法：python tools/build_qr.py
"""
import base64
import io
import json
import os
import subprocess
import sys

import segno

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'qr_topic.js')
PHOTO = 'assets/img/afghan-protest.jpg'
SITE = 'https://yuanxiuzhong.com'

# ── 50 条简体标语：短、可转述、有一句钩子 ──
ZH = [
    '存在有原因，不等于存在有正当性。',
    '不许上学，不许工作，不许出声，最后连名字也不许。',
    '名字不是特权，是底线。',
    '抹掉一个名字，是想让一个人不存在。',
    '纸上写的是权利，街上落的是禁令。',
    '她们不是被禁止，是被删除。',
    '一条一条地拿走，直到一条不剩。',
    '失权不是一天发生的，是一天一天发生的。',
    '世界不是突然沉默的，是一点点习惯的。',
    '别让"习惯了"成为答案。',
    '被看见，本身也是一种权利。',
    '没人听见的声音，不等于没有声音。',
    '记录不是为了感动谁，是为了不忘记。',
    '遗忘会完成禁令没完成的事。',
    '她们还在，只是被藏起来了。',
    '沉默不等于同意，沉默常常是恐惧。',
    '换一个国家，这个故事就会不同吗？',
    '今天不能上学，明天不能出门，后天不能有名字。',
    '她们连"她们"两个字都不能说。',
    '一个书包，比一个女孩的一生还危险。',
    '教室的门关上了，问题没有关。',
    '不让她们读书，是怕她们说出话来。',
    '权利可以一条条被拿走，也能一条条要回来。',
    '与她们同在，从记住一个名字开始。',
    '记住名字，是最低限度的反抗。',
    '不许人开口的制度，最怕有人开口。',
    '你听到的沉默，是有人不敢出声。',
    '世界欠她们一个名字。',
    '她们要的不多：被当人看。',
    '人权不是文化问题，是人的问题。',
    '"文化不同"解释不了剥夺。',
    '习惯一件事，就是在同意它发生。',
    '看见、说出来、不要忘。',
    '如果这都不算新闻，什么算？',
    '不是远方的故事，是同一个世界的今天。',
    '别人的女儿，也是女儿。',
    '今天替她们说话，明天才有人替你说话。',
    '不代替她们说话，但别让她们无人代言。',
    '记录是最慢的反抗，也是最久的。',
    '一条记录，抵得过一次遗忘。',
    '她们被禁止的每一件事，都值得被记住。',
    '不许她们提问，才是不许她们上学的原因。',
    '名字被拿走，历史就会被改写。',
    '把她们写下来，她们就不会被抹掉。',
    '沉默的世界，也是共谋。',
    '我们不缺同情，缺的是记性。',
    '抗议会被驱散，记录不会。',
    '她们在等世界记得，世界在等新闻过去。',
    '替她们沉默，也是一种表态。',
    '这世上没有"别人的自由"。',
]

EN = [
    'Reason is not justification.',
    'No school. No work. No voice. Then no name.',
    'A name is not a privilege. It is the baseline.',
    'Erasing a name is a way of erasing a person.',
    'Rights on paper. Bans in the street.',
    'They are not banned. They are deleted.',
    'Taken one by one, until nothing is left.',
    'Losing rights is not an event. It is a schedule.',
    'The world did not fall silent. It got used to it.',
    'Do not let "used to it" be the answer.',
    'Being seen is also a right.',
    'A voice no one hears is still a voice.',
    'We record, not to move you, but so we do not forget.',
    'Forgetting finishes what the bans began.',
    'They are still here. Just hidden.',
    'Silence is not consent. Silence is fear.',
    'Change the country: does the story change?',
    'No school today. No street tomorrow. No name after.',
    'They cannot even be called "they".',
    'A school bag should not be more dangerous than a life.',
    'The classroom door closed. The problem did not.',
    'Denying them books is denying them words.',
    'Rights were taken one by one. They can return the same way.',
    'Standing with them starts with remembering one name.',
    'Remembering a name is the least form of resistance.',
    'A system that forbids speech fears speech.',
    'The silence you hear is someone afraid to speak.',
    'The world owes them a name.',
    'They ask for little: to be treated as people.',
    'Human rights are not a cultural question.',
    '"Different culture" does not explain deprivation.',
    'Getting used to something is agreeing to it.',
    'See it. Say it. Do not forget it.',
    'If this is not news, what is?',
    'Not a distant story. The same world, today.',
    'Someone else\u2019s daughter is still a daughter.',
    'Speak for them today, or no one speaks for you tomorrow.',
    'Do not speak for them, but do not leave them unspoken for.',
    'Records are the slowest resistance, and the longest.',
    'One record outweighs one forgetting.',
    'Everything they are forbidden is worth remembering.',
    'No questions allowed is why school is not allowed.',
    'Take the name, and history gets rewritten.',
    'Write them down, and they cannot be erased.',
    'A silent world is complicit.',
    'We do not lack sympathy. We lack memory.',
    'A protest can be dispersed. A record cannot.',
    'They wait for the world to remember; the world waits for the news to pass.',
    'Silence about them is a statement.',
    'There is no such thing as someone else\u2019s freedom.',
]

UI = {
    'zh': {'btn': '分享 · 生成图片', 'title': '分享这张卡片', 'save': '保存图片',
           'regen': '换一句标语', 'copySlogan': '复制标语', 'copyLink': '复制链接',
           'copied': '已复制 ✓'},
    'hant': {'btn': '分享 · 生成圖片', 'title': '分享這張卡片', 'save': '儲存圖片',
             'regen': '換一句標語', 'copySlogan': '複製標語', 'copyLink': '複製連結',
             'copied': '已複製 ✓'},
    'en': {'btn': 'Share · Make image', 'title': 'Share this card', 'save': 'Save image',
           'regen': 'Another line', 'copySlogan': 'Copy line', 'copyLink': 'Copy link',
           'copied': 'Copied ✓'},
}

CONFIG = [
    ('zh', 'afghan-women',
     'WAKE UP GIRLS · 阿富汗女性 · 持续追踪', '扫码看完整记录',
     '图：RAWA，1998 年于白沙瓦抗议塔利班 · CC BY 3.0（via Wikimedia Commons）'),
    ('hant', 'afghan-women-hant',
     'WAKE UP GIRLS · 阿富汗女性 · 持續追蹤', '掃碼看完整記錄',
     '圖：RAWA，1998 年於白沙瓦抗議塔利班 · CC BY 3.0（via Wikimedia Commons）'),
    ('en', 'afghan-women-en',
     'WAKE UP GIRLS · AFGHAN WOMEN · ONGOING TRACKER', 'Scan for the full record',
     'Photo: RAWA, 1998 protest against the Taliban in Peshawar · CC BY 3.0 (via Wikimedia Commons)'),
]


def qr_data_uri(url):
    qr = segno.make(url, error='m')
    buf = io.BytesIO()
    qr.save(buf, kind='png', scale=10, border=1, dark='#1D1715', light='#F7F4EE')
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()


def zh_to_hant(lines):
    """调用 node + opencc 批量转繁体"""
    script = os.path.join(ROOT, 'tools', 'to_hant.mjs')
    proc = subprocess.run(['node', script], input=json.dumps(lines, ensure_ascii=False),
                          capture_output=True, text=True, encoding='utf-8')
    if proc.returncode != 0:
        sys.exit('繁体转换失败: ' + proc.stderr[:300])
    return json.loads(proc.stdout)


def main():
    hant = zh_to_hant(ZH)
    pools = {'zh': ZH, 'hant': hant, 'en': EN}
    data = {}
    for key, slug, kicker, scan_hint, credit in CONFIG:
        url = '%s/%s' % (SITE, slug)
        data[key] = {
            'lang': key,
            'url': url.replace('https://', ''),
            'link': url,
            'qr': qr_data_uri(url),
            'slogans': pools[key],
            'kicker': kicker,
            'scanHint': scan_hint,
            'credit': credit,
            'photo': PHOTO,
            'ui': UI[key],
        }
    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write('/* 分享数据（由 tools/build_qr.py 生成，勿手改） */\n')
        fh.write('window.SHARE_TOPIC = %s;\n' % json.dumps(data, ensure_ascii=False, indent=2))
    print('已生成 data/qr_topic.js ｜ %d 字节 ｜ 标语：简 %d / 繁 %d / 英 %d'
          % (os.path.getsize(OUT), len(ZH), len(hant), len(EN)))


if __name__ == '__main__':
    main()
