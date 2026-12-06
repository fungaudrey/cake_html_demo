/**
 * 如意烘焙 Ruyi Bakery — 主腳本 (js/main.js)
 * 功能：
 * 1. 手機版選單開關
 * 2. 產品頁分類篩選
 * 3. GTM / GA4 dataLayer 事件追蹤：whatsapp_click
 * 4. 頁尾年份自動更新
 */

(function () {
  "use strict";

  // 確保全域 dataLayer 存在（方便預留接駁 Google Tag Manager）
  window.dataLayer = window.dataLayer || [];

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initProductFilter();
    initWhatsAppTracking();
    initFooterYear();
  });

  /**
   * 1. 手機版導覽列切換
   */
  function initMobileNav() {
    var toggleBtn = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggleBtn || !nav) return;

    toggleBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /**
   * 2. 產品頁分類篩選（純原生 JS）
   */
  function initProductFilter() {
    var filterButtons = document.querySelectorAll(".filter-btn");
    var productCards = document.querySelectorAll(".product-card[data-category]");
    if (!filterButtons.length || !productCards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        productCards.forEach(function (card) {
          var cardCat = card.getAttribute("data-category");
          if (category === "all" || cardCat === category) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  /**
   * 3. GA4 / GTM 自訂事件：whatsapp_click
   * 觸發條件：點擊任何 WhatsApp 落單或查詢連結 (wa.me)
   * GTM 設定提示：建立自訂事件觸發條件，事件名稱填寫 whatsapp_click
   */
  function initWhatsAppTracking() {
    var waLinks = document.querySelectorAll('a[href*="wa.me"], a[data-wa-order]');
    if (!waLinks.length) return;

    waLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        var productName = link.getAttribute("data-product") || "一般查詢 / 訂購";
        var buttonLocation = link.getAttribute("data-location") || "unknown";
        var priceRaw = link.getAttribute("data-price");

        var payload = {
          event: "whatsapp_click",
          button_location: buttonLocation,
          product_name: productName,
          page_path: window.location.pathname,
          page_title: document.title,
          link_url: link.href
        };

        if (priceRaw) {
          payload.currency = "HKD";
          payload.value = Number(priceRaw);
        }

        window.dataLayer.push(payload);

        // 本地開發測試時可於 Console 檢視 dataLayer 推送結果
        if (
          window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1"
        ) {
          console.log("[dataLayer push]", payload);
        }
      });
    });
  }

  /**
   * 4. 自動更新版權年份
   */
  function initFooterYear() {
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }
})();
