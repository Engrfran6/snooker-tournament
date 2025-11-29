// /lib/actions/admin.ts
import { createClient } from "@/lib/supabase/server";

export async function signInAdmin(email: string, password: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data.user;
}

export async function signUpAdmin(email: string, password: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error) throw error;
  return data.user;
}

export async function getAdminUser() {
  const supabase = await createClient();

  const { data: user } = await supabase.auth.getUser();
  return user;
}
