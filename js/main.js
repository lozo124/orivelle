// Orivelle advertorial — page interactions.
// The page is otherwise static; these handlers wire up the share buttons so
// they open the correct share dialogs (matching the source's intent).
(function () {
  "use strict";

  var pageUrl = window.location.href;
  var pageTitle = document.title;

  function openShare(url) {
    window.open(url, "_blank", "noopener,noreferrer,width=600,height=600");
  }

  // Facebook / X (Twitter) / Pinterest share buttons
  var shareMap = {
    facebook: function () {
      openShare("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl));
    },
    "x-twitter": function () {
      openShare("https://twitter.com/intent/tweet?url=" + encodeURIComponent(pageUrl) + "&text=" + encodeURIComponent(pageTitle));
    },
    pinterest: function () {
      openShare("https://pinterest.com/pin/create/button/?url=" + encodeURIComponent(pageUrl) + "&description=" + encodeURIComponent(pageTitle));
    },
  };

  Object.keys(shareMap).forEach(function (network) {
    var btn = document.querySelector(".elementor-share-btn_" + network);
    if (btn) {
      btn.addEventListener("click", shareMap[network]);
      btn.style.cursor = "pointer";
    }
  });

  // Floating CTA button — reveal once the viewer has scrolled 30% of the way
  // down the page (30% of the total scrollable distance). Re-evaluated on
  // scroll and resize so the threshold tracks content/viewport changes.
  var floater = document.querySelector(".orivelle-cta-floater");
  if (floater) {
    function scrollThreshold() {
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      return maxScroll * 0.30;
    }
    function updateFloater() {
      if (window.scrollY >= scrollThreshold()) {
        floater.classList.add("is-visible");
      } else {
        floater.classList.remove("is-visible");
      }
    }
    window.addEventListener("scroll", updateFloater, { passive: true });
    window.addEventListener("resize", updateFloater);
    updateFloater();
  }
})();
