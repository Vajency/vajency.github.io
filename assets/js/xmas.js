/* itus gacha hub / ends the christmas theme after 10 days */

(function () {
  "use strict";

  // theme runs dec 25 to jan 4, ends jan 5 2027 at midnight
  var end = new Date(2027, 0, 5, 0, 0, 0).getTime();
  if (Date.now() < end) return;

  document.documentElement.classList.add("xmas-off");

  var imgs = document.querySelectorAll('img[src*="-xmas.svg"]');
  for (var i = 0; i < imgs.length; i++) {
    imgs[i].setAttribute("src", imgs[i].getAttribute("src").replace("-xmas.svg", ".svg"));
  }
})();
