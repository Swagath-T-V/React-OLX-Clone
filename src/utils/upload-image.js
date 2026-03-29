import {supabase} from "../supabase/supabase"

const BUCKET = "olx-bucket"

export const uploadToSupaBase = async (file) => {
 if (!file) return null;
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `upload/${fileName}`;
  
      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(filePath, file);
  
      if (error) throw error;
  
      const { data: { publicUrl } } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(filePath);
  
      return publicUrl;
};
