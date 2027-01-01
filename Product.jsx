
import {
  Activity,
  Thermometer,
  Zap,
  Radio,
  ArrowRight,
  CheckCircle,
  Settings,
  Cpu,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import "../styles/product.css";

export default function Product() {
  const features = [
    {
      icon: Activity,
      title: "Vibration Monitoring",
      description:
        "Monitor machine vibrations to help identify unusual operating behaviour.",
    },
    {
      icon: Thermometer,
      title: "Temperature Monitoring",
      description:
        "Track temperature variations and identify potential overheating conditions.",
    },
    {
      icon: Zap,
      title: "Current Monitoring",
      description:
        "Observe electrical current behaviour during machine operation.",
    },
    {
      icon: Radio,
      title: "Crystal Oscillator",
      description:
        "Provide a timing reference for electronic system operation.",
    },
  ];

  const specifications = [
    ["System", "Machine Health Monitoring System"],
    ["Hardware", "Custom-designed monitoring PCB"],
    ["Monitoring inputs", "Vibration, temperature and current"],
    ["Timing component", "Crystal oscillator"],
    ["Configuration", "Adaptable according to requirements"],
    ["Applications", "Industrial motors and rotating machinery"],
  ];

  return (
    <div className="product-page">
      <PageHeader
        tag="OUR PRODUCT"
        title="Machine Health Monitoring System"
        description="An integrated electronic monitoring platform designed to observe important machine operating parameters through a customizable PCB."
      />

      <section className="product-content">

        {/* PRODUCT INTRODUCTION */}
        <div className="product-hero">

          <div className="product-hero-text">
            <span className="section-label">
              ENGINEERED FOR INDUSTRY
            </span>

            <h2>
              Understand Machine Health.
              Improve Maintenance Decisions.
            </h2>

            <p>
              The system combines multiple sensing inputs on a custom PCB
              platform to support machine condition monitoring. Its hardware
              configuration can be adapted to different industrial requirements.
            </p>

            <a href="/customization" className="product-cta">
              Customize Your PCB
              <ArrowRight size={17} />
            </a>
          </div>

          {/* ACTUAL PCB IMAGE */}
          <div className="product-visual">

            <div className="pcb-image-container">
              <img
                src="/images/PCB.png"
                alt="IndoIgnite Machine Health Monitoring custom PCB"
                className="pcb-image"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="pcb-fallback">
                <Cpu size={50} />
                <span>PCB Image Not Found</span>
                <small>Check public/images/pcb.png</small>
              </div>
            </div>

            <div className="visual-label label-one">
              Vibration
            </div>

            <div className="visual-label label-two">
              Temperature
            </div>

            <div className="visual-label label-three">
              Current
            </div>

          </div>
        </div>

        {/* SYSTEM CAPABILITIES */}
        <div className="product-section-heading">
          <span className="section-label">
            SYSTEM CAPABILITIES
          </span>

          <h2>Four Core Hardware Elements</h2>

          <p>
            Each component contributes to a different part of the monitoring platform.
          </p>
        </div>

        <div className="product-features">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className="product-feature-card"
                key={feature.title}
              >
                <div className="feature-icon">
                  <Icon size={27} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>

        {/* TECHNICAL SPECIFICATIONS */}
        <div className="product-specification">

          <div>
            <span className="section-label">
              TECHNICAL OVERVIEW
            </span>

            <h2>System Specifications</h2>

            <p>
              General system information and configuration details.
            </p>
          </div>

          <div className="specification-table">
            {specifications.map(([label, value]) => (
              <div
                className="specification-row"
                key={label}
              >
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

        </div>

        {/* PRODUCT BENEFITS */}
        <div className="product-benefits">

          <div className="benefit-heading">
            <Settings size={30} />
            <h2>Designed for Flexible Integration</h2>
          </div>

          <div className="benefit-list">
            <p>
              <CheckCircle size={18} />
              Modular sensor configuration
            </p>

            <p>
              <CheckCircle size={18} />
              Customizable PCB design
            </p>

            <p>
              <CheckCircle size={18} />
              Multiple machine monitoring inputs
            </p>

            <p>
              <CheckCircle size={18} />
              Adaptable to different industrial applications
            </p>
          </div>

        </div>

      </section>
    </div>
  );
}
