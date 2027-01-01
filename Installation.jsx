
import { useState } from "react";
import {
  PlayCircle,
  CheckCircle,
  Circle,
  Wrench,
  ShieldCheck,
  Cable,
  Power,
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import "../styles/installation.css";

const installationSteps = [
  {
    title: "Prepare the Installation Area",
    description: "Switch off the machine, isolate its power supply and select a suitable mounting location.",
    icon: ShieldCheck,
  },
  {
    title: "Mount the Monitoring PCB",
    description: "Place the PCB inside its protective enclosure and secure it at the selected location.",
    icon: Wrench,
  },
  {
    title: "Connect the Sensors",
    description: "Connect the vibration, temperature and current sensors to their designated PCB connectors.",
    icon: Cable,
  },
  {
    title: "Connect the Power Supply",
    description: "Verify the required voltage and polarity before connecting the approved power source.",
    icon: Power,
  },
  {
    title: "Verify System Operation",
    description: "Power on the system and check sensor readings and connections before regular operation.",
    icon: CheckCircle,
  },
];

export default function Installation() {
  const [completed, setCompleted] = useState([]);

  function toggleStep(index) {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  const progress = Math.round(
    (completed.length / installationSteps.length) * 100
  );

  return (
    <div className="installation-page">
      <PageHeader
        tag="INSTALLATION & SUPPORT"
        title="Install Your Monitoring System"
        description="Follow the installation workflow to understand how the machine health monitoring unit is mounted, connected and verified."
      />

      <section className="installation-content">
        <div className="installation-video">
          <div className="video-placeholder">
            <PlayCircle size={65} />
            <h3>Installation Demonstration</h3>
            <p>Your installation tutorial video will appear here.</p>
            <span>VIDEO COMING SOON</span>
          </div>
          <div className="video-caption">
            <h3>Machine Health Monitoring System Setup</h3>
            <p>Visual guidance for installation and initial configuration.</p>
          </div>
        </div>

        <div className="installation-guide">
          <div className="guide-heading">
            <div>
              <span className="section-label">STEP-BY-STEP GUIDE</span>
              <h2>Installation Checklist</h2>
            </div>
            <span className="progress-number">{progress}%</span>
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <p className="progress-caption">
            {completed.length} of {installationSteps.length} steps completed
          </p>

          <div className="installation-steps">
            {installationSteps.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = completed.includes(index);

              return (
                <div className="installation-step" key={step.title}>
                  <div className="step-icon">
                    <StepIcon size={22} />
                  </div>

                  <div className="step-content">
                    <span className="step-count">STEP 0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>

                    <button
                      className={isCompleted ? "completed-button" : "step-button"}
                      onClick={() => toggleStep(index)}
                    >
                      {isCompleted ? <CheckCircle size={16} /> : <Circle size={16} />}
                      {isCompleted ? "Completed" : "Mark as completed"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="installation-warning">
          <ShieldCheck size={28} />
          <div>
            <h3>Important Safety Instructions</h3>
            <p>
              Always isolate machine power before installation. Follow your
              organisation's electrical safety procedures and verify voltage,
              polarity and sensor connections against the actual PCB
              documentation. Installation should be performed by qualified
              personnel.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
