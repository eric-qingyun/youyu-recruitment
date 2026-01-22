import { createClient } from '@supabase/supabase-js';

// Supabase 客户端配置
// 注意：在生产环境中，这些值应该从 .env 文件读取
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://yoreixfkbywndfotahkm.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvcmVpeGZrYnl3bmRmb3RhaGttIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMzE2OTEsImV4cCI6MjA4NDYwNzY5MX0.8ePe_8hNFHuSu3lf0F6MF6uXgB35xEx3UkQmBqpi1Q4';

// 创建 Supabase 客户端（单例模式）
let supabaseClient: ReturnType<typeof createClient> | null = null;

export const getSupabaseClient = () => {
  if (!supabaseClient) {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseClient;
};

// 默认导出客户端实例
export const supabase = getSupabaseClient();
