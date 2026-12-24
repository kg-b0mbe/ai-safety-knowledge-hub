// 論文と資料の絞り込み。同じ項目の中は「どれか」、項目どうしは「すべて」に合うものを残す
// 選んだ条件はURLに残るので、そのまま人に送れる（JavaScriptが無効なら、全件を表示する）
(function () {
  var box = document.getElementById('filter'), form = box.querySelector('form'), q = document.getElementById('q');
  var items = [].slice.call(document.querySelectorAll('#refs > li'));
  var count = document.getElementById('count'), clear = document.getElementById('clear'), none = document.getElementById('none');
  var keys = ['topic', 'lang', 'kind'];
  function norm(s) { return s.normalize('NFKC').toLowerCase(); }
  var texts = items.map(function (li) { return norm(li.textContent + ' ' + li.dataset.lang + ' ' + li.dataset.kind); });
  function picked(k) {
    return [].map.call(form.querySelectorAll('[name=' + k + ']:checked'), function (i) { return i.value; });
  }
  function apply(save) {
    var words = norm(q.value).split(/\s+/).filter(Boolean), sel = {}, shown = 0, p = new URLSearchParams();
    keys.forEach(function (k) { sel[k] = picked(k); sel[k].forEach(function (v) { p.append(k, v); }); });
    if (words.length) p.set('q', q.value.trim());
    items.forEach(function (li, i) {
      var ok = keys.every(function (k) {
        var has = li.dataset[k].split('|');
        return !sel[k].length || sel[k].some(function (v) { return has.indexOf(v) >= 0; });
      }) && words.every(function (w) { return texts[i].indexOf(w) >= 0; });
      li.hidden = !ok;
      if (ok) shown++;
    });
    var on = p.toString();
    count.textContent = on ? items.length + '件のうち' + shown + '件' : items.length + '件';
    clear.hidden = !on;
    none.hidden = shown > 0;
    if (save) try { history.replaceState(null, '', on ? '?' + on : location.pathname); } catch (e) {}
  }
  var start = new URLSearchParams(location.search);
  q.value = start.get('q') || '';
  keys.forEach(function (k) {
    form.querySelectorAll('[name=' + k + ']').forEach(function (i) { i.checked = start.getAll(k).indexOf(i.value) >= 0; });
  });
  form.addEventListener('input', function () { apply(true); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  clear.addEventListener('click', function () {
    q.value = '';
    form.querySelectorAll(':checked').forEach(function (i) { i.checked = false; });
    apply(true);
    (box.open ? q : box.querySelector('summary')).focus();
  });
  // 狭い画面では、一覧が先に見えるように閉じておく
  if (matchMedia('(max-width:55.99rem)').matches) box.open = false;
  box.hidden = false;
  apply(false);
})();
