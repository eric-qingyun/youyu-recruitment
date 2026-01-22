import { supabase } from '../lib/supabase';

export interface Job {
  id: string;
  title: string;
  company_name: string;
  company_logo: string;
  company_scale: string;
  company_financing_round: string;
  company_vision: string;
  company_rating: number;
  company_review_count: number;
  job_type: string;
  employment_type: string;
  salary: string;
  base_salary: string;
  subsidy: Array<{ type: string; amount: string }>;
  posted_time: string;
  description: string;
  requirements: Array<{ id: string; content: string; priority: string }>;
  skills: string[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  thumbnail: string;
  instructor: string;
  instructor_avatar: string;
  duration: string;
  enrollment_count: number;
  description: string;
}

// 获取所有职位
export const getJobs = async (filters?: {
  jobType?: string;
  employmentType?: string;
  skills?: string[];
  searchTerm?: string;
}): Promise<Job[]> => {
  let query = supabase.from('jobs').select('*');

  if (filters?.jobType) {
    query = query.eq('job_type', filters.jobType);
  }

  if (filters?.employmentType) {
    query = query.eq('employment_type', filters.employmentType);
  }

  if (filters?.skills && filters.skills.length > 0) {
    query = query.contains('skills', filters.skills);
  }

  if (filters?.searchTerm) {
    query = query.or(`title.ilike.%${filters.searchTerm}%,company_name.ilike.%${filters.searchTerm}%`);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }

  return data || [];
};

// 获取单个职位详情
export const getJobById = async (id: string): Promise<Job | null> => {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching job:', error);
    return null;
  }

  return data;
};

// 获取所有课程
export const getCourses = async (category?: string): Promise<Course[]> => {
  let query = supabase.from('courses').select('*');

  if (category && category !== 'all') {
    query = query.eq('category', category);
  }

  const { data, error } = await query.order('enrollment_count', { ascending: false });

  if (error) {
    console.error('Error fetching courses:', error);
    return [];
  }

  return data || [];
};

// 获取课程分类
export const getCourseCategories = async (): Promise<string[]> => {
  const { data, error } = await supabase
    .from('courses')
    .select('category');

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  const categories = [...new Set((data || []).map((c: any) => c.category))];
  return categories;
};
