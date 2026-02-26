/* ========================================
   CHITRAPOTLI — Script
   ======================================== */
(function () {
  'use strict';

  var lenisInstance = null;

  /* ---------- Custom Cursor ---------- */
  var cursor = document.getElementById('cursor');
  var cx = 0, cy = 0, mx = 0, my = 0;

  if (cursor && matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
    });

    (function cursorLoop() {
      cx += (mx - cx) * 0.15;
      cy += (my - cy) * 0.15;
      cursor.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)';
      requestAnimationFrame(cursorLoop);
    })();

    document.querySelectorAll('[data-hover]').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('hover'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('hover'); });
    });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  /* ---------- Preloader ---------- */
  window.addEventListener('load', function () {
    var pre = document.getElementById('preloader');
    if (pre) {
      setTimeout(function () {
        pre.style.opacity = '0';
        setTimeout(function () { pre.style.display = 'none'; }, 600);
      }, 800);
    }
  });

  /* ---------- Announcement Bar ---------- */
  var announcement = document.getElementById('announcement');
  var announcementTrack = document.getElementById('announcementTrack');
  var announcementClose = document.getElementById('announcementClose');

  // Rotating messages
  if (announcementTrack) {
    var msgs = announcementTrack.querySelectorAll('.announcement-msg');
    var currentMsg = 0;

    if (msgs.length > 1) {
      setInterval(function () {
        msgs[currentMsg].classList.remove('active');
        currentMsg = (currentMsg + 1) % msgs.length;
        msgs[currentMsg].classList.add('active');
      }, 4000);
    }
  }

  // Dismiss
  if (announcementClose && announcement) {
    announcementClose.addEventListener('click', function () {
      announcement.classList.add('hidden');
      var nav = document.getElementById('nav');
      if (nav) nav.classList.add('no-announcement');
    });
  }

  /* ---------- Nav Scroll ---------- */
  var nav = document.getElementById('nav');
  var hero = document.getElementById('hero');

  function updateNav() {
    if (!nav || !hero) return;
    var heroH = hero.offsetHeight;
    if (window.scrollY > heroH * 0.6) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ---------- Mobile Menu ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------- Smooth Scroll (uses Lenis when available) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: 0 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Hero Slideshow (Horizontal Slide) ---------- */
  var heroSlidesContainer = document.getElementById('heroSlides');
  var slides = heroSlidesContainer ? heroSlidesContainer.querySelectorAll('.hero-slide') : [];
  var progressBar = document.getElementById('heroProgressBar');
  var heroTagline = document.getElementById('heroTagline');

  var taglines = [
    'Indian Folk Art-Inspired. Museum-Grade Canvas. Your Wall.',
    'From the villages of India to walls around the world.',
    'Ancient traditions, reimagined for contemporary spaces.',
    'Each piece carries a story older than a thousand years.',
    'Pichwai-Inspired. Madhubani-Inspired. Warli-Inspired. Gond-Inspired.'
  ];

  var current = 0;
  var interval = 5000;
  var progressStart = null;

  function moveToSlide(index) {
    if (heroSlidesContainer) {
      heroSlidesContainer.style.transform = 'translateX(-' + (index * 100) + '%)';
    }
  }

  function animateProgress(timestamp) {
    if (!progressStart) progressStart = timestamp;
    var elapsed = timestamp - progressStart;
    var pct = Math.min((elapsed / interval) * 100, 100);
    if (progressBar) progressBar.style.width = pct + '%';
    if (pct < 100) {
      requestAnimationFrame(animateProgress);
    }
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    moveToSlide(current);

    // Update tagline
    if (heroTagline) {
      heroTagline.classList.remove('visible');
      setTimeout(function () {
        heroTagline.textContent = taglines[current % taglines.length];
        heroTagline.classList.add('visible');
      }, 300);
    }

    progressStart = null;
    requestAnimationFrame(animateProgress);
  }

  if (slides.length > 1) {
    // Set initial position
    moveToSlide(0);

    // Initial tagline reveal
    if (heroTagline) {
      setTimeout(function () { heroTagline.classList.add('visible'); }, 600);
    }
    progressStart = null;
    requestAnimationFrame(animateProgress);
    setInterval(nextSlide, interval);
  } else if (heroTagline) {
    setTimeout(function () { heroTagline.classList.add('visible'); }, 600);
  }

  /* ---------- Scroll Reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  var imgRevealEls = document.querySelectorAll('[data-img-reveal]');

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(function () {
          el.classList.add('visible');
        }, delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) { revealObserver.observe(el); });
  imgRevealEls.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Animated Counter ---------- */
  var countEls = document.querySelectorAll('[data-count]');
  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var duration = 1600;
        var startTime = null;

        function tick(ts) {
          if (!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target;
          }
        }
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  countEls.forEach(function (el) { countObserver.observe(el); });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
      });

      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Newsletter ---------- */
  var form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      if (input && input.value) {
        input.value = '';
        var btn = form.querySelector('button');
        if (btn) {
          btn.textContent = 'Thank you!';
          setTimeout(function () { btn.textContent = 'Subscribe'; }, 3000);
        }
      }
    });
  }

  /* ---------- Sticky Mobile CTA ---------- */
  var stickyCta = document.getElementById('stickyCta');
  if (stickyCta && hero) {
    function updateStickyCta() {
      if (window.scrollY > hero.offsetHeight * 0.8) {
        stickyCta.classList.add('visible');
      } else {
        stickyCta.classList.remove('visible');
      }
    }
    window.addEventListener('scroll', updateStickyCta, { passive: true });
    updateStickyCta();
  }

  /* ---------- Dynamic Delivery Date ---------- */
  var deliveryEls = document.querySelectorAll('.delivery-date');
  if (deliveryEls.length) {
    var deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 12);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var formatted = months[deliveryDate.getMonth()] + ' ' + deliveryDate.getDate();
    deliveryEls.forEach(function (el) {
      el.textContent = formatted;
    });
  }

  /* ---------- WhatsApp Float (show after scroll) ---------- */
  var whatsappFloat = document.getElementById('whatsappFloat');
  if (whatsappFloat && hero) {
    function updateWhatsapp() {
      if (window.scrollY > hero.offsetHeight * 0.5) {
        whatsappFloat.classList.add('visible');
      } else {
        whatsappFloat.classList.remove('visible');
      }
    }
    window.addEventListener('scroll', updateWhatsapp, { passive: true });
    updateWhatsapp();
  }

  /* ---------- Parallax Images ---------- */
  var parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length && matchMedia('(pointer: fine)').matches) {
    var ticking = false;
    function updateParallax() {
      var scrollY = window.scrollY;
      var winH = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        // Only animate when in viewport
        if (rect.bottom > 0 && rect.top < winH) {
          var center = rect.top + rect.height / 2;
          var offset = (center - winH / 2) / winH;
          var img = el.querySelector('img');
          if (img) {
            img.style.transform = 'translateY(' + (offset * -30) + 'px) scale(1.05)';
          }
        }
      });
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
    updateParallax();
  }

  /* ---------- Stagger Indices for Grid Items ---------- */
  function assignStagger(selector) {
    var items = document.querySelectorAll(selector);
    items.forEach(function (item, i) {
      item.style.setProperty('--stagger', i);
      if (!item.hasAttribute('data-reveal')) {
        item.setAttribute('data-reveal', '');
        revealObserver.observe(item);
      }
    });
  }

  assignStagger('.works-grid .work');
  assignStagger('.craft-grid .craft-step');
  assignStagger('.reviews-grid .review-card');
  assignStagger('.trust-grid .trust-item');

  /* ---------- Lenis Smooth Scroll ---------- */
  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.1,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 2
    });
    document.documentElement.classList.add('lenis');
    function lenisRaf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(lenisRaf);
    }
    requestAnimationFrame(lenisRaf);
  }

  /* ---------- Scroll Progress Bar ---------- */
  var scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    function updateProgress() {
      var scrollH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = scrollH > 0 ? (window.scrollY / scrollH) * 100 : 0;
      scrollProgress.style.width = pct + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ---------- Back to Top ---------- */
  var backToTop = document.getElementById('backToTop');
  if (backToTop && hero) {
    function updateBackToTop() {
      if (window.scrollY > hero.offsetHeight) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', function () {
      if (lenisInstance) {
        lenisInstance.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  /* ---------- Product Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxOverlay = document.getElementById('lightboxOverlay');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxType = document.getElementById('lightboxType');
  var lightboxPrice = document.getElementById('lightboxPrice');
  var lightboxCompare = document.getElementById('lightboxCompare');
  var lightboxUsd = document.getElementById('lightboxUsd');
  var lightboxCta = document.getElementById('lightboxCta');

  function openLightbox(work) {
    if (!lightbox) return;
    var img = work.querySelector('.work-img img');
    var title = work.querySelector('h3');
    var type = work.querySelector('.work-type');
    var price = work.querySelector('.work-price');
    var compare = work.querySelector('.work-compare');
    var usd = work.querySelector('.work-usd');
    var href = work.getAttribute('href');

    if (lightboxImg && img) { lightboxImg.src = img.src; lightboxImg.alt = img.alt; }
    if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;
    if (lightboxType && type) lightboxType.textContent = type.textContent;
    if (lightboxPrice && price) lightboxPrice.innerHTML = price.innerHTML;
    if (lightboxCompare && compare) lightboxCompare.innerHTML = compare.innerHTML;
    if (lightboxUsd && usd) lightboxUsd.textContent = usd.textContent;
    if (lightboxCta && href) lightboxCta.href = href;

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Intercept product card clicks to open lightbox instead
  document.querySelectorAll('.work[data-category]').forEach(function (work) {
    work.addEventListener('click', function (e) {
      e.preventDefault();
      openLightbox(work);
    });
  });

  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---------- Filter Tabs ---------- */
  var filterTabs = document.querySelectorAll('.filter-tab');
  var works = document.querySelectorAll('.work[data-category]');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');

      filterTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      works.forEach(function (work) {
        if (filter === 'all' || work.getAttribute('data-category') === filter) {
          work.classList.remove('filter-hidden');
        } else {
          work.classList.add('filter-hidden');
        }
      });
    });
  });

  /* ---------- Image Hover Zoom ---------- */
  if (matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.work-img').forEach(function (imgWrap) {
      imgWrap.addEventListener('mouseenter', function () {
        imgWrap.classList.add('zooming');
      });
      imgWrap.addEventListener('mouseleave', function () {
        imgWrap.classList.remove('zooming');
      });
      imgWrap.addEventListener('mousemove', function (e) {
        var rect = imgWrap.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        var img = imgWrap.querySelector('img');
        if (img) {
          img.style.transformOrigin = x + '% ' + y + '%';
        }
      });
    });
  }

  /* ---------- Split Text Animation ---------- */
  var splitTargets = document.querySelectorAll('[data-split-text]');
  splitTargets.forEach(function (el) {
    var text = el.textContent;
    var words = text.split(' ');
    el.innerHTML = '';
    words.forEach(function (word, i) {
      var outer = document.createElement('span');
      outer.className = 'split-word';
      var inner = document.createElement('span');
      inner.className = 'split-word-inner';
      inner.textContent = word + '\u00A0';
      inner.style.transitionDelay = (i * 60) + 'ms';
      outer.appendChild(inner);
      el.appendChild(outer);
    });
  });

  var splitObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('split-text-visible');
        splitObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  splitTargets.forEach(function (el) { splitObserver.observe(el); });

  /* ---------- Section Dividers ---------- */
  var dividers = document.querySelectorAll('.section-divider');
  var dividerObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        dividerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  dividers.forEach(function (d) { dividerObserver.observe(d); });

  /* ---------- Art Form Tooltips ---------- */
  var tooltipData = {
    'Madhubani-Inspired': 'Inspired by Madhubani: Ancient painting tradition from Mithila, Bihar. Known for intricate geometric patterns and nature motifs. Over 2,500 years old.',
    'Gond-Inspired': 'Inspired by Gond: Tribal art from Madhya Pradesh. Rich in dots, dashes, and vivid depictions of flora and fauna. Practiced by the Gond people for centuries.',
    'Pichwai-Inspired': 'Inspired by Pichwai: Devotional cloth paintings from Nathdwara, Rajasthan. Traditionally depicting Lord Krishna. Over 400 years of heritage.',
    'Warli-Inspired': 'Inspired by Warli: Minimalist tribal art from Maharashtra. Recognizable by simple geometric shapes depicting daily life and rituals. Over 2,000 years old.',
    'Vastu-Inspired': 'Inspired by Vastu principles: Art designed to bring positive energy and balance to living spaces, rooted in ancient Indian architectural philosophy.'
  };

  document.querySelectorAll('.work-type').forEach(function (el) {
    var text = el.textContent.trim();
    if (tooltipData[text]) {
      el.setAttribute('data-tooltip', tooltipData[text]);
    } else {
      el.setAttribute('data-tooltip', '');
    }
  });

  /* ---------- Blur-Up Image Loading ---------- */
  document.querySelectorAll('.work-img img, .insitu-item img, .heritage-image img, .craft-img img, .review-img img').forEach(function (img) {
    if (!img.complete) {
      img.classList.add('img-loading');
      img.addEventListener('load', function () {
        img.classList.remove('img-loading');
      });
    }
  });

  /* ---------- Section Header Line Trigger ---------- */
  var sectionHeaders = document.querySelectorAll('.section-header');
  var headerObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        headerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  sectionHeaders.forEach(function (sh) {
    headerObserver.observe(sh);
  });

})();
