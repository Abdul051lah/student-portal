import { Link } from 'react-router-dom';
import {
  assignments,
  courseProgress,
  dashboardStats,
  upcomingClasses,
} from '../features/dashboard/dashboardData';

function DashboardPage() {
  return (
    <section>
      <div className="dashboard-intro">
        <div>
          <h2>Dashboard</h2>
          <p>Here is a quick overview of your academic progress.</p>
        </div>

        <Link className="primary-button" to="/schedule">
          View schedule
          <i className="pi pi-arrow-right" />
        </Link>
      </div>

      <div className="stats-grid">
        {dashboardStats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-card__icon stat-card__icon--${stat.color}`}>
              <i className={stat.icon} />
            </div>

            <div>
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <article className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-heading__eyebrow">TODAY</p>
              <h3>Upcoming classes</h3>
            </div>
            <Link to="/schedule">Full schedule</Link>
          </div>

          <div className="class-list">
            {upcomingClasses.map((classItem) => (
              <div className="class-item" key={classItem.title}>
                <div className="class-item__time">
                  <strong>{classItem.time}</strong>
                  <span>{classItem.endTime}</span>
                </div>

                <div className={`class-item__marker class-item__marker--${classItem.color}`} />

                <div className="class-item__details">
                  <strong>{classItem.title}</strong>
                  <span>{classItem.instructor}</span>
                  <small>
                    <i className="pi pi-map-marker" /> {classItem.room}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-heading__eyebrow">KEEP MOVING</p>
              <h3>Upcoming assignments</h3>
            </div>
            <Link to="/assignments">View all</Link>
          </div>

          <div className="assignment-list">
            {assignments.map((assignment) => (
              <div className="assignment-item" key={assignment.title}>
                <div className={`assignment-item__icon assignment-item__icon--${assignment.color}`}>
                  <i className="pi pi-file-edit" />
                </div>

                <div>
                  <strong>{assignment.title}</strong>
                  <span>{assignment.course}</span>
                </div>

                <small>{assignment.due}</small>
              </div>
            ))}
          </div>
        </article>
      </div>

      <article className="dashboard-panel course-panel">
        <div className="panel-heading">
          <div>
            <p className="panel-heading__eyebrow">SEMESTER PROGRESS</p>
            <h3>My courses</h3>
          </div>
          <Link to="/courses">View courses</Link>
        </div>

        <div className="course-progress-grid">
          {courseProgress.map((course) => (
            <div className="course-progress-card" key={course.code}>
              <div className="course-progress-card__title">
                <div>
                  <strong>{course.title}</strong>
                  <span>{course.code}</span>
                </div>
                <strong>{course.progress}%</strong>
              </div>

              <div className="progress-track">
                <span
                  className={`progress-bar progress-bar--${course.color}`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default DashboardPage;