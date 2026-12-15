"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/validations/auth";
import type { Role } from "@/types";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const rawPhone = formData.get("phone");
  const rawPassword = formData.get("password");

  const raw = {
    phone: typeof rawPhone === "string" ? rawPhone.replace(/\s+/g, "") : "",
    password: typeof rawPassword === "string" ? rawPassword : "",
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: "Numéro ou mot de passe invalide" };
  }

  const supabase = await createClient();

  // Le téléphone sert d'identifiant email technique côté Supabase Auth
  const email = `${parsed.data.phone}@lecontinental.app`;

  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email,
    password: parsed.data.password,
  });

  if (error || !authData.user) {
    return { error: "Numéro ou mot de passe incorrect" };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role:roles ( name )")
    .eq("id", authData.user.id)
    .single();

  if (profileError) {
    return { error: "Impossible de récupérer votre profil" };
  }

  const roleData = Array.isArray(profile?.role)
    ? profile.role[0]
    : profile?.role;
  const role = (roleData as Pick<Role, "name"> | null | undefined)?.name;

  revalidatePath("/", "layout");

  if (role === "admin") redirect("/admin");
  if (role === "seller") redirect("/vendeur");

  redirect("/");
}