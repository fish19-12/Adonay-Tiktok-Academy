import { useEffect } from "react";
import { ArrowRight, Building2, Sparkles, UserRound } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import logo from "../assets/images/logo.jpg";
import TelegramMiniApp from "./TelegramMiniApp.jsx";
import "./TelegramAppEntry.css";

const PERSONAL_TRAINING_URL = "https://adoni444.vercel.app/";

export default function TelegramAppEntry() {
  const [searchParams] = useSearchParams();
  const selectedScreen = searchParams.get("screen");

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return;
    const selectionOpen = selectedScreen === "select";
    webApp.ready();
    webApp.expand();
    webApp.setHeaderColor?.(selectionOpen ? "#f8fafc" : "#0c1117");
    webApp.setBackgroundColor?.(selectionOpen ? "#f8fafc" : "#090d12");
  }, [selectedScreen]);

  if (selectedScreen !== "select") {
    return <TelegramMiniApp />;
  }

  return (
    <div className="mini-entry-root" lang="am">
      <header className="mini-entry-header">
        <div className="mini-entry-brand">
          <img src={logo} alt="" />
          <span>
            <strong>ADONAY</strong>
            <small>TIKTOK ACADEMY</small>
          </span>
        </div>
        <span className="mini-entry-brand-note">ይማሩ · ይፍጠሩ · ያድጉ</span>
      </header>

      <main className="mini-entry-main">
        <section className="mini-entry-intro" aria-labelledby="mini-entry-title">
          <span className="mini-entry-eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            የስኬት ጉዞዎን ከዚህ ይጀምሩ
          </span>
          <h1 id="mini-entry-title">
            በቲክቶክ የሚፈልጉትን
            <span> ዕድገት ዛሬ ይጀምሩ!</span>
          </h1>
          <p>
            ለንግድዎ ተጨማሪ ደንበኛና ሽያጭ ለማምጣት ወይም የግል ብራንድዎን
            ለማጠናከር የሚስማማውን ተግባራዊ ስልጠና ይምረጡ።
          </p>
        </section>

        <section className="mini-entry-options" aria-label="የስልጠና አማራጮች">
          <Link
            className="mini-entry-card mini-entry-card-business"
            to="/app"
          >
            <span className="mini-entry-card-icon">
              <Building2 size={23} aria-hidden="true" />
            </span>
            <span className="mini-entry-card-kicker">የንግድ ስልጠና</span>
            <strong>TikTok ለንግድ ስራ</strong>
            <span className="mini-entry-card-description">
              ምርትዎን ያስተዋውቁ፣ ብዙ ደንበኞችን ያግኙ፣ ሽያጭዎን ያሳድጉ።
            </span>
            <span className="mini-entry-card-action">
              ወደ ንግድ ስልጠና ይግቡ
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </Link>

          <a
            className="mini-entry-card mini-entry-card-personal"
            href={PERSONAL_TRAINING_URL}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => {
              const openLink = window.Telegram?.WebApp?.openLink;
              if (typeof openLink === "function") {
                event.preventDefault();
                openLink(PERSONAL_TRAINING_URL);
              }
            }}
          >
            <span className="mini-entry-card-icon">
              <UserRound size={23} aria-hidden="true" />
            </span>
            <span className="mini-entry-card-kicker">የግል ስልጠና</span>
            <strong>TikTok ለግል እድገት</strong>
            <span className="mini-entry-card-description">
              ተከታዮችዎን ያሳድጉ፣ የግል ብራንድዎን ይገንቡ፣ ይዘትዎን በእምነት ይፍጠሩ።
            </span>
            <span className="mini-entry-card-action">
              የግል ስልጠና ይጀምሩ
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </a>
        </section>

        <p className="mini-entry-footer">
          ይማሩ። ይፍጠሩ። ያድጉ። ስኬትዎን ይገንቡ!
        </p>
      </main>
    </div>
  );
}
