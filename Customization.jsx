
import { useState } from "react";
import { Settings, Cpu, CheckCircle, Send } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import "../styles/customization.css";

export default function Customization() {
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    machineType: "",
    sensors: [],
    requirements: "",
  });

  const sensorOptions = [
    "Vibration Sensor",
    "Temperature Sensor",
    "Current Sensor",
    "Crystal Oscillator",
  ];

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function toggleSensor(sensor) {
    setForm((previous) => ({
      ...previous,
      sensors: previous.sensors.includes(sensor)
        ? previous.sensors.filter((item) => item !== sensor)
        : [...previous.sensors, sensor],
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    alert("Your customization enquiry has been prepared. Connect a backend to submit and save it.");
    console.log("Customization enquiry:", form);
  }

  return (
    <div className="customization-page">
      <PageHeader
        tag="PCB CUSTOMIZATION"
        title="Designed Around Your Machines"
        description="Configure a machine health monitoring PCB based on your company's equipment and monitoring requirements."
      />

      <section className="custom-content">
        <div className="custom-intro">
          <div>
            <span className="section-label">FLEXIBLE HARDWARE PLATFORM</span>
            <h2>Build Your Monitoring Configuration</h2>
            <p>
              Select the sensing capabilities you need. Our PCB configuration
              can be adapted to different industrial machine requirements,
              subject to engineering review.
            </p>
          </div>
          <div className="custom-icon"><Settings size={42} /></div>
        </div>

        <div className="custom-grid">
          <div className="custom-info">
            <h3><Cpu size={21} /> Available Monitoring Options</h3>

            {sensorOptions.map((sensor) => (
              <div className="custom-option" key={sensor}>
                <CheckCircle size={19} />
                <span>{sensor}</span>
              </div>
            ))}

            <div className="custom-note">
              <strong>Custom engineering</strong>
              <p>
                Sensor selection, PCB connections, enclosure requirements
                and installation conditions can be discussed during
                configuration review.
              </p>
            </div>
          </div>

          <form className="custom-form" onSubmit={handleSubmit}>
            <h3>Customization Enquiry</h3>
            <p>Share your requirements with our engineering team.</p>

            <label>Company Name</label>
            <input name="company" value={form.company} onChange={updateField}
              placeholder="Enter company name" required />

            <label>Contact Person</label>
            <input name="name" value={form.name} onChange={updateField}
              placeholder="Your name" required />

            <label>Email Address</label>
            <input name="email" type="email" value={form.email}
              onChange={updateField} placeholder="name@company.com" required />

            <label>Machine Type</label>
            <input name="machineType" value={form.machineType}
              onChange={updateField} placeholder="e.g. Industrial motor" />

            <label>Required Sensors</label>
            <div className="sensor-checkboxes">
              {sensorOptions.map((sensor) => (
                <label className="sensor-check" key={sensor}>
                  <input
                    type="checkbox"
                    checked={form.sensors.includes(sensor)}
                    onChange={() => toggleSensor(sensor)}
                  />
                  {sensor}
                </label>
              ))}
            </div>

            <label>Additional Requirements</label>
            <textarea name="requirements" value={form.requirements}
              onChange={updateField}
              placeholder="Describe your monitoring or PCB requirements..."
              rows="4"
            />

            <button type="submit">
              Submit Enquiry <Send size={17} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
