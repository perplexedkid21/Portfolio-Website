import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div
        className="
        min-h-screen
        bg-gradient-to-br from-slate-100 via-white to-slate-200
        dark:from-[#020617] dark:via-[#020617] dark:to-[#020617]
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
      "
      >
        {/* Navbar */}
        <nav
          className="
          sticky top-0 z-50
          backdrop-blur-xl
          bg-white/70 dark:bg-[#020617]/80
          border-b border-gray-200 dark:border-gray-800
        "
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-wide">
              Aryan Rangari
            </h1>

            {/* Section links (desktop only) */}
            <div className="hidden md:flex gap-6 text-sm font-medium text-gray-700 dark:text-gray-300">
              <a href="#home" className="hover:text-indigo-500 transition">Home</a>
              <a href="#about" className="hover:text-indigo-500 transition">About</a>
              <a href="#education" className="hover:text-indigo-500 transition">Education</a>
              <a href="#projects" className="hover:text-indigo-500 transition">Projects</a>
              <a href="#contact" className="hover:text-indigo-500 transition">Contact</a>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="
                px-4 py-2 rounded-full
                bg-gradient-to-r from-blue-500 to-indigo-600
                text-white font-medium
                shadow-lg hover:shadow-xl
                transition
              "
            >
              {darkMode ? "☀ Light" : "🌙 Dark"}
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full"></div>

          <div className="max-w-3xl text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
              Hi, I’m{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">
                Aryan Rangari
              </span>
            </h2>

            <p className="text-xl mb-4 text-gray-700 dark:text-gray-300">
              Final Year Engineering Student
            </p>

            <p className="text-md mb-10 text-gray-600 dark:text-gray-400">
              Aspiring Software & Web Developer passionate about building
              clean, real-world applications.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {["Web Development", "React", "Java", "MySQL", "IoT"].map(skill => (
                <span
                  key={skill}
                  className="
                    px-5 py-2 rounded-full text-sm
                    bg-white/80 dark:bg-[#0f172a]/80
                    border border-gray-200 dark:border-gray-800
                    shadow-sm
                  "
                >
                  {skill}
                </span>
              ))}
            </div>

            <a
              href="/Aryan_Rangari_Resume.pdf"
              download
              className="
                inline-block px-10 py-4 rounded-full
                bg-gradient-to-r from-blue-600 to-indigo-600
                text-white font-semibold
                shadow-xl hover:shadow-2xl hover:scale-[1.04]
                transition
              "
            >
              📄 Download Resume
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h3 className="text-4xl font-bold text-center mb-10">
              About Me
            </h3>

            <p className="text-lg text-center max-w-3xl mx-auto text-gray-700 dark:text-gray-300 leading-relaxed">
              I am a final year engineering student with strong interest in
              software development and modern web technologies. I enjoy learning
              by building practical projects and continuously improving my skills.
            </p>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-24 px-6 bg-slate-50 dark:bg-[#020617]">
          <div className="max-w-5xl mx-auto">
            <h3 className="text-4xl font-bold text-center mb-14">
              Education
            </h3>

            <div
              className="
              max-w-3xl mx-auto p-8 rounded-3xl
              bg-white dark:bg-[#0f172a]
              border border-gray-200 dark:border-gray-800
              shadow-xl
            "
            >
              <h4 className="text-2xl font-semibold mb-2">
                Bachelor of Engineering (Final Year)
              </h4>

              <p className="text-gray-700 dark:text-gray-300 mb-2">
                Computer / Information Technology (Engineering)
              </p>

              <p className="text-gray-600 dark:text-gray-400 mb-4">
                2022 – 2026
              </p>

              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Strong foundation in programming and databases</li>
                <li>• Hands-on experience with Java, Web Development & IoT</li>
                <li>• Academic and project-based learning approach</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold text-center mb-14">
              Projects
            </h3>

            <div className="grid md:grid-cols-2 gap-10">
              {[
                {
                  title: "Portfolio Website",
                  desc: "A modern personal portfolio to showcase skills, projects, and resume.",
                  tech: "React, Tailwind CSS",
                  points: [
                    "Light & dark mode support",
                    "Responsive UI design",
                    "Resume download & contact links"
                  ]
                },
                {
                  title: "Employee Management System",
                  desc: "Java desktop application for managing employee records.",
                  tech: "Java, Swing, MySQL",
                  points: [
                    "CRUD operations",
                    "JDBC database connectivity"
                  ]
                },
                {
                  title: "Smart Home Automation System",
                  desc: "IoT-based system to control household appliances remotely.",
                  tech: "ESP8266, IoT",
                  points: [
                    "Relay-based appliance control",
                    "Microcontroller integration"
                  ]
                },
                {
                  title: "Alzheimer’s Patient Monitoring System",
                  desc: "Academic project focused on patient safety and caregiver assistance.",
                  tech: "System Design",
                  points: [
                    "Monitoring & alert concepts",
                    "Healthcare problem analysis"
                  ]
                }
              ].map(p => (
                <div
                  key={p.title}
                  className="
                    relative p-8 rounded-3xl
                    bg-white dark:bg-[#0f172a]
                    border border-gray-200 dark:border-gray-800
                    shadow-xl hover:shadow-2xl
                    hover:-translate-y-1 transition
                  "
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-t-3xl"></div>

                  <h4 className="text-2xl font-semibold mb-3">
                    {p.title}
                  </h4>

                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {p.desc}
                  </p>

                  <ul className="space-y-1 mb-4 text-gray-700 dark:text-gray-300">
                    {p.points.map(pt => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>

                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Tech: {p.tech}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl font-bold mb-10">
              Contact Me
            </h3>

            <div className="flex flex-col gap-5 items-center">
              {[
                ["📧 Email", "mailto:aryanrangari2108@gmail.com"],
                ["💻 GitHub", "https://github.com/perplexedkid21"],
                ["🔗 LinkedIn", "https://linkedin.com/in/aryanrangari/"]
              ].map(([label, link]) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    px-10 py-4 rounded-full
                    bg-white/80 dark:bg-[#0f172a]/80
                    border border-gray-200 dark:border-gray-800
                    shadow-md hover:shadow-xl
                    hover:scale-105 transition
                  "
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
