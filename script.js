/* ============================================================
   한국정보보안기술원(KOIST) — script.js
   기능: 모바일 메뉴 토글, FAQ 아코디언, 맨 위로 버튼
   (외부 라이브러리 없음)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 모바일 내비게이션 토글 ---------- */
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");

  function closeNav() {
    if (!navToggle || !primaryNav) return;
    navToggle.classList.remove("is-open");
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "메뉴 열기");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
    });

    /* 메뉴 내 링크 클릭 시 자동으로 닫기 */
    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  /* ---------- FAQ 아코디언 ---------- */
  var faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var answer = item.querySelector(".faq-a");
    if (!btn || !answer) return;

    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("is-open");

      /* 다른 항목 닫기 (한 번에 하나만 열림) */
      faqItems.forEach(function (other) {
        if (other === item) return;
        other.classList.remove("is-open");
        var oa = other.querySelector(".faq-a");
        var ob = other.querySelector(".faq-q");
        if (oa) oa.style.maxHeight = null;
        if (ob) ob.setAttribute("aria-expanded", "false");
      });

      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      answer.style.maxHeight = willOpen ? answer.scrollHeight + "px" : null;
    });
  });

  /* 창 크기 변경 시 열린 답변 높이 재계산 */
  window.addEventListener("resize", function () {
    document.querySelectorAll(".faq-item.is-open .faq-a").forEach(function (a) {
      a.style.maxHeight = a.scrollHeight + "px";
    });
  });

  /* ---------- 맨 위로 버튼 ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 480) {
        toTop.classList.add("is-visible");
      } else {
        toTop.classList.remove("is-visible");
      }
    }, { passive: true });
  }
})();
