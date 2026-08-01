"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Trong thực tế, bạn sẽ trả về error state để hiển thị trên UI thay vì redirect sang error page
    redirect("/login?error=Invalid credentials");
  }

  // Đăng nhập thành công, chuyển hướng về Dashboard
  redirect("/");
}
