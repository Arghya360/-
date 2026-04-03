import { supabase } from "@/lib/supabase";
import type { User } from "@/models/User";

export const userService = {
  getProfile: async (): Promise<User> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not logged in");
    const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    if (error) throw new Error(error.message);
    return { ...user, ...data } as unknown as User;
  },

  updateProfile: async (payload: Partial<Pick<User, "name" | "email" | "phone" | "avatar_url">>): Promise<User> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not logged in");
    const { data, error } = await supabase.from('profiles').update(payload).eq('id', user.id).select().single();
    if (error) throw new Error(error.message);
    return { ...user, ...data } as unknown as User;
  },

  uploadAvatar: async (file: File): Promise<{ avatar_url: string }> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not logged in");
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}-${Math.random()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage.from('images').upload(filePath, file);
    if (uploadError) throw new Error(uploadError.message);

    const { data } = supabase.storage.from('images').getPublicUrl(filePath);
    return { avatar_url: data.publicUrl };
  },

  getAll: async (): Promise<User[]> => {
    const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data as User[];
  },

  setBlocked: async (id: string, is_blocked: boolean): Promise<User> => {
    const { data, error } = await supabase.from('profiles').update({ is_blocked }).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data as User;
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase.from('profiles').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
