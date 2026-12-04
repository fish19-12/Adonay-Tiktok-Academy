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
    webApp.ready();
    webApp.expand();
    webApp.setHeaderColor?.("#0c1117");
    webApp.setBackgroundColor?.("#090d12");
  }, []);

  if (selectedScreen) {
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
        <span className="mini-entry-brand-note">LEARN · CREATE · GROW</span>
      </header>

      <main className="mini-entry-main">
        <section className="mini-entry-intro" aria-labelledby="mini-entry-title">
          <span className="mini-entry-eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            የመማሪያ መንገድዎን ይምረጡ
          </span>
          <h1 id="mini-entry-title">
            የቲክቶክ የስኬት ጉዞዎን
            <span> ከዚህ ይጀምሩ</span>
          </h1>
          <p>
            ለግል እድገት ወይም ለንግድ ስራዎ የሚስማማውን ስልጠና ይምረጡ።
          </p>
        </section>

        <section className="mini-entry-options" aria-label="የስልጠና አማራጮች">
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
            <span className="mini-entry-card-kicker">PERSONAL GROWTH</span>
            <strong>TikTok for Personal</strong>
            <span className="mini-entry-card-amharic">
              ለግል አጠቃቀም
            </span>
            <span className="mini-entry-card-description">
              ተከታዮችዎን ያሳድጉ፣ የግል ብራንድዎን ይገንቡ።
            </span>
            <span className="mini-entry-card-action">
              የግል ስልጠና ይጀምሩ
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </a>

          <Link
            className="mini-entry-card mini-entry-card-business"
            to="/app?screen=business"
          >
            <span className="mini-entry-card-icon">
              <Building2 size={23} aria-hidden="true" />
            </span>
            <span className="mini-entry-card-kicker">BUSINESS GROWTH</span>
            <strong>TikTok for Business</strong>
            <span className="mini-entry-card-amharic">ለንግድ ስራ</span>
            <span className="mini-entry-card-description">
              ቢዝነስዎን ያስተዋውቁ፣ ደንበኞችንና ሽያጭን ያሳድጉ።
            </span>
            <span className="mini-entry-card-action">
              የንግድ ስልጠና ይጀምሩ
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </Link>
        </section>

        <p className="mini-entry-footer">
          ይማሩ። ይድጉ። የሚፈልጉትን ስኬት ይገንቡ።
        </p>
      </main>
    </div>
  );
}
