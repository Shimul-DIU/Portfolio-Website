import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket } from "@fortawesome/free-solid-svg-icons";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="mx-auto flex max-w-7xl items-center overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8"
    >
      <div
        className={`mx-auto grid w-full max-w-6xl items-center gap-8 transition-all duration-700 md:grid-cols-[.85fr_1.15fr] md:gap-12 ${isVisible
          ? "opacity-100 translate-x-0"
          : "opacity-0 translate-x-10 lg:translate-x-16"
          }`}
      >
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rounded-[2rem] bg-[#4de0d0]/[0.08] blur-2xl" />
          <img
            src="/images/about_me.png"
            alt="Md. Shimul"
            className="relative aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover object-center shadow-2xl md:aspect-[4/5]"
          />
        </div>

        <div className="w-full">
          {/* Header Title */}
          <div className="mb-2 sm:mb-4">
            <p className="eyebrow mb-3">About me</p>
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight tracking-tight text-[#edf7f6] sm:text-4xl lg:text-5xl">
              Developer with a builder mindset.
            </h2>
            <p className="mt-3 text-lg font-medium text-[#4de0d0]">Md. Shimul · Full-Stack Developer</p>
          </div>

          {/* Bio Description */}
          <p className="mb-6 text-sm leading-7 text-[#a8b9c0] sm:text-base">
            I enjoy turning real-world problems into useful web applications.
            My work spans frontend interfaces, backend APIs, and databases—with
            a focus on clean experiences that are easy to use and maintain.
          </p>

          {/* Personal Info Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              ["Location", "Dhaka, Bangladesh"],
              ["Focus", "Full-stack web development"],
              ["Core stack", "React, Node.js, MongoDB"],
              ["Availability", "Open to opportunities"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4de0d0]">{label}</p>
                <p className="mt-2 text-sm font-medium text-[#edf7f6]">{value}</p>
              </div>
            ))}
          </div>

          <a
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#4de0d0] px-5 py-3 text-sm font-semibold text-[#061313] transition hover:-translate-y-0.5 hover:bg-[#8bf5eb]"
          >
            Let&apos;s work together
            <FontAwesomeIcon icon={faRocket} className="text-xs" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
