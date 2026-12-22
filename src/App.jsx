import { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import heroImage from "./assets/profile/arunkumar-hero.jpeg";
import aboutImage from "./assets/profile/arunkumar-about.jpeg";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const technicalSkills = [
  {
    icon: "PY",
    title: "Python Development",
    description:
      "Python programming, object-oriented concepts, application logic and problem solving.",
    technologies: ["Python", "OOP", "Problem Solving"],
  },
  {
    icon: "FE",
    title: "Frontend Development",
    description:
      "Responsive and user-friendly interfaces for desktop, tablet and mobile devices.",
    technologies: ["HTML5", "CSS3", "JavaScript", "ReactJS"],
  },
  {
    icon: "BE",
    title: "Backend Development",
    description:
      "Backend systems, authentication, business logic and database-driven applications.",
    technologies: ["Django", "Flask", "Python"],
  },
  {
    icon: "API",
    title: "REST API Development",
    description:
      "RESTful API design, JSON data handling and frontend-backend integration.",
    technologies: ["REST API", "JSON", "Integration"],
  },
  {
    icon: "DB",
    title: "Database and Tools",
    description:
      "Relational database integration, source control and modern development tools.",
    technologies: ["MySQL", "Git", "VS Code"],
  },
  {
    icon: "AI",
    title: "AI and Computer Vision",
    description:
      "Image classification, transfer learning, preprocessing and prediction systems.",
    technologies: ["CNN", "MobileNetV2", "Transfer Learning"],
  },
];

const experiences = [
  {
    number: "01",
    role: "Full-Stack Developer Intern",
    company: "Cravita Technologies India Pvt. Ltd.",
    location: "Pune",
    points: [
      "Developed responsive frontend interfaces using HTML, CSS and JavaScript.",
      "Built backend functionalities using Python and Django.",
      "Designed and integrated RESTful APIs for dynamic web applications.",
      "Managed MySQL databases for scalable and data-driven applications.",
    ],
  },
  {
    number: "02",
    role: "Python Full Stack Developer",
    company: "Marlabs",
    location: "",
    points: [
      "Designed full-stack web applications using Python, Django and Flask.",
      "Worked with HTML, CSS, JavaScript and MySQL.",
      "Built RESTful APIs, backend logic and frontend integrations.",
      "Contributed to bug fixing and performance optimization.",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "SpoilSense",
    subtitle: "Smart Fruit Freshness Analyzer",
    description:
      "An image-based fruit freshness detection application that classifies fruits as fresh or spoiled using computer vision and transfer learning.",
    technologies: [
      "Python",
      "CNN",
      "Flask",
      "Image Processing",
      "Transfer Learning",
    ],
    points: [
      "Implemented a fruit freshness classification model.",
      "Created a Flask web application for real-time image upload.",
      "Applied image preprocessing and feature extraction.",
      "Displayed freshness predictions through a simple user interface.",
    ],
  },
  {
    number: "02",
    title: "FoodSnap AI",
    subtitle: "Instant Calorie Detection System",
    description:
      "An AI-powered food recognition application that classifies food items from images and estimates their approximate calorie values.",
    technologies: [
      "Python",
      "CNN",
      "MobileNetV2",
      "Transfer Learning",
      "Image Processing",
    ],
    points: [
      "Built an image-based food recognition workflow.",
      "Used MobileNetV2 and transfer learning for classification.",
      "Applied image preprocessing to improve training efficiency.",
      "Designed the system to estimate calorie values after prediction.",
    ],
  },
];

const education = [
  {
    degree: "Master of Computer Applications",
    shortName: "MCA",
    college: "BLDEA's VP Dr PG Halakatti College, Vijayapura",
    year: "December 2025",
  },
  {
    degree: "Bachelor of Science",
    shortName: "B.Sc",
    college: "BLDEA's SB Arts and KCP Science College, Vijayapura",
    year: "October 2023",
  },
];

const softSkills = [
  "Team Collaboration",
  "Problem Solving",
  "Time Management",
  "Adaptability",
  "Good Listener",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:arunkumarab1809@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio">
      {/* Navbar */}
      <header
        className={`navbar ${scrolled || menuOpen ? "navbar-scrolled" : ""}`}
      >
        <div className="navbar-container">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-icon">AB</span>

            <span className="brand-content">
              <strong>
                Arunkumar<span>.dev</span>
              </strong>

              <small>Python Full Stack Developer</small>
            </span>
          </a>

          <nav className="desktop-navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <a
              href="/resume/Arunkumar_Bagali_Python.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-link"
            >
              View Resume
            </a>

            <a href="#contact" className="hire-button">
              Hire Me
            </a>
          </div>

          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        <div className={`mobile-navigation ${menuOpen ? "mobile-open" : ""}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}

          <a
            href="/resume/Arunkumar_Bagali_Python.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mobile-resume"
          >
            View Resume
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <div className="hero-grid-overlay" />

          <div className="hero-container">
            <div className="hero-content">
              <div className="availability">
                <span />
                Open to job opportunities
              </div>

              <p className="section-label">Welcome to my portfolio</p>

              <h1>
                Hi, I&apos;m
                <span>Arunkumar Bagali</span>
              </h1>

              <h2>Python Full Stack Developer</h2>

              <p className="hero-description">
                I create responsive frontend applications, scalable Python
                backend systems, RESTful APIs and AI-powered solutions using
                Django, Flask, ReactJS and MySQL.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  View Projects
                  <span>→</span>
                </a>

                <a
                  href="/resume/Arunkumar_Bagali_Python.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  View Resume
                </a>

                <a
                  href="/resume/Arunkumar_Bagali_Python.pdf"
                  download
                  className="outline-button"
                >
                  Download CV
                </a>
              </div>

              <div className="hero-contact">
                <a href="mailto:arunkumarab1809@gmail.com">
                  <span className="contact-icon">@</span>

                  <span>
                    <small>Email</small>
                    arunkumarab1809@gmail.com
                  </span>
                </a>

                <a href="tel:+919353262308">
                  <span className="contact-icon">☎</span>

                  <span>
                    <small>Phone</small>
                    +91 9353262308
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <div className="hero-image-glow" />

              <div className="hero-image-card">
                <img
                  src={heroImage}
                  alt="Arunkumar Bagali"
                  onError={(event) => {
                    console.error("Hero image could not be loaded.");
                    event.currentTarget.style.display = "none";
                  }}
                />
                <div className="hero-image-overlay">
                  <div className="location-card">
                    <small>Based in</small>
                    <strong>Bengaluru, Karnataka</strong>
                    <p>Python • Django • Flask • ReactJS</p>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-card-left">
                <small>Core Language</small>
                <strong>Python</strong>
              </div>

              <div className="floating-card floating-card-right">
                <small>Specialization</small>
                <strong>Full Stack</strong>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="about-section">
          <div className="light-decoration" />

          <div className="section-container about-container">
            <div className="about-image-column">
              <div className="about-image-frame">
                <div className="about-image-border" />

                <img
                  src={aboutImage}
                  alt="Arunkumar Bagali outdoors"
                  onError={(event) => {
                    console.error("About image could not be loaded.");
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="experience-count">
                  <strong>02</strong>
                  <span>
                    Professional
                    <br />
                    Experiences
                  </span>
                </div>
              </div>
            </div>

            <div className="about-content">
              <p className="section-label dark-label">About me</p>

              <h2 className="light-heading">
                Building reliable applications with
                <span> Python and modern web technologies.</span>
              </h2>

              <div className="about-description">
                <p>
                  I am Arunkumar Bagali, a Python Full Stack Developer with
                  practical experience building responsive frontend interfaces,
                  backend applications, REST APIs and MySQL database
                  integrations.
                </p>

                <p>
                  I work with Python, Django, Flask, ReactJS, JavaScript, HTML5
                  and CSS3. I also have project experience in computer vision,
                  CNN models, transfer learning and image-processing
                  applications.
                </p>

                <p>
                  I am looking for an entry-level opportunity where I can
                  enhance my technical knowledge, gain industry experience and
                  contribute to high-quality software solutions.
                </p>
              </div>

              <div className="technology-highlights">
                <div>
                  <strong>Python</strong>
                  <span>Core Language</span>
                </div>

                <div>
                  <strong>Django</strong>
                  <span>Backend</span>
                </div>

                <div>
                  <strong>ReactJS</strong>
                  <span>Frontend</span>
                </div>

                <div>
                  <strong>MySQL</strong>
                  <span>Database</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="skills-section">
          <div className="section-container">
            <div className="section-header">
              <div>
                <p className="section-label">Technical expertise</p>

                <h2>
                  Technologies I use to create
                  <span> modern applications.</span>
                </h2>
              </div>

              <p>
                My technical skills cover frontend development, Python backend
                systems, API integration, databases and AI-based image
                processing.
              </p>
            </div>

            <div className="skills-grid">
              {technicalSkills.map((skill) => (
                <article key={skill.title} className="skill-card">
                  <div className="skill-card-top">
                    <span>{skill.icon}</span>
                    <i />
                  </div>

                  <h3>{skill.title}</h3>

                  <p>{skill.description}</p>

                  <div className="technology-tags">
                    {skill.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="additional-skills">
              <div className="soft-skills-card">
                <p className="card-label">Professional strengths</p>

                <h3>Soft Skills</h3>

                <div className="soft-skill-tags">
                  {softSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="certification-card">
                <p className="card-label">Continuous learning</p>

                <h3>Certifications</h3>

                <div className="certification-list">
                  <div>
                    <span>✓</span>
                    <p>
                      Python Full-Stack Development — Fortune Cloud Technologies
                    </p>
                  </div>

                  <div>
                    <span>✓</span>
                    <p>Full-Stack Development — Marlabs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="experience-section">
          <div className="section-container">
            <div className="experience-header">
              <p className="section-label dark-label">
                Professional experience
              </p>

              <h2 className="light-heading">
                Practical industry
                <span> development experience.</span>
              </h2>
            </div>

            <div className="experience-grid">
              {experiences.map((experience) => (
                <article key={experience.number} className="experience-card">
                  <div className="experience-number">{experience.number}</div>

                  <div className="experience-card-header">
                    <div>
                      <h3>{experience.role}</h3>

                      <p>
                        {experience.company}
                        {experience.location
                          ? `, ${experience.location}`
                          : ""}
                      </p>
                    </div>

                    <span>Internship</span>
                  </div>

                  <ul>
                    {experience.points.map((point) => (
                      <li key={point}>
                        <span />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="education-section">
              <h3>Education</h3>

              <div className="education-grid">
                {education.map((item) => (
                  <article key={item.degree} className="education-card">
                    <span>{item.shortName}</span>

                    <h4>{item.degree}</h4>

                    <p>{item.college}</p>

                    <strong>{item.year}</strong>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="projects-section">
          <div className="section-container">
            <div className="projects-heading">
              <p className="section-label dark-label">Featured projects</p>

              <h2 className="light-heading">
                AI solutions developed for
                <span> real-world problems.</span>
              </h2>

              <p>
                These projects demonstrate Python, Flask, CNN models, transfer
                learning and image preprocessing.
              </p>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <article key={project.number} className="project-card">
                  <div className="project-dark-side">
                    <div className="project-number">{project.number}</div>

                    <div>
                      <small>Artificial Intelligence</small>

                      <h3>{project.title}</h3>

                      <h4>{project.subtitle}</h4>
                    </div>

                    <div className="project-main-tags">
                      {project.technologies.slice(0, 3).map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-content">
                    <p className="project-description">
                      {project.description}
                    </p>

                    <p className="project-label">Project highlights</p>

                    <ul>
                      {project.points.map((point) => (
                        <li key={point}>
                          <span>✓</span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="project-technology-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <a
                      href={`mailto:arunkumarab1809@gmail.com?subject=${encodeURIComponent(
                        `Regarding ${project.title}`
                      )}`}
                    >
                      Discuss This Project
                      <span>→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact-section">
          <div className="contact-background-text">CONTACT</div>

          <div className="section-container contact-container">
            <div className="contact-information">
              <p className="section-label">Get in touch</p>

              <h2>
                Let&apos;s build something
                <span> meaningful together.</span>
              </h2>

              <p className="contact-description">
                I am looking for entry-level Python Full Stack Developer,
                Backend Developer and Software Developer opportunities.
              </p>

              <div className="contact-items">
                <a href="mailto:arunkumarab1809@gmail.com">
                  <span className="contact-item-icon">@</span>

                  <span>
                    <small>Email</small>
                    <strong>arunkumarab1809@gmail.com</strong>
                  </span>
                </a>

                <a href="tel:+919353262308">
                  <span className="contact-item-icon">☎</span>

                  <span>
                    <small>Phone</small>
                    <strong>+91 9353262308</strong>
                  </span>
                </a>

                <div>
                  <span className="contact-item-icon">●</span>

                  <span>
                    <small>Location</small>
                    <strong>Bengaluru, Karnataka</strong>
                  </span>
                </div>
              </div>

              <div className="language-box">
                <small>Languages</small>
                <strong>English, Hindi, Kannada</strong>
              </div>
            </div>

            <div className="contact-form-card">
              <p className="card-label">Send a message</p>

              <h3>Tell me about your opportunity</h3>

              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email</label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Write your message"
                    rows="6"
                    required
                  />
                </div>

                <button type="submit">
                  Send Email
                  <span>→</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-grid">
            <div>
              <a href="#home" className="brand">
                <span className="brand-icon">AB</span>

                <span className="brand-content">
                  <strong>
                    Arunkumar<span>.dev</span>
                  </strong>

                  <small>Python Full Stack Developer</small>
                </span>
              </a>

              <p>
                Building responsive web applications, backend systems, REST
                APIs and AI-powered solutions.
              </p>
            </div>

            <div className="footer-links">
              <h4>Quick Links</h4>

              <div>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
              </div>
            </div>

            <div className="footer-contact">
              <h4>Contact</h4>

              <a href="mailto:arunkumarab1809@gmail.com">
                arunkumarab1809@gmail.com
              </a>

              <a href="tel:+919353262308">+91 9353262308</a>
            </div>
          </div>

          <div className="footer-name">ARUNKUMAR</div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} Arunkumar Bagali. All rights
              reserved.
            </p>

            <a href="#home">
              Back to top
              <span>↑</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;