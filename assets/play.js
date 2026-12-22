// The Play page: the game loads only when asked (about 20 MB to download), inside a frame that can go
// full screen. Keys reach the game once it has focus; the page itself never scrolls under it.
(function () {
  var frame = document.getElementById("frame");
  var poster = document.getElementById("poster");
  var start = document.getElementById("start");
  var full = document.getElementById("fullscreen");
  var game = null;

  function launch() {
    if (game) return;
    game = document.createElement("iframe");
    game.src = "/game/" + location.search;           // ?test=... reaches the game's own test runner
    game.title = "TITANSHIFT";
    game.allow = "fullscreen; gamepad; autoplay";
    game.setAttribute("allowfullscreen", "");
    frame.appendChild(game);
    frame.classList.add("on");
    poster.remove();
    full.disabled = false;
    game.addEventListener("load", function () { game.focus({ preventScroll: true }); });
    game.focus({ preventScroll: true });
  }

  start.addEventListener("click", launch);
  full.addEventListener("click", function () {
    var el = game || frame;
    var go = el.requestFullscreen || el.webkitRequestFullscreen;
    if (go) go.call(el);
    if (game) game.focus({ preventScroll: true });
  });
  // keys meant for the game shouldn't scroll the page when the frame isn't focused yet
  window.addEventListener("keydown", function (e) {
    if (game && [" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown"].indexOf(e.key) >= 0 && e.target === document.body) {
      e.preventDefault();
      game.focus({ preventScroll: true });
    }
  });
  if (matchMedia("(hover: none) and (pointer: coarse)").matches) {
    document.getElementById("touch-note").hidden = false;
    document.getElementById("load-note").hidden = true;
  }
  if (/[?&]start\b/.test(location.search)) launch();
})();
