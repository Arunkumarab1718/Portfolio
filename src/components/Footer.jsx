// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      
//       {/* Top Row */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
//         <div className="flex flex-col gap-1">
//         <p>Python Full Stack Development</p>
// <p>Software Development Projects</p>
// <p>Web Application Development</p>
//         </div>
        
//         <div className="flex flex-col gap-1 md:items-center">
//           <p>MCA Graduate 2025</p>
//           <a href="#work" className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1">View Work</a>
//         </div>
        
//         <div className="flex flex-col gap-1 md:items-end">
//           <p>Thank you 😊</p>
//           <p>{new Date().getFullYear()}</p>
//         </div>
//       </div>

//       {/* Middle Huge Text */}
//       <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
//         <h2 className="text-[18vw] md:text-[16vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-[#f4f4f4] w-full text-center">
//           VISHAL..
//         </h2>
//       </div>

//       {/* Bottom Row */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
//         <div className="flex flex-col gap-6">
//           <a href="#contact" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold">Contact</a>
//           <p className="text-white/60 font-mono text-[9px] md:text-[10px]">
//             &copy; {new Date().getFullYear()}  Vishal Kokatnur | SOftware Developer
//           </p>

//         </div>
        
//         <div className="flex flex-col gap-1 md:items-center">
//         </div>
        
//         <div className="flex flex-col gap-1 md:items-end">
//           <a href="#" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">Privacy Policy</a>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#01040d] px-6 py-14 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-black text-slate-950">
                AB
              </span>

              <div>
                <p className="text-lg font-black">
                  Arunkumar
                  <span className="text-cyan-400">.dev</span>
                </p>

                <p className="text-xs text-slate-500">
                  Python Full Stack Developer
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Building responsive web applications, backend systems, RESTful
              APIs and AI-powered solutions.
            </p>
          </div>

          <div className="md:text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              Quick links
            </p>

            <div className="mt-5 flex flex-wrap gap-5 md:justify-center">
              <a href="#about" className="text-sm text-slate-400 hover:text-white">
                About
              </a>

              <a href="#skills" className="text-sm text-slate-400 hover:text-white">
                Skills
              </a>

              <a
                href="#projects"
                className="text-sm text-slate-400 hover:text-white"
              >
                Projects
              </a>

              <a
                href="#contact"
                className="text-sm text-slate-400 hover:text-white"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="md:text-right">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              Contact
            </p>

            <a
              href="mailto:arunkumarab1809@gmail.com"
              className="mt-5 block break-all text-sm font-bold text-slate-300 transition hover:text-cyan-300"
            >
              arunkumarab1809@gmail.com
            </a>

            <a
              href="tel:+919353262308"
              className="mt-2 block text-sm text-slate-400 transition hover:text-cyan-300"
            >
              +91 9353262308
            </a>
          </div>
        </div>

        <div className="my-12 overflow-hidden border-y border-white/10 py-8 text-center">
          <h2 className="text-[12vw] font-black uppercase leading-none tracking-[-0.07em] text-white/[0.05] md:text-[9vw]">
            Arunkumar
          </h2>
        </div>

        <div className="flex flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} Arunkumar Bagali. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 font-bold text-slate-400 transition hover:text-cyan-300"
          >
            Back to top
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;