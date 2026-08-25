import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  deleteSubmissionFile,
  getAssignmentById,
  getMySubmission,
  saveSubmission,
  uploadSubmissionFile,
} from '../services/submissionService';

function formatDueDate(dateValue) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateValue));
}

function AssignmentDetailPage() {
  const { assignmentId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [assignment, setAssignment] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [content, setContent] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadAssignment() {
      try {
        setLoading(true);
        setErrorMessage('');

        const [assignmentData, submissionData] = await Promise.all([
          getAssignmentById(assignmentId),
          getMySubmission(assignmentId),
        ]);

        if (isActive) {
          setAssignment(assignmentData);
          setSubmission(submissionData);
          setContent(submissionData?.content || '');
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            'This assignment is unavailable, or you do not have permission to view it.'
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadAssignment();

    return () => {
      isActive = false;
    };
  }, [assignmentId]);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!content.trim() && !file && !submission?.file_path) {
      setErrorMessage('Add written work or attach a file before submitting.');
      return;
    }

    if (file && file.size > 10 * 1024 * 1024) {
      setErrorMessage('The selected file is larger than the 10 MB limit.');
      return;
    }

    let newlyUploadedPath = null;

    try {
      setSaving(true);

      let filePath = submission?.file_path || null;

      if (file) {
        newlyUploadedPath = await uploadSubmissionFile(user.id, assignmentId, file);
        filePath = newlyUploadedPath;
      }

      const savedSubmission = await saveSubmission({
        assignmentId,
        studentId: user.id,
        content,
        filePath,
      });

      if (submission?.file_path && submission.file_path !== filePath) {
        await deleteSubmissionFile(submission.file_path);
      }

      setSubmission(savedSubmission);
      setFile(null);
      setSuccessMessage('Your submission has been saved successfully.');
    } catch (error) {
      if (newlyUploadedPath) {
        await deleteSubmissionFile(newlyUploadedPath);
      }

      setErrorMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="page-state">Loading assignment…</p>;
  }

  if (errorMessage && !assignment) {
    return (
      <section className="page-state page-state--error">
        <i className="pi pi-exclamation-circle" />
        <div>
          <strong>We could not open this assignment.</strong>
          <p>{errorMessage}</p>
          <Link to="/assignments">Return to assignments</Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <button className="back-link" type="button" onClick={() => navigate('/assignments')}>
        <i className="pi pi-arrow-left" />
        Back to assignments
      </button>

      <div className="assignment-detail">
        <article className="assignment-detail__brief">
          <span className="assignment-detail__course">{assignment.course.code}</span>
          <h2>{assignment.title}</h2>
          <p>{assignment.description || 'No description was provided.'}</p>

          <div className="assignment-detail__facts">
            <span>
              <i className="pi pi-calendar" />
              Due {formatDueDate(assignment.due_at)}
            </span>
            <span>
              <i className="pi pi-star" />
              {assignment.max_points} points
            </span>
          </div>
        </article>

        <form className="submission-form" onSubmit={handleSubmit}>
          <div className="submission-form__heading">
            <div>
              <p>YOUR SUBMISSION</p>
              <h3>Submit your work</h3>
            </div>

            {submission?.status === 'submitted' && (
              <span className="submission-status">
                <i className="pi pi-check-circle" />
                Submitted
              </span>
            )}
          </div>

          <label>
            Written response
            <textarea
              rows="8"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write your response, notes, or a link to supporting material…"
            />
          </label>

          <label className="file-input">
            <span>
              <i className="pi pi-upload" />
              Attach a file
            </span>

            <input
              type="file"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
            />

            <small>PDF, DOC, DOCX, PNG, or JPG · maximum 10 MB</small>
          </label>

          {(file || submission?.file_path) && (
            <p className="selected-file">
              <i className="pi pi-paperclip" />
              {file?.name || submission.file_path.split('/').at(-1)}
            </p>
          )}

          {errorMessage && (
            <p className="auth-message auth-message--error" role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="auth-message auth-message--success" role="status">
              {successMessage}
            </p>
          )}

          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? 'Saving submission…' : 'Submit work'}
            {!saving && <i className="pi pi-send" />}
          </button>
        </form>
      </div>
    </section>
  );
}

export default AssignmentDetailPage;