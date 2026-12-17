// Theme toggle. The head script applies a saved choice before first paint
// (no flash); the button switches between light and dark and remembers it.
(function () {
  var root = document.documentElement;
  function cur() {
    return root.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('theme');
    if (!b) return;
    function label() { b.textContent = cur() === 'dark' ? 'Light' : 'Dark'; }
    b.addEventListener('click', function () {
      var n = cur() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', n);
      try { localStorage.setItem('theme', n); } catch (e) {}
      label();
    });
    label();
  });
})();
