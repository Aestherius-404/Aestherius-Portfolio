"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { createClient } from "@/lib/supabase-client";

export default function LoginPageContent() {
  const supabase = createClient();
  const router = useRouter();
  const redirectTo = typeof window === "undefined"
    ? undefined
    : new URL("/login", window.location.origin).toString();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) router.push("/admin");
    };
    checkUser();
  }, [supabase, router]);

  return (
    <div className="mx-auto mt-16 max-w-md px-6">
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark">Admin Login</h1>
        <Auth
          supabaseClient={supabase}
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: "#111827",
                  brandAccent: "#20d3c2",
                  brandButtonText: "#111827",
                  defaultButtonBackground: "#fbfbf9",
                  defaultButtonBackgroundHover: "#f7f7f4",
                  defaultButtonBorder: "#e9e9e4",
                  defaultButtonText: "#3f4755",
                  inputBackground: "#f7f7f4",
                  inputBorder: "#e9e9e4",
                  inputBorderFocus: "#20d3c2",
                  inputBorderHover: "#20d3c2",
                  inputLabelText: "#111827",
                  inputPlaceholder: "#6b7280",
                  inputText: "#3f4755",
                },
              },
            },
          }}
          providers={[]}
          redirectTo={redirectTo}
        />
      </div>
    </div>
  );
}
