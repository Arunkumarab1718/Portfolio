
// import React from "react";

// const projects = [
//   {
//     number: "01",
//     title: "Real-Time Iris Recognition System",
//     tech: "Python, Flask, OpenCV, Deep Learning",
//     description:
//       "Developed an AI-based iris recognition system with real-time iris detection, segmentation, and comparison using OpenCV, Flask, and Deep Learning techniques.",
//     github:
//       "https://github.com/VishalKokatnur/iris-multispectral-hybrid-model",
//   },

//   {
//     number: "02",
//     title: "AWS DevOps Platform",
//     tech: "React, Node.js, MongoDB, Docker",
//     description:
//       "Built a full-stack AWS DevOps training platform with authentication, course management, enquiry modules, admin dashboard, analytics, and Docker deployment.",
//     github:
//       "https://github.com/VishalKokatnur/aws-devops-platform",
//   },

//   {
//     number: "03",
//     title: "Banking Management System",
//     tech: "HTML, CSS, JavaScript",
//     description:
//       "Designed and developed a responsive banking management system with customer operations, account management, and transaction workflow features.",
//     github:
//       "https://github.com/VishalKokatnur/Banking-Management-System",
//   },
// ];

// const Projects = () => {
//   return (
//     <section
//       id="projects"
//       className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12"
//     >
//       <div className="max-w-7xl mx-auto">
//         {/* Section Heading */}
//         <div className="text-center mb-16">
//           <p className="text-red-500 uppercase tracking-[5px] font-bold text-sm">
//             My Projects
//           </p>

//           <h2 className="text-4xl md:text-6xl font-black mt-4">
//             Featured Work
//           </h2>

//           <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
//             A collection of projects showcasing my skills in Python,
//             Full Stack Development, AI/ML, Cloud Technologies,
//             and Modern Web Applications.
//           </p>
//         </div>

//         {/* Project Cards */}
//         <div className="grid md:grid-cols-3 gap-8">
//           {projects.map((project) => (
//             <div
//               key={project.number}
//               className="bg-[#111111] border border-gray-800 rounded-3xl p-8 hover:border-red-500 hover:-translate-y-3 transition-all duration-300"
//             >
//               {/* Project Number */}
//               <div className="text-red-500 font-bold text-2xl mb-5">
//                 {project.number}
//               </div>

//               {/* Title */}
//               <h3 className="text-3xl font-bold mb-5 leading-tight">
//                 {project.title}
//               </h3>

//               {/* Tech Stack */}
//               <div className="mb-6">
//                 <span className="inline-block bg-red-500/20 text-red-400 px-5 py-3 rounded-full text-sm">
//                   {project.tech}
//                 </span>
//               </div>

//               {/* Description */}
//               <p className="text-gray-400 leading-8 text-lg">
//                 {project.description}
//               </p>

//               {/* GitHub Button */}
//               <a
//                 href={project.github}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
//               >
//                 GitHub Repository
//                 <span>→</span>
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;
const projects = [
  {
    number: "01",
    title: "SpoilSense",
    subtitle: "Smart Fruit Freshness Analyzer",
    category: "Artificial Intelligence",
    description:
      "An image-based fruit spoilage detection application that identifies whether a fruit is fresh or spoiled using computer vision and transfer learning.",
    technologies: [
      "Python",
      "CNN",
      "Flask",
      "Image Processing",
      "Transfer Learning",
    ],
    highlights: [
      "Implemented a fruit freshness classification model.",
      "Created a Flask application for real-time image uploads.",
      "Applied image preprocessing and feature extraction.",
      "Displayed prediction results through a simple web interface.",
    ],
  },
  {
    number: "02",
    title: "FoodSnap AI",
    subtitle: "Instant Calorie Detection System",
    category: "AI and Computer Vision",
    description:
      "An AI-powered food recognition application designed to classify food items from images and estimate their approximate calorie values.",
    technologies: [
      "Python",
      "CNN",
      "MobileNetV2",
      "Transfer Learning",
      "Image Processing",
    ],
    highlights: [
      "Built an image-based food recognition workflow.",
      "Used MobileNetV2 and transfer learning for classification.",
      "Implemented image preprocessing to reduce training time.",
      "Designed the system to estimate calorie values after prediction.",
    ],
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#f8fafc] px-6 py-24 text-slate-950 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div data-aos="fade-up" className="mx-auto max-w-4xl text-center">
          <p className="section-label justify-center">Featured projects</p>

          <h2 className="mt-6 text-4xl font-black tracking-tight md:text-6xl">
            AI projects created to solve
            <span className="text-gradient"> real-world problems.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
            These projects demonstrate my understanding of Python, Flask,
            convolutional neural networks, transfer learning and image
            preprocessing.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.number}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              className="group grid overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl lg:grid-cols-[0.8fr_1.2fr]"
            >
              <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-slate-950 p-8 text-white md:p-10">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-400/20 blur-[70px]" />

                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-600/20 blur-[80px]" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-black text-cyan-400">
                      {project.number}
                    </span>

                    <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                      {project.category}
                    </span>
                  </div>

                  <div className="mt-20">
                    <h3 className="text-4xl font-black tracking-tight md:text-5xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-xl font-bold text-cyan-300">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-10 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 md:p-10 lg:p-12">
                <p className="text-lg leading-8 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-8">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">
                    Project highlights
                  </p>

                  <ul className="mt-5 space-y-4">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-4 text-sm leading-7 text-slate-600"
                      >
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-xs font-black text-cyan-700">
                          ✓
                        </span>

                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={`mailto:arunkumarab1809@gmail.com?subject=${encodeURIComponent(
                    `Regarding ${project.title} project`
                  )}`}
                  className="mt-10 inline-flex items-center gap-3 rounded-full bg-slate-950 px-6 py-3 font-black text-white transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  Discuss This Project
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;