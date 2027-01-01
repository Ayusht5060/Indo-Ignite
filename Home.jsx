import "../styles/home.css";
import { Link } from "react-router-dom";

import {
  Activity,
  Cpu,
  Thermometer,
  Zap,
  Clock,
  ArrowRight,
  GraduationCap,
  PlayCircle,
  Settings,
  ShieldCheck
} from "lucide-react";

function Home() {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              <Activity size={15} />
              INDUSTRIAL INTELLIGENCE PLATFORM
            </span>

            <h1>
              Smarter Machines.
              <span> Better Performance.</span>
            </h1>

            <p>
              Monitor machine health through intelligent
              sensor technology. Understand machine
              conditions, simplify installation and
              empower your workforce through training.
            </p>

            <div className="hero-buttons">
              <Link to="/product" className="btn-primary">
                Explore Product <ArrowRight size={17} />
              </Link>

              <Link to="/courses" className="btn-outline">
                Employee Academy
              </Link>
            </div>

            <div className="hero-note">
              <ShieldCheck size={18} />
              Designed for industrial machine monitoring
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="machine-card">
              <div className="machine-card-header">
                <span>MONITORING SYSTEM</span>
                <span className="live-dot"></span>
              </div>

              <div className="machine-icon">
                <Cpu size={100} strokeWidth={1} />
              </div>

              <h3>Machine Intelligence</h3>
              <p>Multi-sensor monitoring platform</p>

              <div className="sensor-mini-grid">
                <span><Activity /> Vibration</span>
                <span><Thermometer /> Temperature</span>
                <span><Zap /> Current</span>
                <span><Clock /> Timing Reference</span>
              </div>
            </div>

            {/* These badges are intentionally compact and independent
                of global label styles. */}
            <div className="hero-floating-label hero-label-one">
              <Activity size={17} />
              <span>Sensor Integration</span>
            </div>

            <div className="hero-floating-label hero-label-two">
              <ShieldCheck size={17} />
              <span>Industrial Monitoring</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section container">
        <div>
          <span className="section-tag">OUR TECHNOLOGY</span>
          <h2>Understand your machines beyond the surface.</h2>
        </div>

        <p>
          Our machine health monitoring platform combines
          multiple sensor inputs into one integrated
          hardware solution, helping industries understand
          equipment conditions and make informed
          maintenance decisions.
        </p>
      </section>

      {/* SENSOR SECTION */}
      <section className="sensor-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">SENSOR TECHNOLOGY</span>
            <h2>One platform. Multiple measurements.</h2>
            <p>
              Integrated electronic components for
              monitoring important machine parameters.
            </p>
          </div>

          <div className="sensor-grid">
            <Sensor
              icon={<Activity />}
              title="Vibration Monitoring"
              description="Measure machine vibration to help identify abnormal operating behaviour."
            />

            <Sensor
              icon={<Thermometer />}
              title="Temperature Monitoring"
              description="Monitor temperature changes in machine components and operating environments."
            />

            <Sensor
              icon={<Zap />}
              title="Current Monitoring"
              description="Observe electrical current consumption to understand machine operating conditions."
            />

            <Sensor
              icon={<Clock />}
              title="Crystal Oscillator"
              description="Provide a stable clock reference for timing and electronic system operation."
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="working-section container">
        <div className="section-heading">
          <span className="section-tag">SYSTEM WORKFLOW</span>
          <h2>From sensor input to machine insights.</h2>
        </div>

        <div className="working-grid">
          <WorkStep number="01" title="Sensor Acquisition"
            description="Collect vibration, temperature and current measurements." />

          <WorkStep number="02" title="PCB Processing"
            description="Interface sensor signals with the monitoring electronics." />

          <WorkStep number="03" title="Data Analysis"
            description="Process collected measurements into meaningful machine information." />

          <WorkStep number="04" title="Machine Insights"
            description="Present machine condition information for maintenance decisions." />
        </div>
      </section>

      {/* INSTALLATION ACADEMY */}
      <section className="academy-section">
        <div className="container academy-grid">
          <div className="academy-visual">
            <div className="play-card">
              <PlayCircle size={70} />
              <h3>Installation Academy</h3>
              <p>Learn how to install and configure the system.</p>
            </div>
          </div>

          <div className="academy-content">
            <span className="section-tag">CUSTOMER SUPPORT</span>
            <h2>Installation made simple.</h2>

            <p>
              Every customer should understand how to
              install, configure and use the monitoring
              device. Our learning centre brings together
              animated tutorials, written instructions
              and technical manuals.
            </p>

            <ul>
              <li><PlayCircle /> Animated installation videos</li>
              <li><Settings /> Step-by-step installation guides</li>
              <li><ShieldCheck /> Technical user manuals</li>
            </ul>

            <Link to="/installation" className="btn-primary">
              Explore Installation <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* EMPLOYEE TRAINING */}
      <section className="training-section container">
        <div className="training-content">
          <span className="section-tag">WORKFORCE DEVELOPMENT</span>
          <h2>Train your employees. Certify their knowledge.</h2>

          <p>
            A dedicated employee learning platform where
            company personnel can complete technical
            courses, attempt assessments and earn
            certificates of completion.
          </p>

          <div className="training-points">
            <span><GraduationCap /> Structured courses</span>
            <span><ShieldCheck /> Online examinations</span>
            <span><Activity /> Learning progress tracking</span>
          </div>

          <Link to="/courses" className="btn-primary">
            Explore Employee Academy <ArrowRight size={17} />
          </Link>
        </div>

        <div className="training-card">
          <GraduationCap size={65} />
          <h3>Employee Learning Portal</h3>
          <p>Learn. Test. Achieve.</p>
          <div className="certificate-preview">
            <ShieldCheck size={28} />
            <div>
              <strong>Course Certificate</strong>
              <small>Certificate of Completion</small>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMIZATION CTA */}
      <section className="custom-cta">
        <div className="container">
          <span>BUILT AROUND YOUR REQUIREMENTS</span>
          <h2>Your machines. Your requirements. Your PCB.</h2>
          <p>
            Explore customization options for your
            company's machine monitoring requirements.
          </p>
          <Link to="/customization" className="btn-white">
            Request PCB Customization <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Sensor({ icon, title, description }) {
  return (
    <div className="sensor-card">
      <div className="sensor-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function WorkStep({ number, title, description }) {
  return (
    <div className="work-step">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Home;
