import { supabase } from '../lib/supabase';

const BUCKET_NAME = 'assignment-submissions';

function safeFileName(fileName) {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
}

export async function getAssignmentById(assignmentId) {
  const { data, error } = await supabase
    .from('assignments')
    .select(`
      id,
      title,
      description,
      due_at,
      max_points,
      course:courses (
        code,
        title
      )
    `)
    .eq('id', assignmentId)
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function getMySubmission(assignmentId) {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('assignment_id', assignmentId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function uploadSubmissionFile(userId, assignmentId, file) {
  const filePath = `${userId}/${assignmentId}/${crypto.randomUUID()}-${safeFileName(file.name)}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw error;
  }

  return filePath;
}

export async function saveSubmission({
  assignmentId,
  studentId,
  content,
  filePath,
}) {
  const { data, error } = await supabase
    .from('submissions')
    .upsert(
      {
        assignment_id: assignmentId,
        student_id: studentId,
        content: content.trim() || null,
        file_path: filePath,
        status: 'submitted',
        submitted_at: new Date().toISOString(),
      },
      {
        onConflict: 'assignment_id,student_id',
      }
    )
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteSubmissionFile(filePath) {
  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);

  if (error) {
    throw error;
  }
}