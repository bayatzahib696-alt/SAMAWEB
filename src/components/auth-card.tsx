import { useState, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getUserRole, type AppRole } from "@/hooks/use-auth";
import { SPECIALTIES } from "@/lib/constants";
import { LanguageSwitcher, SamaLogo, useLanguage } from "@/lib/language";

interface AuthCardProps {
  role: AppRole;
  title: string;
  subtitle: string;
  allowSignup?: boolean;
}

function dashboardFor(role: AppRole) {
  return `/${role}`;
}

export function AuthCard({ role, title, subtitle, allowSignup = true }: AuthCardProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPwd, setLoginPwd] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [cpwd, setCpwd] = useState("");
  const [specialty, setSpecialty] = useState<string>(SPECIALTIES[0] || "General Physician");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [consultationFee, setConsultationFee] = useState("");

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const cleanEmail = loginEmail.trim().toLowerCase();
    if (!cleanEmail || !loginPwd) {
      setMessage(t("enterEmailPassword"));
      return;
    }

    setLoading(true);
    setMessage(t("signingIn"));

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: loginPwd,
      });

      if (error) {
        console.error("[SAMA AUTH]", error);
        setMessage(authErrorMessage(error));
        return;
      }

      if (!data.session || !data.user) {
        setMessage("Login did not create an authenticated session.");
        return;
      }

      const verifiedRole = await getUserRole(data.user.id);

      if (verifiedRole !== role) {
        await supabase.auth.signOut();
        setMessage("This account does not have access to this portal.");
        return;
      }

      await navigate({ to: dashboardFor(role) });
    } catch (error) {
      console.error("[SAMA AUTH]", error);
      setMessage(error instanceof Error ? error.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    if (!fullName.trim()) return setMessage(t("fullName"));
    if (!email.trim()) return setMessage(t("email"));
    if (pwd !== cpwd) return setMessage(t("passwordsNotMatch"));
    if (pwd.length < 6) return setMessage(t("passwordLength"));
    if (role === "doctor" && (!licenseNumber.trim() || !consultationFee)) {
      return setMessage("Please fill in all doctor details.");
    }

    setLoading(true);
    setMessage(t("creatingAccount"));

    try {
      const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password: pwd,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: fullName.trim(),
              phone: phone.trim(),
              role,
              ...(role === "doctor"
                ? {
                    specialty,
                    license_number: licenseNumber.trim(),
                    years_experience: yearsExperience || "0",
                    consultation_fee: consultationFee || "0",
                  }
                : {}),
            },
          },
      });

      if (error) {
        console.error("[SAMA AUTH]", error);
        setMessage(authErrorMessage(error));
        return;
      }

      if (!data.user) {
        setMessage("Signup did not create an account.");
        return;
      }
      if (!data.session) {
        setMessage("Account created. Please check your email to confirm your account before signing in.");
        return;
      }

      const verifiedRole = await getUserRole(data.user.id);
      if (verifiedRole !== role) {
        await supabase.auth.signOut();
        setMessage("This account does not have access to this portal.");
        return;
      }

      await navigate({ to: dashboardFor(role) });
    } catch (error) {
      console.error("[SAMA AUTH]", error);
      setMessage(error instanceof Error ? error.message : "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0D21] px-4 py-8 text-[#E5E2F0] sm:py-12">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-between gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#E5E2F0]/75 transition hover:text-[#037E76]"
          >
            <ArrowLeft className="h-4 w-4" /> {t("goHome")}
          </a>
          <LanguageSwitcher />
        </div>

        <div className="mb-6 flex justify-center">
          <SamaLogo />
        </div>

        <div className="rounded-3xl border border-[#E5E2F0]/12 bg-[#E5E2F0] p-6 text-[#0C0D21] shadow-2xl shadow-black/30 sm:p-7">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#037E76] text-[#E5E2F0]">
              <LockKeyhole className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black">{title}</h1>
              <p className="mt-1 text-sm leading-6 text-[#0C0D21]/62">{subtitle}</p>
            </div>
          </div>

          <div className="mt-6 flex gap-2 rounded-2xl bg-[#0C0D21]/6 p-1.5">
            <ModeButton
              active={mode === "login"}
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
            >
              {t("login")}
            </ModeButton>
            {allowSignup && (
              <ModeButton
                active={mode === "signup"}
                onClick={() => {
                  setMode("signup");
                  setMessage("");
                }}
              >
                {t("signup")}
              </ModeButton>
            )}
          </div>

          {message && (
            <div className="mt-5 rounded-xl border border-[#037E76]/20 bg-[#037E76]/10 px-4 py-3 text-sm font-semibold text-[#0C0D21]">
              {message}
            </div>
          )}

          {mode === "login" && (
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <Field label={t("email")}>
                <input
                  className={inputClass}
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </Field>
              <Field label={t("password")}>
                <input
                  className={inputClass}
                  type="password"
                  required
                  value={loginPwd}
                  onChange={(e) => setLoginPwd(e.target.value)}
                />
              </Field>
              <SubmitButton loading={loading}>
                {loading ? t("signingIn") : t("signIn")}
              </SubmitButton>
            </form>
          )}

          {mode === "signup" && allowSignup && (
            <form onSubmit={handleSignup} className="mt-5 space-y-4">
              <Field label={t("fullName")}>
                <input
                  className={inputClass}
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </Field>
              <Field label={t("phoneNumber")}>
                <input
                  className={inputClass}
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+93 ..."
                />
              </Field>
              <Field label={t("email")}>
                <input
                  className={inputClass}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
              {role === "doctor" && (
                <>
                  <Field label={t("specialty")}>
                    <select
                      className={inputClass}
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                    >
                      {SPECIALTIES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label={t("licenseNumber")}>
                    <input
                      className={inputClass}
                      required
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                    />
                  </Field>
                  <Field label={t("yearsExperience")}>
                    <input
                      className={inputClass}
                      type="number"
                      min="0"
                      value={yearsExperience}
                      onChange={(e) => setYearsExperience(e.target.value)}
                    />
                  </Field>
                  <Field label={t("consultationFee")}>
                    <input
                      className={inputClass}
                      type="number"
                      min="0"
                      required
                      value={consultationFee}
                      onChange={(e) => setConsultationFee(e.target.value)}
                    />
                  </Field>
                </>
              )}
              <Field label={t("password")}>
                <input
                  className={inputClass}
                  type="password"
                  required
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                />
              </Field>
              <Field label={t("confirmPassword")}>
                <input
                  className={inputClass}
                  type="password"
                  required
                  value={cpwd}
                  onChange={(e) => setCpwd(e.target.value)}
                />
              </Field>
              <SubmitButton loading={loading}>
                {loading ? t("creatingAccount") : t("createAccount")}
              </SubmitButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-extrabold text-[#0C0D21]/78">{label}</span>
      {children}
    </label>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-extrabold transition ${active ? "bg-[#037E76] text-[#E5E2F0] shadow-sm" : "text-[#0C0D21]/62 hover:bg-[#E5E2F0]"}`}
    >
      {children}
    </button>
  );
}

function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="mt-1 w-full rounded-xl bg-[#037E76] px-4 py-3 text-sm font-extrabold text-[#E5E2F0] shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}

const inputClass =
  "sama-focus h-11 w-full rounded-xl border border-[#0C0D21]/18 bg-[#E5E2F0] px-3 text-sm text-[#0C0D21] outline-none transition placeholder:text-[#0C0D21]/38 focus:border-[#037E76] focus:bg-[#E5E2F0]";

function authErrorMessage(error: unknown) {
  if (error instanceof Error && error.message.toLowerCase().includes("invalid login credentials")) {
    return "The email or password is incorrect.";
  }

  return "We could not complete that request. Please try again.";
}
