export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer lang="am" className="border-t border-slate-200/80 bg-[#faf8f5]">
      <div
        className="
          mx-auto
          flex
          max-w-6xl
          flex-col
          items-center
          justify-between
          gap-3
          px-5
          py-4
          text-center
          sm:flex-row
          sm:gap-4
          sm:px-8
          sm:py-5
          sm:text-left
        "
      >
        {/* =====================================================
            COPYRIGHT
        ===================================================== */}

        <p
          className="
            text-[11px]
            leading-5
            text-black/40
            sm:text-xs
          "
        >
          © {currentYear}{" "}
          <span className="font-bold text-black/65">
            አዶናይ ቲክቶክ አካዳሚ
          </span>
          . መብቱ በሕግ የተጠበቀ ነው።
        </p>

        {/* =====================================================
            ESSENTIAL LINKS
        ===================================================== */}
      </div>
    </footer>
  );
}
