
// import React, { useRef, useState } from "react";
// import {
//   motion,
//   useScroll,
//   useSpring,
//   useMotionValueEvent,
// } from "framer-motion";

// const services = [
//   {
//     number: "01",
//     title: "Python & Backend Development",
//     text: "Python, Django, Flask, REST APIs, OOPs,",
//   },
//   {
//     number: "02",
//     title: "Frontend Development",
//     text: "HTML5, CSS3, JavaScript, React.js, Responsive Web Design, and Modern User Interface Development.",
//   },
//   {
//     number: "03",
//     title: "AI / Machine Learning",
//     text: "OpenCV, TensorFlow, Keras, Deep Learning, Computer Vision, and AI-powered Applications.",
//   },
//   {
//     number: "04",
//     title: "Database & DevOps",
//     text: "MySQL, MongoDB, SQL, Git, GitHub, Docker, AWS Fundamentals and Deployment Practices.",
//   },
// ];

// const TagCard = ({
//   number,
//   title,
//   text,
//   className,
//   aosDelay,
//   aosType,
//   pathLength,
//   containerRef,
// }) => {
//   const ref = useRef(null);
//   const [isActive, setIsActive] = useState(false);

//   useMotionValueEvent(pathLength, "change", (latest) => {
//     if (!ref.current || !containerRef.current) return;

//     const cardRect = ref.current.getBoundingClientRect();
//     const containerRect = containerRef.current.getBoundingClientRect();

//     const cardTopRelativeToContainer = cardRect.top - containerRect.top;
//     const containerHeight = containerRect.height;

//     const triggerY = cardTopRelativeToContainer + 50;
//     const lineTipY = latest * containerHeight;

//     if (lineTipY >= triggerY && !isActive) {
//       setIsActive(true);
//     } else if (lineTipY < triggerY && isActive) {
//       setIsActive(false);
//     }
//   });

//   return (
//     <div
//       ref={ref}
//       data-aos={aosType || "fade-up"}
//       data-aos-delay={aosDelay}
//       className={`w-72 sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${
//         isActive
//           ? "bg-[#ff2a2a] border-red-400 shadow-[0_20px_50px_rgba(255,42,42,0.4)]"
//           : "bg-white border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
//       }`}
//     >
//       <div className="w-5 h-5 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] absolute top-4 border border-gray-300 z-10 flex items-center justify-center">
//         <div className="w-2 h-2 bg-gray-800 rounded-full opacity-20"></div>
//       </div>

//       <div
//         className={`w-full h-full rounded-[1.5rem] mt-8 p-8 flex flex-col min-h-[220px] transition-colors duration-700 ${
//           isActive ? "bg-red-700/50" : "bg-[#f4f4f4]"
//         }`}
//       >
//         <span
//           className={`text-xl font-bold mb-2 font-serif italic transition-colors duration-700 ${
//             isActive ? "text-red-200" : "text-gray-400"
//           }`}
//         >
//           {number}
//         </span>

//         <h3
//           className={`text-2xl font-black mb-3 tracking-tight transition-colors duration-700 ${
//             isActive ? "text-white" : "text-gray-900"
//           }`}
//         >
//           {title}
//         </h3>

//         <p
//           className={`text-sm leading-relaxed font-medium transition-colors duration-700 ${
//             isActive ? "text-red-100" : "text-gray-500"
//           }`}
//         >
//           {text}
//         </p>
//       </div>
//     </div>
//   );
// };

// const Services = () => {
//   const containerRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start center", "end center"],
//   });

//   const pathLength = useSpring(scrollYProgress, {
//     stiffness: 60,
//     damping: 20,
//     restDelta: 0.001,
//   });

//   return (
//     <section
//       id="services"
//       ref={containerRef}
//       className="bg-white pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans scroll-mt-24 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
//     >
//       <div className="max-w-6xl mx-auto relative md:h-[1350px]">
//         <div
//           data-aos="fade-up"
//           className="md:absolute top-10 left-0 md:w-[470px] z-20 mb-16 md:mb-0"
//         >
//           <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-8 shadow-sm bg-white">
//             Technical Skills
//           </div>

//           <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight relative">
//             My Technical Expertise
//           </h2>

//           <p className="text-gray-500 text-base md:text-lg max-w-sm font-medium leading-relaxed">
//             Skilled in Python Full Stack Development, AI/ML, Database Design,
//             REST APIs, React.js, Django, Flask, OpenCV, TensorFlow, Git,
//             GitHub, Docker and Cloud Fundamentals.
//           </p>
//         </div>

//         <svg
//           className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
//           viewBox="0 0 1000 1350"
//           preserveAspectRatio="none"
//         >
//           <path
//             d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
//             fill="none"
//             stroke="#cbd5e1"
//             strokeWidth="2"
//             strokeDasharray="8 10"
//           />

//           <mask id="path-mask">
//             <motion.path
//               d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
//               fill="none"
//               stroke="white"
//               strokeWidth="20"
//               style={{ pathLength }}
//             />
//           </mask>

//           <path
//             d="M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200"
//             fill="none"
//             stroke="black"
//             strokeWidth="2"
//             strokeDasharray="8 10"
//             mask="url(#path-mask)"
//             className="drop-shadow-sm"
//           />
//         </svg>

//         <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">
//           <TagCard
//             {...services[0]}
//             className="md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6"
//             aosType="fade-left"
//             aosDelay="100"
//             pathLength={pathLength}
//             containerRef={containerRef}
//           />

//           <TagCard
//             {...services[1]}
//             className="md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6"
//             aosType="fade-right"
//             aosDelay="200"
//             pathLength={pathLength}
//             containerRef={containerRef}
//           />

//           <TagCard
//             {...services[2]}
//             className="md:absolute md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3"
//             aosType="fade-left"
//             aosDelay="300"
//             pathLength={pathLength}
//             containerRef={containerRef}
//           />

//           <TagCard
//             {...services[3]}
//             className="md:absolute md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3"
//             aosType="fade-right"
//             aosDelay="400"
//             pathLength={pathLength}
//             containerRef={containerRef}
//           />

//           <div
//             data-aos="fade-in"
//             data-aos-delay="600"
//             className="hidden md:block absolute top-[1250px] left-[60%] font-['Caveat',cursive] text-3xl text-gray-600 rotate-6"
//           >
//             Ready to learn, build & grow!
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Services;
const skillGroups = [
  {
    number: "01",
    title: "Programming Language",
    description:
      "Strong foundation in Python programming, object-oriented development and backend application logic.",
    skills: ["Python", "OOP", "Problem Solving"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Building responsive, accessible and user-friendly web interfaces for different screen sizes.",
    skills: ["HTML5", "CSS3", "JavaScript", "ReactJS"],
  },
  {
    number: "03",
    title: "Backend Frameworks",
    description:
      "Developing server-side applications, authentication workflows and database-driven features.",
    skills: ["Django", "Flask", "Backend Logic"],
  },
  {
    number: "04",
    title: "API Development",
    description:
      "Designing and integrating RESTful APIs that connect frontend applications with backend services.",
    skills: ["REST API", "JSON", "API Integration"],
  },
  {
    number: "05",
    title: "Database and Tools",
    description:
      "Managing application data and using modern development tools for source control and coding.",
    skills: ["MySQL", "Git", "VS Code"],
  },
  {
    number: "06",
    title: "AI and Computer Vision",
    description:
      "Project-level experience with image classification, transfer learning and image preprocessing.",
    skills: ["CNN", "MobileNetV2", "Transfer Learning", "Image Processing"],
  },
];

const softSkills = [
  "Team Collaboration",
  "Problem Solving",
  "Time Management",
  "Adaptability",
  "Good Listener",
];

const certifications = [
  "Python Full-Stack Development — Fortune Cloud Technologies",
  "Full-Stack Development — Marlabs",
];

const Services = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white md:px-10 md:py-32"
    >
      <div className="absolute left-[-120px] top-[15%] h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute right-[-100px] top-[55%] h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="section-label">Technical skills</p>

            <h2 className="mt-6 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
              Technologies I use to turn ideas into
              <span className="text-gradient"> working applications.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-400">
            My skill set covers frontend development, Python backend
            development, REST API integration, MySQL databases and AI-based
            image-processing projects.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.number}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="group rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-cyan-400">
                  {group.number}
                </span>

                <span className="h-10 w-10 rounded-full border border-white/10 bg-white/5 transition group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10" />
              </div>

              <h3 className="mt-8 text-2xl font-black text-white">
                {group.title}
              </h3>

              <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-400">
                {group.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-300 transition group-hover:border-cyan-400/20 group-hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div
            data-aos="fade-right"
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-600/5 p-8"
          >
            <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-300">
              Professional strengths
            </p>

            <h3 className="mt-4 text-3xl font-black">Soft Skills</h3>

            <div className="mt-7 flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="rounded-3xl border border-white/10 bg-white/[0.035] p-8"
          >
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-300">
              Continuous learning
            </p>

            <h3 className="mt-4 text-3xl font-black">Certifications</h3>

            <div className="mt-7 space-y-4">
              {certifications.map((certificate) => (
                <div
                  key={certificate}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 font-black text-slate-950">
                    ✓
                  </span>

                  <p className="pt-2 text-sm font-bold leading-6 text-slate-200">
                    {certificate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;