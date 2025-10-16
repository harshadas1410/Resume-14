// script.js (jQuery)
$(function () {
    // mobile nav toggle
    $("#mobile-menu-btn").on("click", function () {
      $("#mobile-nav").slideToggle(220);
    });
  
    // Smooth scroll for internal links
    $('a[href^="#"]').on("click", function (e) {
      var target = $(this.getAttribute("href"));
      if (target.length) {
        e.preventDefault();
        $("html,body").animate({ scrollTop: target.offset().top - 80 }, 600);
      }
    });
  
    // small typing intro effect (simple)
    // Updated phrases to reflect Harsha B's profile
    const phrases = ["Web Developer", "Entrepreneur", "IEEE Chair Person", "3rd Year B.E. CSE"];
    let idx = 0,
      subIdx = 0,
      forward = true;
    function typeLoop() {
      // Assuming you use a class like .hero-sub in your HTML for the typing effect
      let txt = phrases[idx].slice(0, subIdx);
      $(".hero-sub").text(txt);
      if (forward) subIdx++;
      else subIdx--;
      if (subIdx === phrases[idx].length + 1) {
        forward = false;
        setTimeout(typeLoop, 900);
        return;
      }
      if (subIdx === 0) {
        forward = true;
        idx = (idx + 1) % phrases.length;
      }
      setTimeout(typeLoop, forward ? 80 : 40);
    }
    setTimeout(typeLoop, 600);
  
    // contact form (front-end demo)
    // Note: The contact form logic for index.html uses vanilla JS and EmailJS,
    // so this jQuery version is a simplified placeholder/demo if used elsewhere.
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      var name = $("#name").val();
      alert(
        "Thanks, " +
          (name ? name : "there") +
          "! Your message was received (demo)."
      );
      $(this)[0].reset();
    });
  });