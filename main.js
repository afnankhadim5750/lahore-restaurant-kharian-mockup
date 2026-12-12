(function(){
  "use strict";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("load", function(){ if (!location.hash) window.scrollTo(0,0); });

  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    toggle.addEventListener("click", function(){
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });
    menu.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){
        menu.hidden = true;
        toggle.setAttribute("aria-expanded","false");
        toggle.innerHTML = '<i class="bi bi-list"></i>';
      });
    });
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var ro = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, {threshold: 0.12});
    revealEls.forEach(function(el){ ro.observe(el); });
  }

  var navLinks = document.querySelectorAll(".main-nav a");
  var sections = [];
  navLinks.forEach(function(a){
    var id = a.getAttribute("href");
    if (id && id.charAt(0) === "#") { var s = document.querySelector(id); if (s) sections.push({a:a, s:s}); }
  });
  if ("IntersectionObserver" in window && sections.length) {
    var so = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          sections.forEach(function(x){ x.a.classList.toggle("active", x.s === e.target); });
        }
      });
    }, {rootMargin: "-40% 0px -55% 0px"});
    sections.forEach(function(x){ so.observe(x.s); });
  }

  document.querySelectorAll(".faq-q").forEach(function(btn){
    btn.addEventListener("click", function(){
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-q").forEach(function(b){
        b.setAttribute("aria-expanded","false");
        if (b.nextElementSibling) b.nextElementSibling.hidden = true;
      });
      if (!open) { btn.setAttribute("aria-expanded","true"); panel.hidden = false; }
    });
  });

  var items = Array.prototype.slice.call(document.querySelectorAll(".g-item"));
  var lb = document.getElementById("lightbox");
  if (lb && items.length) {
    var img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), idx = 0, lastFocus = null;
    function show(i){
      idx = (i + items.length) % items.length;
      img.src = items[idx].getAttribute("data-full");
      img.alt = items[idx].querySelector("img").alt;
      cap.textContent = items[idx].getAttribute("data-caption") || "";
    }
    function open(i){ lastFocus = document.activeElement; show(i); lb.hidden = false; lb.querySelector(".lb-close").focus(); document.body.style.overflow = "hidden"; }
    function close(){ lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
    items.forEach(function(it, i){ it.addEventListener("click", function(){ open(i); }); });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function(){ show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function(){ show(idx + 1); });
    lb.addEventListener("click", function(e){ if (e.target === lb) close(); });
    document.addEventListener("keydown", function(e){
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }
})();
