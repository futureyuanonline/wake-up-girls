# -*- coding: utf-8 -*-
"""生成分享用数据：三语二维码 + 标语库
产出 data/qr_topic.js：
  window.SHARE_TOPIC = { zh:{lang,url,qr,slogans,facts}, hant:{...}, en:{...} }
用法：python tools/build_qr.py
"""
import base64
import io
import json
import os
import sys

import segno

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'qr_topic.js')

ZH = ['存在有原因，不等于存在有正当性。',
      '看见、说出来，别让名字消失。',
      '她们不是被禁止，是被跳过。',
      '权利写在纸上，不等于能用出来。',
      '记录不能改变明天，但能让遗忘慢一点。',
      '每一条都有原始来源，这是我唯一能做的。',
      '把这件事讲给一个人听，就是与她们同在。',
      '世界不该那么快习惯这件事。',
      '没有名字的人，也不该没有记录。',
      '沉默，也是一种选择。']

HANT = ['存在有原因，不等於存在有正當性。',
        '看見、說出來，別讓名字消失。',
        '她們不是被禁止，是被跳過。',
        '權利寫在紙上，不等於能用出來。',
        '記錄不能改變明天，但能讓遺忘慢一點。',
        '每一條都有原始來源，這是我唯一能做的。',
        '把這件事講給一個人聽，就是與她們同在。',
        '世界不該那麼快習慣這件事。',
        '沒有名字的人，也不該沒有記錄。',
        '沉默，也是一種選擇。']

EN = ['Wanting it to exist does not make it just.',
      'See it. Say it. Do not let their names disappear.',
      'They are not banned. They are skipped.',
      'A right on paper is not a right you can use.',
      'Records cannot change tomorrow, but they slow forgetting down.',
      'Every entry links to its source. That is what I can do.',
      'Tell one person. That is what standing with them looks like.',
      'The world should not get used to this.',
      'People without names still deserve a record.',
      'Silence is also a choice.']

PHOTO = 'assets/img/afghan-protest.jpg'

CONFIG = [
    ('zh', 'afghan-women', ZH,
     'WAKE UP GIRLS · 阿富汗女性 · 持续追踪', '扫码看完整记录',
     '图：RAWA，1998 年于白沙瓦抗议塔利班 · CC BY 3.0（via Wikimedia Commons）'),
    ('hant', 'afghan-women-hant', HANT,
     'WAKE UP GIRLS · 阿富汗女性 · 持續追蹤', '掃碼看完整記錄',
     '圖：RAWA，1998 年於白沙瓦抗議塔利班 · CC BY 3.0（via Wikimedia Commons）'),
    ('en', 'afghan-women-en', EN,
     'WAKE UP GIRLS · AFGHAN WOMEN · ONGOING TRACKER', 'Scan for the full record',
     'Photo: RAWA, 1998 protest against the Taliban in Peshawar · CC BY 3.0 (via Wikimedia Commons)'),
]

SITE = 'https://yuanxiuzhong.com'


def qr_data_uri(url):
    qr = segno.make(url, error='m')
    buf = io.BytesIO()
    qr.save(buf, kind='png', scale=10, border=1, dark='#1D1715', light='#F7F4EE')
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()


def main():
    data = {}
    for key, slug, slogans, kicker, scan_hint, credit in CONFIG:
        url = '%s/%s' % (SITE, slug)
        data[key] = {
            'lang': key,
            'url': url.replace('https://', ''),
            'link': url,
            'qr': qr_data_uri(url),
            'slogans': slogans,
            'kicker': kicker,
            'scanHint': scan_hint,
            'credit': credit,
            'photo': PHOTO,
        }
    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as fh:
        fh.write('/* 分享数据（由 tools/build_qr.py 生成，勿手改） */\n')
        fh.write('window.SHARE_TOPIC = %s;\n' % json.dumps(data, ensure_ascii=False, indent=2))
    print('已生成 data/qr_topic.js ｜ %d 字节 ｜ 三语二维码 + 各 10 条标语'
          % os.path.getsize(OUT))


if __name__ == '__main__':
    main()
