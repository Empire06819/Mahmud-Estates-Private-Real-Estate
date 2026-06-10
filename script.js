gsap.registerPlugin(ScrollTrigger);

      /* Custom cursor */
      const cursor = document.getElementById("cursor");
      const ring = document.getElementById("cursorRing");
      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0;
      document.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
      });
      (function loop() {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        cursor.style.left = mx + "px";
        cursor.style.top = my + "px";
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll("a, button, .property-card").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          cursor.style.width = "20px";
          cursor.style.height = "20px";
          ring.style.width = "56px";
          ring.style.height = "56px";
          ring.style.opacity = "0.3";
        });
        el.addEventListener("mouseleave", () => {
          cursor.style.width = "10px";
          cursor.style.height = "10px";
          ring.style.width = "38px";
          ring.style.height = "38px";
          ring.style.opacity = "0.6";
        });
      });

      /* Navbar scroll */
      const navbar = document.getElementById("navbar");
      window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 60);
      });

      /* Hero parallax */
      const heroBg = document.getElementById("heroBg");
      window.addEventListener("scroll", () => {
        heroBg.style.transform = `scale(1.08) translateY(${window.scrollY * 0.25}px)`;
      });

      /* Hero entrance animation */
      gsap.set(["#heroLine1", "#heroLine2", "#heroLine3"], {
        yPercent: 110,
        opacity: 0,
      });
      gsap.set(["#heroSub", "#heroActions", "#heroScroll", ".hero-eyebrow"], {
        opacity: 0,
        y: 24,
      });

      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroTl
        .to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.8, delay: 0.3 })
        .to("#heroLine1", { yPercent: 0, opacity: 1, duration: 1.1 }, "-=0.4")
        .to("#heroLine2", { yPercent: 0, opacity: 1, duration: 1.1 }, "-=0.85")
        .to("#heroLine3", { yPercent: 0, opacity: 1, duration: 1.1 }, "-=0.85")
        .to("#heroSub", { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
        .to("#heroActions", { opacity: 1, y: 0, duration: 0.8 }, "-=0.55")
        .to("#heroScroll", { opacity: 1, y: 0, duration: 0.8 }, "-=0.5");

      /* Scroll-triggered reveals */
      function revealAll(selector, vars) {
        document.querySelectorAll(selector).forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            onEnter: () =>
              gsap.to(el, {
                ...vars,
                delay: i * 0.07,
                ease: "power3.out",
                duration: 0.9,
              }),
          });
        });
      }

      revealAll(".reveal", { opacity: 1 });
      revealAll(".reveal-up", { opacity: 1, y: 0 });
      revealAll(".reveal-left", { opacity: 1, x: 0 });
      revealAll(".reveal-right", { opacity: 1, x: 0 });

      /* GSAP initial states */
      gsap.set(".reveal-up", { y: 50 });
      gsap.set(".reveal-left", { x: -50 });
      gsap.set(".reveal-right", { x: 50 });

      /* Counter animation */
      function animateCount(el) {
        const target = parseInt(el.dataset.target);
        const dur = 1.8;
        let start = null;
        function step(ts) {
          if (!start) start = ts;
          const pct = Math.min((ts - start) / (dur * 1000), 1);
          const ease = 1 - Math.pow(1 - pct, 3);
          el.textContent = Math.floor(ease * target);
          if (pct < 1) requestAnimationFrame(step);
          else el.textContent = target;
        }
        requestAnimationFrame(step);
      }
      document.querySelectorAll(".count-up").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          once: true,
          onEnter: () => animateCount(el),
        });
      });

      /* Property card stagger */
      document.querySelectorAll(".property-card").forEach((card, i) => {
        gsap.set(card, { opacity: 0, y: 40 });
        ScrollTrigger.create({
          trigger: card,
          start: "top 85%",
          onEnter: () =>
            gsap.to(card, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              delay: i * 0.12,
              ease: "power3.out",
            }),
        });
      });
