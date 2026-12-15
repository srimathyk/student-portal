
import './App.css'

// 1. NAVBAR COMPONENT
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-nav sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home">
          <span className="brand-icon">S</span> STUDENT PORTAL
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="#home">Home</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  )
}

// 2. WELCOME COMPONENT
function Welcome() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <span className="hero-tag">✦ SMART CAMPUS MANAGEMENT</span>

            <h1>
              Manage Your <span>Academic Journey</span> Smarter.
            </h1>

            <p>
              Welcome to the Student Management System.
              Manage student records, attendance and examination
              information through one simple platform.
            </p>

            <a href="#services" className="btn main-btn">
              Explore Services →
            </a>
          </div>

          <div className="col-lg-5 text-center">
            <div className="hero-visual">
              <div className="hero-emoji">🎓</div>
              <h3>Learn. Grow. Succeed.</h3>
              <p>Your academic journey starts here.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 3. STATISTICS COMPONENT
function Statistics() {
  const stats = [
    { icon: '👨‍🎓', number: 'Students', label: 'Student Records' },
    { icon: '📊', number: 'Attendance', label: 'Daily Tracking' },
    { icon: '🏆', number: 'Exams', label: 'Academic Results' },
    { icon: '📚', number: 'Learning', label: 'Academic Support' }
  ]

  return (
    <section className="container stats-section">
      <div className="row g-3">
        {stats.map((item, index) => (
          <div className="col-6 col-lg-3" key={index}>
            <div className="stat-card">
              <div className="stat-icon">{item.icon}</div>
              <h5>{item.number}</h5>
              <p>{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// 4. SERVICES COMPONENT
function Services() {
  const services = [
    {
      icon: '🎓',
      title: 'Student Records',
      description: 'View and manage student profiles and personal information.',
      number: '01'
    },
    {
      icon: '📋',
      title: 'Attendance',
      description: 'Monitor and track daily student attendance records.',
      number: '02'
    },
    {
      icon: '📝',
      title: 'Examination',
      description: 'Manage examination schedules, marks and results.',
      number: '03'
    }
  ]

  return (
    <section id="services" className="section-space">
      <div className="container">
        <div className="section-heading text-center">
          <span>WHAT WE OFFER</span>
          <h2>Our <span>Services</span></h2>
          <p>Everything you need to manage your academic activities.</p>
        </div>

        <div className="row g-4 mt-3">
          {services.map((service) => (
            <div className="col-md-4" key={service.number}>
              <div className="service-card">
                <div className="service-top">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">{service.number}</span>
                </div>

                <h4>{service.title}</h4>
                <p>{service.description}</p>

                <a href="#contact">Learn More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 5. ABOUT COMPONENT
function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <div className="about-visual">
              <span>💻</span>
              <h3>Smart Education</h3>
              <p>Technology for better learning.</p>
            </div>
          </div>

          <div className="col-lg-6">
            <span className="section-label">ABOUT OUR PORTAL</span>
            <h2>Education Management Made <span>Simple.</span></h2>

            <p>
              Our Student Management System provides a simple
              and organized way to manage academic information.
              It brings important student services together
              in one user-friendly platform.
            </p>

            <div className="about-point">✓ Easy access to student information</div>
            <div className="about-point">✓ Organized attendance management</div>
            <div className="about-point">✓ Convenient examination information</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 6. CONTACT COMPONENT
function Contact() {
  return (
    <section id="contact" className="section-space">
      <div className="container">
        <div className="section-heading text-center">
          <span>GET IN TOUCH</span>
          <h2>Contact <span>Us</span></h2>
          <p>Have questions? We are here to help you.</p>
        </div>

        <div className="row g-3 mt-3">
          <div className="col-md-4">
            <div className="contact-card">
              <span>📧</span>
              <h5>Email Address</h5>
              <p>studentportal@gmail.com</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="contact-card">
              <span>📞</span>
              <h5>Phone Number</h5>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="contact-card">
              <span>📍</span>
              <h5>Our Address</h5>
              <p>Coimbatore, Tamil Nadu, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// 7. FOOTER COMPONENT
function Footer() {
  return (
    <footer className="footer">
      <div className="container text-center">
        <h4>🎓 Student Portal</h4>
        <p>Making academic management simple and smarter.</p>
        <hr />
        <p className="copyright">
          © 2026 Student Management System. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

// MAIN APP COMPONENT
function App() {
  return (
    <>
      <Navbar />
      <Welcome />
      <Statistics />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  )
}

export default App
