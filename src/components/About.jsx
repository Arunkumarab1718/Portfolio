import aboutImage from "../assets/profile/arunkumar-about.jpeg";

const experiences = [
  {
    company: "Cravita Technologies India Pvt. Ltd.",
    role: "Full-Stack Developer Intern",
    location: "Pune",
    points: [
      "Developed responsive front-end interfaces using HTML, CSS and JavaScript.",
      "Built backend functionalities using Python and Django.",
      "Designed and integrated RESTful APIs for dynamic web applications.",
      "Managed MySQL databases for scalable, data-driven applications.",
    ],
  },
  {
    company: "Marlabs",
    role: "Python Full Stack Developer",
    location: "",
    points: [
      "Designed full-stack applications using Python, Django, Flask and MySQL.",
      "Built backend logic, RESTful APIs and frontend integrations.",
      "Contributed to bug fixing and application performance optimization.",
    ],
  },
];

const education = [
  {
    course: "Master of Computer Applications",
    shortName: "MCA",
    college: "BLDEA's VP Dr PG Halakatti College, Vijayapura",
    year: "December 2025",
  },
  {
    course: "Bachelor of Science",
    shortName: "B.Sc",
    college: "BLDEA's SB Arts and KCP Science College, Vijayapura",
    year: "October 2023",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-6 py-24 text-slate-900 md:px-10 md:py-32"
    >
      <div className="absolute right-[-130px] top-[-130px] h-80 w-80 rounded-full bg-cyan-100 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-aos="fade-right" className="relative">
          <div className="sticky top-28">
            <div className="relative mx-auto max-w-[440px]">
              <div className="absolute -left-5 -top-5 h-full w-full rounded-[36px] border-2 border-cyan-400" />

              <div className="relative overflow-hidden rounded-[36px] bg-slate-950 p-3 shadow-2xl">
                <img
                  src={aboutImage}
                  alt="Arunkumar Bagali"
                  className="h-[560px] w-full rounded-[28px] object-cover object-top"
                />
              </div>

              <div className="absolute -bottom-8 -right-5 rounded-2xl bg-slate-950 p-6 text-white shadow-2xl sm:right-[-30px]">
                <p className="text-4xl font-black text-cyan-400">02</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-slate-300">
                  Professional
                  <br />
                  Experiences
                </p>
              </div>
            </div>
          </div>
        </div>

        <div data-aos="fade-left">
          <p className="section-label">About me</p>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            Building reliable digital products with
            <span className="text-gradient"> Python and modern web tools.</span>
          </h2>

          <div className="mt-8 space-y-5 text-base leading-8 text-slate-600 md:text-lg">
            <p>
              I am Arunkumar Bagali, a Python Full Stack Developer with
              experience building responsive frontend interfaces, backend
              applications, RESTful APIs and MySQL database integrations.
            </p>

            <p>
              I work with Python, Django, Flask, ReactJS, JavaScript, HTML5 and
              CSS3. I also have project experience in computer vision, CNN
              models, transfer learning and image-processing applications.
            </p>

            <p>
              I am seeking an entry-level opportunity where I can strengthen my
              technical knowledge, gain industry experience and contribute to
              high-quality software solutions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Python", "Core language"],
              ["Django", "Backend framework"],
              ["ReactJS", "Frontend library"],
              ["MySQL", "Database"],
            ].map(([value, label]) => (
              <div
                key={value}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
              >
                <h3 className="text-xl font-black text-slate-950">{value}</h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-7 flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-950">
                Internship Experience
              </h3>

              <span className="hidden rounded-full bg-cyan-50 px-4 py-2 text-xs font-bold text-cyan-700 sm:inline-block">
                Practical industry exposure
              </span>
            </div>

            <div className="space-y-5">
              {experiences.map((experience, index) => (
                <article
                  key={experience.company}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-300 hover:shadow-xl md:p-8"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-black text-cyan-600">
                        0{index + 1}
                      </p>

                      <h4 className="mt-2 text-xl font-black text-slate-950">
                        {experience.role}
                      </h4>

                      <p className="mt-1 font-semibold text-slate-500">
                        {experience.company}
                        {experience.location
                          ? `, ${experience.location}`
                          : ""}
                      </p>
                    </div>

                    <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600">
                      Internship
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {experience.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-7 text-slate-600"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="mb-7 text-2xl font-black text-slate-950">
              Education
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              {education.map((item) => (
                <article
                  key={item.course}
                  className="rounded-3xl bg-slate-950 p-7 text-white"
                >
                  <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-xs font-black text-cyan-300">
                    {item.shortName}
                  </span>

                  <h4 className="mt-6 text-xl font-black">{item.course}</h4>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {item.college}
                  </p>

                  <p className="mt-5 text-sm font-bold text-cyan-300">
                    {item.year}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;