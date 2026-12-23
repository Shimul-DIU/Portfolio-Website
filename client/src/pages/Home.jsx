import React from "react";
import Banner from "../components/Banner";
import ProjectsComponent from "../components/ProjectsComponent";
import Skills from "../components/Skills";
import About from "../components/About";
import BlogComponent from "../components/BlogComponent";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Banner />
      <ProjectsComponent />
      <Skills />
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow mb-3">Experience</p>
            <h2 className="display-font text-3xl font-semibold tracking-tight text-[#edf7f6] sm:text-5xl">
              Built through real projects.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#a8b9c0] sm:text-base">
              Learning by taking products from an early idea to a working,
              deployed application.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["2024 — Present", "Full-Stack Developer", "Independent Projects", "Building complete web products across React, Node.js, MongoDB, APIs, authentication, and deployment."],
              ["Ongoing", "System Deployment", "Live Production", "Shipping and maintaining accessible applications with reliable hosting, configuration, and performance in mind."],
              ["Always", "Modern Development", "Learning & Building", "Exploring new tools and practical technologies that improve the quality of delivery."],
            ].map(([period, role, place, text]) => (
              <article key={role} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-[#4de0d0]/30">
                <p className="font-mono text-xs text-[#4de0d0]">{period}</p>
                <h3 className="mt-5 font-['Space_Grotesk'] text-xl font-semibold text-[#edf7f6]">{role}</h3>
                <p className="mt-1 text-sm text-[#81969f]">{place}</p>
                <p className="mt-5 text-sm leading-7 text-[#a8b9c0]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <About />
      <BlogComponent />
    </div>
  );
};

export default Home;
