import { supabase } from "@/lib/supabase";
import type { LoginResponse, RegisterPayload, User } from "@/models/User";

export const authService = {
  /** POST /api/auth/login → { token, user } */
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const { data: { user, session }, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw new Error(error.message);
    if (!user || !session) throw new Error("Login failed");

    // Fetch profile completely safely
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    localStorage.setItem("auth_token", session.access_token);
    
    return {
      token: session.access_token,
      user: { ...user, ...(profile || { role: 'user' }) } as unknown as User
    };
  },

  /** POST /api/auth/register → { token, user } */
  register: async (payload: RegisterPayload): Promise<LoginResponse> => {
    const { data: { user, session }, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          name: payload.name,
        }
      }
    });
    if (error) throw new Error(error.message);
    if (!user || !session) throw new Error("Registration failed (requires email confirmation or invalid data)");

    localStorage.setItem("auth_token", session.access_token);
    
    // We can assume profile trigger handles the rest, but we can query it safely.
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    return {
      token: session.access_token,
      user: { ...user, ...(profile || { role: 'user' }) } as unknown as User
    };
  },

  /** Update authenticated user password */
  updatePassword: async (password: string): Promise<void> => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw new Error(error.message);
  },

  /** GET /api/auth/me → User (requires Bearer token) */
  getProfile: async (): Promise<User> => {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) throw new Error(authError?.message || "Not logged in");

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();
      
    return { ...user, ...(profile || { role: 'user' }) } as unknown as User;
  },

  /** Clear local token */
  logout: async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("auth_token");
  },
};
