(function () {
  var end = Date.parse('2027-01-02T00:00:00+08:00');
  function update() {
    var remaining = end - Date.now();
    if (remaining <= 0) {
      document.querySelectorAll('[data-festive-hours]').forEach(function (node) { node.remove(); });
      return;
    }
    window.setTimeout(update, Math.min(remaining + 100, 2147483647));
  }
  update();
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
}());
