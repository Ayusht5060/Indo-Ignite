
import {
  BookOpen,
  FileText,
  Download,
  ShieldCheck,
  Cpu,
  Wrench,
  Activity,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import "../styles/manuals.css";

const manuals = [
  {
    title: "Machine Health Monitoring User Manual",
    description: "Introduction to the monitoring system, its features and basic operation.",
    category: "USER GUIDE",
    icon: BookOpen,
    file: "/manuals/user-manual.pdf",
  },
  {
    title: "PCB Technical Documentation",
    description: "PCB overview, components, connectors and hardware configuration.",
    category: "HARDWARE",
    icon: Cpu,
    file: "/manuals/pcb-documentation.pdf",
  },
  {
    title: "Sensor Configuration Guide",
    description: "Information about vibration, temperature and current sensing.",
    category: "SENSORS",
    icon: Activity,
    file: "/manuals/sensor-guide.pdf",
  },
  {
    title: "Installation and Maintenance Guide",
    description: "Installation instructions, inspection and maintenance procedures.",
    category: "INSTALLATION",
    icon: Wrench,
    file: "/manuals/maintenance-guide.pdf",
  },
  {
    title: "Safety and Operating Guidelines",
    description: "Important precautions for handling and operating the monitoring unit.",
    category: "SAFETY",
    icon: ShieldCheck,
    file: "/manuals/safety-guide.pdf",
  },
];

export default function Manuals() {
  return (
    <div className="manuals-page">
      <PageHeader
        tag="DOCUMENTATION CENTRE"
        title="Technical Manuals & Resources"
        description="Find product documentation, hardware information, installation instructions and operating guidelines."
      />

      <section className="manuals-content">
        <div className="manuals-heading">
          <div>
            <span className="section-label">RESOURCE LIBRARY</span>
            <h2>Available Documentation</h2>
            <p>Technical resources for installation, operation and maintenance.</p>
          </div>
          <div className="manuals-icon">
            <FileText size={38} />
          </div>
        </div>

        <div className="manuals-grid">
          {manuals.map((manual) => {
            const Icon = manual.icon;

            return (
              <article className="manual-card" key={manual.title}>
                <div className="manual-card-top">
                  <div className="manual-file-icon">
                    <Icon size={25} />
                  </div>
                  <span className="manual-category">{manual.category}</span>
                </div>

                <h3>{manual.title}</h3>
                <p>{manual.description}</p>

                <a
                  href={manual.file}
                  className="manual-download"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download size={17} />
                  View / Download PDF
                </a>
              </article>
            );
          })}
        </div>

        <div className="manuals-note">
          <FileText size={25} />
          <div>
            <h3>Documentation Availability</h3>
            <p>
              The PDF links are placeholders. Add your actual PDF documents
              inside the public/manuals folder and use the matching filenames
              to make these links work.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
