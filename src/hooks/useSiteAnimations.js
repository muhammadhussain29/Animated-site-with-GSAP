import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Runs every animation on the page. The elements are found by the ids and classes used in src/components. */
export function useSiteAnimations(containerRef) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const timeouts = [];
    let lastScrollTop = 0;
    let isNavOpen = false;

    const navbar = document.getElementById("navbar");
    const navBtn = document.getElementById("nav-btn");
    const cursor = document.querySelector("#cursor");
    const customCursorTargets = document.querySelectorAll(".custom-cursor");

    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.x - 10,
        y: e.y - 120,
      });
    };

    const onCursorEnter = () => {
      gsap.to(cursor, { display: "flex" });
    };

    const onCursorLeave = () => {
      gsap.to(cursor, { display: "none" });
    };

    document.body.addEventListener("mousemove", onMouseMove);
    customCursorTargets.forEach((element) => {
      element.addEventListener("mouseenter", onCursorEnter);
      element.addEventListener("mouseleave", onCursorLeave);
    });

    const navOnScroll = () => {
      if (!navbar) return;
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      if (scrollTop > lastScrollTop) {
        navbar.style.top = "-100px";
      } else {
        navbar.style.top = "0";
      }
      lastScrollTop = scrollTop;
    };

    window.addEventListener("scroll", navOnScroll);

    const ctx = gsap.context(() => {
      // Loader animation
      gsap.to("#loader", {
        height: 0,
        duration: 1,
        delay: 1.8,
      });

      for (let i = 1; i < 10; i++) {
        timeouts.push(
          setTimeout(() => {
            gsap.from(`.load-img-${i}`, {
              display: "block",
              duration: 0.2,
            });
          }, i * 200)
        );
        timeouts.push(
          setTimeout(() => {
            gsap.to(`.load-img-${i}`, {
              display: "none",
              duration: 0.2,
            });
          }, i * 200 + 200)
        );
      }

      // Nav button opening/closing animation for small screen
      const tlBtn1 = gsap.timeline({ paused: true });
      tlBtn1.to("#nav-btn #line-1", {
        duration: 0.2,
        margin: 0,
      });
      tlBtn1.to("#nav-btn #line-1", {
        duration: 0.7,
        transform: "rotate(45deg) translate(-8px, 3px)",
      });

      const tlBtn2 = gsap.timeline({ paused: true });
      tlBtn2.to("#nav-btn #line-2", {
        duration: 0.2,
        margin: 0,
      });
      tlBtn2.to("#nav-btn #line-2", {
        duration: 0.7,
        transform: "rotate(-45deg) translate(0px, -12px)",
      });

      // Nav show/hide animation for small screen
      const navSmall = gsap.timeline({ paused: true });
      navSmall.to("#nav-small", {
        duration: 0.7,
        x: "0%",
      });
      navSmall.from("#nav-small ul li a", {
        duration: 0.5,
        y: 50,
        stagger: 0.1,
      });

      const onNavBtnClick = () => {
        if (!isNavOpen) {
          tlBtn1.play();
          tlBtn2.play();
          navSmall.play();
          window.removeEventListener("scroll", navOnScroll);
        } else {
          tlBtn1.reverse();
          tlBtn2.reverse();
          navSmall.reverse();
          window.addEventListener("scroll", navOnScroll);
        }
        isNavOpen = !isNavOpen;
      };

      navBtn?.addEventListener("click", onNavBtnClick);

      // Hello animation
      gsap.from("#hero h1 span", {
        duration: 1,
        delay: 2.6,
        y: 60,
        opacity: 0,
        stagger: 0.1,
      });

      // Brand video
      gsap.to("#brand-video", {
        duration: 1,
        width: "100%",
        scrollTrigger: {
          trigger: "#brand-video",
          scrub: 2,
        },
      });

      // Tagline
      gsap.from("#tagline h2 span", {
        duration: 1,
        y: 100,
        delay: 0.5,
        scrollTrigger: {
          trigger: "#tagline h2",
          scrub: 2,
        },
      });

      // Expertise
      gsap.to("#expertise h1", {
        x: "-150%",
        scrollTrigger: {
          trigger: "#expertise",
          start: "top 0%",
          end: "top -400%",
          scrub: 1,
          pin: true,
        },
      });

      // Get in touch
      gsap.from(".last-heading span", {
        duration: 2,
        y: 100,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".last-heading",
          scrub: 2,
        },
      });

      return () => {
        navBtn?.removeEventListener("click", onNavBtnClick);
      };
    }, containerRef);

    return () => {
      ctx.revert();
      timeouts.forEach(clearTimeout);
      document.body.removeEventListener("mousemove", onMouseMove);
      customCursorTargets.forEach((element) => {
        element.removeEventListener("mouseenter", onCursorEnter);
        element.removeEventListener("mouseleave", onCursorLeave);
      });
      window.removeEventListener("scroll", navOnScroll);
    };
  }, [containerRef]);
}
