import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { Profile, Role, UserRole } from "@/types";

export async function getCurrentUser() {
  await connection();
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select(`
      id,
      full_name,
      phone,
      role_id,
      created_at,
      updated_at,
      role:roles (
        id,
        name,
        description
      )
    `)
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    return null;
  }

  return {
    ...profile,
    role: Array.isArray(profile.role) ? profile.role[0] : profile.role,
  } as Profile & { role: Role };
}

export async function getUserRole(): Promise<UserRole | null> {
  const user = await getCurrentUser();
  return user?.role?.name ?? null;
}

export async function requireRole(allowedRoles: UserRole[]) {
  const role = await getUserRole();

  if (!role || !allowedRoles.includes(role)) {
    return false;
  }

  return true;
}