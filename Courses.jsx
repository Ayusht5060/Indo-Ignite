
import { useNavigate } from "react-router-dom";
import { GraduationCap, BookOpen, Award, Clock, ArrowRight } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import "../styles/courses.css";

export default function Courses() {
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "Fundamentals of Machine Health Monitoring",
      description: "Understand machine health, predictive maintenance, and monitoring fundamentals.",
      lessons: 6,
      duration: "3 Hours",
      level: "Beginner",
    },
    {
      id: 2,
      title: "Vibration Analysis",
      description: "Learn vibration measurement, signals, and basic fault identification.",
      lessons: 8,
      duration: "4 Hours",
      level: "Intermediate",
    },
    {
      id: 3,
      title: "Temperature and Current Monitoring",
      description: "Understand temperature and current sensors used in industrial monitoring.",
      lessons: 5,
      duration: "2.5 Hours",
      level: "Beginner",
    },
    {
      id: 4,
      title: "Installation and PCB Configuration",
      description: "Learn the installation process and basic PCB configuration.",
      lessons: 7,
      duration: "3.5 Hours",
      level: "Intermediate",
    },
  ];

  return (
    <div className="courses-page">
      <PageHeader
        tag="EMPLOYEE LEARNING ACADEMY"
        title="Build Your Industrial Skills"
        description="Learn machine health monitoring through structured lessons, practical training, and assessments."
      />

      <section className="courses-content">
        <div className="courses-intro">
          <div>
            <span className="section-label">AVAILABLE TRAINING</span>
            <h2>Explore Our Courses</h2>
            <p>Complete lessons and assessments to develop your technical knowledge.</p>
          </div>
          <div className="academy-icon">
            <GraduationCap size={38} />
          </div>
        </div>

        <div className="courses-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.id}>
              <div className="course-card-icon">
                <BookOpen size={25} />
              </div>

              <span className="course-level">{course.level}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <div className="course-meta">
                <span><BookOpen size={15} /> {course.lessons} Lessons</span>
                <span><Clock size={15} /> {course.duration}</span>
              </div>

              <button
                className="course-button"
                onClick={() => navigate(`/course/${course.id}`)}
              >
                Explore Course <ArrowRight size={17} />
              </button>
            </article>
          ))}
        </div>

        <div className="certificate-notice">
          <Award size={27} />
          <div>
            <h3>Earn Your Training Certificate</h3>
            <p>Complete the course and pass its assessment to qualify for a certificate. This demonstration currently uses sample course data.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
