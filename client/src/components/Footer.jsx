import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa6";
import { MdEmail, MdLocationOn } from "react-icons/md";

const Footer = () => {
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    {
      icon: <FaFacebookF />,
      label: "Facebook",
      href: "https://www.facebook.com/shimul.mia.79462/",
    },
    {
      icon: <FaLinkedinIn />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/md-shimul-71a4b3319/",
    },
    {
      icon: <FaGithub />,
      label: "GitHub",
      href: "https://github.com/Shimul-DIU",
    },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#071018]/75 px-6 pb-6 pt-12 text-[#a8b9c0]">
      <div className="mx-auto mb-10 grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h2 className="mb-3 text-xl font-semibold tracking-tight text-[#edf7f6]">
            Md. Shimul<span className="text-[#4de0d0]">.</span>
          </h2>
          <p className="mb-5 max-w-sm text-sm leading-7 text-[#81969f]">
            Full-stack developer crafting useful, reliable digital products with
            React, Node.js, and MongoDB.
          </p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0d1822] px-3 py-1.5 text-xs text-[#a8b9c0] transition hover:border-[#4de0d0]/50 hover:text-[#4de0d0]"
              >
                {icon} {label}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-[#4de0d0]">Explore</h3>
          <ul className="space-y-2">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm text-[#81969f] transition hover:text-[#edf7f6]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-[#4de0d0]">Get in touch</h3>
          <div className="space-y-3 text-sm text-[#81969f]">
            <p className="flex items-center gap-2">
              <MdEmail className="text-[#4de0d0]" />
              <a
                href="mailto:md.shimuldiu@gmail.com"
                className="transition hover:text-[#edf7f6]"
              >
                md.shimuldiu@gmail.com
              </a>
            </p>

            <p className="flex items-center gap-2">
              <MdLocationOn className="text-[#4de0d0]" />
              Dhaka, Bangladesh
            </p>

            <span
              className="inline-block rounded-full border border-[#4de0d0]/20 bg-[#4de0d0]/[0.07] px-3 py-1 text-xs text-[#4de0d0]"
            >
              Open to work
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-[#71858d] sm:flex-row"
      >
        <p>© {new Date().getFullYear()} Md. Shimul Mia. All rights reserved.</p>

        <p>
          Built with <span className="text-[#4de0d0]">♥</span> using React &
          Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;