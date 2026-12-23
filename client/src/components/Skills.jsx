import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDatabase,
  faPalette,
  faServer,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";

const skillCategories = [
  {
    title: "Frontend",
    icon: faPalette,
    skills: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
    ],
  },
  {
    title: "Backend",
    icon: faServer,
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "REST APIs",
      "Authentication",
    ],
  },
  {
    title: "Database",
    icon: faDatabase,
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Data modeling"],
  },
  {
    title: "Tools & workflow",
    icon: faScrewdriverWrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Netlify",
      "Google Colab",
    ],
  },
];

const Skills = () => {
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
      { threshold: 0.15 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-8 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 max-w-2xl">
          <p className="eyebrow mb-3">Technical skills</p>
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold tracking-tight text-[#edf7f6] sm:text-5xl">
            The tools I build with.
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#a8b9c0] sm:text-base">
            A practical stack for building responsive interfaces, dependable
            backends, and complete web products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => (
            <article
              key={category.title}
              className={`rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#4de0d0]/40 hover:bg-white/[0.055] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4de0d0]/20 bg-[#4de0d0]/[0.08] text-[#4de0d0]">
                  <FontAwesomeIcon icon={category.icon} />
                </span>
                <span className="font-mono text-xs text-[#71858d]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mb-4 font-['Space_Grotesk'] text-lg font-semibold text-[#edf7f6]">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-[#071018]/60 px-2.5 py-1 text-xs text-[#b6c7cc] transition hover:border-[#4de0d0]/40 hover:text-[#4de0d0]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
