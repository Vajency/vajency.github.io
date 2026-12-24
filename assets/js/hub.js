/* itus gacha hub / hub home interactions */

(function () {
  "use strict";

  var pickE7 = document.getElementById("pick-e7");
  var panel = document.getElementById("hub-e7");
  var pickOther = document.getElementById("pick-other");
  var tileTools = document.getElementById("tile-tools");
  var tools = document.getElementById("hub-tools");
  var msg = document.getElementById("hub-msg");

  if (!pickE7 || !panel) return;

  function say(text) {
    if (msg) msg.textContent = text || "";
  }

  // epic seven starts open so the page feels full on first load
  panel.hidden = false;
  pickE7.setAttribute("aria-expanded", "true");

  pickE7.addEventListener("click", function () {
    var open = panel.hidden;
    panel.hidden = !open;
    pickE7.setAttribute("aria-expanded", open ? "true" : "false");
    say("");
    if (!open && tileTools && tools) {
      tools.hidden = true;
      tileTools.setAttribute("aria-expanded", "false");
    }
  });

  if (pickOther) {
    pickOther.addEventListener("click", function () {
      say(pickOther.getAttribute("data-soon") + " are coming soon");
    });
  }

  if (tileTools && tools) {
    tileTools.addEventListener("click", function () {
      var open = tools.hidden;
      tools.hidden = !open;
      tileTools.setAttribute("aria-expanded", open ? "true" : "false");
      say("");
    });
  }

  var soonButtons = panel.querySelectorAll("[data-soon]");
  for (var i = 0; i < soonButtons.length; i++) {
    soonButtons[i].addEventListener("click", function () {
      var name = this.getAttribute("data-soon");
      say(name + " is coming soon");
    });
  }
})();
