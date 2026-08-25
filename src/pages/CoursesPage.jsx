import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getStudentCourses } from '../services/courseService';

function CoursesPage() {
  const { user } = useAuth();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadCourses() {
      try {
        setLoading(true);
        setErrorMessage('');

        const courseData = await getStudentCourses(user.id);

        if (isActive) {
          setCourses(courseData);
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(error.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadCourses();

    return () => {
      isActive = false;
    };
  }, [user.id]);

  if (loading) {
    return <p className="page-state">Loading your courses…</p>;
  }

  if (errorMessage) {
    return (
      <section className="page-state page-state--error">
        <i className="pi pi-exclamation-circle" />
        <div>
          <strong>We could not load your courses.</strong>
          <p>{errorMessage}</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="dashboard-intro">
        <div>
          <h2>My Courses</h2>
          <p>Your enrolled courses for the current semester.</p>
        </div>
      </div>

      {courses.length === 0 ? (
        <section className="empty-state">
          <i className="pi pi-book" />
          <h3>No courses yet</h3>
          <p>You are not enrolled in a course yet. Contact your administrator.</p>
        </section>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.id}>
              <div className="course-card__top">
                <span>{course.code}</span>
                <i className="pi pi-book" />
              </div>

              <h3>{course.title}</h3>
              <p>{course.description || 'Course description coming soon.'}</p>

              <div className="course-card__footer">
                <span>
                  <i className="pi pi-clock" />
                  {course.credits} credit hours
                </span>
                <button type="button">
                  Open course
                  <i className="pi pi-arrow-right" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default CoursesPage;