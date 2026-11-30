// 简体 → 繁体（台湾标准）批量转换：stdin 传 JSON 数组，stdout 输出 JSON 数组
// 用法：echo '["简体句子"]' | node tools/to_hant.mjs
import { Converter } from 'opencc-js';

const cn2t = Converter({ from: 'cn', to: 'tw' });

let buf = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (d) => { buf += d; });
process.stdin.on('end', () => {
  const arr = JSON.parse(buf);
  process.stdout.write(JSON.stringify(arr.map((s) => cn2t(s))));
});
