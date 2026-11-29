/* Homepage only: total slide count ("/ 04") and the progress-bar timer length, both driven by js/hero-config.js.
   One progress bar per slide is created by js/site.js, so adding or removing slides in the admin tool
   adds or removes bars and updates this total automatically. */
(function () {
  var C = window.HERO_CONFIG || {}, d = document.querySelector(".dots"), t = document.getElementById("t");
  if (d) d.style.setProperty("--dur", (C.seconds || 7) + "s");
  var total = (C.images || []).length, pad = function (x) { return (x < 10 ? "0" : "") + x; };
  if (t && total) t.textContent = "/ " + pad(total);
})();
