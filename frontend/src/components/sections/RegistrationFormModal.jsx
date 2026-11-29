import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  LoaderCircle,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import api, { warmApi } from "../../services/api";

const initialForm = {
  name: "",
  phone: "",
  tiktokUsername: "",
  businessName: "",
  monthlyIncome: "",
  goals: "",
  consent: false,
};

const inputClass =
  "mt-1.5 block min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100";

const requestErrorMessages = {
  "Please provide your full name (up to 120 characters).":
    "እባክዎ ሙሉ ስምዎን ያስገቡ።",
  "Please provide a valid phone number.": "እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።",
  "Please provide your business name (up to 160 characters).":
    "እባክዎ የንግድ ድርጅትዎን ስም ያስገቡ።",
  "Please provide a valid TikTok username.":
    "እባክዎ ትክክለኛ የቲክቶክ መለያ ስም ያስገቡ።",
  "Please provide a valid monthly income.":
    "እባክዎ ትክክለኛ አማካይ ወርሃዊ ገቢ ያስገቡ።",
  "Please provide your primary business goal.":
    "እባክዎ የቢዝነስዎን ዋና ግብ ይግለጹ።",
  "Please provide consent to be contacted by phone.":
    "በስልክ እንዲያነጋግርዎ ፈቃድዎን ያረጋግጡ።",
};

function TextField({ label, name, value, onChange, type = "text", ...props }) {
  return (
    <label className="block text-sm font-semibold text-slate-700" htmlFor={name}>
      {label}
      <input
        className={inputClass}
        id={name}
        name={name}
        onChange={onChange}
        type={type}
        value={value}
        {...props}
      />
    </label>
  );
}

export default function RegistrationFormModal({ onClose }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [error, setError] = useState("");
  const [apiWarmState, setApiWarmState] = useState("warming");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let active = true;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    warmApi()
      .then(() => {
        if (active) setApiWarmState("ready");
      })
      .catch(() => {
        if (active) setApiWarmState("unavailable");
      });

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      active = false;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setError("");
    setSubmitting(true);
    try {
      const compatibilityGoals = [
        form.goals.trim(),
        "--- የምዝገባ ተጨማሪ መረጃ ---",
        `የንግድ ድርጅትዎ ስም: ${form.businessName.trim()}`,
        `አማካይ ወርሃዊ ገቢ: ${form.monthlyIncome} ብር`,
        "በስልክ ለመገናኘት ፈቃድ: አዎ",
      ].join("\n");
      const payload = {
        ...form,
        businessType: "Other Service Business",
        goals: compatibilityGoals,
        monthlyIncome: Number(form.monthlyIncome),
        tiktokUsername: form.tiktokUsername.replace(/^@/, "").trim(),
      };

      await api.post("/business-inquiries", payload);

      setSubmittedName(form.name.trim());
      setSubmitted(true);
      toast.success("ምዝገባዎ ተልኳል።");
    } catch (requestError) {
      if (requestError.response?.data?.code === "ALREADY_REGISTERED") {
        setAlreadyRegistered(true);
        toast("ይህ ስልክ ቁጥር ቀድሞ ተመዝግቧል።");
        return;
      }

      const message =
        requestErrorMessages[requestError.response?.data?.message] ||
        "ምዝገባዎን መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።";
      setError(message);
      toast.error("ምዝገባዎን መላክ አልተቻለም።");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby={
          submitted || alreadyRegistered
            ? "registration-success-title"
            : "registration-title"
        }
        aria-modal="true"
        className="relative mx-auto my-2 max-h-[calc(100dvh-1rem)] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/70 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.3)] sm:my-6 sm:max-h-[calc(100dvh-3rem)]"
        lang="am"
        role="dialog"
      >
        <div className="h-1.5 bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500" />
        <button
          aria-label="ቅጹን ዝጋ"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>

        <div className="p-5 sm:p-8">
          {submitted || alreadyRegistered ? (
            <div
              aria-live="polite"
              className="flex flex-col items-center py-10 text-center sm:py-14"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-violet-100 text-violet-700">
                <CheckCircle2 size={32} />
              </span>
              <span className="mt-5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                {alreadyRegistered
                  ? "ቀድሞ ተመዝግቧል"
                  : "ምዝገባ ተልኳል"}
              </span>
              <h2
                className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
                id="registration-success-title"
              >
                {alreadyRegistered
                  ? "መረጃዎን አግኝተናል"
                  : `እናመሰግናለን፣ ${submittedName}!`}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
                {alreadyRegistered
                  ? "ይህ ስልክ ቁጥር ቀድሞ በአካዳሚው የምዝገባ ስርዓት ተመዝግቧል። ቅጹን ደግመው መላክ አያስፈልግም።"
                  : "ለአዶናይ ቲክቶክ አካዳሚ ምዝገባ ስለመረጡ እናመሰግናለን።"}
              </p>
              <div className="mt-6 w-full max-w-lg rounded-2xl border border-violet-100 bg-gradient-to-br from-slate-50 via-white to-violet-50/70 p-4 text-left sm:p-5">
                <p className="text-sm font-bold text-slate-900">
                  ቀጣይ እርምጃ
                </p>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  ቡድናችን ያስገቡትን መረጃ እየገመገመ ነው። ምዝገባዎን ለማረጋገጥ
                  እና በሚቀጥለው ሂደት ለመምራት በተመዘገቡት ስልክ ቁጥር በቅርቡ
                  እናገኝዎታለን።
                </p>
              </div>
              <p className="mt-4 max-w-md text-xs leading-5 text-slate-500 sm:text-sm">
                እባክዎ ስልክዎን ክፍት ያድርጉና ጥሪያችንን በትዕግስት ይጠብቁ።
              </p>
              <button
                className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
                onClick={onClose}
                type="button"
              >
                ወደ መነሻ ይመለሱ
              </button>
            </div>
          ) : (
            <>
              <div className="pr-10">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-100 via-violet-100 to-pink-100 text-violet-700">
                  <ClipboardList size={21} />
                </span>
                <h2
                  className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
                  id="registration-title"
                >
                  የምዝገባ ቅጽ
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  እባክዎ የሚከተሉትን መረጃዎች ይሙሉ።
                </p>
              </div>

              {apiWarmState !== "ready" && (
                <p
                  aria-live="polite"
                  className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs leading-5 ${
                    apiWarmState === "warming"
                      ? "border-cyan-100 bg-cyan-50 text-cyan-800"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                  role="status"
                >
                  {apiWarmState === "warming"
                    ? "የምዝገባ አገልግሎቱን እያዘጋጀን ነው፤ እባክዎ ቅጹን ይሙሉ።"
                    : "አገልግሎቱን ማግኘት አልተቻለም። የበይነመረብ ግንኙነትዎን ያረጋግጡና እንደገና ይላኩ።"}
                </p>
              )}

              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    autoComplete="name"
                    label="ሙሉ ስም *"
                    maxLength={120}
                    name="name"
                    onChange={updateField}
                    placeholder="ሙሉ ስምዎን ያስገቡ"
                    required
                    value={form.name}
                  />
                  <TextField
                    autoComplete="tel"
                    label="ስልክ ቁጥር *"
                    maxLength={32}
                    minLength={7}
                    name="phone"
                    onChange={updateField}
                    placeholder="+251 9..."
                    required
                    type="tel"
                    value={form.phone}
                  />
                  <TextField
                    label="የቲክቶክ አካውንት ስም *"
                    maxLength={25}
                    name="tiktokUsername"
                    onChange={updateField}
                    pattern="@?[A-Za-z0-9._]+"
                    placeholder="@username"
                    required
                    value={form.tiktokUsername}
                  />
                  <TextField
                    label="የንግድ ድርጅትዎ ስም *"
                    maxLength={160}
                    name="businessName"
                    onChange={updateField}
                    placeholder="የድርጅት ስም"
                    required
                    value={form.businessName}
                  />
                  <TextField
                    label="አማካይ ወርሃዊ ገቢዎ ስንት ነው? (በብር) *"
                    max="1000000000"
                    min="0"
                    name="monthlyIncome"
                    onChange={updateField}
                    placeholder="ለምሳሌ፡ 50000"
                    required
                    step="1"
                    type="number"
                    value={form.monthlyIncome}
                  />
                  <label
                    className="block text-sm font-semibold text-slate-700 sm:col-span-2"
                    htmlFor="goals"
                  >
                    የቢዝነስዎ ዋና ግብ ምንድን ነው? *
                    <textarea
                      className={`${inputClass} min-h-28 resize-y`}
                      id="goals"
                      maxLength={700}
                      name="goals"
                      onChange={updateField}
                      placeholder="በቲክቶክ ለንግድዎ ማሳካት የሚፈልጉትን ዋና ግብ ይግለጹ"
                      required
                      rows={3}
                      value={form.goals}
                    />
                  </label>
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs leading-5 text-slate-600 sm:text-sm">
                  <input
                    checked={form.consent}
                    className="mt-1 h-4 w-4 shrink-0 accent-violet-600"
                    name="consent"
                    onChange={updateField}
                    required
                    type="checkbox"
                  />
                  <span>
                    ቅጹን በመላክ አካዳሚው ስለምዝገባዎ በስልክ እንዲያነጋግርዎ
                    ፈቃድ ይሰጣሉ።
                  </span>
                </label>

                {error && (
                  <p
                    aria-live="assertive"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                    role="alert"
                  >
                    {error}
                  </p>
                )}

                <button
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(99,102,241,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_35px_rgba(99,102,241,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={submitting}
                  type="submit"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="animate-spin" size={18} />
                      ምዝገባዎ እየተላከ ነው…
                    </>
                  ) : (
                    <>
                      ምዝገባዬን ላክ
                      <ArrowRight
                        className="transition-transform group-hover:translate-x-1"
                        size={17}
                      />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
