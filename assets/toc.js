// 見出しから「このページの内容」を作る（JavaScriptが無効でも本文は読める）
(function () {
  var toc = document.getElementById('toc');
  var heads = document.querySelectorAll('.doc h2[id], .doc h3[id]');
  if (!toc || heads.length < 3) return;
  var root = toc.querySelector('ol'), sub = null;
  heads.forEach(function (h) {
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    if (h.tagName === 'H2') { root.appendChild(li); sub = null; }
    else {
      if (!sub) { sub = document.createElement('ol'); (root.lastElementChild || root).appendChild(sub); }
      sub.appendChild(li);
    }
  });
  var wide = window.matchMedia('(min-width: 60rem)');
  function sync() { toc.open = wide.matches; }
  sync();
  wide.addEventListener('change', sync);
  toc.hidden = false;
})();
