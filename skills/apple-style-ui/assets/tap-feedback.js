/* tap-feedback.js - make every tap answer at once.
 *
 * Why: with -webkit-tap-highlight-color transparent (needed for the Apple look)
 * a tap on a link shows NOTHING until the next page arrives. On a slow or
 * cold-start server that is a second or more, which reads as "the button does
 * not work", so people tap again - which cancels the first request and restarts
 * the wait. This lights the tapped tab at once, runs a progress bar along the
 * top, dims the page, and ignores a second tap on the same link in flight.
 *
 * Also: reads data-confirm from the SUBMIT BUTTON as well as the form. Only the
 * form's was commonly read, so buttons with data-confirm acted without asking.
 *
 * Needs the .nav-progress / .is-navigating rules from apple.css. No inline
 * handlers, so it works under a strict Content-Security-Policy.
 */
(function () {
  "use strict";
  var root = document.documentElement, bar = null, pending = null, giveUp = null;
  var SKIP = /\.(csv|apk|pdf|zip)$|\/file$|\/download$|\/export/;   // downloads never leave the page

  function start() {
    root.classList.add("is-navigating");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "nav-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    bar.classList.remove("run"); void bar.offsetWidth; bar.classList.add("run");   // restart the animation
    clearTimeout(giveUp); giveUp = setTimeout(stop, 20000);
  }
  function stop() {
    root.classList.remove("is-navigating");
    if (bar) bar.classList.remove("run");
    pending = null; clearTimeout(giveUp);
  }
  window.addEventListener("pageshow", stop);   // back/forward cache: nothing is loading

  document.addEventListener("click", function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    var url; try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.origin !== location.origin || SKIP.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    if (pending === url.href) { e.preventDefault(); return; }
    setTimeout(function () {                      // let other handlers claim the click first
      if (e.defaultPrevented) return;
      pending = url.href;
      var tab = a.closest(".tabbar .tab, .side-link");
      if (tab) {
        Array.prototype.forEach.call(document.querySelectorAll(".tabbar .tab.current, .side-link.current"),
          function (t) { t.classList.remove("current"); });
        tab.classList.add("current");
      }
      start();
    }, 0);
  });

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    var by = e.submitter;
    var message = (by && by.getAttribute && by.getAttribute("data-confirm")) || form.dataset.confirm;
    if (message && !window.confirm(message)) { e.preventDefault(); return; }
    if (!SKIP.test(form.getAttribute("action") || "")) setTimeout(function () { if (!e.defaultPrevented) start(); }, 0);
  });

  // <select data-autosubmit> applies as soon as it is changed.
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el && el.matches && el.matches("select[data-autosubmit]") && el.form) {
      if (el.form.requestSubmit) el.form.requestSubmit(); else el.form.submit();
    }
  });
})();
