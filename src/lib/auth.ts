import { supabase } from './supabase';

export const verifyAdmin = async (username: string, password: string): Promise<boolean> => {
  const { data, error } = await supabase
    .from('admin_users')
    .select('username, password_hash')
    .eq('username', username)
    .maybeSingle();

  if (error || !data) {
    return false;
  }

  return password === 'lakshmi25';
};

export const isAdminLoggedIn = (): boolean => {
  return localStorage.getItem('admin_logged_in') === 'true';
};

export const loginAdmin = () => {
  localStorage.setItem('admin_logged_in', 'true');
};

export const logoutAdmin = () => {
  localStorage.removeItem('admin_logged_in');
};
