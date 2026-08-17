/* ============================================================
   main.js — happybriascorner static page

   1. Dynamic publish date — every element with class "js-today"
      gets today's date in the original format (DD.MM.YYYY).
   2. Floating bottom CTA bar — hidden until the visitor has
      scrolled through 30% of the page, then slides in. The bar
      reserves space at the bottom of the page while visible so it
      never covers the footer.
   3. Spin-wheel flow — ported 1:1 from the original jQuery code
      (statimage product_1column/js/main.js): click the wheel
      pointer, the wheel spins (8s), the result popup appears and
      the wheel box folds away, the offer form slides down (10s);
      "OK" dismisses the popup and scrolls back to the form.

   No dependencies — plain browser JavaScript.
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     1. Dynamic publish date (DD.MM.YYYY, same as the original)
     ============================================================ */
  var now = new Date();
  var dd = String(now.getDate()).padStart(2, "0");
  var mm = String(now.getMonth() + 1).padStart(2, "0");
  var today = dd + "." + mm + "." + now.getFullYear();

  document.querySelectorAll(".js-today").forEach(function (el) {
    el.textContent = today;
  });

  /* ============================================================
     2. Floating bottom CTA bar (appears at 30% scroll progress)
     ============================================================ */
  var SCROLL_THRESHOLD = 0.3; // 30% of the scrollable distance
  var bar = document.getElementById("floatingBar");

  if (bar) {
    var barVisible = false;

    var updateBar = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? window.scrollY / max : 0;
      var show = progress >= SCROLL_THRESHOLD;

      if (show === barVisible) return;
      barVisible = show;
      bar.classList.toggle("is-visible", show);
      // Reserve space so the bar doesn't cover the page bottom.
      document.body.style.paddingBottom = show ? bar.offsetHeight + "px" : "";
    };

    // rAF-throttled scroll handler.
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          ticking = false;
          updateBar();
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", updateBar);
    updateBar();
  }

  /* ============================================================
     3. Spin-wheel flow (ported from the original jQuery main.js)
     ============================================================ */

  // jQuery's default "swing" easing.
  function swing(p) {
    return 0.5 - Math.cos(p * Math.PI) / 2;
  }

  function animate(durationMs, step, done) {
    var start = performance.now();
    var frame = function (now) {
      var t = Math.min(1, (now - start) / durationMs);
      step(swing(t));
      if (t < 1) requestAnimationFrame(frame);
      else if (done) done();
    };
    requestAnimationFrame(frame);
  }

  // $(el).slideUp() — animate height to 0, then display:none.
  function slideUp(el) {
    var h = el.offsetHeight;
    el.style.overflow = "hidden";
    animate(
      400,
      function (p) {
        el.style.height = Math.round(h * (1 - p)) + "px";
      },
      function () {
        el.style.display = "none";
        el.style.height = "";
        el.style.overflow = "";
      }
    );
  }

  // $(el).slideDown() — display:block, animate height 0 → auto.
  function slideDown(el) {
    el.style.display = "block";
    var target = el.scrollHeight;
    el.style.overflow = "hidden";
    el.style.height = "0px";
    animate(
      400,
      function (p) {
        el.style.height = Math.round(target * p) + "px";
      },
      function () {
        el.style.height = "";
        el.style.overflow = "";
      }
    );
  }

  // $(el).fadeOut().
  function fadeOut(el) {
    animate(
      400,
      function (p) {
        el.style.opacity = String(1 - p);
      },
      function () {
        el.style.display = "none";
        el.style.opacity = "";
      }
    );
  }

  var wheel = document.querySelector(".wheel-img");
  var resultWrapper = document.querySelector(".spin-result-wrapper");
  var cursor = document.querySelector(".cursor-text");
  var spinWrapper = document.querySelector(".spin-wrapper");
  var form = document.querySelector(".form");
  var link = document.querySelector("a.wheel_link");
  var toform = document.getElementById("toform");

  if (wheel && resultWrapper && cursor && spinWrapper && form && link && toform) {
    // $(".cursor-text").click(...) — spin the wheel once, then reveal the
    // popup + offer form on the original 8s/8s/10s schedule.
    cursor.addEventListener("click", function () {
      cursor.style.pointerEvents = "none";
      if (wheel.classList.contains("rotated")) {
        resultWrapper.style.display = "block";
        return;
      }
      wheel.classList.add("super-rotation");
      setTimeout(function () {
        resultWrapper.style.display = "block";
      }, 8000);
      setTimeout(function () {
        slideUp(spinWrapper);
      }, 8000);
      setTimeout(function () {
        slideDown(form);
      }, 10000);
      wheel.classList.add("rotated");
    });

    // $("a.wheel_link").click(...) — dismiss popup, scroll back to #toform.
    link.addEventListener("click", function (e) {
      e.preventDefault();
      fadeOut(resultWrapper);
      var target = toform.getBoundingClientRect().top + window.scrollY;
      var from = window.scrollY;
      animate(800, function (p) {
        window.scrollTo(0, from + (target - from) * p);
      });
    });
  }
})();
