import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

export type AppRole = "patient" | "doctor" | "admin";

export async function getUserRole(userId: string): Promise<AppRole | null> {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    console.error("[SAMA AUTH]", error);
    return null;
  }

  return data?.role ?? null;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function applySession(nextSession: Session | null) {
      if (!alive) return;

      setSession(nextSession);
      setUser(nextSession?.user ?? null);

      if (!nextSession) {
        setRole(null);
        setLoading(false);
        return;
      }

      const nextRole = await getUserRole(nextSession.user.id);
      if (!alive) return;

      setRole(nextRole);
      setLoading(false);
    }

    async function loadSession() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        await applySession(data.session);
      } catch (error) {
        console.error("[SAMA AUTH]", error);

        if (!alive) return;

        setSession(null);
        setUser(null);
        setRole(null);
      } finally {
        if (alive) setLoading(false);
      }
    }

    void loadSession();

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      void applySession(nextSession);
    });

    return () => {
      alive = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return {
    user,
    session,
    role,
    loading,
    signOut,
  };
}