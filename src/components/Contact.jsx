
// import React, { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";

// const contactInfo = {
//   name: "Vishal Kokatnur",
//   email: "vishalkokatnur96@gmail.com",
//   phone: "+91 7483251136",
//   location: "Bangalore, Karnataka",
//   github: "https://github.com/Vishalkokatnur",
//   linkedin: "https://linkedin.com/in/vishal-kokatnur-4b0a75280",
// };

// const Contact = () => {
//   const ref = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   });

//   const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

//   return (
//     <section
//       ref={ref}
//       id="contact"
//       className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 border-t border-gray-900"
//     >
//       {/* Background Text */}
//       <motion.div
//         style={{ y }}
//         className="absolute top-0 left-0 w-full h-full flex justify-center items-start overflow-hidden pointer-events-none z-0 pt-16"
//       >
//         <h1
//           className="text-[22vw] leading-[0.75] font-black text-white/10 uppercase tracking-tighter select-none scale-y-[1.5]"
//           style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
//         >
//           Contact
//         </h1>
//       </motion.div>

//       {/* Contact Card */}
//       <div className="relative z-10 w-full flex justify-end items-end">
//         <div
//           data-aos="fade-up"
//           className="bg-gradient-to-br from-[#ff2a2a] via-[#d71920] to-[#7a0000] w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 text-white"
//         >
//           <p className="text-xs font-bold tracking-[0.25em] mb-5 uppercase opacity-90">
//             Contact Me
//           </p>

//           <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
//             Let's Build Something Amazing Together
//           </h2>

//           <p className="text-white/85 max-w-2xl mb-10 leading-relaxed">
//             I am open to Python Full Stack Developer, AI/ML Developer, and
//             Software Developer opportunities. Feel free to contact me for
//             projects, internships, or job opportunities.
//           </p>

//           {/* Contact Info */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//             <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-md">
//               <p className="text-white/60 text-sm mb-1">Name</p>
//               <h3 className="text-xl font-bold">{contactInfo.name}</h3>
//             </div>

//             <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-md">
//               <p className="text-white/60 text-sm mb-1">Location</p>
//               <h3 className="text-xl font-bold">{contactInfo.location}</h3>
//             </div>

//             <a
//               href={`mailto:${contactInfo.email}`}
//               className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-md hover:bg-white hover:text-[#ff2a2a] transition"
//             >
//               <p className="text-white/60 text-sm mb-1">Email</p>
//               <h3 className="text-lg md:text-xl font-bold break-all">
//                 {contactInfo.email}
//               </h3>
//             </a>

//             <a
//               href={`tel:${contactInfo.phone}`}
//               className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-md hover:bg-white hover:text-[#ff2a2a] transition"
//             >
//               <p className="text-white/60 text-sm mb-1">Phone</p>
//               <h3 className="text-xl font-bold">{contactInfo.phone}</h3>
//             </a>
//           </div>

//           {/* Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <a
//               href={contactInfo.github}
//               target="_blank"
//               rel="noreferrer"
//               className="px-8 py-3 rounded-full bg-white text-[#ff2a2a] font-bold hover:bg-black hover:text-white transition text-center"
//             >
//               GitHub
//             </a>

//             <a
//               href={contactInfo.linkedin}
//               target="_blank"
//               rel="noreferrer"
//               className="px-8 py-3 rounded-full border border-white text-white font-bold hover:bg-white hover:text-[#ff2a2a] transition text-center"
//             >
//               LinkedIn
//             </a>

//            <a
//   href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.email}&su=Portfolio Contact&body=Hi Vishal, I saw your portfolio and would like to connect with you.`}
//   target="_blank"
//   rel="noreferrer"
//   className="px-8 py-3 rounded-full border border-white text-white font-bold hover:bg-white hover:text-[#ff2a2a] transition text-center"
// >
//   Send Email
// </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const contactDetails = {
  name: "Arunkumar Bagali",
  email: "arunkumarab1809@gmail.com",
  phoneDisplay: "+91 9353262308",
  phoneLink: "+919353262308",
  location: "Bengaluru, Karnataka",
  languages: "English, Hindi, Kannada",
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { scrollYProgress } = useScroll();

  const backgroundY = useTransform(
    scrollYProgress,
    [0.65, 1],
    ["-10%", "20%"]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${formData.name || "Visitor"}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white md:px-10 md:py-32"
    >
      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-x-0 top-10 overflow-hidden text-center"
      >
        <p className="select-none whitespace-nowrap text-[20vw] font-black uppercase leading-none text-white/[0.025]">
          Contact
        </p>
      </motion.div>

      <div className="absolute left-[-100px] top-[25%] h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-aos="fade-right">
          <p className="section-label">Get in touch</p>

          <h2 className="mt-6 text-4xl font-black tracking-tight md:text-6xl">
            Let&apos;s build something
            <span className="text-gradient"> meaningful together.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
            I am looking for entry-level Python Full Stack Developer, Backend
            Developer and Software Developer opportunities. Reach out for job
            opportunities, internships, collaborations or project discussions.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${contactDetails.email}`}
              className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-xl font-black text-cyan-300">
                @
              </span>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <p className="mt-1 break-all font-bold text-slate-200 group-hover:text-cyan-300">
                  {contactDetails.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${contactDetails.phoneLink}`}
              className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-xl text-blue-300">
                ☎
              </span>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone
                </p>

                <p className="mt-1 font-bold text-slate-200 group-hover:text-cyan-300">
                  {contactDetails.phoneDisplay}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-xl text-violet-300">
                ◉
              </span>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Location
                </p>

                <p className="mt-1 font-bold text-slate-200">
                  {contactDetails.location}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Languages
            </p>

            <p className="mt-3 font-bold text-slate-200">
              {contactDetails.languages}
            </p>
          </div>
        </div>

        <div
          data-aos="fade-left"
          className="rounded-[32px] border border-white/10 bg-white/[0.045] p-7 shadow-2xl backdrop-blur-xl md:p-10"
        >
          <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-300">
            Send a message
          </p>

          <h3 className="mt-4 text-3xl font-black">
            Tell me about your opportunity
          </h3>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                Your Email
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-bold text-slate-300"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Write your message"
                className="w-full resize-none rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-black text-slate-950 shadow-xl shadow-cyan-500/15 transition hover:-translate-y-1"
            >
              Send Email
              <span aria-hidden="true">→</span>
            </button>

            <p className="text-center text-xs leading-6 text-slate-500">
              This button opens your default email application with the message
              details.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;