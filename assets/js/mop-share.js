/* 好老公拖把：一键生成分享图 / 系统分享。
 * 图片是已生成好的 1080×1440 PNG：上半用豆包 AI 图，下半是价格和闲鱼二维码。
 * 支持 Web Share (File) 的手机：一键拉起系统分享；不支持：直接下载 PNG。
 */
(function () {
  'use strict';
  var btn = document.getElementById('mopShareBtn');
  if (!btn) return;

  var cards = [
    { url: 'assets/img/shop/mop-share-1.png', name: '好老公拖把-分享图-清爽版.png' },
    { url: 'assets/img/shop/mop-share-2.png', name: '好老公拖把-分享图-暖光版.png' }
  ];
  var idx = 0;
  var preview = document.getElementById('mopSharePreview');
  var previewLink = document.getElementById('mopSharePreviewLink');
  var openLink = document.getElementById('mopShareOpen');
  var nextBtn = document.getElementById('mopShareNext');
  var status = document.getElementById('mopShareStatus');

  function applyCard(i) {
    idx = i;
    var c = cards[idx];
    if (preview) preview.src = c.url;
    if (previewLink) previewLink.href = c.url;
    if (openLink) openLink.href = c.url;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      applyCard((idx + 1) % cards.length);
      if (status) {
        status.textContent = idx === 0
          ? '已切换到清爽版。点「一键生成并分享」即可。'
          : '已切换到暖光版。点「一键生成并分享」即可。';
      }
    });
  }

  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    if (status) status.textContent = '已开始下载：' + name + '。也可以点「打开原图」后长按保存。';
  }

  btn.addEventListener('click', function () {
    var c = cards[idx];
    btn.disabled = true;
    if (status) status.textContent = '正在生成分享图…';

    fetch(c.url, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then(function (blob) {
        var file = null;
        try {
          file = new File([blob], c.name, { type: 'image/png' });
        } catch (e) { /* 老浏览器不支持 File 构造器，直接下载 */ }

        if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({
            files: [file],
            title: '好老公拖把 · Wake Up Girls 自营',
            text: '家务不是她一个人的事。¥27.50 包邮，扫码去闲鱼下单。'
          }).then(function () {
            if (status) status.textContent = '已打开系统分享。';
          }, function (err) {
            if (err && err.name === 'AbortError') {
              if (status) status.textContent = '已取消分享；图片还在，随时可以再来一次。';
              return;
            }
            /* 有的浏览器有 share 接口，但当前环境不允许调用：退回下载。 */
            saveBlob(blob, c.name);
          });
        }

        saveBlob(blob, c.name);
      })
      .catch(function () {
        if (status) status.textContent = '这个浏览器不能直接分享或下载，请点「打开原图」后长按保存。';
        if (openLink) window.open(openLink.href, '_blank', 'noopener');
      })
      .then(function () {
        btn.disabled = false;
      });
  });
})();
