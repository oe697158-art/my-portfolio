import './App.css'

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Omar</div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Projects</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero */}
      <div className="hero">
        <h1>Hi, I'm Omar 👋</h1>
        <p>Frontend Developer building modern websites & systems</p>

        <div className="buttons">
          <button>Hire Me</button>
          <button>View Projects</button>
        </div>
      </div>

      {/* Projects */}
      <div className="projects">
  <h2>My Projects</h2>

  <div className="projects-grid">

    <div className="card">
      <h3>Freelancer Dashboard</h3>
      <p>Coming Soon - Full client & task management system</p>
    </div>

    <div className="card">
      <h3>Gym Tracker</h3>
      <p>Coming Soon - Track workouts and calories</p>
    </div>

    <div className="card">
      <h3>Business Landing Page</h3>
      <p>Coming Soon - High-converting modern website</p>
    </div>

  </div>
</div>

      {/* About */}
      <div className="about">
        <h2>About Me</h2>
        <p>
          I'm a Frontend Developer passionate about building clean,
          modern and responsive web applications. I focus on turning ideas
          into real products that users love.
        </p>
      </div>

      {/* Skills */}
      <div className="skills">
        <h2>Skills</h2>

        <div className="skills-grid">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Responsive Design</span>
        </div>
      </div>

      {/* Contact */}
      <div className="contact">
        <h2>Contact Me</h2>
        <p>Ready to work together? Let's talk 👇</p>

        <div className="contact-buttons">
          <a href="mailto:oe697158@gmail.com">
            <button>Email Me</button>
          </a>

          <a href="https://wa.me/201033999829" target="_blank">
            <button>WhatsApp</button>
          </a>
        </div>
      </div>

    </div>
  )
}

export default App