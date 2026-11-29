import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import RegistrationFormModal from "./RegistrationFormModal.jsx";

/*
===============================================================
 ADONAY CREATOR ACADEMY — MINIMAL HERO
===============================================================

 - Small, clean headline
 - No background image
 - No unnecessary sections
 - Horizontal 16:9 video
 - Direct program access
 - One primary CTA
 - Fully responsive
===============================================================
*/

const VIDEO_URL =
  "https://iframe.mediadelivery.net/embed/695187/5c8077e8-19a2-49b0-bde5-972b3c5c005d";
const TRAINING_START_AT = new Date("2026-12-10T00:00:00+03:00").getTime();

function TrainingCountdown({ remainingMs }) {
  const totalSeconds = Math.floor(remainingMs / 1000);
  const units = [
    { label: "ቀን", value: Math.floor(totalSeconds / 86400) },
    { label: "ሰዓት", value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: "ደቂቃ", value: Math.floor((totalSeconds % 3600) / 60) },
    { label: "ሰከንድ", value: totalSeconds % 60 },
  ];

  return (
    <section
      aria-label="የስልጠና መጀመሪያ ቆጠራ"
      className="mt-5 w-full max-w-2xl rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.07)] sm:mt-6 sm:p-5"
      lang="am"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
            በአካል የሚካሄድ ስልጠና
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500">
            መጀመሪያ፡ ታህሳስ 1 ቀን 2019
          </p>
        </div>
        <span className="rounded-full bg-violet-50 px-3 py-1 text-[11px] font-bold text-violet-700">
          {remainingMs > 0 ? "በቅርቡ ይጀምራል" : "ስልጠናው ተጀምሯል"}
        </span>
      </div>

      {remainingMs > 0 ? (
        <div
          aria-live="off"
          aria-label="የቀረው ጊዜ"
          className="grid grid-cols-4 gap-2 sm:gap-3"
          role="timer"
        >
          {units.map(({ label, value }) => (
            <div
              className="rounded-xl bg-slate-50 px-1.5 py-2.5 text-center sm:py-3"
              key={label}
            >
              <span className="block font-mono text-xl font-black tabular-nums text-slate-900 sm:text-2xl">
                {String(value).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold text-slate-500 sm:text-xs">
                {label}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-800">
          ስልጠናው ተጀምሯል
        </p>
      )}
    </section>
  );
}

/*
===============================================================
 HERO
===============================================================
*/

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [remainingMs, setRemainingMs] = useState(() =>
    Math.max(0, TRAINING_START_AT - Date.now()),
  );

  const closeRegistration = useCallback(() => {
    setRegistrationOpen(false);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      setRemainingMs(Math.max(0, TRAINING_START_AT - Date.now()));
    };
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <>
      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        lang="am"
        className="
          relative
          min-h-0
          overflow-hidden
          bg-gradient-to-br
          from-slate-50
          via-white
          to-cyan-50/40
          text-[#111111]
        "
      >
        {/* ===================================================
            VERY SUBTLE DECORATION
        =================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            overflow-hidden
          "
        >
          <div
            className="
              absolute
              left-1/2
              top-[-280px]
              h-[480px]
              w-[480px]
              -translate-x-1/2
              rounded-full
              bg-cyan-300/[0.12]
              blur-[100px]
            "
          />
        </div>

        {/* ===================================================
            MAIN CONTENT
        =================================================== */}

        <div
          className="
            relative
            z-10
            mx-auto
            flex
            w-full
            max-w-4xl
            flex-col
            items-center
            px-5
            pb-5
            pt-28
            text-center
            sm:px-8
            sm:pb-8
            sm:pt-32
          "
        >
          {/* =================================================
              MAIN HEADLINE

              BUSINESS GROWTH HEADLINE
          ================================================= */}

          <motion.h1
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 10,
                  }
            }
            animate={
              shouldReduceMotion
                ? false
                : {
                    opacity: 1,
                    y: 0,
                  }
            }
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0 : 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-3
              max-w-4xl
              font-sans
              text-[25px]
              font-black
              leading-[1.3]
              tracking-[-0.025em]
              sm:text-[34px]
              sm:leading-[1.35]
              md:text-[42px]
              lg:text-[48px]
            "
          >
            ቢዝነስዎን በቲክቶክ
            <br />
            <span className="bg-gradient-to-r from-cyan-600 via-violet-600 to-pink-600 bg-clip-text text-transparent">
              ወደ ቀጣዩ ደረጃ ያሳድጉ!
            </span>
          </motion.h1>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <motion.p
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 8,
                  }
            }
            animate={
              shouldReduceMotion
                ? false
                : {
                    opacity: 1,
                    y: 0,
                  }
            }
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.12,
            }}
            className="
              mt-4
              max-w-2xl
              text-[13px]
              leading-7
              text-slate-600
              sm:text-[15px]
              sm:leading-7
            "
          >
            የበለጠ ደንበኛ፣ የበለጠ ሽያጭ፣ የበለጠ ዕድገት። የስኬት ጉዞዎን ዛሬ ይጀምሩ።
          </motion.p>

          {/* =================================================
              HORIZONTAL VIDEO
          ================================================= */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 12,
                  }
            }
            animate={
              shouldReduceMotion
                ? false
                : {
                    opacity: 1,
                    y: 0,
                  }
            }
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0 : 0.3,
            }}
            className="mt-8 w-full"
          >
            <div
              className="
                overflow-hidden
                rounded-2xl
                bg-black
                shadow-[0_15px_45px_rgba(0,0,0,0.12)]
                sm:rounded-[22px]
              "
            >
              <div
                className="
                  relative
                  aspect-video
                  w-full
                "
              >
                <iframe
                  src={`${VIDEO_URL}?autoplay=false&loop=false&muted=false&preload=true&responsive=true`}
                  title="የአዶናይ ቲክቶክ አካዳሚ ቪዲዮ"
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    border-0
                  "
                  allow="
                    autoplay;
                    encrypted-media;
                    fullscreen;
                    picture-in-picture;
                    web-share
                  "
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

          <TrainingCountdown remainingMs={remainingMs} />

          {/* =================================================
              CTA
          ================================================= */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 8,
                  }
            }
            animate={
              shouldReduceMotion
                ? false
                : {
                    opacity: 1,
                    y: 0,
                  }
            }
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.52,
            }}
            className="
              mt-6
              w-full
              max-w-[380px]
            "
          >
            <button
              type="button"
              onClick={() => setRegistrationOpen(true)}
              aria-haspopup="dialog"
              className="
                group
                flex
                min-h-[52px]
                w-full
                items-center
                justify-center
                gap-2.5
                rounded-xl
                bg-gradient-to-r
                from-cyan-500
                via-violet-600
                to-pink-500
                px-5
                py-3.5
                text-[13px]
                font-black
                text-white
                shadow-[0_10px_25px_rgba(99,102,241,0.22)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:shadow-[0_14px_30px_rgba(99,102,241,0.3)]
                active:scale-[0.98]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-violet-500
                focus-visible:ring-offset-2
              "
            >
              <span>ይመዝገቡ</span>

              <span
                className="
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-full
                  bg-white/15
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                "
              >
                <ArrowRight size={13} />
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {registrationOpen && (
        <RegistrationFormModal onClose={closeRegistration} />
      )}
    </>
  );
}
