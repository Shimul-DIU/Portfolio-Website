import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faMagnifyingGlass,
  faArrowLeft,
  faArrowDown,
  faEye,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Me" },
];

// একটাই জায়গায় রিজিউমির পাথ রাখলাম, যাতে ডেস্কটপ ও মোবাইলে একই ফাইল খোলে
const RESUME_URL = "/files/Resume_Md_Shimul.pdf";
const RESUME_FILENAME = "Resume_Md_Shimul.pdf";

const Navbar = () => {
  const [isopen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(
    () => new URLSearchParams(window.location.search).get("search") || "",
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = () => setIsOpen(false);

  const openResume = () => {
    setIsOpen(false); // মোবাইল মেনু খোলা থাকলে বন্ধ করে দেবে
    setResumeOpen(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `/projects?search=${encodeURIComponent(query)}` : "/projects");
    setSearchOpen(false);
  };

  // Esc চাপলে মডাল বন্ধ + মডাল খোলা থাকলে পেছনের স্ক্রল বন্ধ
  useEffect(() => {
    if (!resumeOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [resumeOpen]);

  const searchRingClasses =
    "ring-1 ring-transparent hover:ring-[#4de0d0]/50 focus-within:ring-2 focus-within:ring-[#4de0d0] transition-all duration-200";

  return (
    <div>
      <nav className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#071018]/90 shadow-lg backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center h-16 gap-4 lg:gap-6">
            {/* Logo */}
            <Link to="/" className="group flex shrink-0 items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4de0d0]/50 bg-[#4de0d0]/[0.08] text-lg font-semibold text-[#4de0d0] transition-all duration-300 group-hover:border-[#4de0d0] group-hover:bg-[#4de0d0]/[0.14]">
                &lt;/&gt;
              </span>
              <span className="text-base font-semibold tracking-tight text-[#edf7f6]">shimul<span className="text-[#4de0d0]">.dev</span></span>
            </Link>

            {/* Spacer */}
            <div className="hidden lg:block flex-1" />

            {/* Search bar */}
            <form
              onSubmit={handleSearchSubmit}
              className={`hidden lg:flex items-center shrink-0 w-60 xl:w-72 border border-white/10 bg-[#0d1822] rounded-full px-4 py-2 transition-all duration-300 ${searchRingClasses}`}
            >
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="text-[#4de0d0] text-sm mr-2 shrink-0"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by skill..."
                className="w-full bg-transparent text-[#edf7f6] placeholder:text-[#81969f] text-sm outline-none font-['Inter']"
              />
            </form>

            {/* Nav items */}
            <ul className="hidden lg:flex items-center gap-1 xl:gap-4 shrink-0">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <li key={link.to} className="flex items-stretch group">
                    <Link
                      to={link.to}
                      className={`relative flex items-center px-2 font-['Inter'] text-[10px] tracking-[1.25px] uppercase font-medium whitespace-nowrap transition-colors duration-200 ${
                        isActive
                          ? "text-[#4de0d0]"
                          : "text-[#edf7f6]/70 hover:text-[#4de0d0]"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute left-2 right-2 -bottom-[1px] h-[2px] rounded-full bg-[#4de0d0] origin-left transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Resume Button + Mobile Icons */}
            <div className="flex items-center gap-3 shrink-0 ml-auto lg:ml-0">
              {/* Desktop Resume: এখন প্রিভিউ খুলবে */}
              <button
                type="button"
                onClick={openResume}
                className="hidden lg:inline-flex items-center overflow-hidden bg-[#4de0d0] text-[#061313] px-5 py-2 gap-2 rounded-full font-['Inter'] text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Resume
                <FontAwesomeIcon icon={faEye} className="text-xs" />
              </button>

              {/* Mobile search toggle */}
              <button
                onClick={() => setSearchOpen(true)}
                className="lg:hidden text-[#edf7f6] hover:text-[#4de0d0] focus:outline-none p-2 rounded-lg hover:bg-[#0d282a] transition"
                aria-label="Open search"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} className="text-xl" />
              </button>

              <button
                onClick={() => setIsOpen(!isopen)}
                className="lg:hidden text-[#edf7f6] hover:text-[#4de0d0] focus:outline-none p-2 rounded-lg hover:bg-[#0d282a] transition"
                aria-label="Toggle menu"
              >
                <FontAwesomeIcon
                  icon={isopen ? faXmark : faBars}
                  className="text-2xl transition-transform duration-300"
                  style={{
                    transform: isopen ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>
            </div>

            {/* Mobile Search Overlay */}
            <form
              onSubmit={handleSearchSubmit}
              className={`lg:hidden absolute inset-0 flex items-center gap-2 px-4 bg-[#0d1822] z-10 transition-all duration-300 ${
                searchOpen
                  ? "opacity-100 visible"
                  : "opacity-0 invisible pointer-events-none"
              }`}
            >
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border border-white/10 text-[#edf7f6] hover:border-[#4de0d0] hover:text-[#4de0d0] active:scale-90 transition"
                aria-label="Close search"
              >
                <FontAwesomeIcon icon={faArrowLeft} />
              </button>
              <div
                className={`flex-1 flex items-center border border-white/10 bg-[#071018] rounded-full px-4 py-2 transition-all duration-300 ${searchRingClasses}`}
              >
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by skill..."
                  className="w-full bg-transparent text-[#edf7f6] placeholder:text-[#81969f] text-sm outline-none font-['Inter']"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-[#4de0d0] text-[#061313] hover:bg-[#8bf5eb] active:scale-90 transition"
                aria-label="Search projects"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
            </form>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isopen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 invisible"
          } overflow-hidden bg-[#0d282a] border-t border-[#4de0d0]/20 shadow-xl`}
        >
          <ul className="flex flex-col py-3 px-4 space-y-1">
            {navLinks.map((link, i) => (
              <li
                key={link.to}
                className="transition-all duration-300"
                style={{
                  transitionDelay: isopen ? `${i * 60}ms` : "0ms",
                  opacity: isopen ? 1 : 0,
                  transform: isopen ? "translateX(0)" : "translateX(-12px)",
                }}
              >
                <Link
                  to={link.to}
                  onClick={handleLinkClick}
                  className={`block px-4 py-3 rounded-lg font-['Inter'] text-sm font-medium transition ${
                    location.pathname === link.to
                      ? "text-[#4de0d0] bg-[#061313]"
                      : "text-[#edf7f6]/70 hover:text-[#4de0d0] hover:bg-[#061313]/50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li
              className="pt-2 transition-all duration-300"
              style={{
                transitionDelay: isopen ? `${navLinks.length * 60}ms` : "0ms",
                opacity: isopen ? 1 : 0,
                transform: isopen ? "translateX(0)" : "translateX(-12px)",
              }}
            >
              {/* Mobile Resume: এখন প্রিভিউ খুলবে */}
              <button
                type="button"
                onClick={openResume}
                className="w-full justify-center text-center bg-[#4de0d0] text-[#061313] px-4 flex items-center gap-2.5 py-3 rounded-xl font-['Inter'] text-sm font-semibold hover:shadow-md active:scale-95 transition"
              >
                Resume
                <FontAwesomeIcon icon={faEye} />
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isopen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Resume Preview Modal */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setResumeOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <div
            className="w-full max-w-4xl h-[90vh] flex flex-col rounded-2xl border border-[#4de0d0]/30 bg-[#0d1822] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#20323e]">
              <h3 className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold text-[#edf7f6]">
                Resume
              </h3>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  className="inline-flex items-center gap-2 rounded-full bg-[#4de0d0] px-4 py-2 text-xs sm:text-sm font-semibold text-[#061313] font-['Inter'] hover:bg-[#8bf5eb] active:scale-95 transition"
                >
                  Download
                  <FontAwesomeIcon icon={faArrowDown} className="text-xs" />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-[#4de0d0]/30 text-[#edf7f6] hover:bg-[#4de0d0] hover:text-[#061313] active:scale-90 transition"
                  aria-label="Close resume preview"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            </div>

            {/* PDF preview */}
            <div className="flex-1 bg-[#071018]">
              <iframe
                src={`${RESUME_URL}#view=FitH`}
                title="Resume preview"
                className="w-full h-full"
              />
            </div>

            {/* মোবাইলে অনেক ব্রাউজার ইনলাইন PDF দেখায় না, তাই ব্যাকআপ লিংক */}
            <div className="px-4 py-2 border-t border-[#20323e] text-center">
              <a
                href={RESUME_URL}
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
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;