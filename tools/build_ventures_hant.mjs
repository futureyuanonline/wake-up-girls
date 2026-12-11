// 生成 data/ventures.hant.js（繁体数据）：由简中数据自动转换，供页面切换繁体时使用。
// 用法：node tools/build_ventures_hant.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const OpenCC = require('opencc-js');
const convert = OpenCC.Converter({ from: 'cn', to: 'tw' });

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'data', 'ventures.js');
const OUT = path.join(ROOT, 'data', 'ventures.hant.js');

const code = fs.readFileSync(SRC, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(code, sandbox);
const list = sandbox.window.VENTURES || [];

const t = (s) => (typeof s === 'string' ? convert(s) : s);

const out = list.map((v) => ({
  id: v.id,
  name: t(v.name),
  type: t(v.type),
  forWhom: t(v.forWhom),
  region: (v.region || []).map(t),
  amount: t(v.amount),
  language: t(v.language),
  note: t(v.note),
}));

const banner = '/* 自动生成，请勿手改：node tools/build_ventures_hant.mjs（来源 data/ventures.js）*/\n';
fs.writeFileSync(
  OUT,
  banner + 'window.VENTURES_HANT = ' + JSON.stringify(out, null, 2) + ';\n',
  'utf8'
);
console.log('已生成 ' + OUT + '（' + out.length + ' 条）');
