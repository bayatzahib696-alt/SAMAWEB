import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { LanguageSwitcher, SamaLogo, useLanguage } from "@/lib/language";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const specialties = [
  "General Physician",
  "Pediatrician",
  "Cardiologist",
  "Dermatologist",
  "Gynecologist",
  "Dentist",
];

const doctors = [
  {
    name: "Dr. Ahmad Wali",
    specialty: "General Physician",
    location: "Kabul",
    experience: "9 years",
    fee: "500 AFN",
    rating: "4.9",
  },
  {
    name: "Dr. Farah Naz",
    specialty: "Pediatrician",
    location: "Herat",
    experience: "7 years",
    fee: "650 AFN",
    rating: "4.8",
  },
  {
    name: "Dr. Sameer Khan",
    specialty: "Cardiologist",
    location: "Mazar",
    experience: "12 years",
    fee: "900 AFN",
    rating: "4.9",
  },
];

function HomePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="min-h-screen bg-[#E5E2F0] text-[#0C0D21]">
      <header className="sticky top-0 z-40 border-b border-[#E5E2F0]/10 bg-[#0C0D21]/95 text-[#E5E2F0] shadow-sm backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label="SAMA home">
            <SamaLogo small />
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#features" className="transition hover:text-[#037E76]">
              {t("navFeatures")}
            </a>
            <a href="#doctors" className="transition hover:text-[#037E76]">
              {t("navDoctors")}
            </a>
            <a href="#how" className="transition hover:text-[#037E76]">
              {t("navHow")}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:block" />
            <Link
              to="/auth/patient"
              className="rounded-full bg-[#037E76] px-4 py-2.5 text-sm font-extrabold text-[#E5E2F0] shadow-sm transition hover:brightness-110"
            >
              {t("signIn")}
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#0C0D21] text-[#E5E2F0]">
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#037E76]/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[#E5E2F0]/5 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#037E76]/50 bg-[#037E76]/15 px-4 py-2 text-sm font-bold text-[#E5E2F0]">
              <ShieldCheck className="h-4 w-4 text-[#037E76]" />
              {t("homeBadge")}
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {t("homeTitle")}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#E5E2F0]/76 sm:text-lg">
              {t("homeSubtitle")}
            </p>

            <form
              className="mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl border border-[#E5E2F0]/12 bg-[#E5E2F0]/7 p-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                void navigate({ to: "/patient/doctors", search: { q: searchTerm } as never });
              }}
            >
              <label className="flex flex-1 items-center gap-3 rounded-xl bg-[#E5E2F0] px-4 text-[#0C0D21]">
                <Search className="h-5 w-5 text-[#037E76]" />
                <input
                  className="h-12 min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-[#0C0D21]/50"
                  placeholder={t("searchPlaceholder")}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#037E76] px-6 text-sm font-extrabold text-[#E5E2F0] transition hover:brightness-110"
              >
                {t("search")} <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
              <Stat value="24/7" label={t("access")} />
              <Stat value="3" label={t("userPortals")} />
              <Stat value="Secure" label={t("healthRecords")} />
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-[#E5E2F0]/12 bg-[#0C0D21] p-5 shadow-2xl shadow-black/30 ring-1 ring-[#037E76]/25">
              <div className="rounded-[1.6rem] bg-[#E5E2F0] p-5 text-[#0C0D21]">
                <div className="flex items-center justify-between border-b border-[#0C0D21]/10 pb-4">
                  <SamaLogo small />
                  <span className="rounded-full bg-[#037E76]/12 px-3 py-1 text-xs font-extrabold text-[#037E76]">
                    {t("online")}
                  </span>
                </div>
                <div className="mt-5 rounded-2xl bg-[#0C0D21] p-4 text-[#E5E2F0]">
                  <div className="flex items-start gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#037E76]">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-extrabold">{t("verifiedDoctors")}</p>
                      <p className="mt-1 text-sm leading-6 text-[#E5E2F0]/70">
                        {t("chooseDoctor")}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl border border-[#0C0D21]/10 bg-[#037E76] p-4 text-[#E5E2F0]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E5E2F0]/70">
                    {t("nextAppointment")}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-extrabold">{t("generalConsultation")}</p>
                      <p className="mt-1 text-sm text-[#E5E2F0]/80">{t("todayTime")}</p>
                    </div>
                    <span className="rounded-lg bg-[#E5E2F0] px-3 py-2 text-xs font-extrabold text-[#0C0D21]">
                      {t("confirm")}
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-bold">
                  <MiniItem icon={<HeartPulse className="h-4 w-4" />} text={t("medication")} />
                  <MiniItem icon={<FlaskConical className="h-4 w-4" />} text={t("labRequest")} />
                  <MiniItem icon={<Star className="h-4 w-4" />} text={t("reviews")} />
                  <MiniItem icon={<ClipboardList className="h-4 w-4" />} text={t("allergies")} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#0C0D21]/10 bg-[#E5E2F0]">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
          <PortalLink
            to="/auth/patient"
            label="Patient portal"
            icon={<HeartPulse className="h-5 w-5" />}
          />
          <PortalLink
            to="/auth/doctor"
            label="Doctor portal"
            icon={<Stethoscope className="h-5 w-5" />}
          />
          <PortalLink to="/auth/admin" label="Admin portal" icon={<Users className="h-5 w-5" />} />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("platformFeatures")}
          title={t("everythingModernCare")}
          text={t("builtFor")}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Feature icon={<Search />} title={t("doctorSearch")} text={t("doctorSearchText")} />
          <Feature
            icon={<CalendarDays />}
            title={t("appointmentBooking")}
            text={t("appointmentBookingText")}
          />
          <Feature
            icon={<Users />}
            title={t("careCoordination")}
            text={t("careCoordinationText")}
          />
          <Feature
            icon={<Activity />}
            title={t("patientHealthProfile")}
            text={t("patientHealthProfileText")}
          />
          <Feature icon={<Star />} title={t("doctorReviews")} text={t("doctorReviewsText")} />
          <Feature
            icon={<FlaskConical />}
            title={t("labCommunication")}
            text={t("labCommunicationText")}
          />
        </div>
      </section>

      <section id="doctors" className="bg-[#0C0D21] py-20 text-[#E5E2F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow={t("findCare")} title={t("popularSpecialties")} />
          <div className="mt-8 flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <span
                key={specialty}
                className="rounded-full border border-[#037E76]/50 bg-[#037E76]/12 px-4 py-2 text-sm font-bold"
              >
                {specialty}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {doctors.map((doctor) => (
              <article
                key={doctor.name}
                className="rounded-3xl border border-[#E5E2F0]/12 bg-[#E5E2F0]/6 p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#037E76] text-lg font-black">
                    {doctor.name.charAt(3)}
                  </div>
                  <div>
                    <h3 className="text-lg font-black">{doctor.name}</h3>
                    <p className="text-sm text-[#E5E2F0]/65">{doctor.specialty}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-2 text-sm text-[#E5E2F0]/75">
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#037E76]" />
                    {doctor.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <Stethoscope className="h-4 w-4 text-[#037E76]" />
                    {doctor.experience}
                  </span>
                  <span className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-[#037E76]" />
                    {doctor.rating} · {doctor.fee}
                  </span>
                </div>
                <Link
                  to="/auth/patient"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#037E76] px-4 py-3 text-sm font-extrabold transition hover:brightness-110"
                >
                  {t("bookAppointment")}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("simpleProcess")} title={t("howSamaWorks")} />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          <Step number="01" title={t("createAccountStep")} text={t("createAccountStepText")} />
          <Step number="02" title={t("searchRequestStep")} text={t("searchRequestStepText")} />
          <Step number="03" title={t("doctorResponseStep")} text={t("doctorResponseStepText")} />
          <Step number="04" title={t("followUpStep")} text={t("followUpStepText")} />
        </div>
      </section>

      <footer className="bg-[#0C0D21] text-[#E5E2F0]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <SamaLogo small />
            <p className="mt-3 text-sm text-[#E5E2F0]/65">{t("footerText")}</p>
          </div>
          <Link
            to="/auth/patient"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#037E76] px-5 py-3 text-sm font-extrabold transition hover:brightness-110"
          >
            {t("getStarted")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-[#E5E2F0]/12 bg-[#E5E2F0]/7 px-4 py-3">
      <strong className="block text-lg font-black text-[#037E76] sm:text-xl">{value}</strong>
      <span className="text-xs font-semibold text-[#E5E2F0]/65 sm:text-sm">{label}</span>
    </div>
  );
}

function MiniItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-[#0C0D21]/6 p-3 text-[#0C0D21]">
      {icon}
      {text}
    </div>
  );
}

function PortalLink({
  to,
  label,
  icon,
}: {
  to: "/auth/patient" | "/auth/doctor" | "/auth/admin";
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between rounded-2xl border border-[#0C0D21]/10 bg-[#E5E2F0] px-5 py-4 font-extrabold shadow-sm transition hover:border-[#037E76]/50 hover:shadow-md"
    >
      <span className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#037E76] text-[#E5E2F0]">
          {icon}
        </span>
        {label}
      </span>
      <ArrowRight className="h-4 w-4 text-[#037E76] transition group-hover:translate-x-1" />
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <span className="inline-flex rounded-full bg-[#037E76]/12 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#037E76]">
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl font-black sm:text-4xl ${dark ? "text-[#E5E2F0]" : "text-[#0C0D21]"}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 leading-7 ${dark ? "text-[#E5E2F0]/65" : "text-[#0C0D21]/65"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="rounded-3xl border border-[#0C0D21]/10 bg-[#E5E2F0] p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#037E76]/35 hover:shadow-lg">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#037E76] text-[#E5E2F0] [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-black">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#0C0D21]/65">{text}</p>
    </article>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="rounded-3xl border border-[#0C0D21]/10 bg-[#E5E2F0] p-6">
      <span className="text-sm font-black text-[#037E76]">{number}</span>
      <h3 className="mt-4 text-lg font-black">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#0C0D21]/65">{text}</p>
    </article>
  );
}
