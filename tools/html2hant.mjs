// 把简体专题页转成繁体版（只影响中文字符，HTML 标签与属性不受影响）
// 用法：node tools/html2hant.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Converter } from 'opencc-js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cn2t = Converter({ from: 'cn', to: 'tw' });

// 磁盘上的文件名保留 .html；对外 URL 是无扩展名的
const SRC = path.join(ROOT, 'afghan-women.html');
const OUT = path.join(ROOT, 'afghan-women-hant.html');

let html = fs.readFileSync(SRC, 'utf8');

// canonical / og:url 指向繁体页（无扩展名）
html = html.replace(/<link rel="canonical" href="[^"]+">/,
  '<link rel="canonical" href="https://yuanxiuzhong.com/afghan-women-hant">');
html = html.replace(/<meta property="og:url" content="[^"]+">/,
  '<meta property="og:url" content="https://yuanxiuzhong.com/afghan-women-hant">');

// 语言标记
html = html.replace('<html lang="zh-CN">', '<html lang="zh-Hant">');

// 只转换非 <script> 片段里的中文
const parts = html.split(/(<script[\s\S]*?<\/script>)/);
const converted = parts.map((p) => (p.startsWith('<script') ? p : cn2t(p))).join('');

// 语言切换高亮：简体取消、繁体加上
let out = converted
  .replace(/<a href="afghan-women" class="on">/g, '<a href="afghan-women" class="">')
  .replace(/<a href="afghan-women-hant" class="">/g, '<a href="afghan-women-hant" class="on">')
  .replace(/<a href="afghan-women-en" class="on">/g, '<a href="afghan-women-en" class="">');

fs.writeFileSync(OUT, out, 'utf8');
console.log('已生成 afghan-women-hant.html（%d 字节）', Buffer.byteLength(out));
