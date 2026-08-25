import { supabase } from '../lib/supabase';

export async function getStudentCourses(studentId) {
  const { data, error } = await supabase
    .from('course_enrollments')
    .select(`
      enrolled_at,
      course:courses (
        id,
        code,
        title,
        description,
        credits
      )
    `)
    .eq('student_id', studentId)
    .order('enrolled_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data.map(({ course, enrolled_at }) => ({
    ...course,
    enrolledAt: enrolled_at,
  }));
}