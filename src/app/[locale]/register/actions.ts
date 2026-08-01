"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function signup(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm-password") as string;
  
  if (password !== confirmPassword) {
    redirect("/register?error=Passwords do not match");
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    redirect(`/register?error=${error.message}`);
  }

  // Đăng ký thành công, tuỳ thuộc vào cấu hình Supabase có yêu cầu xác thực email hay không
  // Ở đây giả định chuyển hướng về trang login với thông báo
  redirect("/login?message=Check email to continue sign in process");
}
