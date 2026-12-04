import { useEffect } from "react";
import { ArrowRight, Building2, UserRound } from "lucide-react";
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
      </header>

      <main className="mini-entry-main">
        <h1 className="mini-entry-instruction">
          እባክዎ የሚፈልጉትን ይምረጡ
        </h1>
        <nav className="mini-entry-actions" aria-label="የስልጠና አማራጮች">
          <Link
            className="mini-entry-button mini-entry-button-business"
            to="/"
          >
            <span className="mini-entry-button-icon">
              <Building2 size={23} aria-hidden="true" />
            </span>
            <span>TikTok ለንግድ ስራ</span>
            <ArrowRight className="mini-entry-button-arrow" size={19} aria-hidden="true" />
          </Link>

          <a
            className="mini-entry-button mini-entry-button-personal"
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
            <span className="mini-entry-button-icon">
              <UserRound size={23} aria-hidden="true" />
            </span>
            <span>TikTok ለግል አጠቃቀም</span>
            <ArrowRight className="mini-entry-button-arrow" size={19} aria-hidden="true" />
          </a>
        </nav>
      </main>
    </div>
  );
}
