import { supabase } from "./supabase";

export const signUp = async (
  username: string,
  phone: string,
  email: string,
  password: string,
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    phone,
    options: { emailRedirectTo:'http://localhost:5173/tasks',data: { username } },
  });
  return { data, error };
};
