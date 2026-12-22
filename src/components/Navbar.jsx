// import React, { useState, useEffect } from "react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinks = [
//     { name: "Home", path: "#home" },
//     { name: "About", path: "#about" },
//     { name: "Skills", path: "#services" },
//     { name: "Projects", path: "#projects" },
//     { name: "Contact", path: "#contact" },
//   ];

//   return (
//     <nav
//       className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//         isOpen
//           ? "bg-[#ff2a2a] py-4"
//           : isScrolled
//           ? "bg-black/40 backdrop-blur-md py-4"
//           : "bg-transparent py-6"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
//         <div className="flex items-center">
//           <a href="#home" className="text-white text-2xl font-black tracking-tight">
//             Vishal<span className="text-red-500">.dev</span>
//           </a>
//         </div>

//         <div className="hidden md:flex space-x-8">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.path}
//               className="text-white/80 hover:text-white font-medium relative group transition-colors duration-300"
//             >
//               {link.name}
//               <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
//             </a>
//           ))}
//         </div>

//         <div className="hidden md:block">
//           <a
//             href="#contact"
//             className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 backdrop-blur-md"
//           >
//             Hire Me
//           </a>
//         </div>

//         <div className="md:hidden flex items-center">
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="text-white focus:outline-none p-2"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               {isOpen ? (
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//               ) : (
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div
//         className={`md:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-hidden ${
//           isOpen ? "max-h-96 py-4 opacity-100 bg-[#ff2a2a]" : "max-h-0 opacity-0"
//         }`}
//       >
//         <div className="flex flex-col px-6 space-y-4">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.path}
//               onClick={() => setIsOpen(false)}
//               className="text-white hover:text-black font-bold text-lg border-b border-white/20 pb-2 transition-colors"
//             >
//               {link.name}
//             </a>
//           ))}

//           <a
//             href="#contact"
//             onClick={() => setIsOpen(false)}
//             className="inline-block px-6 py-3 rounded-full bg-white text-[#ff2a2a] font-black hover:bg-black hover:text-white transition-colors w-full text-center"
//           >
//             Hire Me
//           </a>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", path: "#home" },
  { name: "About", path: "#about" },
  { name: "Skills", path: "#skills" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isScrolled || isOpen
          ? "border-b border-white/10 bg-slate-950/85 py-4 shadow-2xl backdrop-blur-xl"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3"
          aria-label="Arunkumar portfolio home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-lg font-black text-slate-950 shadow-lg shadow-cyan-500/20">
            AB
          </span>

          <div>
            <p className="text-lg font-black tracking-tight text-white">
              Arunkumar
              <span className="text-cyan-400">.dev</span>
            </p>

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Python Full Stack
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="group relative text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 h-0.5 w-0 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/resume/Arunkumar_Bagali_Python.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-cyan-400/40 px-5 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
          >
            View Resume
          </a>

          <a
            href="mailto:arunkumarab1809@gmail.com"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-white/10 bg-slate-950/95 transition-all duration-300 md:hidden ${
          isOpen
            ? "mt-4 max-h-[500px] border-t py-6 opacity-100"
            : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 font-bold text-slate-200 transition hover:bg-white/5 hover:text-cyan-300"
            >
              {link.name}
            </a>
          ))}

          <a
            href="/resume/Arunkumar_Bagali_Python.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-3 rounded-xl border border-cyan-400/40 px-5 py-3 text-center font-bold text-cyan-300"
          >
            View Resume
          </a>

          <a
            href="mailto:arunkumarab1809@gmail.com"
            onClick={closeMenu}
            className="rounded-xl bg-cyan-400 px-5 py-3 text-center font-black text-slate-950"
          >
            Contact Me
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;