import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faCode,
  faEye,
  faXmark,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import Typed from "typed.js";

// CV-র পাথ একটাই জায়গায় রাখলাম। public/files/ এর আসল ফাইলনামের সাথে মিলিয়ে নিন
const CV_URL = "/files/Cv_of_Md.Shimul mia.pdf";
const CV_FILENAME = "Cv_of_Md.Shimul mia.pdf";

const Banner = () => {
  const typedElement = useRef(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [cvExists, setCvExists] = useState(true);

  useEffect(() => {
    if (!typedElement.current) return;

    const typed = new Typed(typedElement.current, {
      strings: [
        "React & Next.js",
        "Node.js & MongoDB",
        "Full-Stack Web Apps",
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      startDelay: 500,
      loop: true,
      cursorChar: "|",
      smartBackspace: true,
      shuffle: false,
      fadeOut: false,
      fadeOutDelay: 100,
      loopCount: Infinity,
      showCursor: true,
      autoInsertCss: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  // মডাল খোলার আগে ফাইল আসলেই PDF কি না চেক করে
  const openCv = async () => {
    try {
      const res = await fetch(CV_URL, { method: "HEAD" });
      const type = res.headers.get("content-type") || "";
      setCvExists(res.ok && type.includes("pdf"));
    } catch {
      setCvExists(false);
    }
    setCvOpen(true);
  };

  // Esc চাপলে মডাল বন্ধ + মডাল খোলা থাকলে পেছনের স্ক্রল বন্ধ
  useEffect(() => {
    if (!cvOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setCvOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [cvOpen]);

  const socialLinks = [
    { icon: faGithub, url: "https://github.com/Shimul-DIU", label: "GitHub" },
    {
      icon: faLinkedin,
      url: "https://www.linkedin.com/in/md-shimul-71a4b3319/",
      label: "LinkedIn",
    },
    {
      icon: faFacebook,
      url: "https://www.facebook.com/shimul.mia.79462/",
      label: "Facebook",
    },
    {
      icon: faCode,
      url: "https://leetcode.com/u/MdShimul/",
      label: "LeetCode",
    },
  ];

  return (
    <div className="w-full">
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-3 lg:px-8 lg:pb-8 lg:pt-4">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#4de0d0]/20 bg-[#4de0d0]/[0.07] px-4 py-2 text-xs text-[#c7d5d8]">
              <span className="h-2 w-2 rounded-full bg-[#4de0d0] shadow-[0_0_12px_rgba(77,224,208,.8)]" />
              Available for projects
            </div>

            <p className="mb-4 font-mono text-sm text-[#4de0d0] sm:text-base">// Hi, I&apos;m Md. Shimul</p>
            <h1 className="display-font max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-[#edf7f6]">
              Full-Stack Developer
              <span className="mt-2 block text-[#4de0d0]">
                Building software that solves real problems.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#a8b9c0] sm:text-lg">
              I design and build modern web applications with React, Next.js,
              Node.js, and MongoDB. From a clear interface to reliable backend
              functionality, I turn ideas into useful digital experiences.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
              {["React", "Next.js", "Node.js", "MongoDB", "TypeScript"].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b6c7cc]"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[#4de0d0] px-5 py-3 text-sm font-semibold text-[#061313] transition hover:-translate-y-0.5 hover:bg-[#8bf5eb]">
                View Projects
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs" />
              </a>
              <a href="/contact" className="inline-flex items-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-[#edf7f6] transition hover:border-[#4de0d0]/60 hover:text-[#4de0d0]">
                Contact Me
              </a>
              <button
                type="button"
                onClick={openCv}
                className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-[#a8b9c0] transition hover:text-[#4de0d0]"
              >
                <FontAwesomeIcon icon={faEye} className="text-xs" />
                View CV
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
              {[
                ["10+", "Projects shipped"],
                ["Full-Stack", "End-to-end delivery"],
                ["Dhaka", "Bangladesh"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-lg font-semibold text-[#edf7f6]">{value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#81969f]">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-3">
              <span className="mr-1 text-xs uppercase tracking-[0.14em] text-[#81969f]">Find me</span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-sm text-[#a8b9c0] transition hover:border-[#4de0d0]/50 hover:text-[#4de0d0]"
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[420px] lg:-translate-y-12 lg:justify-self-end">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-[#4de0d0]/[0.08] blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1822] p-2.5 shadow-[0_30px_100px_rgba(0,0,0,.35)]">
              <div className="overflow-hidden rounded-[1.5rem] bg-[#13232d]">
                <img src="/images/ProfileImg.png" alt="Md. Shimul" className="aspect-[4/5] w-full object-cover object-top" />
              </div>
              <div className="absolute bottom-7 left-7 rounded-xl border border-white/10 bg-[#071018]/90 px-4 py-3 backdrop-blur">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#81969f]">Currently focused on</p>
                <p className="mt-1 text-sm font-semibold text-[#edf7f6]">
                  <span ref={typedElement} className="text-[#4de0d0]" />
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* CV Preview Modal */}
      {cvOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setCvOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="CV preview"
        >
          <div
            className="w-full max-w-4xl h-[90vh] flex flex-col rounded-2xl border border-[#4de0d0]/30 bg-[#0d1822] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#20323e]">
              <h3 className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold text-[#edf7f6]">
                Curriculum Vitae
              </h3>

              <div className="flex items-center gap-2">
                {cvExists && (
                  <a
                    href={CV_URL}
                    download={CV_FILENAME}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4de0d0] px-4 py-2 text-xs sm:text-sm font-semibold text-[#061313] font-['Inter'] hover:bg-[#8bf5eb] active:scale-95 transition"
                  >
                    Download
                    <FontAwesomeIcon icon={faDownload} className="text-xs" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setCvOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-[#4de0d0]/30 text-[#edf7f6] hover:bg-[#4de0d0] hover:text-[#061313] active:scale-90 transition"
                  aria-label="Close CV preview"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            </div>

            {/* PDF preview */}
            <div className="flex-1 bg-[#071018]">
              {cvExists ? (
                <iframe
                  src={`${CV_URL}#view=FitH`}
                  title="CV preview"
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-center px-6 text-[#edf7f6]/70 font-['Inter'] text-sm">
                  CV file not found. Please check the file name in public/files.
                </div>
              )}
            </div>

            {/* মোবাইলে অনেক ব্রাউজার ইনলাইন PDF দেখায় না, তাই ব্যাকআপ লিংক */}
            {cvExists && (
              <div className="px-4 py-2 border-t border-[#20323e] text-center">
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#4de0d0] font-['Inter'] hover:underline"
                >
                  Preview not showing? Open in new tab
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="text-[10px]"
                  />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animation-delay-200 { animation-delay: 0.2s; }
        @media (min-width: 480px) {
          .xs\\:inline { display: inline; }
          .xs\\:hidden { display: none; }
        }
      `}</style>
    </div>
  );
};

export default Banner;