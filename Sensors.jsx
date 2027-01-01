
import {
  Activity,
  Thermometer,
  Zap,
  Radio,
  Cpu,
  Gauge,
  Settings,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import "../styles/sensors.css";

const sensors = [
  {
    number: "01",
    title: "Vibration Sensor",
    category: "MECHANICAL MONITORING",
    icon: Activity,
    description:
      "Measures mechanical vibration produced during machine operation. Changes in vibration patterns can help identify imbalance, misalignment and other developing mechanical issues.",
    parameters: ["Vibration level", "Mechanical movement", "Abnormal vibration patterns"],
    color: "vibration",
  },
  {
    number: "02",
    title: "Temperature Sensor",
    category: "THERMAL MONITORING",
    icon: Thermometer,
    description:
      "Measures temperature around the monitored equipment. Temperature observations can help identify overheating and unusual thermal behaviour.",
    parameters: ["Temperature readings", "Thermal variations", "Overheating indications"],
    color: "temperature",
  },
  {
    number: "03",
    title: "Current Sensor",
    category: "ELECTRICAL MONITORING",
    icon: Zap,
    description:
      "Measures electrical current drawn by the connected machine. Current measurements help observe changes in electrical operating conditions.",
    parameters: ["Current measurement", "Electrical load behaviour", "Current variations"],
    color: "current",
  },
  {
    number: "04",
    title: "Crystal Oscillator",
    category: "TIMING COMPONENT",
    icon: Radio,
    description:
      "Provides a stable clock reference for electronic circuits. It supports consistent timing for microcontroller operations and signal processing.",
    parameters: ["Clock reference", "Timing stability", "Electronic synchronization"],
    color: "oscillator",
  },
];

export default function Sensors() {
  return (
    <div className="sensors-page">
      <PageHeader
        tag="SENSOR TECHNOLOGY"
        title="The Hardware Behind Machine Intelligence"
        description="Explore the sensing and timing components integrated into our machine health monitoring PCB."
      />

      <section className="sensors-content">
        <div className="sensors-intro">
          <span className="section-label">MONITORING COMPONENTS</span>
          <h2>Four Important Hardware Elements</h2>
          <p>
            Each component contributes a different type of information to
            the overall monitoring system. Together, they provide a broader
            view of machine operating conditions.
          </p>
        </div>

        <div className="sensors-grid">
          {sensors.map((sensor) => {
            const Icon = sensor.icon;

            return (
              <article className="sensor-detail-card" key={sensor.number}>
                <div className="sensor-card-header">
                  <div className={`sensor-detail-icon ${sensor.color}`}>
                    <Icon size={30} />
                  </div>
                  <span className="sensor-number">{sensor.number}</span>
                </div>

                <span className="sensor-category">{sensor.category}</span>
                <h3>{sensor.title}</h3>
                <p className="sensor-description">{sensor.description}</p>

                <div className="sensor-parameters">
                  <h4>What it helps monitor</h4>
                  {sensor.parameters.map((parameter) => (
                    <div className="sensor-parameter" key={parameter}>
                      <Gauge size={15} />
                      <span>{parameter}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="sensor-integration">
          <div className="integration-icon">
            <Cpu size={38} />
          </div>
          <div>
            <span className="section-label">INTEGRATED PCB PLATFORM</span>
            <h2>One Board. Multiple Monitoring Inputs.</h2>
            <p>
              The PCB brings the monitoring components together into a
              common hardware platform. Sensor interfaces, electrical
              connections and component selection can be adapted according
              to the actual machine and application requirements.
            </p>
          </div>
          <Settings className="integration-settings" size={35} />
        </div>

        <div className="sensor-disclaimer">
          <strong>Technical note:</strong> Actual measurement ranges,
          accuracy, sensor models and interface specifications depend on
          the components selected for the final PCB configuration.
        </div>
      </section>
    </div>
  );
}
