
import { useEffect, useState } from "react";
import StaffLogin from "./StaffLogin";
import { services } from "./data/services";
import "./App.css";

const Arrow = () => <span aria-hidden="true">↗</span>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showStaffLogin, setShowStaffLogin] = useState(false);

  // HANDLE PHONE AND BROWSER BACK BUTTON
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      setShowStaffLogin(Boolean(event.state?.klwStaffLogin));
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  // OPEN STAFF PORTAL AND CREATE A BROWSER HISTORY ENTRY
  const openStaffLogin = () => {
    closeMenu();

    window.history.pushState(
      { ...window.history.state, klwStaffLogin: true },
      "",
      window.location.href
    );

    setShowStaffLogin(true);
    window.scrollTo(0, 0);
  };

  // STAFF PORTAL
  if (showStaffLogin) {
    return (
      <StaffLogin
        onBack={() => {
          window.history.back();
        }}
      />
    );
  }

  return (
    <div className="website">

      {/* KLW PARENT COMPANY GOLDEN ANNIVERSARY */}
      <div className="anniversary-banner">
        <div className="anniversary-glow" />

        <div className="anniversary-sparkle sparkle-one">✦</div>
        <div className="anniversary-sparkle sparkle-two">✧</div>
        <div className="anniversary-sparkle sparkle-three">✦</div>
        <div className="anniversary-sparkle sparkle-four">✧</div>

        <div className="anniversary-inner">

          <div className="anniversary-emblem">
            <div className="anniversary-emblem-ring">
              <span className="anniversary-number">50</span>
              <span className="anniversary-years">GOLDEN YEARS</span>
              <span className="anniversary-dates">1976 – 2026</span>
            </div>
          </div>

          <div className="anniversary-copy">
            <span className="anniversary-kicker">
              A MILESTONE WORTH CELEBRATING
            </span>

            <strong>
              Celebrating 50 Years of Active Service
            </strong>

            <span className="anniversary-subtitle">
              Honouring five decades of service by our Canadian parent company.
            </span>
          </div>

          <div className="anniversary-signoff">
            <span className="anniversary-signoff-line" />
            <span>A LEGACY OF CARE</span>
            <span className="anniversary-star">✦</span>
          </div>

        </div>
      </div>

      {/* NAVIGATION */}
      <header className="header">
        <div className="nav-container">
          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-mark">KLW</span>
            <span className="logo-text">
              <strong>KING'S LIFE</strong>
              <small>WELLNESS</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#services" onClick={closeMenu}>Our Services</a>
            <a href="#why-us" onClick={closeMenu}>Why KLW</a>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              Let's Talk <Arrow />
            </a>

            <button
              type="button"
              className="nav-staff-login"
              onClick={openStaffLogin}
            >
              Staff Login
            </button>
          </nav>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="hero hero-clean" id="home">
          <div className="hero-clean-content">
            <span className="hero-clean-eyebrow">
              CARE • LOGISTICS • TRANSPORTATION
            </span>

            <h1>
              Making life a little better,
              <span> every day.</span>
            </h1>

            <p>
              At King's Life Wellness, we bring together compassionate care
              and dependable transportation solutions to support individuals,
              families and businesses.
            </p>

            <div className="hero-clean-actions">
              <a href="#services" className="btn-primary">
                Explore Our Services <Arrow />
              </a>
              <a href="#about" className="btn-secondary">
                Get to Know Us
              </a>
            </div>

            <div className="hero-clean-note">
              Thoughtful support. Reliable service. A better everyday.
            </div>
          </div>

          <div className="hero-clean-image">
            <img
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=85"
              alt="Family spending quality time together"
            />

            <div className="hero-clean-image-caption">
              <span>OUR COMMITMENT</span>
              <strong>Putting people at the heart of everything we do.</strong>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="about-decoration about-decoration-one">K</div>
          <div className="about-decoration about-decoration-two">✦</div>

          <div className="about-container">

            {/* INTRODUCTION */}
            <div className="about-intro">
              <div className="about-topline">
                <span className="about-topline-line" />
                <span>GET TO KNOW US</span>
                <span className="about-topline-line" />
              </div>

              <div className="about-intro-grid">
                <div className="about-heading">
                  <span className="about-eyebrow">WHO WE ARE</span>

                  <h2>
                    Different needs.
                    <span> One purpose.</span>
                  </h2>
                </div>

                <div className="about-intro-copy">
                  <p>
                    King's Life Wellness is built around a simple belief:
                    everyday life is better when people have access to
                    thoughtful support and dependable services.
                  </p>

                  <p>
                    We bring together two important areas of service —
                    compassionate care and reliable logistics and
                    transportation — under one organisation, with people
                    at the centre of everything we do.
                  </p>
                </div>
              </div>
            </div>

            {/* OUR TWO DIVISIONS */}
            <div className="about-divisions-heading">
              <div>
                <span className="about-eyebrow">WHAT DEFINES US</span>
                <h3>Two divisions. One KLW.</h3>
              </div>

              <p>
                Different services, connected by a shared commitment
                to making a meaningful difference.
              </p>
            </div>

            <div className="about-divisions">

              {/* CARE SERVICES */}
              <article className="about-division-card about-care-card">
                <div className="about-division-image">
                  <img
                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=85"
                    alt="Child enjoying a warm and supportive environment"
                  />

                  <span className="about-division-number">01</span>
                  <span className="about-image-label">CARE SERVICES</span>
                </div>

                <div className="about-division-content">
                  <div className="about-division-icon">♡</div>

                  <span className="about-division-kicker">
                    COMPASSION • UNDERSTANDING • SUPPORT
                  </span>

                  <h3>Care that recognises every child.</h3>

                  <p>
                    Our Care Services division focuses on respite care
                    and specialised childcare for children with autism
                    and other special needs. We value every child's
                    individuality and believe in support shaped around
                    their needs, abilities and experiences.
                  </p>

                  <div className="about-division-tags">
                    <span>Respite Care</span>
                    <span>Specialised Childcare</span>
                  </div>

                  <a href="#services" className="about-division-link">
                    Explore Care Services <Arrow />
                  </a>
                </div>
              </article>

              {/* LOGISTICS & TRANSPORTATION */}
              <article className="about-division-card about-logistics-card">
                <div className="about-division-image">
                  <img
                    src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1100&q=85"
                    alt="Commercial transportation vehicle representing logistics services"
                  />

                  <span className="about-division-number">02</span>
                  <span className="about-image-label">
                    LOGISTICS & TRANSPORTATION
                  </span>
                </div>

                <div className="about-division-content">
                  <div className="about-division-icon">↗</div>

                  <span className="about-division-kicker">
                    MOVEMENT • RELIABILITY • CONNECTION
                  </span>

                  <h3>Dependable solutions that keep life moving.</h3>

                  <p>
                    Our Logistics & Transportation division provides
                    general logistics, goods transportation, deliveries
                    and passenger transportation. We aim to make moving
                    people and goods more convenient and dependable.
                  </p>

                  <div className="about-division-tags">
                    <span>General Logistics</span>
                    <span>Passenger Transportation</span>
                  </div>

                  <a href="#services" className="about-division-link">
                    Explore Logistics <Arrow />
                  </a>
                </div>
              </article>

            </div>

            {/* SHARED COMMITMENT */}
            <div className="about-commitment">
              <div className="about-commitment-mark">KLW</div>

              <div className="about-commitment-copy">
                <span>THE KLW COMMITMENT</span>
                <h3>
                  Different ways to serve.
                  <em> One commitment to people.</em>
                </h3>
                <p>
                  Whether through compassionate care or dependable
                  transportation, we strive to make everyday experiences
                  better through thoughtful, responsible service.
                </p>
              </div>

              <a href="#contact" className="about-commitment-link">
                Connect with us <Arrow />
              </a>
            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section" id="services">
          <div className="container">
            <div className="services-heading">
              <span className="section-eyebrow">WHAT WE DO</span>
              <h2>
                Services designed around
                <span> your everyday needs.</span>
              </h2>
              <p>
                From specialised care to dependable transportation, discover
                how King's Life Wellness can support you.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article
                  className={`service-card ${service.className}`}
                  key={service.number}
                >
                  <div className="service-image">
                    <img src={service.image} alt={service.title} />
                    <span className="service-number">{service.number}</span>
                  </div>

                  <div className="service-content">
                    <span className="service-division">{service.division}</span>
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#contact" className="service-link">
                      {service.link} <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CARE COMMITMENT */}
        <section className="care-section">
          <div className="container care-container">
            <div className="care-image">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85"
                alt="Child enjoying a supportive and welcoming environment"
              />
            </div>

            <div className="care-content">
              <span className="section-eyebrow">CARE WITH UNDERSTANDING</span>
              <h2>
                Every child deserves to feel
                <span> understood and valued.</span>
              </h2>
              <p>
                Our care services focus on children with autism and other
                special needs. We believe every child has individual strengths,
                abilities and needs that deserve patience, respect and
                understanding.
              </p>
              <p>
                We recognise the important role families and caregivers play
                and value the opportunity to support them.
              </p>
              <a href="#contact" className="btn-primary">
                Talk to Our Team <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* WHY KLW */}
        <section className="why-section" id="why-us">
          <div className="container">
            <div className="why-heading">
              <span className="section-eyebrow">WHY KING'S LIFE WELLNESS</span>
              <h2>
                Service with purpose.
                <span> People at the centre.</span>
              </h2>
              <p>
                We believe good service begins with understanding what matters
                to the people we serve.
              </p>
            </div>

            <div className="why-grid">
              <article className="why-card">
                <span className="why-icon">♡</span>
                <h3>People First</h3>
                <p>
                  We value the dignity, needs and experiences of every
                  individual and family we serve.
                </p>
              </article>

              <article className="why-card">
                <span className="why-icon">✧</span>
                <h3>Thoughtful Support</h3>
                <p>
                  We approach our services with care, consideration and
                  attention to individual needs.
                </p>
              </article>

              <article className="why-card">
                <span className="why-icon">↗</span>
                <h3>Dependable Service</h3>
                <p>
                  We understand the importance of reliable support and
                  transportation in everyday life.
                </p>
              </article>

              <article className="why-card">
                <span className="why-icon">◇</span>
                <h3>Continuous Learning</h3>
                <p>
                  We value improvement, responsibility and learning as we
                  continue to serve our communities.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process-section">
          <div className="container">
            <div className="process-heading">
              <span className="section-eyebrow">GETTING STARTED</span>
              <h2>Let's make things easier.</h2>
              <p>
                Getting in touch with King's Life Wellness is simple.
              </p>
            </div>

            <div className="process-grid">
              <article className="process-step">
                <span className="process-number">01</span>
                <h3>Reach Out</h3>
                <p>
                  Tell us about the service you are interested in and how we
                  may be able to help.
                </p>
              </article>

              <article className="process-step">
                <span className="process-number">02</span>
                <h3>Let's Understand Your Needs</h3>
                <p>
                  We will discuss your enquiry and the details relevant to
                  the service you need.
                </p>
              </article>

              <article className="process-step">
                <span className="process-number">03</span>
                <h3>Take the Next Step</h3>
                <p>
                  We will discuss the appropriate next steps with you.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="container contact-container">
            <div className="contact-intro">
              <span className="section-eyebrow">LET'S CONNECT</span>
              <h2>
                We'd love to
                <span> hear from you.</span>
              </h2>
              <p>
                Have a question or want to learn more about our services?
                Send us a message and tell us how we can help.
              </p>

              <div className="contact-note">
                <span>✧</span>
                <p>
                  Every good conversation starts with a simple hello.
                </p>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {submitted ? (
                <div className="contact-success">
                  <span className="success-icon">✓</span>
                  <h3>Thank you for reaching out!</h3>
                  <p>
                    Your message has been recorded in this demonstration.
                    The contact form is not yet connected to a submission
                    service.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <h3>Send us a message</h3>
                  <p>Fill in the details below to get started.</p>

                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />

                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Enter your email address"
                    required
                  />

                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="Enter your phone number"
                  />

                  <label htmlFor="contact-service">Service of Interest</label>
                  <select id="contact-service" required defaultValue="">
                    <option value="" disabled>Select a service</option>
                    <option value="Respite Care">Respite Care</option>
                    <option value="Specialised Childcare">
                      Specialised Childcare
                    </option>
                    <option value="General Logistics">General Logistics</option>
                    <option value="Passenger Transportation">
                      Passenger Transportation
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>

                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us a little about what you need..."
                    required
                  />

                  <button type="submit" className="btn-primary">
                    Submit Enquiry <Arrow />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-container">

          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-mark">KLW</span>
              <span className="logo-text">
                <strong>KING'S LIFE</strong>
                <small>WELLNESS</small>
              </span>
            </a>

            <p>
              Compassionate care and dependable logistics and transportation
              services, with people at the heart of what we do.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#why-us">Why KLW</a>
          </div>

          <div className="footer-links">
            <h4>Our Services</h4>
            <a href="#services">Respite Care</a>
            <a href="#services">Specialised Childcare</a>
            <a href="#services">General Logistics</a>
            <a href="#services">Passenger Transportation</a>
          </div>

          <div className="footer-links">
            <h4>Get in Touch</h4>
            <a href="#contact">Contact Us</a>
            <button type="button" onClick={openStaffLogin}>
              Staff Login
            </button>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="container">
            <span>
              © {new Date().getFullYear()} King's Life Wellness. All rights reserved.
            </span>
            <span>Care • Logistics • Transportation</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
