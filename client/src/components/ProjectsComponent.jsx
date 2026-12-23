import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faReact,
  faNodeJs
} from "@fortawesome/free-brands-svg-icons";
import {
  faExternalLinkAlt,
  faCode,
  faDatabase,
  faServer,
  faLaptopCode,
  faArrowRight,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce platform with a dedicated admin panel for managing products, categories, orders, and users. Customers can browse products, add items to their cart, place orders, and manage their accounts, while administrators can efficiently control the entire store through a secure dashboard.",
    image:
      "/images/ecommerce_project.png",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    liveLink: "https://shimulshopping.web.app/",
    githubLink: "https://github.com/Shimul-DIU/Ecommerce_website",
    featured: true,
  },
  {
    title: "Khwaja Mozammel Hoque (R) Foundation",
    description:
      "A full-stack foundation website designed to showcase social activities, initiatives, and donation programs while providing users with an accessible platform to learn about and engage with the foundation.",
    image:
      "https://res.cloudinary.com/jfz1pb3v/image/upload/v1788524364/Screenshot_2026-09-04_181338.png",
    tech: ["Next.js", "TypeScript", "Postgresql", "Firebase"],
    liveLink: "https://foundation-a7d60.web.app/",
    githubLink: "https://github.com/Shimul-DIU/Khwaja-Mozammel-Hoque-Foundation",
    featured: false,
  },
  {
    title: "Doctor Tracker",
    description:
      "A doctor tracking and management application that helps users find doctors, view their details and schedules, and keep track of appointments in one organized place.",
    image: "/images/doctorTracker.png", // নিজের ইমেজ লিংক/পাথ বসান
    tech: ["Next.js", "Node.js", "MongoDB", "TypeScript","Tailwind CSS"], // আপনার আসল টেক স্ট্যাক দিন
    liveLink: "https://doctor-tracker-web-cxf4-sable.vercel.app", // লাইভ লিংক দিন
    githubLink: "https://github.com/Shimul-DIU/doctor-tracker-web", // রিপো লিংক দিন
    featured: false,
  },
];
const ProjectsComponent = () => {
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
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Tech icon mapping
  const getTechIcon = (tech) => {
    const techMap = {
      "React": faReact,
      "Node.js": faNodeJs,
      "MongoDB": faDatabase,
      "Tailwind CSS": faLaptopCode,
      "Next.js": faReact,
      "Firebase": faDatabase,
      "Material UI": faLaptopCode,
      "Express.js": faServer,
      "MySQL": faDatabase,
    };
    return techMap[tech] || faCode;
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl overflow-hidden px-4 pb-6 pt-6 sm:px-6 sm:pb-8 sm:pt-8 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3">Featured projects</p>
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold tracking-tight text-[#edf7f6] sm:text-5xl">
              Real products. <span className="text-[#4de0d0]">Real impact.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#a8b9c0]">
            A selection of web products I&apos;ve designed and built to solve
            practical problems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition-all duration-300 hover:-translate-y-1 hover:border-[#4de0d0]/40 hover:bg-white/[0.055] ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute right-4 top-4 z-10 flex items-center gap-1 rounded-full border border-[#4de0d0]/25 bg-[#071018]/90 px-3 py-1 text-xs font-semibold text-[#4de0d0] backdrop-blur">
                  <FontAwesomeIcon icon={faStar} className="text-[10px]" />
                  Featured
                </div>
              )}

              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-[#12212d]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = "/images/project2.png";
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071018]/80 via-transparent to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-5 text-left">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4de0d0]">
                    {project.featured ? "Featured" : "Web application"}
                  </span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs text-[#81969f] transition group-hover:-rotate-45 group-hover:text-[#4de0d0]" />
                </div>
                <h3 className="mb-2 font-['Space_Grotesk'] text-xl font-semibold text-[#edf7f6] transition-colors duration-300 group-hover:text-[#4de0d0]">
                  {project.title}
                </h3>
                <p className="text-[#edf7f6]/60 text-sm mb-4 leading-relaxed font-['Inter'] line-clamp-3">
                  {project.description}
                </p>

                {/* Tech stack with icons */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="flex items-center gap-1.5 bg-[#4de0d0]/10 text-[#4de0d0] text-xs font-medium px-3 py-1.5 rounded-full border border-[#4de0d0]/20 hover:bg-[#4de0d0] hover:text-[#061313] transition-all duration-300 cursor-default"
                    >
                      <FontAwesomeIcon
                        icon={getTechIcon(tech)}
                        className="text-[10px]"
                      />
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full bg-[#4de0d0] px-4 py-2 text-xs font-semibold text-[#061313] transition hover:bg-[#8bf5eb]"
                  >
                    <FontAwesomeIcon icon={faExternalLinkAlt} className="text-xs" />
                    Live demo
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-[#edf7f6] transition hover:border-[#4de0d0]/50 hover:text-[#4de0d0]"
                  >
                    <FontAwesomeIcon icon={faGithub} className="text-sm" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 flex justify-center transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <a
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-[#edf7f6] transition hover:border-[#4de0d0]/50 hover:text-[#4de0d0]"
          >
            View All Projects
            <FontAwesomeIcon
              icon={faArrowRight}
              className="text-xs group-hover:translate-x-1 transition-transform duration-300"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsComponent;