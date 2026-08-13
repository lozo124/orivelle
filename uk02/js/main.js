/* ==========================================================================
   vamorahome foot-pen-uk/02.html — 页面交互脚本
   1. 动态日期：页眉与署名显示"昨天"的日期（美式格式 Month DD, YYYY）
   2. 底部浮动 CTA：下滑超过页面高度 30% 后出现（桌面端与移动端均生效）
   ========================================================================== */

(function () {
  'use strict';

  /**
   * 1. 动态日期
   * 将 #headerDate 与 #bylineDate 设为昨天（当前日期前一天）的日期，
   * 格式沿用页面现有文案：Month DD, YYYY。
   * HTML 中的静态文案仅为无 JS 环境的回退内容。
   */
  function renderPublishedDate() {
    var date = new Date();
    date.setDate(date.getDate() - 1);

    var months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    var formatted = months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();

    var headerDate = document.getElementById('headerDate');
    if (headerDate) {
      headerDate.textContent = formatted;
    }

    var bylineDate = document.getElementById('bylineDate');
    if (bylineDate) {
      bylineDate.textContent = formatted;
    }
  }

  /**
   * 2. 底部浮动 CTA
   * 滚动位置超过页面总高度的 30% 时给 #floatingCta 加 .visible，
   * 回滚到 30% 以上则隐藏。
   */
  var FLOATING_CTA_TRIGGER = 0.3; // 页面高度的 30%

  function initFloatingCta() {
    var floating = document.getElementById('floatingCta');
    if (!floating) {
      return;
    }

    function update() {
      var pageHeight = document.documentElement.scrollHeight;
      if (window.scrollY >= pageHeight * FLOATING_CTA_TRIGGER) {
        floating.classList.add('visible');
      } else {
        floating.classList.remove('visible');
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    update(); // 处理刷新时已处于 30% 以下的情况
  }

  renderPublishedDate();
  initFloatingCta();
})();
