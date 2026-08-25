import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getMyAssignments } from '../services/assignmentService';
function formatDueDate(dateValue) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue));
}

function AssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadAssignments() {
      try {
        setLoading(true);
        setErrorMessage('');

        const assignmentData = await getMyAssignments();

        if (isActive) {
          setAssignments(assignmentData);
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

    loadAssignments();

    return () => {
      isActive = false;
    };
  }, []);

  if (loading) {
    return <p className="page-state">Loading your assignments…</p>;
  }

  if (errorMessage) {
    return (
      <section className="page-state page-state--error">
        <i className="pi pi-exclamation-circle" />
        <div>
          <strong>We could not load your assignments.</strong>
          <p>{errorMessage}</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="dashboard-intro">
        <div>
          <h2>Assignments</h2>
          <p>Plan your work and keep track of approaching deadlines.</p>
        </div>
      </div>

      {assignments.length === 0 ? (
        <section className="empty-state">
          <i className="pi pi-file-edit" />
          <h3>No assignments yet</h3>
          <p>There are no assignments available in your enrolled courses.</p>
        </section>
      ) : (
        <div className="assignments-grid">
          {assignments.map((assignment) => (
            <article className="assignment-card" key={assignment.id}>
              <div className="assignment-card__top">
                <span>{assignment.course.code}</span>
                <i className="pi pi-file-edit" />
              </div>

              <h3>{assignment.title}</h3>
              <p>{assignment.description || 'No description was provided.'}</p>

              <div className="assignment-card__meta">
                <span>
                  <i className="pi pi-calendar" />
                  Due {formatDueDate(assignment.due_at)}
                </span>

                <span>
                  <i className="pi pi-star" />
                  {assignment.max_points} points
                </span>
              </div>

             <Link className="assignment-card__button" to={`/assignments/${assignment.id}`}>
  View assignment
  <i className="pi pi-arrow-right" />
</Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AssignmentsPage;