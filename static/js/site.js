(function () {
  var toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;
  function sync() {
    toggle.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark" ? "true" : "false");
  }
  sync();
  toggle.addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
})();
