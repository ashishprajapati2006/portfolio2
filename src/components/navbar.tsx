import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiChevronDown, HiDownload } from "react-icons/hi";

import { menu, close } from "../assets";
import { NAV_LINKS, RESUMES } from "../constants";
import { styles } from "../styles";
import { cn } from "../utils/lib";

type NavbarProps = {
  hide: boolean;
};

// Navbar
export const Navbar = ({ hide }: NavbarProps) => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu & resume dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        toggle &&
        !target.closest(".navbar-menu") &&
        !target.closest(".menu-button")
      ) {
        setToggle(false);
      }
      if (resumeMenuOpen && !target.closest(".resume-dropdown-wrapper")) {
        setResumeMenuOpen(false);
      }
    };

    if (toggle || resumeMenuOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [toggle, resumeMenuOpen]);

  return (
    <nav
      className={cn(
        styles.paddingX,
        "w-full flex items-center py-2.5 sm:py-3 fixed top-0 z-20 transition-all duration-300",
        isScrolled
          ? "bg-primary/90 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-primary/80 backdrop-blur-sm",
        isScrolled || hide ? "mt-0" : "mt-20"
      )}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 flex-shrink-0"
          onClick={() => {
            setActive("");
            setToggle(false);
            window.scrollTo(0, 0);
          }}
        >
          <img
            src="/logo.png"
            alt="Ashish Prajapati Logo"
            className="h-[42px] sm:h-[52px] w-auto object-contain"
          />
          <p className="text-white text-[14px] sm:text-[16px] lg:text-[17px] font-bold cursor-pointer hidden xs:flex items-center">
            <span>Ashish Prajapati</span>
            <span className="hidden xl:inline text-[#915eff] font-semibold">
              &nbsp;| Data Analytics &amp; AI/ML
            </span>
          </p>
        </Link>

        {/* Nav Links (Desktop & Tablet Landscape) */}
        <ul className="list-none hidden md:flex flex-row items-center gap-4 lg:gap-6">
          {NAV_LINKS.map((link) => (
            <li
              key={link.id}
              className={cn(
                active === link.title ? "text-white" : "text-secondary",
                "hover:text-white text-[14px] lg:text-[15px] font-medium cursor-pointer transition-colors whitespace-nowrap"
              )}
              onClick={() => !link.link && setActive(link.title)}
            >
              {link.link ? (
                <a href={link.link} target="_blank" rel="noreferrer noopener">
                  {link.title}
                </a>
              ) : (
                <a href={`#${link.id}`}>{link.title}</a>
              )}
            </li>
          ))}

          {/* Dual Resumes Dropdown */}
          <li className="relative resume-dropdown-wrapper">
            <button
              type="button"
              onClick={() => setResumeMenuOpen((prev) => !prev)}
              aria-expanded={resumeMenuOpen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#915eff]/15 border border-[#915eff]/40 text-white hover:bg-[#915eff]/30 text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Resumes</span>
              <HiChevronDown
                className={cn(
                  "text-base transition-transform duration-200",
                  resumeMenuOpen && "rotate-180"
                )}
              />
            </button>

            {resumeMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl card-3d p-2 z-30">
                {RESUMES.map((resume, idx) => (
                  <a
                    key={resume.id}
                    href={resume.href}
                    download={resume.downloadName}
                    onClick={() => setResumeMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium text-white-100 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <HiDownload
                      className={cn(
                        "text-base flex-shrink-0",
                        idx === 0 ? "text-[#00cea8]" : "text-[#915eff]"
                      )}
                    />
                    <span>{resume.shortLabel}</span>
                  </a>
                ))}
              </div>
            )}
          </li>
        </ul>

        {/* Hamburger Menu (Mobile & Portrait Tablet) */}
        <div className="md:hidden flex flex-1 justify-end items-center">
          <button
            aria-label="Toggle menu"
            aria-expanded={toggle}
            className="menu-button w-10 h-10 flex justify-center items-center cursor-pointer touch-target"
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              alt="Menu"
              className="w-[26px] h-[26px] object-contain"
            />
          </button>

          {/* Mobile Menu */}
          <div
            className={cn(
              !toggle ? "hidden" : "flex",
              "navbar-menu p-5 black-gradient border border-white/10 absolute top-[68px] right-0 mx-3 my-2 min-w-[220px] z-30 rounded-xl shadow-2xl"
            )}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-3 w-full">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.id}
                  className={cn(
                    active === link.title ? "text-white" : "text-secondary",
                    "font-medium cursor-pointer text-[15px] transition-colors hover:text-white w-full"
                  )}
                  onClick={() => {
                    setToggle(false);
                    if (!link.link) setActive(link.title);
                  }}
                >
                  {link.link ? (
                    <a
                      href={link.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="block py-1"
                    >
                      {link.title}
                    </a>
                  ) : (
                    <a href={`#${link.id}`} className="block py-1">
                      {link.title}
                    </a>
                  )}
                </li>
              ))}

              <li className="w-full pt-2 border-t border-white/10 space-y-2">
                {RESUMES.map((resume, idx) => (
                  <a
                    key={resume.id}
                    href={resume.href}
                    download={resume.downloadName}
                    onClick={() => setToggle(false)}
                    className="flex items-center gap-2 py-1.5 text-[14px] font-medium text-white-100 hover:text-white"
                  >
                    <HiDownload
                      className={cn(
                        "text-base",
                        idx === 0 ? "text-[#00cea8]" : "text-[#915eff]"
                      )}
                    />
                    <span>{resume.shortLabel}</span>
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};
