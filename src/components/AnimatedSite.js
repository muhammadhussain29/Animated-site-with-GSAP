"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const NAV_LINKS = ["Projects", "Expertise", "The team", "Contact"];

const LOADER_IMAGES = Array.from({ length: 9 }, (_, idx) => ({
  id: idx + 1,
  src: `/asset/loader-${idx + 1}-removebg-preview.png`,
}));

const PARTNER_LOGOS = Array.from({ length: 24 }, (_, idx) => ({
  id: idx + 1,
  src: `/asset/part-${idx + 1}.svg`,
}));

const EXPERTISE_COLUMNS = [
  {
    title: "STRATEGY & IDEAS",
    items: [
      "Positioning",
      "Brand platform",
      "Digital strategy",
      "Social strategy",
      "Content Marketing",
    ],
  },
  {
    title: "BRAND IDENTITY",
    items: [
      "Logo",
      "Graphic identity",
      "graphical charter",
      "Editorial charter",
      "Content creation",
      "Social media guidelines",
    ],
  },
  {
    title: "DIGITAL EXPERIENCE",
    items: [
      "UI design",
      "Audit and UX design",
      "Showcase site",
      "E-commerce site",
      "Web application",
      "Mobile app",
    ],
  },
];

export default function AnimatedSite() {
  const containerRef = useRef(null);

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
  }, []);

  return (
    <div ref={containerRef}>
      {/* Cursor */}
      <div
        id="cursor"
        className="w-16 z-10 h-16 rounded-full cursor-default bg-black text-white hidden fixed justify-center items-center text-3xl pointer-events-none"
      >
        &rarr;
      </div>

      {/* Loader */}
      <div
        id="loader"
        className="flex justify-center items-center bg-orange-200 h-screen w-screen z-30 fixed top-0 overflow-hidden"
      >
        {LOADER_IMAGES.map((img) => (
          <img
            key={img.id}
            className={`load-img-${img.id} hidden`}
            src={img.src}
            alt=""
          />
        ))}
      </div>

      {/* Navbar */}
      <nav
        id="navbar"
        className="fixed top-0 w-full bg-black flex justify-between items-center p-5 z-20 transition-all"
      >
        <div className="logo">
          <img className="w-16" src="/asset/logo.jpg" alt="We Think Elastic" />
        </div>
        <div id="nav-btn" className="open block md:hidden cursor-pointer">
          <div id="line-1" className="h-1 w-10 my-2 bg-orange-200" />
          <div id="line-2" className="h-1 w-10 my-2 bg-orange-200" />
        </div>
        <ul className="gap-20 text-xl px-5 md:flex hidden">
          {NAV_LINKS.map((label) => (
            <li key={label}>
              <a className="text-orange-200 hover:text-orange-400" href="#">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Nav for small screen */}
      <nav
        id="nav-small"
        className="fixed flex flex-col justify-between bg-black z-10 h-screen w-screen -translate-y-24 pt-36 pb-10 translate-x-full"
      >
        <ul className="flex flex-col gap-5 text-4xl font-medium px-10 uppercase">
          {NAV_LINKS.map((label) => (
            <li key={label} className="overflow-hidden">
              <a
                className="inline-block text-orange-200 hover:text-orange-400"
                href="#"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div>
          <p className="text-lg text-orange-200 px-10">
            uncafe@wethinkelastic.com
          </p>
          <p className="text-lg text-orange-200 px-10">01 71 11 35 46</p>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="text-center my-24 content-center">
        <h1 className="text-center text-orange-200 large-text font-black">
          <span>H</span>
          <span>e</span>
          <span>l</span>
          <span>l</span>
          <span>o</span>
        </h1>
        <h4 className="text-orange-200 md:text-4xl text-xl capitalize mt-20">
          WE ARE THE TEAM
        </h4>
        <h4 className="text-orange-200 md:text-4xl text-xl capitalize mb-20">
          WE THINK ELASTIC
        </h4>
      </section>

      {/* Brand video */}
      <section className="text-center md:h-screen relative">
        <video
          id="brand-video"
          className="w-96 mx-auto"
          src="/asset/video-start.mp4"
          loop
          autoPlay
          muted
          playsInline
        />
      </section>

      {/* Tagline */}
      <section
        id="tagline"
        className="lg:mt-52 md:mt-0 mt-20 xl:ml-72 lg:ml-40 md:ml-20 ml-0 md:items-start items-center flex flex-col"
      >
        <h2 className="sub-line text-left text-orange-200 overflow-hidden roboto">
          <span className="inline-block">
            <span className="small">we</span> HELP
          </span>
        </h2>
        <h2 className="sub-line text-left text-orange-200 overflow-hidden roboto">
          <span className="inline-block">MARKS</span>
        </h2>
        <h2 className="sub-line text-left text-orange-200 overflow-hidden roboto">
          <span className="inline-block">
            <span className="small">to</span> GROW
          </span>
        </h2>
        <h2 className="sub-line text-left text-orange-200 overflow-hidden roboto">
          <span className="inline-block">FASTER</span>
        </h2>
        <p className="md:self-end md:bottom-28 md:relative md:text-left my-10 text-center text-orange-200 lg:text-xl text-lg w-80">
          THANKS TO STORYTELLING IMPACTING AN IDENTITY STRONG VISUAL INTERFACES
          ULTRA SMOOTH DIGITAL
        </p>
      </section>

      {/* Projects */}
      <section className="mb-60 mx-10 flex flex-col justify-center items-center">
        <div className="flex md:flex-row flex-col justify-between items-end">
          <div className="md:mr-32 md:-translate-y-14 md:w-2/3">
            <div className="relative overflow-hidden hover:m-3 transition-all">
              <video
                className="custom-cursor inline-block hover:scale-110 transition-all"
                src="/asset/p-1.mp4"
                loop
                autoPlay
                muted
                playsInline
              />
            </div>
            <p className="text-white text-lg uppercase mt-4">hec paris iec</p>
            <h5 className="text-white text-xl capitalize">
              branding, digital, strategy
            </h5>
          </div>
          <div className="md:ml-32 md:w-2/4">
            <div className="overflow-hidden hover:m-3 transition-all">
              <img
                className="custom-cursor inline-block hover:scale-110 transition-all"
                src="/asset/p-2.webp"
                alt="White Coffee"
              />
            </div>
            <p className="text-white text-lg uppercase mt-4">WHITE COFFEE</p>
            <h5 className="text-white text-xl capitalize">
              Branding, Strategy
            </h5>
          </div>
        </div>

        <div className="mt-10 flex md:flex-row flex-col justify-between items-start">
          <div className="md:w-2/4 md:-translate-y-10 md:mr-32">
            <div className="overflow-hidden hover:m-3 transition-all">
              <video
                className="custom-cursor inline-block hover:scale-110 transition-all"
                src="/asset/p-3.mp4"
                loop
                autoPlay
                muted
                playsInline
              />
            </div>
            <p className="text-white text-lg uppercase mt-4">BEEV</p>
            <h5 className="text-white text-xl capitalize">
              branding, digital, strategy
            </h5>
          </div>
          <div className="md:ml-32 md:translate-y-28 md:w-2/3">
            <div className="overflow-hidden hover:m-3 transition-all">
              <img
                className="custom-cursor inline-block hover:scale-110 transition-all"
                src="/asset/p-4.webp"
                alt="Peugeot"
              />
            </div>
            <p className="text-white text-lg uppercase mt-4">peugeot</p>
            <h5 className="text-white text-xl capitalize">branding</h5>
          </div>
        </div>

        <div className="mt-24 flex justify-center items-start">
          <div className="md:w-3/6 md:translate-y-20">
            <div className="overflow-hidden hover:m-3 transition-all">
              <img
                className="custom-cursor inline-block hover:scale-110 transition-all"
                src="/asset/p-5.webp"
                alt="Kreme"
              />
            </div>
            <p className="text-white text-lg uppercase mt-4">kreme</p>
            <h5 className="text-white text-xl capitalize">
              branding, strategy
            </h5>
          </div>
        </div>

        <div className="oval text-orange-200 translate-y-40">
          <button className="uppercase md:text-lg text-sm text-center text-orange-200">
            discover all <br />
            our projects
          </button>
        </div>
      </section>

      {/* Expertise */}
      <section
        id="expertise"
        className="bg-indigo-300 h-screen w-screen overflow-x-hidden px-20 content-center"
      >
        <h1 className="text-center text-black large-text uppercase font-semibold">
          expertise
        </h1>
      </section>
      <section className="bg-indigo-300 -translate-y-1">
        <div className="flex flex-col md:flex-row justify-between py-36 lg:px-28 px-10">
          {EXPERTISE_COLUMNS.map((col) => (
            <div key={col.title}>
              <h5 className="md:text-3xl text-2xl mb-3 mt-8 font-medium">
                {col.title}
              </h5>
              {col.items.map((item) => (
                <p key={item} className="md:text-2xl text-lg text-gray-600">
                  {item}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="flex justify-around items-center flex-wrap">
        {PARTNER_LOGOS.map((logo) => (
          <img
            key={logo.id}
            src={logo.src}
            alt=""
            className="lg:mx-28 lg:my-20 mx-5 my-10"
          />
        ))}
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-orange-200 px-10">
        <h2 className="last-heading xl:text-8xl lg:text-7xl md:text-6xl text-4xl text-center overflow-hidden roboto">
          <span className="inline-block">YOU HAVE A BEAUTIFUL</span>
        </h2>
        <h2 className="last-heading xl:text-8xl lg:text-7xl md:text-6xl text-4xl text-center overflow-hidden roboto">
          <span className="inline-block">
            PROJECT? LET&apos;S TALK ABOUT IT{" "}
          </span>
        </h2>
        <h2 className="last-heading xl:text-8xl lg:text-7xl md:text-6xl text-4xl text-center overflow-hidden roboto">
          <span className="inline-block">
            AROUND A <span className="underline decoration-4">GOOD COFFEE</span>{" "}
          </span>
        </h2>

        <div className="md:w-80 md:h-80 w-40 h-40 overflow-hidden mx-auto mt-12 flex justify-center items-end">
          <img src="/asset/gif.gif" alt="" />
        </div>
      </section>

      {/* Footer */}
      <footer className="md:pt-32 pt-10 px-12">
        <h2 className="xl:text-8xl lg:text-7xl md:text-5xl text-2xl roboto text-orange-200/50">
          FOLLOWING /{" "}
          <span className="text-orange-200 overflow-x-hidden decoration-4 underline">
            PROJECTS
          </span>
        </h2>
        <div className="flex md:flex-row flex-col md:justify-between md:items-center text-orange-200 md:mt-16 mt-8 md:mb-10 mb-8">
          <p className="text-sm">© 2024 WETHINKELASTIC</p>
          <p className="text-sm hover:text-orange-300">OUR NEWS</p>
          <p className="text-sm hover:text-orange-300">
            UNCAFE@WETHINKELASTIC.COM
          </p>
          <p className="text-sm hover:text-orange-300">COOKIES</p>
          <p className="text-sm hover:text-orange-300">LEGAL NOTICE</p>
        </div>
      </footer>
    </div>
  );
}
