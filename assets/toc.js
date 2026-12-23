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
  // 題名と導入文のあとに置く
  var first = document.querySelector('.doc h2');
  if (first) first.parentNode.insertBefore(toc, first);
  toc.hidden = false;
})();
