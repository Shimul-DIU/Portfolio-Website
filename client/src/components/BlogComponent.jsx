import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarAlt, faUser, faArrowRight } from "@fortawesome/free-solid-svg-icons";

// Dummy blog posts data – replace with your own
const blogPosts = [
  {
    id: 13,
    title: "Getting Started with ASP.NET Core Web Development",
    excerpt:
      "Set up an ASP.NET Core project, understand its structure, and follow how requests move through the middleware pipeline.",
    date: "November 2, 2026",
    author: "Md. Shimul",
    image: "https://cdn.simpleicons.org/dotnet/4de0d0",
    fit: "contain",
    slug: "getting-started-with-aspnet-core",
  },
  {
    id: 1,
    title: "Getting Started with React Hooks",
    excerpt: "Learn how to use useState, useEffect, and custom hooks to build dynamic React applications.",
    date: "August 5, 2026",
    author: "Md. Shimul",
    image: "/images/hook.jpg",
    slug: "getting-started-with-react-hooks",
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "Utility-first CSS framework that speeds up your workflow. Learn the best practices and advanced techniques.",
    date: "July 28, 2026",
    author: "Md. Shimul",
    image: "/images/tailwindcss.jpg",
    slug: "mastering-tailwind-css",
  },
  {
    id: 3,
    title: "Node.js Microservices with Docker",
    excerpt: "Build scalable backend services using Node.js, Express, and Docker containers.",
    date: "July 15, 2026",
    author: "Md. Shimul",
    image: "/images/nodejs.png",
    slug: "nodejs-microservices-docker",
  },
  {
    id: 4,
    title: "Building a Portfolio with React ",
    excerpt: "Add smooth animations and transitions to your React portfolio to make it stand out.",
    date: "June 30, 2026",
    author: "Md. Shimul",
    image: "/images/react.png",
    slug: "react-framer-motion-portfolio",
  },
  {
    id: 5,
    title: "Database Optimization for MongoDB",
    excerpt: "Tips and tricks to optimize MongoDB queries and indexes for high-performance applications.",
    date: "June 20, 2026",
    author: "Md. Shimul",
    image: "/images/mongodb.png",
    slug: "mongodb-optimization",
  },
  {
    id: 6,
    title: "State Management in React: Redux vs Context API",
    excerpt: "Compare the two most popular state management solutions and choose the right one for your project.",
    date: "June 10, 2026",
    author: "Md. Shimul",
    image: "/images/redux.png",
    slug: "redux-vs-context-api",
  },
];

const BlogComponent = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="mx-auto max-w-7xl overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8"
    >
      <div
        className={`mx-auto w-full max-w-6xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
      >
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3">From the blog</p>
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold tracking-tight text-[#edf7f6] sm:text-5xl">
              Notes from the build.
          </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#a8b9c0]">
            Tutorials and lessons learned while building with modern web
            technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition-all duration-300 hover:-translate-y-1 hover:border-[#4de0d0]/40 hover:bg-white/[0.055]"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#13232d]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                    post.fit === "contain" ? "object-contain p-10" : "object-cover"
                  }`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://via.placeholder.com/400x225/0d1822/4de0d0?text=Blog+Post";
                  }}
                />
              </div>

              {/* Content */}
              <div className="flex flex-grow flex-col p-5">
                {/* Meta */}
                <div className="mb-3 flex items-center gap-3 font-['Inter'] text-xs text-[#81969f]">
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendarAlt} className="text-[#4de0d0] text-[10px]" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUser} className="text-[#4de0d0] text-[10px]" />
                    {post.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mb-2 line-clamp-2 font-['Space_Grotesk'] text-lg font-semibold leading-tight text-[#edf7f6] transition-colors group-hover:text-[#4de0d0] sm:text-xl">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="line-clamp-3 flex-grow font-['Inter'] text-sm leading-7 text-[#a8b9c0]">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <a
                  href={`/blog/${post.slug}`}
                  className="group/link mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#4de0d0] transition-all duration-300 hover:gap-3"
                >
                  <span>Read More</span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className="text-xs transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="/blog"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-[#edf7f6] transition hover:border-[#4de0d0]/50 hover:text-[#4de0d0]"
          >
            View All Posts
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogComponent;