// 把简体页面转成繁体（只影响中文字符，HTML 标签与属性不受影响）
// 用法：node tools/html2hant.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Converter } from 'opencc-js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cn2t = Converter({ from: 'cn', to: 'tw' });

const SRC = path.join(ROOT, 'afghan-women.html');
const OUT = path.join(ROOT, 'afghan-women-hant.html');

let html = fs.readFileSync(SRC, 'utf8');

// canonical / og:url 指向繁体页
html = html.replace(/<link rel="canonical" href="[^"]+">/,
  '<link rel="canonical" href="https://yuanxiuzhong.com/afghan-women-hant.html">');
html = html.replace(/<meta property="og:url" content="[^"]+">/,
  '<meta property="og:url" content="https://yuanxiuzhong.com/afghan-women-hant.html">');

// 语言标记
html = html.replace('<html lang="zh-CN">', '<html lang="zh-Hant">');

// 转换正文中的中文（只转换正文片段，避免动到脚本里的 JS 标识）
const parts = html.split(/(<script[\s\S]*?<\/script>)/);
const converted = parts.map((p) => (p.startsWith('<script') ? p : cn2t(p))).join('');

// 简体/繁体切换高亮
let out = converted
  .replace(/(<a href="afghan-women\.html" class=")on(")/, '$1$2')
  .replace(/(<a href="afghan-women-hant\.html" class=")(?:on)?(")/, '$1on$2')
  .replace(/(<a href="afghan-women-en\.html" class=")on(")/, '$1$2');

fs.writeFileSync(OUT, out, 'utf8');
console.log('已生成 afghan-women-hant.html（%d 字节）', Buffer.byteLength(out));
