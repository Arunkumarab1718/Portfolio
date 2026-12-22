

// import React, { useRef, useEffect, useState } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// import heroVideo from "../assets/hero video/developer_intro.mp4";

// const Hero = () => {
//   const videoRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(true);

//   useEffect(() => {
//     AOS.init({
//       duration: 1000,
//       once: true,
//     });
//   }, []);

//   const toggleVideo = () => {
//     if (!videoRef.current) return;

//     if (videoRef.current.paused) {
//       videoRef.current.play();
//       setIsPlaying(true);
//     } else {
//       videoRef.current.pause();
//       setIsPlaying(false);
//     }
//   };

//   return (
//     <section
//       id="home"
//       className="relative w-full h-screen overflow-hidden bg-[#050505] scroll-mt-24"
//     >
//       {/* Blurred Background Video */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-60 z-0"
//       >
//         <source src={heroVideo} type="video/mp4" />
//       </video>

//       {/* Main Video */}
//       <video
//         ref={videoRef}
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute top-0 right-0 h-full w-full object-contain md:object-cover md:object-[70%_center] z-10"
//       >
//         <source src={heroVideo} type="video/mp4" />
//       </video>

//       {/* Overlay */}
//       <div className="absolute inset-0 z-20 bg-gradient-to-r from-black via-black/70 to-black/10"></div>
//       <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>

//       {/* Content */}
//       <div className="relative z-30 flex items-center h-full px-6 md:px-16">
//         <div className="max-w-2xl">
//           <p className="mb-4 text-red-500 font-semibold tracking-[4px] uppercase text-sm">
//             Portfolio
//           </p>

//           <h1
//             data-aos="fade-up"
//             className="text-white text-4xl md:text-7xl font-bold leading-tight"
//           >
//             Hi, I'm Vishal Kokatnur
//             <br />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-400">
//               Python Full Stack & Software Developer
//             </span>
//           </h1>

//           <p
//             data-aos="fade-up"
//             data-aos-delay="200"
//             className="mt-6 text-white/90 text-lg md:text-xl leading-relaxed"
//           >
//             MCA Graduate with hands-on experience in Python, Django,
//             Flask, React, SQL, AI/ML and Full Stack Development.
//             Passionate about building scalable web applications,
//             REST APIs and AI-powered solutions.
//           </p>

//           {/* Buttons */}
//           <div
//             data-aos="fade-up"
//             data-aos-delay="400"
//             className="flex flex-wrap gap-4 mt-8"
//           >
//             <a
//               href="#projects"
//               className="px-7 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition"
//             >
//               View Projects
//             </a>

//             <a
//               href="/resume/VISHAL_KOKATNUR_PYTHON.pdf"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="px-7 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
//             >
//               View Resume
//             </a>

//             <a
//               href="/resume/VISHAL_KOKATNUR_PYTHON.pdf"
//               download
//               className="px-7 py-3 rounded-full border border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black transition"
//             >
//               Download Resume
//             </a>

//             <a
//               href="#contact"
//               className="px-7 py-3 rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition"
//             >
//               Contact Me
//             </a>
//           </div>
//         </div>

//         {/* Play / Pause Button */}
//         <div
//           onClick={toggleVideo}
//           className="absolute right-8 bottom-8 cursor-pointer"
//         >
//           <div className="w-16 h-16 rounded-full bg-red-500/90 backdrop-blur-md border border-white/30 flex items-center justify-center hover:scale-110 transition">
//             {isPlaying ? (
//               <svg
//                 className="w-7 h-7 text-white"
//                 fill="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M6 19h4V5H6zm8 0h4V5h-4z" />
//               </svg>
//             ) : (
//               <svg
//                 className="w-7 h-7 text-white ml-1"
//                 fill="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M8 5v14l11-7z" />
//               </svg>
//             )}
//           </div>

//           <p className="text-white text-xs mt-2 text-center font-semibold">
//             {isPlaying ? "Pause" : "Play"}
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import { motion } from "framer-motion";
import heroImage from "../assets/profile/arunkumar-hero.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero-grid relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-6 pb-20 pt-32 md:px-10 md:pt-28"
    >
      <div className="absolute left-[-180px] top-[80px] h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[130px]" />

      <div className="absolute bottom-[-150px] right-[-100px] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="absolute right-[35%] top-[20%] h-32 w-32 rounded-full border border-cyan-400/20 pulse-animation" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
              Open to opportunities
            </span>
          </div>

          <p className="section-label mb-5">Welcome to my portfolio</p>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[82px]">
            Hi, I&apos;m
            <span className="mt-2 block text-gradient">Arunkumar Bagali</span>
          </h1>

          <h2 className="mt-6 text-xl font-bold text-slate-200 sm:text-2xl md:text-3xl">
            Python Full Stack Developer
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            I build responsive web applications, secure backend systems,
            RESTful APIs and AI-powered solutions using Python, Django, Flask,
            ReactJS and MySQL.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 font-black text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:-translate-y-1"
            >
              View Projects

              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m9 5 7 7-7 7"
                />
              </svg>
            </a>

            <a
              href="/resume/Arunkumar_Bagali_Python.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-bold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              View Resume
            </a>

            <a
              href="/resume/Arunkumar_Bagali_Python.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-7 py-3.5 font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Download CV

              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v12m0 0 4-4m-4 4-4-4M5 20h14"
                />
              </svg>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
            <a
              href="mailto:arunkumarab1809@gmail.com"
              className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-cyan-300">
                @
              </span>

              arunkumarab1809@gmail.com
            </a>

            <a
              href="tel:+919353262308"
              className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-cyan-300">
                ☎
              </span>

              +91 9353262308
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[510px]"
        >
          <div className="absolute -inset-5 rounded-[42px] bg-gradient-to-br from-cyan-400/25 via-blue-500/10 to-violet-500/25 blur-2xl" />

          <div className="profile-glow relative overflow-hidden rounded-[38px] border border-white/15 bg-slate-900 p-3">
            <div className="relative h-[520px] overflow-hidden rounded-[30px] sm:h-[620px]">
              <img
                src={heroImage}
                alt="Arunkumar Bagali - Python Full Stack Developer"
                className="h-full w-full object-cover object-top"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="glass-card rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                    Based in
                  </p>

                  <h3 className="mt-2 text-xl font-black text-white">
                    Bengaluru, Karnataka
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    Python • Django • Flask • ReactJS
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-animation absolute -left-5 top-24 hidden rounded-2xl border border-cyan-400/20 bg-slate-900/90 px-5 py-4 shadow-2xl backdrop-blur-xl sm:block">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
              Core Language
            </p>

            <p className="mt-1 text-lg font-black text-cyan-300">Python</p>
          </div>

          <div className="floating-animation absolute -right-5 bottom-36 hidden rounded-2xl border border-blue-400/20 bg-slate-900/90 px-5 py-4 shadow-2xl backdrop-blur-xl sm:block">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
              Specialization
            </p>

            <p className="mt-1 text-lg font-black text-blue-300">Full Stack</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;