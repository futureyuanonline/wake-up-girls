/* 生成 quotes.html —— 「每周一句」全部条目 + 完整出处（静态页，利于传播与被引用）
 * 用法：node tools/build_quotes_page.mjs
 * 数据：data/quotes.js （window.WEEKLY_QUOTES）
 */
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ctx = { window: {} }
vm.createContext(ctx)
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', 'quotes.js'), 'utf8'), ctx)
const Q = ctx.window.WEEKLY_QUOTES || []

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')

const cards = Q.map((q, i) => `
  <article class="qcard">
    <div class="qnum">${String(i + 1).padStart(2, '0')}</div>
    <div class="qmain">
      <p class="zh">${esc(q.zh)}</p>
      <p class="en">${esc(q.en)}</p>
      <p class="cite">${esc(q.cite)}</p>
      <p class="meta">${esc(q.author)}《${esc(q.title.replace(/^《|》$/g, ''))}》 · ${esc(q.titleEn)} · ${esc(q.year)}</p>
    </div>
  </article>`).join('\n')

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>每周一句 · 出处与原文｜Wake Up Girls</title>
<meta name="description" content="Wake Up Girls 的「每周一句」：每周一条来自女性主义学术著作的摘录，附完整的作者、原书名、出版社、年份与页码。" />
<link rel="canonical" href="https://yuanxiuzhong.com/quotes.html" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Wake Up Girls 全球女性议题周报" />
<meta property="og:locale" content="zh_CN" />
<meta property="og:title" content="每周一句 · 出处与原文｜Wake Up Girls" />
<meta property="og:description" content="每周一条来自女性主义学术著作的摘录，附完整出处。" />
<meta property="og:url" content="https://yuanxiuzhong.com/quotes.html" />
<meta property="og:image" content="https://yuanxiuzhong.com/assets/img/og-cover.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<style>
  :root { color-scheme: light }
  body { margin:0; background:#F4F1EB; color:#1D1715; font:16px/1.85 "Microsoft YaHei","Noto Serif SC",system-ui,sans-serif }
  .wrap { max-width:820px; margin:0 auto; padding:40px 20px 80px }
  .top { font-size:13px; letter-spacing:.08em; margin-bottom:22px }
  .top a { color:#A12627; text-decoration:none }
  h1 { font-family:"Noto Serif SC",Georgia,serif; font-size:clamp(28px,5vw,40px); line-height:1.3; margin:0 0 8px }
  .lede { color:#5A4F49; font-size:14px; margin:0 0 27px }
  .note { border:1px solid #E1D8C6; background:#FBF7EC; color:#6B5214; padding:12px 16px; font-size:13px; margin:0 0 26px }
  .qcard { display:flex; gap:16px; border-top:1px solid #DAD3C8; padding:18px 0 }
  .qnum { flex:none; width:34px; font-size:12px; letter-spacing:.1em; color:#8A7A72; padding-top:5px }
  .qmain { flex:1; min-width:0 }
  .zh { font-family:"Noto Serif SC",Georgia,serif; font-size:21px; font-weight:700; line-height:1.65; margin:0 0 4px }
  .en { font-family:Georgia,serif; font-style:italic; color:#5A4F49; font-size:14.5px; line-height:1.7; margin:0 0 8px }
  .cite { font-size:12.8px; line-height:1.7; color:#3c332f; margin:0 0 3px; word-break:break-word }
  .meta { font-size:12px; color:#8A7A72; margin:0 }
  .back { display:inline-block; margin-top:26px; font-size:14px; color:#A12627; text-decoration:none }
  footer { color:#8A7A72; font-size:12px; margin-top:20px; border-top:1px solid #DAD3C8; padding-top:12px }
  @media(max-width:560px){ .qcard{display:block} .qnum{padding:0 0 2px} .zh{font-size:19px} }
</style>
</head>
<body><div class="wrap">
<div class="top"><a href="index.html">← Wake Up Girls 首页</a> ／ 每周一句</div>
<h1>每周一句 · 出处与原文</h1>
<p class="lede">从女性主义学术著作里摘一句话，每周轮换一条。不是“金句”串烧——每条都附作者、原书名、出版社、年份与页码，可以回到书里查。</p>
<div class="note">中文为本站试译（不是引自中译本），仅帮助阅读；引用请以英文原文为准。页码依条目所标版本，不同版次、不同译本页码会不一样——引用前请核对纸本版权页。</div>
${cards}
<a class="back" href="index.html">← 回到首页</a>
<footer>Wake Up Girls 全球女性议题周报 · 每周五更新 · 出处如有疑问，欢迎来信指正：futureyuan39@gmail.com</footer>
</div></body>
</html>
`

fs.writeFileSync(path.join(ROOT, 'quotes.html'), html, 'utf8')
console.log('quotes.html:', Q.length, '条')
